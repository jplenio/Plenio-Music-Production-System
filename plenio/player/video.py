"""A song as a video (owner's request 2026-10-16): the player's page draws every frame - the visual, the lyrics,
the notation, the title - and encodes it as H.264 with the browser's encoder (WebCodecs); it sends the stream
here, and this puts it together with the song's sound into an MP4 in the player's ``videos`` folder.

The video is remuxed, not encoded again (PyAV); the sound is the song's own file - the part chosen, faded in
and out where it is cut - encoded as AAC.

Where the page has no video encoder - a browser gives it to a page on ``localhost`` or https only, not to one opened
by this computer's network address, and some have none - or its encoder fails, the page sends every frame as a picture
instead, and this encodes them (:class:`PictureEncoder`): slower, on the processor, and the same MP4 (2.5.2, GitHub
issue #47).
"""

from __future__ import annotations

import importlib.util
import json
import re
import secrets
import shutil
import threading
import time
from fractions import Fraction
from pathlib import Path
from typing import Any

VIDEO_DIR = "videos"
JOBS_DIR = ".jobs"
MAX_STREAM = 8 * 2**30
"""The largest video stream a job takes (8 GiB: an hour of 4K at 16 Mbit/s)."""
AUDIO_RATE = 48000
AUDIO_BITRATE = 192_000
FADE_IN = 0.4
FADE_OUT = 1.5
PICTURE_LIMIT = 32 * 2**20
"""The largest picture a page sends (a 4K frame as JPEG takes 2 to 6 MB)."""
_JOB = re.compile(r"^[0-9a-f]{16}$")


class VideoError(Exception):
    """A video that cannot be made here, in words for the person who asked for it."""


def missing_packages() -> list[str]:
    """What this Python lacks to make a video (asked before the first frame is drawn, not after the last)."""
    return [name for name in ("av", "numpy") if importlib.util.find_spec(name) is None]


def check_packages() -> None:
    missing = missing_packages()
    if missing:
        raise VideoError(
            f"The Python this player runs with has no {' and no '.join(missing)}, which a video needs. Start the "
            "player from ComfyUI (Plenio Player, beside Run) or with ComfyUI's Python."
        )


class PictureEncoder:
    """Frames that come as pictures (JPEG, one after the other), encoded as H.264 into ``stream`` as they come."""

    def __init__(self, stream: Path, *, fps: int, width: int, height: int, bitrate: int, keyframes: int):
        import av
        from av.video.reformatter import ColorRange, Colorspace

        name = next((n for n in ("libx264", "libopenh264") if n in av.codecs_available), None)
        if name is None:
            raise VideoError(
                "The player's Python has no H.264 encoder: open the player on this computer instead."
            )
        self.stream = stream
        # PyAV types the context by its kind only once it is made
        codec: Any = av.CodecContext.create(name, "w")
        codec.width, codec.height, codec.pix_fmt = width, height, "yuv420p"
        codec.time_base, codec.framerate = Fraction(1, fps), Fraction(fps)
        codec.bit_rate = bitrate
        codec.gop_size = max(1, fps * keyframes)
        codec.color_range = ColorRange.MPEG
        codec.colorspace = Colorspace.ITU709
        if name == "libx264":
            # no B-frames: ``mux`` numbers the packets as the frames are shown
            codec.options = {"preset": "veryfast", "bf": "0"}
        self.codec = codec
        self.frames = 0

    def add(self, picture: bytes) -> None:
        import av
        from av.video.reformatter import ColorRange, Colorspace

        reader: Any = av.CodecContext.create("mjpeg", "r")
        found = [*reader.decode(av.Packet(picture)), *reader.decode(None)]
        if len(found) != 1:
            raise ValueError("not one picture")
        frame = found[0].reformat(
            width=self.codec.width,
            height=self.codec.height,
            format="yuv420p",
            src_colorspace=Colorspace.ITU601,
            dst_colorspace=Colorspace.ITU709,
            src_color_range=ColorRange.JPEG,
            dst_color_range=ColorRange.MPEG,
        )
        frame.pts = self.frames
        frame.time_base = self.codec.time_base
        frame.pict_type = 0
        self._write(self.codec.encode(frame))
        self.frames += 1

    def close(self) -> None:
        self._write(self.codec.encode(None))

    def _write(self, packets: Any) -> None:
        with self.stream.open("ab") as handle:
            for packet in packets:
                handle.write(bytes(packet))


def pictures_of(data: bytes) -> list[bytes]:
    """The pictures of a piece: each with its length before it (four bytes, big-endian)."""
    found, at = [], 0
    while at < len(data):
        size = int.from_bytes(data[at : at + 4], "big")
        picture = data[at + 4 : at + 4 + size]
        if not 0 < size <= PICTURE_LIMIT or len(picture) != size:
            raise ValueError("a piece of pictures that is not whole")
        found.append(picture)
        at += 4 + size
    return found


def videos_dir(state_dir: Path) -> Path:
    return state_dir / VIDEO_DIR


def file_name(title: str, width: int, height: int, folder: Path) -> Path:
    """``<title> (1920x1080).mp4``, unique in the folder."""
    stem = re.sub(r'[\s<>:"/\\|?*\x00-\x1f]+', " ", title).strip().rstrip(".")[:80] or "song"
    base = f"{stem} ({width}x{height})"
    target = folder / f"{base}.mp4"
    count = 1
    while target.exists():
        count += 1
        target = folder / f"{base} {count}.mp4"
    return target


class VideoJobs:
    """The videos being made: a folder per job with what the page sent so far."""

    def __init__(self, folder: Path):
        self.folder = folder
        self._encoders: dict[str, PictureEncoder] = {}
        self._lock = threading.Lock()

    def _job(self, job: str) -> Path:
        if not _JOB.match(job):
            raise KeyError(job)
        path = self.folder / JOBS_DIR / job
        if not (path / "meta.json").is_file():
            raise KeyError(job)
        return path

    def start(self, meta: dict[str, Any]) -> str:
        """A new job (``meta``: the audio file, the part, the frame rate and size, the title; with ``pictures``, the
        page sends pictures: ``bitrate`` and ``keyframes`` say how to encode them)."""
        check_packages()
        job = secrets.token_hex(8)
        path = self.folder / JOBS_DIR / job
        path.mkdir(parents=True)
        (path / "meta.json").write_text(json.dumps({**meta, "started": time.time()}), encoding="utf-8")
        (path / "video.h264").write_bytes(b"")
        if meta.get("pictures"):
            try:
                self._encoders[job] = PictureEncoder(
                    path / "video.h264",
                    fps=int(meta["fps"]),
                    width=int(meta["width"]),
                    height=int(meta["height"]),
                    bitrate=int(meta["bitrate"]),
                    keyframes=int(meta["keyframes"]),
                )
            except BaseException:
                shutil.rmtree(path, ignore_errors=True)
                raise
        self.clean(keep=job)
        return job

    def append(self, job: str, data: bytes) -> int:
        """Append a piece of the H.264 stream (Annex B, as the page's encoder writes it) or, in a job of pictures,
        the pictures of the next frames; the stream's size so far."""
        stream = self._job(job) / "video.h264"
        encoder = self._encoders.get(job)
        if encoder is not None:
            with self._lock:
                if stream.stat().st_size > MAX_STREAM:
                    raise ValueError("the video is too large")
                for picture in pictures_of(data):
                    encoder.add(picture)
            return stream.stat().st_size
        if stream.stat().st_size + len(data) > MAX_STREAM:
            raise ValueError("the video is too large")
        with stream.open("ab") as handle:
            handle.write(data)
        return stream.stat().st_size

    def cancel(self, job: str) -> None:
        self._encoders.pop(job, None)
        shutil.rmtree(self._job(job), ignore_errors=True)

    def clean(self, keep: str = "", older: float = 6 * 3600) -> None:
        """Jobs left over (a page closed while it rendered) go after a few hours."""
        root = self.folder / JOBS_DIR
        for path in root.iterdir() if root.is_dir() else []:
            if path.name != keep and time.time() - path.stat().st_mtime > older:
                self._encoders.pop(path.name, None)
                shutil.rmtree(path, ignore_errors=True)

    def finish(self, job: str, frames: int) -> Path:
        """Put the video and the song's sound together into the MP4; the job's folder goes."""
        path = self._job(job)
        meta = json.loads((path / "meta.json").read_text(encoding="utf-8"))
        target = file_name(
            str(meta.get("title") or "song"), int(meta["width"]), int(meta["height"]), self.folder
        )
        partial = target.with_suffix(".part")
        encoder = self._encoders.pop(job, None)
        try:
            if encoder is not None:
                encoder.close()
            if not (path / "video.h264").stat().st_size:
                raise VideoError("No picture of the video arrived.")
            mux(
                path / "video.h264",
                Path(meta["audio"]),
                partial,
                fps=int(meta["fps"]),
                start=float(meta.get("start") or 0.0),
                length=float(meta["length"]),
                frames=frames,
                audio_bitrate=int(meta.get("audio_bitrate") or AUDIO_BITRATE),
            )
            partial.replace(target)
        finally:
            partial.unlink(missing_ok=True)
            shutil.rmtree(path, ignore_errors=True)
        return target

    def listing(self) -> list[dict[str, Any]]:
        if not self.folder.is_dir():
            return []
        files = sorted(self.folder.glob("*.mp4"), key=lambda p: p.stat().st_mtime, reverse=True)
        return [{"name": p.name, "size": p.stat().st_size, "mtime": p.stat().st_mtime} for p in files]

    def file(self, name: str) -> Path | None:
        """A finished video by its name (nothing outside the folder)."""
        candidate = (self.folder / name).resolve()
        if candidate.parent != self.folder.resolve() or candidate.suffix != ".mp4" or not candidate.is_file():
            return None
        return candidate


def mux(
    stream: Path,
    audio: Path,
    target: Path,
    *,
    fps: int,
    start: float,
    length: float,
    frames: int,
    audio_bitrate: int = AUDIO_BITRATE,
) -> None:
    """The H.264 stream (frame ``k`` at ``k / fps``) and ``length`` seconds of ``audio`` from ``start`` into an
    MP4, the sound as AAC at ``audio_bitrate``. The sound fades in when the part starts inside the song, and out at
    its end when it is cut."""
    import av
    import numpy as np

    tick = Fraction(1, fps * 1000)
    with (
        av.open(str(stream), format="h264", options={"framerate": str(fps)}) as video_in,
        av.open(str(audio)) as audio_in,
        av.open(str(target), "w", format="mp4", options={"movflags": "+faststart"}) as out,
    ):
        vin = video_in.streams.video[0]
        vout = out.add_stream_from_template(vin)
        vout.time_base = tick
        ain = audio_in.streams.audio[0]
        aout = out.add_stream("aac", rate=AUDIO_RATE)
        aout.layout = "stereo"
        aout.bit_rate = audio_bitrate
        k = 0
        for packet in video_in.demux(vin):
            if packet.size == 0:
                continue
            if frames and k >= frames:
                break
            packet.stream = vout
            packet.pts = packet.dts = k * 1000
            packet.duration = 1000
            packet.time_base = tick
            out.mux(packet)
            k += 1
        base = ain.time_base or Fraction(1, AUDIO_RATE)
        song_seconds = float(ain.duration * base) if ain.duration else 0.0
        if not song_seconds and audio_in.duration:
            song_seconds = audio_in.duration / 1_000_000
        end = start + length
        cut_end = song_seconds and end < song_seconds - 0.05
        fmt = aout.codec_context.format.name if aout.codec_context.format else "fltp"
        resampler = av.AudioResampler(format=fmt, layout="stereo", rate=AUDIO_RATE)
        if start > 0:
            audio_in.seek(int(max(0.0, start - 1.0) / base), stream=ain)
        written = 0
        total = int(round(length * AUDIO_RATE))
        # where the resampled sound is in the song, counted on from the first frame decoded (after the seek)
        position: int | None = None
        for frame in audio_in.decode(ain):
            if position is None:
                position = int(round(float(frame.pts * base) * AUDIO_RATE)) if frame.pts is not None else 0
            for piece in resampler.resample(frame):
                at = position / AUDIO_RATE
                position += piece.samples
                data = piece.to_ndarray().astype(np.float32)
                planar = data.shape[0] == 2
                samples = data if planar else data.reshape(-1, 2).T
                # keep [start, end)
                first = max(0, int(round((start - at) * AUDIO_RATE)))
                samples = samples[:, first:]
                samples = samples[:, : max(0, total - written)]
                if samples.shape[1] == 0:
                    continue
                times = (written + np.arange(samples.shape[1])) / AUDIO_RATE
                gain = np.ones_like(times)
                if start > 0:
                    gain = np.minimum(gain, times / FADE_IN)
                if cut_end:
                    gain = np.minimum(gain, (length - times) / FADE_OUT)
                samples = (samples * np.clip(gain, 0.0, 1.0)).astype(np.float32)
                out_frame = av.AudioFrame.from_ndarray(
                    np.ascontiguousarray(samples if planar else samples.T.reshape(1, -1)),
                    format=fmt,
                    layout="stereo",
                )
                out_frame.sample_rate = AUDIO_RATE
                out_frame.pts = written
                out_frame.time_base = Fraction(1, AUDIO_RATE)
                written += samples.shape[1]
                # not ``packet``: PyAV types video and audio packets apart
                for sound in aout.encode(out_frame):
                    out.mux(sound)
            if written >= total:
                break
        for sound in aout.encode(None):
            out.mux(sound)
