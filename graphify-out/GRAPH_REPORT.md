# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 253 files · ~433,938 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .webmanifest 1)

## Summary
- 9222 nodes · 23723 edges · 257 communities (189 shown, 68 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1307 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7b39b344`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- O5
- make-D-zNiick.js
- a
- nodes/__init__.py
- export.py
- as
- Score
- song_api_v2.py
- Any
- lyrics_asr.py
- model.py
- Note
- nodes/brief.py
- native.py
- n
- song_api_v1.py
- song_api.py
- .execute
- host.py
- .apply_transcription_request
- writing.py
- make_handler
- harmony.py
- StudioLauncher
- bars.py
- lines.py
- .draw
- yf
- midi.py
- evaluate.py
- gemma.py
- workflow_prompt.py
- Gf
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- DownloadManager
- setup.py
- re
- Lm
- models.py
- Converter
- bs_roformer.py
- core/heard_check.py
- continuation.py
- mw
- se
- _ids
- plan.py
- alignment.py
- xc
- routes.py
- subtitles.py
- __main__.py
- write_stem_midi
- PlenioUserError
- llm/__init__.py
- musicxml_import.py
- library.py
- unet.py
- Library
- ace_plan.py
- client.py
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- numpy
- PlenioConfig
- blocks.py
- fs
- workers/asr.py
- universr/_compat.py
- time_sung
- core/composer.py
- ace_music_flash.py
- qi
- gemma.py
- Tensor
- rs
- qwen3_asr/__init__.py
- analysis.py
- align.py
- vocals.py
- catalog.py
- release.py
- .__init__
- numpy
- UniverSREngine
- re
- ls
- audio/stems.py
- Any
- processing_qwen3_asr.py
- auto_writer
- _subtitles
- processing_cohere_asr_v2.py
- model
- other.py
- pitch.py
- core/access.py
- openapi
- modeling_cohere_asr_v2.py
- apply
- guarded
- search.py
- hub.py
- _page_template
- rest_to_note
- song_api_doc_v2.py
- NetworkAccess
- Measured
- TemplateLibrary
- json
- edit.py
- typing
- musicxml.py
- core/brief_list.py
- CohereAsrV2DecoderConfig
- yue2.py
- os
- check
- CohereAsrV2EncoderConfig
- spectral_ops.py
- CohereAsrV2Config
- preparation.py
- VideoJobs
- Job
- yue2_abc_tools.py
- Qwen3ASRConfig
- oo
- serve_guests
- collections_abc
- bar_match.py
- core/creativity.py
- sheet_music.py
- PartySongs
- minimax.py
- fr
- scoremap.py
- player_api.py
- eS
- kf
- TokenStore
- review.py
- rules_for
- cb
- variables.py
- SongBrief
- Library
- dS
- system_report
- .execute
- zs
- romanize.py
- PlenioSystemCheck
- ._load
- unet.py
- vM
- syllables.py
- AsrCache
- attend.py
- jx
- Harmony
- path.py
- _Handler
- song_page.py
- request_for
- positions.py
- read_state
- wrap_at
- UniverSR
- party_date
- ke
- Fm
- le
- ModeLibrary
- ar
- songs.py
- .__init__
- Any
- CohereAsrFeatureExtractor
- .form
- mb
- sb
- wb
- qt
- watch_runs
- writer.py
- ne
- verify
- eC
- downloads.py
- T3
- .create
- ZC
- SinusoidalTimeEmbedding
- YC
- without_places
- WM
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- c6
- _read_taken
- lyric_layout.py
- README.md
- token_of
- lb
- Input
- pb
- rT
- Plan
- Cohere Transcribe 2 (vendored inference code)
- ._save

## God Nodes (most connected - your core abstractions)
1. `$$` - 1425 edges
2. `PlenioUserError` - 205 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 94 edges
7. `make_handler()` - 88 edges
8. `PartySongs` - 80 edges
9. `Report` - 80 edges
10. `a()` - 74 edges

## Surprising Connections (you probably didn't know these)
- `job_bars()` --indirect_call--> `record_bars()`  [INFERRED]
  comfy/song_api_v1.py → core/bars.py
- `job_bars()` --indirect_call--> `record_bars()`  [INFERRED]
  comfy/song_api_v2.py → core/bars.py
- `number()` --calls--> `closeness_value()`  [EXTRACTED]
  player/library.py → core/brief.py
- `first()` --indirect_call--> `prompt()`  [INFERRED]
  player/library.py → core/arrangement/plan.py
- `song_detail()` --calls--> `editor_view()`  [INFERRED]
  player/library.py → core/score/operations.py

## Import Cycles
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 3-file cycle: `comfy/routes.py -> comfy/song_api_v1.py -> comfy/setup.py -> comfy/routes.py`
- 3-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/shared.py -> comfy/llm.py`
- 3-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/plan.py -> core/arrangement/__init__.py`
- 3-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 3-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/plan.py -> core/arrangement/__init__.py`
- 3-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/native.py -> core/score/__init__.py`
- 4-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/routes.py -> comfy/shared.py -> comfy/llm.py`
- 4-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/song_api_v1.py -> comfy/shared.py -> comfy/llm.py`
- 4-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/score/operations.py -> core/score/note_repair.py -> core/arrangement/__init__.py`
- 4-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/apply.py -> core/arrangement/plan.py -> core/arrangement/__init__.py`
- 5-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/routes.py -> comfy/song_api_v1.py -> comfy/shared.py -> comfy/llm.py`
- 5-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/apply.py -> core/score/operations.py -> core/score/note_repair.py -> core/arrangement/__init__.py`

## Communities (257 total, 68 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (767): $$, _1, _2, $4, $6, $9, a2(), A2 (+759 more)

### Community 1 - "O5"
Cohesion: 0.03
Nodes (126): $3(), $5(), a5(), Ah(), an, ao(), b2(), B5() (+118 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (164): _a, aa, ac, af, al, Ar, au, ba (+156 more)

### Community 3 - "a"
Cohesion: 0.08
Nodes (130): ka(), Nn(), Ot(), pl(), Po(), xa(), $7(), a() (+122 more)

### Community 4 - "nodes/__init__.py"
Cohesion: 0.02
Nodes (45): require(), audio_items(), make_audio(), PlenioApplyArrangement, PlenioComposeArrangement, PlenioBestTake, PlenioAbcComposer, PlenioComposerChoice (+37 more)

### Community 5 - "export.py"
Cohesion: 0.06
Nodes (25): brief_variables(), chosen_models(), loaded_file(), made_facts(), _md5(), _metadata(), _output_place(), _plain() (+17 more)

### Community 6 - "as"
Cohesion: 0.03
Nodes (63): Ab(), ae(), An(), as(), a(), b(), E(), l() (+55 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (79): PlenioValidationError, ChordSymbol, KeyChange, new_score(), Score, Section, _label(), _chord_name() (+71 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (56): input_directory(), output_directory(), _query_limit(), _approve(), create_job(), _create_job(), events(), index() (+48 more)

### Community 9 - "Any"
Cohesion: 0.04
Nodes (30): ace_compose(), _ace_music_flash_model(), _ace_sampling(), _AceMusicFlashTokenizer, audio_batch(), audio_facts(), _beats(), broadcast() (+22 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.07
Nodes (28): Progress, asr_cache(), asr_notes(), installed(), _installed_fallback(), language_code(), model_folder(), revision() (+20 more)

### Community 11 - "model.py"
Cohesion: 0.10
Nodes (17): _nearby_pitch(), remove_chord(), _annotation(), BarInfo, build(), ChordMark, Display, display() (+9 more)

### Community 12 - "Note"
Cohesion: 0.05
Nodes (48): _modulations(), _pivots(), _triad(), Key, rests_of(), Note, syllables_of(), _add_notes() (+40 more)

### Community 13 - "nodes/brief.py"
Cohesion: 0.05
Nodes (22): check_arrangement(), creativity_line(), fidelity_line(), field_values(), mode_line(), PlenioSongBrief, series_song(), _summary() (+14 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (52): prepare_for_brief(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections(), Diagnostic (+44 more)

### Community 15 - "n"
Cohesion: 0.03
Nodes (79): A1(), ad(), b8(), bh(), c1(), C4(), c7(), d4() (+71 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (55): comfyui_version(), prompt_server(), admit(), _body(), cancel_prompt(), _create(), create_job(), _error() (+47 more)

### Community 17 - "song_api.py"
Cohesion: 0.06
Nodes (45): api_templates(), brief_node(), _choices(), _coerce(), wrong(), _documents(), _effective(), _field_type() (+37 more)

### Community 18 - ".execute"
Cohesion: 0.17
Nodes (6): current_prompt_id(), _files(), PlenioModelChoice, _value(), note_taken(), taken_in_this_run()

### Community 19 - "host.py"
Cohesion: 0.05
Nodes (38): ace_unavailable(), add_sibling_folders(), asset_root(), _asset_states(), _cpu_name(), _devices(), drive_of(), _free_bytes() (+30 more)

### Community 20 - ".apply_transcription_request"
Cohesion: 0.12
Nodes (4): make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_prompt_input(), Qwen3ASRProcessorKwargs

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (36): CreativeMode, writer_lines(), EngineInfo, rules_for(), tags_only(), artwork_rule(), _blocks(), compose() (+28 more)

### Community 22 - "make_handler"
Cohesion: 0.10
Nodes (49): session_cookie(), ratings_of(), sound_of(), error(), from_this_computer(), make_handler(), _binary_from_this_page(), _body() (+41 more)

### Community 23 - "harmony.py"
Cohesion: 0.06
Nodes (42): fits(), Trouble, _trouble(), BarChoice, chord_name(), clashes(), clashing(), co_adapt_melody() (+34 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.05
Nodes (16): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+8 more)

### Community 25 - "bars.py"
Cohesion: 0.11
Nodes (18): _beat_chroma(), believable(), find_bars(), _finite(), _first_sure_measure(), _load_mono(), _match(), measure() (+10 more)

### Community 26 - "lines.py"
Cohesion: 0.08
Nodes (27): arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes(), countermelody() (+19 more)

### Community 27 - ".draw"
Cohesion: 0.04
Nodes (42): wa(), _7, a3(), a7(), ah, AT(), br(), d$() (+34 more)

### Community 28 - "yf"
Cohesion: 0.06
Nodes (21): gf, ly(), ok(), pf(), Us(), a(), c(), f() (+13 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "evaluate.py"
Cohesion: 0.06
Nodes (22): _note_for(), has_errors(), canonical_json(), sha256_json(), sha256_text(), effective_review(), evaluate_sheet(), _manual_lyrics_note() (+14 more)

### Community 31 - "gemma.py"
Cohesion: 0.09
Nodes (11): is_chat_model_file(), Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback() (+3 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.10
Nodes (18): decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout() (+10 more)

### Community 33 - "Gf"
Cohesion: 0.05
Nodes (45): $8(), ai(), ak(), $b(), B1(), f(), u(), d6() (+37 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (32): _check(), split_long_rests(), canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines() (+24 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.09
Nodes (10): enabled(), has(), find_runtimes(), _free_port(), is_shim(), _Kept, LocalServer, Runtime (+2 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (22): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+14 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (30): summary(), by_file(), Inventory, ModelFile, readiness(), size_text(), template_names(), worst() (+22 more)

### Community 40 - "setup.py"
Cohesion: 0.04
Nodes (61): active_vram_gib(), is_interrupted(), locate_model(), yue2_reads_depth(), _components(), access_check(), _acted(), choose() (+53 more)

### Community 41 - "re"
Cohesion: 0.07
Nodes (31): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+23 more)

### Community 42 - "Lm"
Cohesion: 0.05
Nodes (40): Am(), a(), n(), r(), s(), Bm(), fb(), r() (+32 more)

### Community 43 - "models.py"
Cohesion: 0.07
Nodes (32): _problem(), _ace_music_flash_checkpoint(), file_problem(), flat(), _flux2_klein(), _flux2_vae(), _gemma4(), _key() (+24 more)

### Community 44 - "Converter"
Cohesion: 0.17
Nodes (5): Converter, _mode(), _Scope, _wanted(), WorkflowError

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (14): Attend, Attention, BandSplit, default(), exists(), FeedForward, l2norm(), LinearAttention (+6 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.06
Nodes (25): _heard_lines(), _language(), done(), _song(), _why_not(), alike(), _cased(), _changed() (+17 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "mw"
Cohesion: 0.06
Nodes (8): Dw(), G2, gw(), mw, qw(), ty, vw(), Za()

### Community 49 - "se"
Cohesion: 0.14
Nodes (18): an(), De(), Hn(), j(), Js(), mt(), oi(), ol() (+10 more)

### Community 51 - "plan.py"
Cohesion: 0.03
Nodes (74): _closeness(), _failed(), _markdown(), _reask_round(), _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line() (+66 more)

### Community 52 - "alignment.py"
Cohesion: 0.07
Nodes (23): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+15 more)

### Community 53 - "xc"
Cohesion: 0.12
Nodes (39): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+31 more)

### Community 54 - "routes.py"
Cohesion: 0.05
Nodes (50): user_directory(), asr_note(), brief_choices(), brief_fields(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+42 more)

### Community 55 - "subtitles.py"
Cohesion: 0.07
Nodes (24): fold(), _cuts(), _expected(), fit_warp(), _heard_starts(), _increasing(), _line_end(), LyricLine (+16 more)

### Community 56 - "__main__.py"
Cohesion: 0.06
Nodes (20): remember_start(), main(), read_songs(), make_library(), say(), stop(), measured_for(), default_folders() (+12 more)

### Community 57 - "write_stem_midi"
Cohesion: 0.18
Nodes (5): write_saved_stems(), write_stem_midi(), naming_values(), plan_release(), safe_filename()

### Community 58 - "PlenioUserError"
Cohesion: 0.04
Nodes (52): _match_inputs(), _match_params(), PlenioEQ, _spectrum_grid(), _ui(), PlenioLoudness, preset_library(), relative_of() (+44 more)

### Community 59 - "llm/__init__.py"
Cohesion: 0.12
Nodes (11): answer_cache(), _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), describe(), Model (+3 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (29): words_of(), Element, ids(), _chord_name(), _field(), import_musicxml(), _int(), _key_name() (+21 more)

### Community 61 - "library.py"
Cohesion: 0.06
Nodes (37): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+29 more)

### Community 62 - "unet.py"
Cohesion: 0.16
Nodes (3): EulerSolver, ODE, Solver

### Community 63 - "Library"
Cohesion: 0.07
Nodes (6): _appeared(), distinguish_titles(), Library, read(), Song, _summary_of()

### Community 64 - "ace_plan.py"
Cohesion: 0.08
Nodes (21): PlenioAceRender, PlenioAceScore, abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan() (+13 more)

### Community 65 - "client.py"
Cohesion: 0.17
Nodes (18): _probe(), Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http() (+10 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.10
Nodes (18): _assemble(), better(), _blocks(), _fill(), Form, _form(), kind(), lyric_sections() (+10 more)

### Community 69 - "CoverBrief"
Cohesion: 0.07
Nodes (8): _needs(), PlenioComposePrompt, _needs_reference(), _phrasing(), _skip_reason(), _unfitted(), CoverBrief, zip_bytes()

### Community 70 - "numpy"
Cohesion: 0.11
Nodes (18): residual(), settings_of(), _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record() (+10 more)

### Community 71 - "PlenioConfig"
Cohesion: 0.11
Nodes (22): load_config(), discovery(), gemma_choice(), load_config(), runtimes(), servers(), stores(), writers() (+14 more)

### Community 72 - "blocks.py"
Cohesion: 0.10
Nodes (30): _blueprint_files(), shipped_blocks(), shipped_model_blocks(), Block, _block_for(), _brief_output(), brief_outputs(), _composers() (+22 more)

### Community 73 - "fs"
Cohesion: 0.09
Nodes (38): r(), s(), fs(), c(), d(), E(), f(), h() (+30 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.07
Nodes (30): heard_language(), Job, _add_cuda_dll_folders(), _answer(), _cohere(), _cohere_on(), handle(), heard_pieces() (+22 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "time_sung"
Cohesion: 0.08
Nodes (17): _finish(), _first_start(), HeardTiming, join_words(), normalize(), plain_lyrics(), Subtitles, sung_lines() (+9 more)

### Community 77 - "core/composer.py"
Cohesion: 0.13
Nodes (9): _output(), caption(), choice(), engines_used(), fallback_note(), for_yue2(), provenance(), seconds() (+1 more)

### Community 78 - "ace_music_flash.py"
Cohesion: 0.05
Nodes (28): Budget, budget(), capabilities(), check_score(), check_style(), _cut_section(), describe_budget(), enforce_style() (+20 more)

### Community 79 - "qi"
Cohesion: 0.10
Nodes (14): ao(), Ao, Dn(), Eo(), et(), Ji(), li(), qi (+6 more)

### Community 80 - "gemma.py"
Cohesion: 0.17
Nodes (11): Asset, AssetFile, asset_folder(), ensure_asset(), ensure_asset_in(), Fetcher, http_fetch(), _manual_steps() (+3 more)

### Community 81 - "Tensor"
Cohesion: 0.07
Nodes (9): CohereAsrV2AlignmentHead, CohereAsrV2Decoder, CohereAsrV2EncoderModelOutput, CohereAsrV2ForConditionalGeneration, CohereAsrV2Model, CohereAsrV2PreTrainedModel, eager_attention_forward(), repeat_kv() (+1 more)

### Community 82 - "rs"
Cohesion: 0.06
Nodes (35): a4(), Cl(), Dh(), e7(), E8(), Em(), c(), t() (+27 more)

### Community 83 - "qwen3_asr/__init__.py"
Cohesion: 0.05
Nodes (11): GenericForTokenClassification, models(), processor(), register(), Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRForTokenClassification (+3 more)

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "align.py"
Cohesion: 0.15
Nodes (11): _audio_chroma(), chroma_of(), estimate(), _match(), matches(), _path(), path_through(), samples_of() (+3 more)

### Community 86 - "vocals.py"
Cohesion: 0.11
Nodes (9): _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending, judge(), TakeVerdict (+1 more)

### Community 87 - "catalog.py"
Cohesion: 0.09
Nodes (23): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), gguf_metadata(), number() (+15 more)

### Community 88 - "release.py"
Cohesion: 0.05
Nodes (38): audio_md5(), build_record(), _comment_frame(), cover_jpeg(), embed_cover(), embed_project(), feeds(), _flac_blocks() (+30 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (9): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+1 more)

### Community 90 - "numpy"
Cohesion: 0.04
Nodes (54): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), ConditionedEngine, DeReverb (+46 more)

### Community 91 - "UniverSREngine"
Cohesion: 0.08
Nodes (5): soft_empty_cache(), BSRoformerSeparator, _fade(), _free_gpu_memory(), UniverSREngine

### Community 92 - "re"
Cohesion: 0.11
Nodes (17): _engine_rules(), lyrics_analyze(), check_lyrics(), is_instrumental(), check_lyrics(), check_lyrics(), check_sparse(), compare_sections() (+9 more)

### Community 93 - "ls"
Cohesion: 0.10
Nodes (30): Ar(), aw(), ed(), ew(), j4(), k4(), ls(), a() (+22 more)

### Community 94 - "audio/stems.py"
Cohesion: 0.05
Nodes (23): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), compressor_for(), _flag(), make_stems() (+15 more)

### Community 95 - "Any"
Cohesion: 0.11
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "processing_qwen3_asr.py"
Cohesion: 0.05
Nodes (19): is_nagisa_available(), is_soynlp_available(), make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes (+11 more)

### Community 97 - "auto_writer"
Cohesion: 0.09
Nodes (8): comfy_loads_gemma4_12b(), model_files(), auto_writer(), native_installed(), native_writer(), writer_summary(), _lora_files(), _slot_inputs()

### Community 98 - "_subtitles"
Cohesion: 0.10
Nodes (8): audio_sha256(), raise_if_interrupted(), level_of(), score(), asr_language(), _subtitle_notes(), _subtitles(), StepClock

### Community 99 - "processing_cohere_asr_v2.py"
Cohesion: 0.06
Nodes (10): forced_align(), merge_tokens(), TokenSpan, CohereAsrV2AlignmentLogits, CohereAsrV2Processor, _is_chinese_or_japanese_char(), _is_chinese_or_japanese_script(), _place_word_boundaries() (+2 more)

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.12
Nodes (14): parse_srt(), embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned() (+6 more)

### Community 102 - "pitch.py"
Cohesion: 0.12
Nodes (12): PlenioSungPitch, _separation_choices(), _summary(), _clean(), curve(), _despike(), _frames(), missing() (+4 more)

### Community 103 - "core/access.py"
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "openapi"
Cohesion: 0.14
Nodes (9): brief_values(), openapi(), answer(), ref(), refused(), _request(), _schema(), Field (+1 more)

### Community 105 - "modeling_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (6): CohereAsrV2GenerateOutput, get_max_seqlen(), eager_attention_forward(), get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), repeat_kv()

### Community 106 - "apply"
Cohesion: 0.12
Nodes (9): lora_key_map(), lora_patches(), Applied, apply(), _first_line(), is_original(), join_original(), _shape_of() (+1 more)

### Community 107 - "guarded"
Cohesion: 0.31
Nodes (4): guarded(), register(), register(), register()

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "hub.py"
Cohesion: 0.18
Nodes (6): classify(), classify_error(), _header(), no_room(), Refusal, _seconds()

### Community 110 - "_page_template"
Cohesion: 0.29
Nodes (3): _page_template(), _promoted_inputs(), save_stems()

### Community 111 - "rest_to_note"
Cohesion: 0.16
Nodes (14): bar_events(), Event, _heads(), _merge_rests(), _note(), note_to_rest(), rest_to_note(), _rewrite() (+6 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.16
Nodes (16): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+8 more)

### Community 114 - "Measured"
Cohesion: 0.14
Nodes (5): can_hear(), decode(), Measured, work(), work()

### Community 115 - "TemplateLibrary"
Cohesion: 0.21
Nodes (5): parse_template(), render_template(), Template, TemplateLibrary, template_fields()

### Community 116 - "json"
Cohesion: 0.02
Nodes (55): explorer(), show_folder(), exe(), find_programs(), start(), _scale_from_config(), new_id(), _replace() (+47 more)

### Community 117 - "edit.py"
Cohesion: 0.18
Nodes (17): _compress(), EditResult, _group_start_line(), _lines(), merge_section(), move_section_boundary(), rename_section(), replace_bars() (+9 more)

### Community 118 - "typing"
Cohesion: 0.02
Nodes (60): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), comfy_entrypoint() (+52 more)

### Community 119 - "musicxml.py"
Cohesion: 0.13
Nodes (15): _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks(), _part() (+7 more)

### Community 120 - "core/brief_list.py"
Cohesion: 0.14
Nodes (8): _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked, read_list()

### Community 121 - "CohereAsrV2DecoderConfig"
Cohesion: 0.08
Nodes (8): CohereAsrV2DecoderConfig, apply_rotary_pos_emb(), CohereAsrV2Attention, CohereAsrV2CrossAttention, CohereAsrV2DecoderLayer, CohereAsrV2DecoderMLP, CohereAsrV2RMSNorm, rotate_half()

### Community 122 - "yue2.py"
Cohesion: 0.07
Nodes (26): error(), Finding, info(), summarize(), warning(), check_budget(), check_style(), Budget (+18 more)

### Community 123 - "os"
Cohesion: 0.11
Nodes (13): bs(), Nr(), os(), a(), f(), n(), p(), r() (+5 more)

### Community 124 - "check"
Cohesion: 0.18
Nodes (5): probe(), check(), model_page(), _NoRedirect, _probe()

### Community 125 - "CohereAsrV2EncoderConfig"
Cohesion: 0.07
Nodes (12): CohereAsrV2EncoderConfig, model(), processor(), register(), request(), CohereAsrV2Encoder, CohereAsrV2EncoderAttention, CohereAsrV2EncoderBlock (+4 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "CohereAsrV2Config"
Cohesion: 0.07
Nodes (9): CohereAsrV2AlignmentHeadConfig, CohereAsrV2Config, CohereAsrV2AlignmentHeadProjector, CohereAsrV2EncoderCTCHead, CohereAsrV2MaskedGroupNorm, CohereAsrV2MultiModalProjector, CohereAsrV2RotaryEmbedding, CohereAsrV2WordBoundaryHead (+1 more)

### Community 128 - "preparation.py"
Cohesion: 0.09
Nodes (16): _crosses(), _cut_at(), _melody(), _same(), split_long_sections(), _beats(), _importance(), kept_share() (+8 more)

### Community 129 - "VideoJobs"
Cohesion: 0.14
Nodes (3): file_name(), mux(), VideoJobs

### Community 131 - "yue2_abc_tools.py"
Cohesion: 0.19
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 132 - "Qwen3ASRConfig"
Cohesion: 0.11
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 133 - "oo"
Cohesion: 0.18
Nodes (4): jo(), oo, or(), _r()

### Community 134 - "serve_guests"
Cohesion: 0.28
Nodes (17): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+9 more)

### Community 135 - "collections_abc"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "bar_match.py"
Cohesion: 0.21
Nodes (6): _bar_prints(), bar_prints(), has_evidence(), match_bars(), _score(), _voice_print()

### Community 137 - "core/creativity.py"
Cohesion: 0.14
Nodes (8): PlenioCreativity, creativity_level(), creativity_value(), describe(), Sampling, sampling(), writer_lines(), describe_creativity()

### Community 138 - "sheet_music.py"
Cohesion: 0.13
Nodes (8): hand_placed(), Job, Jobs, _spans(), _workflow_node(), atomic_write_bytes(), atomic_write_text(), file_facts()

### Community 140 - "minimax.py"
Cohesion: 0.08
Nodes (17): Budget, budget(), capabilities(), caption_sections(), describe_budget(), enforce_style(), estimate_tokens(), instrumental_sections() (+9 more)

### Community 141 - "fr"
Cohesion: 0.12
Nodes (24): ai(), ci(), dr(), fr(), gl(), Gs(), Gt(), hl() (+16 more)

### Community 142 - "scoremap.py"
Cohesion: 0.18
Nodes (7): cached_map(), _choice(), _line(), NoteOnsets, _on_the_notes(), score_map(), _shift()

### Community 143 - "player_api.py"
Cohesion: 0.19
Nodes (17): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+9 more)

### Community 144 - "eS"
Cohesion: 0.13
Nodes (18): eS(), a(), n(), O(), r(), s(), t(), kS() (+10 more)

### Community 145 - "kf"
Cohesion: 0.10
Nodes (20): Sf(), by(), D1(), d8(), f8(), Gj(), Ir(), kf() (+12 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "rules_for"
Cohesion: 0.31
Nodes (3): _engine_name(), harmony_text(), rules_for()

### Community 149 - "cb"
Cohesion: 0.10
Nodes (16): _9(), bf(), C9(), cb(), jC(), KC(), M9(), ob() (+8 more)

### Community 150 - "variables.py"
Cohesion: 0.15
Nodes (16): expand_tags(), unknown_variables(), expand_pattern(), expand(), render(), value(), _Group, _has_var() (+8 more)

### Community 151 - "SongBrief"
Cohesion: 0.09
Nodes (9): _fingerprint(), SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class() (+1 more)

### Community 152 - "Library"
Cohesion: 0.30
Nodes (3): Library, load(), _named()

### Community 153 - "dS"
Cohesion: 0.17
Nodes (17): dS(), c(), i(), l(), o(), r(), s(), jf() (+9 more)

### Community 154 - "system_report"
Cohesion: 0.06
Nodes (20): error_response(), wrapper(), is_here(), _without_paths(), report_post(), build(), system_report(), _for_caller() (+12 more)

### Community 155 - ".execute"
Cohesion: 0.14
Nodes (5): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown()

### Community 156 - "zs"
Cohesion: 0.18
Nodes (15): zs(), a(), c(), d(), E(), f(), h(), l() (+7 more)

### Community 157 - "romanize.py"
Cohesion: 0.18
Nodes (4): _devanagari(), in_lyrics_script(), romanize(), script()

### Community 160 - "unet.py"
Cohesion: 0.14
Nodes (5): CFGVectorFieldODE, VectorFieldODE, ConditionalVectorFieldModel, ConvNeXtUNetCond, main()

### Community 161 - "vM"
Cohesion: 0.20
Nodes (18): gM(), i(), l(), o(), hM(), Rr(), vM(), a() (+10 more)

### Community 162 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 164 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 166 - "jx"
Cohesion: 0.15
Nodes (15): Bd(), Bx(), Dx(), Fx(), Gx(), hb(), Hx(), jx() (+7 more)

### Community 167 - "Harmony"
Cohesion: 0.16
Nodes (4): _Emission, Harmony, _path(), _reckon_start()

### Community 170 - "song_page.py"
Cohesion: 0.10
Nodes (26): _block(), _card(), clock(), composer_facts(), _composer_name(), _copyable(), date_time(), describe_sampling() (+18 more)

### Community 172 - "positions.py"
Cohesion: 0.24
Nodes (8): bar_slots(), Group, Line, locate(), Slot, split_lines(), structure(), Structure

### Community 173 - "read_state"
Cohesion: 0.23
Nodes (6): _state_file(), change(), read_state(), SetupState, update(), write_state()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "UniverSR"
Cohesion: 0.11
Nodes (4): OriginalCFMPath, TorchDiffeqSolver, UniverSR, AmplitudeCompressedComplexSTFT

### Community 176 - "party_date"
Cohesion: 0.40
Nodes (3): entry(), party_date(), party_maker()

### Community 177 - "ke"
Cohesion: 0.08
Nodes (26): Bi(), bs(), ft(), go(), Hi(), ho, $i(), ii() (+18 more)

### Community 178 - "Fm"
Cohesion: 0.18
Nodes (8): A3, dM(), Fm(), c(), l(), o(), qb(), uM()

### Community 179 - "le"
Cohesion: 0.12
Nodes (27): Bn(), bo(), ct(), Di(), er(), Fn(), kl(), Ks() (+19 more)

### Community 181 - "ar"
Cohesion: 0.13
Nodes (18): Al(), ar(), Co(), Fo(), Fs(), gi(), ir(), Jn() (+10 more)

### Community 182 - "songs.py"
Cohesion: 0.32
Nodes (4): listing(), matches(), song_id(), song_row()

### Community 184 - "Any"
Cohesion: 0.24
Nodes (5): cover_choice_hints(), field_sources(), resolve_text_fields(), template_choice_hints(), typed_value()

### Community 186 - ".form"
Cohesion: 0.20
Nodes (3): choices(), default(), field_of()

### Community 187 - "mb"
Cohesion: 0.23
Nodes (6): mb(), d(), f(), h(), p(), v()

### Community 188 - "sb"
Cohesion: 0.33
Nodes (11): sb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 189 - "wb"
Cohesion: 0.29
Nodes (8): wb(), c(), f(), i(), l(), o(), r(), u()

### Community 190 - "qt"
Cohesion: 0.36
Nodes (10): cd(), l6(), Ll(), N6(), i(), l(), o(), Pl() (+2 more)

### Community 191 - "watch_runs"
Cohesion: 0.22
Nodes (7): _note_start(), _reset_peak_memory(), _watch_nodes(), load_models_gpu(), start_progress(), watch_runs(), get()

### Community 192 - "writer.py"
Cohesion: 0.28
Nodes (4): split_ref(), native_writers(), Route, route()

### Community 193 - "ne"
Cohesion: 0.08
Nodes (34): cl(), Do(), En(), Fi(), fl(), fs, Gn(), gr() (+26 more)

### Community 194 - "verify"
Cohesion: 0.33
Nodes (4): _overlaps(), _parse(), verify(), _windows()

### Community 196 - "downloads.py"
Cohesion: 0.29
Nodes (3): _sha256(), _whole(), occupied()

### Community 198 - ".create"
Cohesion: 0.09
Nodes (8): brief_fields(), length_seconds(), _line(), MakerError, _own_release(), number(), record_kind(), _release_folder_ok()

### Community 199 - "ZC"
Cohesion: 0.46
Nodes (8): ZC(), a(), e(), i(), n(), o(), r(), s()

### Community 201 - "YC"
Cohesion: 0.57
Nodes (7): YC(), c(), d(), f(), o(), u(), v()

### Community 203 - "without_places"
Cohesion: 0.40
Nodes (3): _event(), place_name(), without_places()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 210 - "lyric_layout.py"
Cohesion: 0.06
Nodes (34): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+26 more)

### Community 225 - "lb"
Cohesion: 1.00
Nodes (3): lb(), a(), n()

### Community 267 - "Cohere Transcribe 2 (vendored inference code)"
Cohesion: 0.50
Nodes (3): Cohere Transcribe 2 (vendored inference code), Deliberate changes, Files

## Knowledge Gaps
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `O5`, `a`, `as`, `n`, `eS`, `kf`, `cb`, `dS`, `.draw`, `yf`, `zs`, `Gf`, `vM`, `jx`, `Lm`, `mw`, `Fm`, `le`, `xc`, `ar`, `mb`, `sb`, `wb`, `qt`, `eC`, `T3`, `ZC`, `fs`, `YC`, `WM`, `c6`, `rs`, `ls`, `lb`, `pb`, `rT`, `os`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `$$` (e.g. with `Dy()` and `l5()`) actually correct?**
  _`$$` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002529705100006665 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `nodes/__init__.py`, `export.py`, `Score`, `song_api_v2.py`, `Any`, `lyrics_asr.py`, `sheet_music.py`, `core/creativity.py`, `nodes/brief.py`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `host.py`, `rules_for`, `variables.py`, `Library`, `system_report`, `evaluate.py`, `AsrCache`, `setup.py`, `models.py`, `read_state`, `continuation.py`, `ModeLibrary`, `routes.py`, `write_stem_midi`, `writer.py`, `client.py`, `PlenioConfig`, `catalog.py`, `release.py`, `numpy`, `re`, `audio/stems.py`, `guarded`, `TemplateLibrary`, `json`, `typing`, `core/brief_list.py`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `O5` be split into smaller, more focused modules?**
  _Cohesion score 0.02560033851687295 - nodes in this community are weakly interconnected._
- **Why does `PartySongs` connect `PartySongs` to `.view`, `.create`, `._save`, `TemplateLibrary`, `json`, `make_handler`, `__main__.py`, `.form`, `Any`, `Library`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._