# Releases

Published Registry versions are immutable: every fix is a new version.

## Preparing and publishing

A version is three numbers - there are no pre-release versions. `tools/release.py` prepares it, a tag publishes it.

```bash
python tools/bench.py --api http://127.0.0.1:8188 --label <version> --card "<card>"     # on the reference card
python tools/release.py prepare <version> --bench docs/test-reports/data/bench-<version>.json
git diff                                   # review: the version, the dated CHANGELOG, the generated files,
git add docs/releases docs/security        # the two new files: the notes and the review request
git commit -am "Release <version>"
python tools/release.py verify             # the checks again on the committed tree
python tools/release.py checklist          # where the release stands, and what comes next
git tag v<version> && git push origin main v<version>    # the owner's step: it publishes
```

`prepare` needs a clean tree and a benchmark report within the budgets (`docs/dev/performance.md`) - for a patch release that leaves the making of a song alone, the report of an earlier version of the same minor with `--earlier-bench` (`python tools/release.py prepare 2.0.1 --bench docs/test-reports/data/bench-2.0.0-phase-8-before.json --earlier-bench`); it writes the version into `pyproject.toml`, `plenio/__init__.py`, `frontend/package.json` and its lock file, builds the frontend and the player again with it (`npm run build`, `npm run build:player`), dates the CHANGELOG section (which must have its intro: a paragraph before its first `###`), runs `tools/build_graphs.py`, `tools/api_docs.py`, `tools/facts.py --write`, `tools/media_links.py --write` and `vst3/tools/plenio.py sync` (the DAW plug-in's record of the Plenio it was checked with), writes the release notes (`tools/release_notes.py`) and the review request with the package gate's delta against the last published version, then runs `verify`. It commits nothing.

The tag starts `.github/workflows/release.yml`: the whole CI with the browser check, the check that the tag is the version and the tree is as prepared, the release files (`tools/build_release_assets.py`: the full download with the Studio add-on, the templates, `SHA256SUMS.txt`), the DAW plug-in's files (`vst3.yml` with `package`: the Windows installer and zip; `vst3-macos.yml`: the macOS package when it built, `Plenio-VST3-SHA256SUMS.txt`), the GitHub release with the committed notes, the Comfy Registry (secret `REGISTRY_ACCESS_TOKEN`, publisher `jplenio`, package `comfyui-plenio-music`), and `tools/verify_install.py`, which installs the published package into a fresh ComfyUI and checks that it registers <!--fact:nodes-->43<!--/fact--> nodes, <!--fact:templates-->9<!--/fact--> templates and <!--fact:blueprints-->17<!--/fact--> blueprints with no import error and without the add-on.

After publishing: `python tools/registry_status.py --version <version>` (the scheduled `registry.yml` opens an issue when a version's status changes); file the review request of `docs/security/review-<version>.md` if the version is flagged.

The Registry's icon and banner are the raw GitHub URLs of `assets/branding/icon.png` and `assets/branding/banner.png` (`[tool.comfy]` in `pyproject.toml`); they must exist on `main` before publishing. `verify` checks that they are PNGs and that the Registry takes them: the icon square and at most 400 px, the banner 21:9.

### The DAW plug-in

Plenio VST3 lives in `vst3/` ([its development guide](../../vst3/docs/DEVELOPMENT.md)) and is released with Plenio: one version (its build reads `pyproject.toml`), one tag, one release page. `.comfyignore` leaves the folder out of the Registry package. `verify` and the CI's fast tier run `vst3/tools/plenio.py check` (what the plug-in calls of the Song API is there) and `vst3/tools/docs/make_daws_md.py --check`; `vst3.yml` builds and tests the plug-in when `vst3/` or the version changes. A failed macOS build, or GitHub having no Mac free, does not stop a release (the macOS package is experimental, `vst3-macos.yml`); a failed Windows build does.

### The release page

The notes are the CHANGELOG section, made for a reader of the release page: the banner, the intro, the films to watch, the **Highlights** (a picture beside each), **Updating from 1.x**, how to install - and then every change, folded part by part. How the page looks is `docs/releases/<version>.json`:

```json
{"banner": "assets/branding/banner-large.jpg",
 "watch": [{"key": "film-hero", "label": "Plenio 2.0 in 50 seconds"}],
 "pictures": {"Plenio Setup": "assets/branding/2.0.0/setup.jpg"}}
```

`pictures` go by a highlight's bold lead-in; a film in `watch` is linked only once `resources/media.toml` knows its key (it is uploaded). After the films are uploaded and their ids committed, run `python tools/release_notes.py <version>` again - `verify` fails until the notes link them. `python tools/release_notes.py <version> --print` shows the page without writing it.

### Films, tutorials and pictures

They are made in the separate workspace `Plenio-Media` beside this repository (its `docs/new-version-in-six-commands.md`). Before the tag: `node media.mjs install` there copies the banner, the icon, the mark and the README's pictures into `assets/` (review and commit them here), and `node media.mjs kit <version>` collects the films, tutorials, posts and the posting plan. After the tag: `node media.mjs publish youtube --apply` uploads them privately and writes their ids into `resources/media.toml` (commit it), `--release` makes them public.

## Demo gallery

The site is GitHub Pages from the `docs/` folder of `main` (`docs/.nojekyll` so the other documents are not processed); every push to `main` publishes it. Two pages, one look (`docs/assets/site/site.css`: the cover is the picture, one typeface, no gradients but the shade under the words):

- **`docs/index.html`** - the song on the dial over the whole screen, all styles as a wall of covers (`#pmps-251`), the score editor's film (`#how`), the film, how to get it (`#get`). The songs come from `docs/demo-251.js`; a song shows once it has its SoundCloud `url`. `tools/demo_notes.py` writes the rest from the songs' files: `docs/demo-notes.js` (excerpt, notes, colour) and `docs/assets/songs/` (the large cover and all notes of each song; a clip of 26 seconds for the songs that start at once, `TOUR` in `assets/site/site.js`). Every other song streams from SoundCloud, contacted on the first play.
- **`docs/more.html`** - the song videos (`#videos`), new songs (`#new`, shown once there is one), two films (`#sound`) and the archive (`#archive`) with its three collections. Links to these places on the first page lead here.

The films and pictures are made in `Plenio-Media` (`films/styles/make.mjs`, `films/styles/stills.mjs`).

**Song videos and new songs** come from `docs/demo-showcase.js`, written by `tools/demo_showcase.py` - [docs/demo-showcase.md](../demo-showcase.md) says how to add a song (from its FLAC or record: SoundCloud, YouTube or its MP3 copied into `docs/assets/showcase/`) or a video, list and remove them. Only what the song's page in the player shows is copied.

The archive's three collections have a tab each (`#plenio`, `#songs`, `#covers` open one):

- **Songs from Plenio** - `docs/demo-plenio.js`, covers in `docs/assets/demo-plenio/`. Built by `python tools/build_demo_catalog.py <folder with *.plenio.json>` from the release records of a batch: one song per brief template (length against the brief, Song Sheet warnings, a render that matches the template's vocals, distinct titles; `--pick TEMPLATE=FILE` overrides a choice). It also writes the upload checklist `docs/demo-plenio-upload.md` (files, SoundCloud titles, descriptions, tags, alternatives per genre). Running it again keeps the `soundcloudUrl` and `comment` values typed into the catalog and its config. The tab shows only the songs that have a `soundcloudUrl` (the others stay in the catalog); a song's cover is its JPG in `docs/assets/demo-plenio/` when stored there (run the tool again after adding one), otherwise the page loads the track's SoundCloud artwork (oEmbed).
- **MiniMax Music 3** and **YuE2 Cover** - `docs/demo-tracks.js`, `docs/demo-covers.js`, images in `docs/assets/demo-covers/`; built with the predecessor toolkit's scripts, new entries are added by hand in the same format.

The Song API's reference is on the same site: `docs/api/index.html` (`/api/`) shows `docs/api/openapi.json` with Redoc, loaded from jsDelivr - the one page of the site that loads a script from elsewhere.

On `more.html` audio is streamed from SoundCloud: a track's `soundcloudUrl` is its public SoundCloud URL (a player loads when the visitor presses play; without a URL the card says *Coming to SoundCloud*), and the playlist button of a tab uses that catalog's `soundcloudPlaylistUrl`. The song videos show YouTube's picture of each video (`i.ytimg.com`) and load the player from `youtube-nocookie.com` only on a click; the films and a new song's MP3 come from the page itself. The page loads nothing else from third parties.

## New tutorials

The tutorials are one series in [`resources/media.toml`](../../resources/media.toml) (`series = "learn"`). When new videos are public on YouTube:

```bash
python tools/tutorials.py <list.json>            # registry, pictures, README, demo page, guide, player: look at the diff
python tools/tutorials.py <list.json> --commit   # ... checked and committed; --push sends the commit to GitHub
```

The list names each video's key, title, length, one sentence, YouTube id, thumbnail and the older keys it replaces (the tool's own help has the fields). A video that is not public is refused. In a page of the guide, `<!--videos:learn-cover-->` ... `<!--/videos-->` marks where the links of these keys stand.
