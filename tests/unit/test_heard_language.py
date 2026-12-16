"""The language of a transcript (``core.heard_language``): Cohere Transcribe 2 finds it but does not say which.
Every text is invented."""

from __future__ import annotations

import pytest

from plenio.core.asr import COHERE_LANGUAGES
from plenio.core.heard_language import COMMON, heard_language

SONGS = {
    "en": "The harbour lights are calling me and I was never good at leaving, you keep the kettle on for me",
    "de": "Ich lauf durch den Regen und die Stadt ist leer, du wartest nicht auf mich, es ist so lange her",
    "es": "La lluvia canta en el tejado y yo no sé por qué te fuiste, pero el mar me lleva en tu nombre",
    "fr": "Je marche dans la rue et tu ne dis rien, les fenêtres sont pour nous, le soir est une chanson",
    "it": "Il treno è già partito e non so che fare, la notte mi parla di te, per sempre con il mare",
    "pt": "Eu não sei por que você foi embora, a janela está aberta e o vento é meu amigo na rua",
    "nl": "Ik loop door de straten en het regent niet meer, je bent mijn huis als de avond er weer is",
    "pl": "Nie wiem już jak to jest, gdy deszcz na oknie gra, a ty się śmiejesz i w moim domu masz czas",
    "vi": "Đêm nay anh đứng đợi dưới mưa, phố cũ không còn ai, chỉ còn tiếng đàn vọng về từ phía sông",
    "el": "Περπατώ στη βροχή και η πόλη κοιμάται, κανείς δεν ακούει το τραγούδι μου απόψε",
    "ar": "أمشي تحت المطر والمدينة نائمة ولا أحد يسمع أغنيتي هذا المساء",
    "ja": "雨の中を歩いていく、街はもう眠っている、誰も聞かない歌をうたう",
    "ko": "비 오는 거리를 걷고 있어 도시는 벌써 잠들었고 아무도 내 노래를 듣지 않아",
    "zh": "我走在雨中的街道，城市已经睡了，没有人听见我的歌",
}


@pytest.mark.parametrize("language", sorted(SONGS))
def test_a_song_in_a_known_language_is_recognised(language: str) -> None:
    assert heard_language(SONGS[language]) == language


def test_every_language_the_engine_is_asked_for_is_told_apart() -> None:
    assert set(SONGS) == COHERE_LANGUAGES | {"zh"}
    assert set(COMMON) < set(SONGS)


def test_a_song_that_mixes_in_english_keeps_its_language() -> None:
    assert (
        heard_language("너와 나의 여름밤 끝나지 않는 꿈 stay with me tonight, oh baby stay 바람이 분다")
        == "ko"
    )
    assert heard_language("夜明けまで歌おう dance with me tonight 星が落ちるまでずっと踊ろう hold on") == "ja"
    assert heard_language(SONGS["en"] + " 사랑해") == "en"


def test_japanese_written_by_its_sound_alone_is_another_language() -> None:
    """A Hindi song came out in katakana: a Japanese text joins its words in hiragana."""
    assert (
        heard_language("メーレー サーティー チャロー ダリヤー キナーレー アージ ピル バーリシュ ホー") == ""
    )
    assert heard_language("コーヒーの香りとカーテンの光、まだ眠っていたいのに") == "ja"


@pytest.mark.parametrize(
    "text",
    [
        "",
        " ... ♪",
        "La la la",  # too few words
        "na na na na na na na na na na na na",
        "mere saathi chalo dariya kinare aaj phir baarish hogi dil yeh gaata rahe raat bhar saath tere",
    ],
)
def test_without_a_clear_language_nothing_is_named(text: str) -> None:
    assert heard_language(text) == ""
