"""The language of heard words, for an ASR that finds the language by itself but does not say which
(Cohere Transcribe 2). It tells the engine's own languages apart, and is empty when none is clear: a song in a
language the engine does not know comes out as scattered words of several, and goes to the engine's fallback.

Scripts decide where they can (kana, Han, Hangul, Arabic, Greek, Vietnamese letters), also in a song that mixes
them with English; the languages in plain Latin letters by the share of their most common short words. Pure; no
model.
"""

from __future__ import annotations

import re
import unicodedata

_HIRAGANA = re.compile("[\u3040-\u309f]")
_KATAKANA = re.compile("[\u30a0-\u30ff\u31f0-\u31ff\uff66-\uff9f]")
_HAN = re.compile("[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]")
_HANGUL = re.compile("[\u1100-\u11ff\uac00-\ud7af]")
_ARABIC = re.compile("[\u0600-\u06ff]")
_GREEK = re.compile("[\u0370-\u03ff\u1f00-\u1fff]")
_VIETNAMESE = re.compile("[\u0103\u0111\u01a1\u01b0\u1ea0-\u1ef9]")
_WORD = re.compile(r"[^\W\d_]+(?:['\u2019][^\W\d_]+)*")
_COMMON = {
    "en": "the and you your i i'm it's it my me we is are of to in on that this with for what all be a can't don't",
    "de": "und ich du der die das nicht ist ein eine wir mein mir dich mich auf im den dem mit es so wie bin zu",
    "es": "que el y la los las en mi tu un una por con se lo del como más yo te sin hay eres mis tus",
    "fr": "le la les et je tu dans est des un une que qui pas mon ma sur nous vous ce pour c'est j'ai de",
    "it": "che il di e la un una non per sono mi ti con nel del della ma io è lo si ho sei più c'è",
    "nl": "ik je het een de en niet van dat mijn jij zijn voor op wat er als maar heb naar ben geen",
    "pl": "nie się w na że jest z mnie ja ty jak moje co mi tak już być ale czy mam gdy tylko",
    "pt": "que o e não você eu meu minha um uma da na em por com mais os ao seu pra sou",
}
"""Little shared between languages (English *I*, *to*, *do*, *a* and *no* are common words of Polish and
Portuguese too: left out there)."""
COMMON = {code: frozenset(words.split()) for code, words in _COMMON.items()}
MIN_WORDS = 8
"""Fewer heard words than this say nothing about the language."""
MIN_SHARE = 0.1
"""The least share of a text's words that are common words of its language."""
CLEARLY = 1.5
"""The best language has at least this many times the second's share."""


SYLLABLES_A_WORD = 2
"""Characters of Han, kana or Hangul that weigh as much as one word of an alphabet."""


def heard_language(text: str) -> str:
    """The language code of a transcript, or ``""`` when none of the known languages is clear."""
    text = unicodedata.normalize("NFC", text).lower().replace("\u2019", "'")
    words = _WORD.findall(_HANGUL.sub(" ", _HAN.sub(" ", _KATAKANA.sub(" ", _HIRAGANA.sub(" ", text)))))
    hiragana, katakana = len(_HIRAGANA.findall(text)), len(_KATAKANA.findall(text))
    han, hangul = len(_HAN.findall(text)), len(_HANGUL.findall(text))
    half = (len(words) + (hiragana + katakana + han + hangul) / SYLLABLES_A_WORD) / 2
    if not half:
        return ""
    if (hiragana + katakana + han) / SYLLABLES_A_WORD > half:
        if hiragana + katakana <= 0.1 * han:
            return "zh"
        # Japanese joins its words in hiragana: katakana for the most part is another language written by its sound
        return "ja" if hiragana > katakana else ""
    if hangul / SYLLABLES_A_WORD > half:
        return "ko"
    for code, script in (("ar", _ARABIC), ("el", _GREEK)):
        if sum(1 for word in words if script.search(word)) > half:
            return code
    if len(words) < MIN_WORDS:
        return ""
    if sum(1 for word in words if _VIETNAMESE.search(word)) > 0.25 * len(words):
        return "vi"
    shares = sorted(((sum(w in common for w in words) / len(words), code) for code, common in COMMON.items()))
    (second, _), (best, code) = shares[-2:]
    return code if best >= MIN_SHARE and best >= CLEARLY * second else ""
