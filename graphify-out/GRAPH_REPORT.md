# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 253 files · ~434,598 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .webmanifest 1)

## Summary
- 9238 nodes · 23763 edges · 256 communities (183 shown, 73 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1307 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `84d79a12`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- make-CKaSQJ5X.js
- n
- g
- typing
- export.py
- Mt
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- edit.py
- Note
- Series
- native.py
- math
- song_api_v1.py
- song_api.py
- .draw
- us
- processing_cohere_asr_v2.py
- writing.py
- make_handler
- Trouble
- StudioLauncher
- bars.py
- lines.py
- ys
- Gf
- midi.py
- evaluate.py
- Choice
- workflow_prompt.py
- Fs
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- DownloadManager
- setup.py
- re
- se
- models.py
- yf
- bs_roformer.py
- core/heard_check.py
- continuation.py
- mw
- as
- _ids
- apply.py
- alignment.py
- ne
- PlenioUserError
- subtitles.py
- __main__.py
- rs
- require
- os
- musicxml_import.py
- library.py
- unet.py
- Library
- ace_plan.py
- client.py
- PlayerRemote
- GuestHub
- from_abc
- _needs
- numpy
- PlenioConfig
- blocks.py
- library.py
- workers/asr.py
- universr/_compat.py
- time_sung
- core/composer.py
- ace_music_flash.py
- plan.py
- gemma.py
- Tensor
- zc
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- release.py
- .__init__
- audio/hq.py
- UniverSREngine
- fr
- CohereAsrV2Processor
- nodes/stems.py
- Any
- processing_qwen3_asr.py
- .execute
- StepClock
- ._align_row
- model
- other.py
- pitch.py
- core/access.py
- ls
- modeling_cohere_asr_v2.py
- mix
- refine
- search.py
- mb
- studio_launcher.py
- qi
- song_api_doc_v2.py
- NetworkAccess
- Measured
- TemplateLibrary
- json
- effects.py
- msst.py
- Lm
- core/brief_list.py
- CohereAsrV2DecoderConfig
- yue2.py
- read_plan
- check
- CohereAsrV2EncoderConfig
- spectral_ops.py
- CohereAsrV2Config
- writing_rules
- VideoJobs
- Job
- yue2_abc_tools.py
- Qwen3ASRConfig
- zS
- serve_guests
- collections_abc
- bar_match.py
- wb
- sheet_music.py
- PartySongs
- minimax.py
- vM
- scoremap.py
- player_api.py
- reask.py
- s
- TokenStore
- zo
- rules_for
- load
- variables.py
- SongBrief
- Library
- Qwen3ASRFeatureExtractor
- problem_report.py
- state.py
- alike
- romanize.py
- _line
- Fm
- bf
- Xs
- syllables.py
- visuals.py
- attend.py
- .forward
- .execute
- Harmony
- path.py
- _Handler
- song_page.py
- request_for
- T3
- sb
- wrap_at
- UniverSR
- party_date
- workflow_for_record
- best_python
- ModeLibrary
- .request_of
- songs.py
- .__init__
- eC
- CohereAsrFeatureExtractor
- .full
- ZC
- _md5
- Tokenizer
- page_for
- fl
- llm/__init__.py
- YC
- po
- ._form_from_studio
- downloads.py
- WM
- MakerError
- _fix_timestamps
- c6
- node_info
- _editor
- _file
- template_changes
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- _read_taken
- lyric_layout.py
- README.md
- token_of
- lb
- Input
- pb
- Plan
- Cohere Transcribe 2 (vendored inference code)

## God Nodes (most connected - your core abstractions)
1. `$$` - 1429 edges
2. `PlenioUserError` - 205 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 93 edges
7. `make_handler()` - 88 edges
8. `PartySongs` - 79 edges
9. `Report` - 79 edges
10. `a()` - 74 edges

## Surprising Connections (you probably didn't know these)
- `test_song_post()` --uses--> `SongApiError`  [INFERRED]
  comfy/setup.py → core/song_api.py
- `_without_places()` --calls--> `clean_text()`  [INFERRED]
  comfy/song_api_v1.py → core/problem_report.py
- `_progress()` --indirect_call--> `nodes()`  [INFERRED]
  comfy/song_api_v1.py → core/problem_report.py
- `_progress()` --indirect_call--> `value()`  [INFERRED]
  comfy/song_api_v1.py → core/variables.py
- `job_bars()` --indirect_call--> `record_bars()`  [INFERRED]
  comfy/song_api_v1.py → core/bars.py

## Import Cycles
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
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

## Communities (256 total, 73 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (769): $$, _1, _2, $4, $6, $9, A2, A4 (+761 more)

### Community 1 - "make-CKaSQJ5X.js"
Cohesion: 0.01
Nodes (164): _a, aa, ac, af, al, Ar, au, ba (+156 more)

### Community 2 - "n"
Cohesion: 0.02
Nodes (147): $5(), $7(), a(), A1(), ad(), an, b2(), B5() (+139 more)

### Community 3 - "g"
Cohesion: 0.08
Nodes (125): ka(), Nn(), Ot(), pl(), Po(), qs(), _s(), xa() (+117 more)

### Community 4 - "typing"
Cohesion: 0.02
Nodes (77): PlenioAceRender, PlenioAceScore, PlenioApplyArrangement, PlenioComposeArrangement, PlenioAudioModelLoader, PlenioBestTake, arrangement_line(), check_arrangement() (+69 more)

### Community 5 - "export.py"
Cohesion: 0.06
Nodes (29): metadata_disabled(), run_started(), language_code(), asr_language(), brief_variables(), chosen_models(), loaded_file(), made_facts() (+21 more)

### Community 6 - "Mt"
Cohesion: 0.05
Nodes (62): $3(), a2(), a5(), Ah(), ao(), bs(), bt(), c2() (+54 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (79): _apply_shifts(), _key_at(), _split_at(), PlenioValidationError, ChordSymbol, KeyChange, new_score(), Score (+71 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.04
Nodes (65): comfyui_version(), output_directory(), server_port(), is_here(), template_workflows(), _approve(), create_job(), _create_job() (+57 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (90): ace_compose(), _ace_music_flash_model(), _ace_sampling(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states() (+82 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.06
Nodes (25): Progress, raise_if_interrupted(), asr_cache(), installed(), _installed_fallback(), model_folder(), revision(), _run() (+17 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (72): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+64 more)

### Community 12 - "Note"
Cohesion: 0.03
Nodes (96): _apply_chords(), _apply_line(), _fit_line(), clean(), _modulations(), _pivots(), _prepare_lifts(), fits() (+88 more)

### Community 14 - "native.py"
Cohesion: 0.05
Nodes (43): check(), prepare_for_brief(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections() (+35 more)

### Community 15 - "math"
Cohesion: 0.08
Nodes (28): compress(), limit(), master(), soft_knee_reduction_db(), apply(), _block_powers(), integrated_from_blocks(), _interpolation_filter() (+20 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (64): input_directory(), interrupt(), prompt_server(), tls_enabled(), admit(), _body(), briefs(), cancel_prompt() (+56 more)

### Community 17 - "song_api.py"
Cohesion: 0.05
Nodes (52): api_templates(), as_in_v1(), brief_node(), brief_values(), _choices(), _coerce(), wrong(), _documents() (+44 more)

### Community 18 - ".draw"
Cohesion: 0.04
Nodes (40): wa(), _7, a3(), a7(), ah, AT(), br(), d$() (+32 more)

### Community 19 - "us"
Cohesion: 0.05
Nodes (49): Ab(), bh(), ci(), Dn(), E2(), Eb(), eS(), a() (+41 more)

### Community 20 - "processing_cohere_asr_v2.py"
Cohesion: 0.06
Nodes (13): make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_prompt_input(), model(), processor(), register(), request(), _is_chinese_or_japanese_char() (+5 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (34): writer_lines(), EngineInfo, melody_register(), tags_only(), artwork_rule(), _blocks(), compose(), _compose_cover() (+26 more)

### Community 22 - "make_handler"
Cohesion: 0.14
Nodes (41): session_cookie(), ratings_of(), error(), from_this_computer(), make_handler(), _binary_from_this_page(), _body(), do_DELETE() (+33 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.09
Nodes (6): load(), installed_root(), is_comfyui(), parse_args(), StudioLauncher, StudioLaunchError

### Community 25 - "bars.py"
Cohesion: 0.11
Nodes (18): _beat_chroma(), believable(), find_bars(), _finite(), _first_sure_measure(), _load_mono(), _match(), measure() (+10 more)

### Community 26 - "lines.py"
Cohesion: 0.08
Nodes (27): arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes(), countermelody() (+19 more)

### Community 27 - "ys"
Cohesion: 0.04
Nodes (44): Bb(), a(), e(), n(), t(), bl(), cd(), dd() (+36 more)

### Community 28 - "Gf"
Cohesion: 0.05
Nodes (42): $b(), f(), u(), cs(), d6(), Db(), i(), l() (+34 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (41): score_midi_export(), _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide() (+33 more)

### Community 30 - "evaluate.py"
Cohesion: 0.07
Nodes (15): effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), SheetEvaluation, approval_matches(), DocStatus, needs_upstream() (+7 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (24): move(), Converter, decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control() (+16 more)

### Community 33 - "Fs"
Cohesion: 0.07
Nodes (49): An(), Fs(), c(), d(), E(), f(), h(), i() (+41 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (27): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+19 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.09
Nodes (11): enabled(), has(), how_to_run_files(), find_runtimes(), _free_port(), is_shim(), _Kept, LocalServer (+3 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (23): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+15 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (31): summary(), by_file(), Inventory, ModelFile, readiness(), size_text(), take_inventory(), template_names() (+23 more)

### Community 40 - "setup.py"
Cohesion: 0.03
Nodes (87): active_vram_gib(), current_prompt_id(), is_interrupted(), locate_model(), _components(), _files(), PlenioModelChoice, _value() (+79 more)

### Community 41 - "re"
Cohesion: 0.06
Nodes (34): native_fallback(), _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit (+26 more)

### Community 42 - "se"
Cohesion: 0.07
Nodes (43): an(), Bn(), bo(), bt(), Co(), ct(), De(), Di() (+35 more)

### Community 43 - "models.py"
Cohesion: 0.08
Nodes (31): _problem(), _ace_music_flash_checkpoint(), file_problem(), flat(), _flux2_klein(), _flux2_vae(), _gemma4(), _key() (+23 more)

### Community 44 - "yf"
Cohesion: 0.07
Nodes (10): gf, ly(), ok(), pf(), uy, w6, W6(), x6() (+2 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (15): Attend, Attention, BandSplit, BSRoformer, default(), exists(), FeedForward, l2norm() (+7 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.06
Nodes (22): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not(), _cased(), _changed() (+14 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "mw"
Cohesion: 0.06
Nodes (6): Dw(), G2, mw, ty, vw(), Za()

### Community 49 - "as"
Cohesion: 0.07
Nodes (32): as(), a(), b(), E(), l(), m(), n(), p() (+24 more)

### Community 51 - "apply.py"
Cohesion: 0.08
Nodes (23): _closeness(), _failed(), _markdown(), _reask_round(), _adapt_melody(), adapts_melody(), arrange(), fallback() (+15 more)

### Community 52 - "alignment.py"
Cohesion: 0.07
Nodes (22): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+14 more)

### Community 53 - "ne"
Cohesion: 0.07
Nodes (37): Bi(), bs(), ce(), Do(), En(), Fi(), ft(), Hi() (+29 more)

### Community 54 - "PlenioUserError"
Cohesion: 0.03
Nodes (61): asr_notes(), _match_inputs(), asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), error_response() (+53 more)

### Community 55 - "subtitles.py"
Cohesion: 0.06
Nodes (31): _cuts(), _expected(), _finish(), _first_start(), fit_warp(), _heard_starts(), heard_words(), HeardTiming (+23 more)

### Community 56 - "__main__.py"
Cohesion: 0.10
Nodes (13): main(), read_songs(), say(), stop(), measured_for(), comfyui_at(), find_comfyui(), _guarded() (+5 more)

### Community 57 - "rs"
Cohesion: 0.05
Nodes (40): $8(), a4(), ai(), B1(), Cl(), e7(), E8(), Ei() (+32 more)

### Community 58 - "require"
Cohesion: 0.14
Nodes (16): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+8 more)

### Community 59 - "os"
Cohesion: 0.06
Nodes (32): ak(), by(), D1(), d8(), f8(), ik(), Il(), Ir() (+24 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (29): words_of(), Element, _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed (+21 more)

### Community 61 - "library.py"
Cohesion: 0.07
Nodes (25): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+17 more)

### Community 62 - "unet.py"
Cohesion: 0.13
Nodes (4): EulerSolver, ODE, Solver, VectorFieldODE

### Community 63 - "Library"
Cohesion: 0.08
Nodes (3): _appeared(), Library, read()

### Community 64 - "ace_plan.py"
Cohesion: 0.09
Nodes (21): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+13 more)

### Community 65 - "client.py"
Cohesion: 0.12
Nodes (18): _answer_from_dict(), _answer_to_dict(), AnswerCache, Answer, chat(), run(), _checked(), cut_off_error() (+10 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.07
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "from_abc"
Cohesion: 0.04
Nodes (41): _check(), _crosses(), _cut_at(), _melody(), _same(), split_long_rests(), split_long_sections(), from_abc() (+33 more)

### Community 70 - "numpy"
Cohesion: 0.13
Nodes (16): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+8 more)

### Community 71 - "PlenioConfig"
Cohesion: 0.06
Nodes (31): comfy_loads_gemma4_12b(), free_memory(), answer_cache(), auto_writer(), _capital(), discovery(), gemma_choice(), load_config() (+23 more)

### Community 72 - "blocks.py"
Cohesion: 0.11
Nodes (27): Block, _block_for(), _brief_output(), brief_outputs(), _composers(), current_blocks(), _fed_loaders(), follows_creativity() (+19 more)

### Community 73 - "library.py"
Cohesion: 0.09
Nodes (17): numbered_title_in(), distinguish_titles(), _estimated_lines(), _line_from_cues(), _lines_again(), other_detail(), owned_files(), parse_srt() (+9 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.08
Nodes (29): heard_language(), _add_cuda_dll_folders(), _answer(), _cohere(), _cohere_on(), handle(), heard_pieces(), _joined() (+21 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "time_sung"
Cohesion: 0.16
Nodes (7): join_words(), normalize(), split_cjk(), SungLyrics, time_sung(), split(), text_of()

### Community 77 - "core/composer.py"
Cohesion: 0.08
Nodes (14): _output(), PlenioAbcComposer, PlenioComposerChoice, caption(), choice(), engines_used(), fallback_note(), for_yue2() (+6 more)

### Community 78 - "ace_music_flash.py"
Cohesion: 0.09
Nodes (16): Budget, budget(), capabilities(), _cut_section(), describe_budget(), enforce_style(), is_instrumental(), lyric_block() (+8 more)

### Community 79 - "plan.py"
Cohesion: 0.11
Nodes (17): chord_at(), closeness_text(), _fit_text(), for_score(), melody_of(), melody_voice(), _name(), _narrow() (+9 more)

### Community 80 - "gemma.py"
Cohesion: 0.08
Nodes (21): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+13 more)

### Community 81 - "Tensor"
Cohesion: 0.07
Nodes (9): CohereAsrV2AlignmentLogits, CohereAsrV2Decoder, CohereAsrV2Encoder, CohereAsrV2EncoderModelOutput, CohereAsrV2ForConditionalGeneration, CohereAsrV2PreTrainedModel, eager_attention_forward(), repeat_kv() (+1 more)

### Community 82 - "zc"
Cohesion: 0.13
Nodes (35): $a(), be(), Ca(), cf, D(), df, Ei(), El() (+27 more)

### Community 83 - ".forward"
Cohesion: 0.13
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRModelOutputWithPast, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "align.py"
Cohesion: 0.15
Nodes (11): _audio_chroma(), chroma_of(), estimate(), _match(), matches(), _path(), path_through(), samples_of() (+3 more)

### Community 86 - "vocals.py"
Cohesion: 0.09
Nodes (11): _reading(), _single(), merge_intervals(), timeline_from_dict(), TimelineBar, CheckResult, ending(), Ending (+3 more)

### Community 87 - "catalog.py"
Cohesion: 0.08
Nodes (26): app_stores(), as_json(), describe(), discover(), Discovery, _file_in(), gguf_architecture(), gguf_metadata() (+18 more)

### Community 88 - "release.py"
Cohesion: 0.07
Nodes (29): atomic_write_bytes(), _comment_frame(), embed_cover(), embed_project(), file_facts(), _flac_blocks(), _flac_from_blocks(), _flac_with_picture() (+21 more)

### Community 89 - ".__init__"
Cohesion: 0.05
Nodes (13): Block, BlockWithEmbedding, ConditionalVectorFieldModel, ConditioningEncoder2D, ConvNeXtUNetCond, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding (+5 more)

### Community 90 - "audio/hq.py"
Cohesion: 0.10
Nodes (27): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+19 more)

### Community 91 - "UniverSREngine"
Cohesion: 0.09
Nodes (5): _config_for(), _free_gpu_memory(), load(), _require_torch(), UniverSREngine

### Community 92 - "fr"
Cohesion: 0.09
Nodes (33): ai(), ci(), dr(), fr(), gl(), Gs(), Gt(), hl() (+25 more)

### Community 94 - "nodes/stems.py"
Cohesion: 0.07
Nodes (16): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, _attacks() (+8 more)

### Community 95 - "Any"
Cohesion: 0.12
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "processing_qwen3_asr.py"
Cohesion: 0.06
Nodes (15): is_nagisa_available(), make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes, Files (+7 more)

### Community 97 - ".execute"
Cohesion: 0.11
Nodes (11): require(), audio_items(), make_audio(), _choice(), _db(), _finish(), detail(), detail() (+3 more)

### Community 99 - "._align_row"
Cohesion: 0.11
Nodes (5): forced_align(), merge_tokens(), TokenSpan, _place_word_boundaries(), _unaligned_words()

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.11
Nodes (13): embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned(), probe() (+5 more)

### Community 102 - "pitch.py"
Cohesion: 0.11
Nodes (12): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k() (+4 more)

### Community 103 - "core/access.py"
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "ls"
Cohesion: 0.10
Nodes (31): Ar(), aw(), ed(), ew(), j4(), k4(), ls(), a() (+23 more)

### Community 105 - "modeling_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (6): CohereAsrV2GenerateOutput, get_max_seqlen(), eager_attention_forward(), get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), repeat_kv()

### Community 106 - "mix"
Cohesion: 0.10
Nodes (12): compressor_for(), _flag(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix(), Separator (+4 more)

### Community 107 - "refine"
Cohesion: 0.11
Nodes (9): ConditionedEngine, crossover(), Engine, _fade(), filter_zero_delay(), lowpass_kernel(), measure_bandwidth(), refine() (+1 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "mb"
Cohesion: 0.09
Nodes (21): Bd(), Bx(), Dx(), Fx(), Gx(), hb(), Hx(), jx() (+13 more)

### Community 110 - "studio_launcher.py"
Cohesion: 0.13
Nodes (10): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+2 more)

### Community 111 - "qi"
Cohesion: 0.12
Nodes (12): ao(), Ao, Dn(), Eo(), Ji(), li(), qi, Qi() (+4 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.18
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 114 - "Measured"
Cohesion: 0.14
Nodes (5): can_hear(), decode(), Measured, work(), work()

### Community 115 - "TemplateLibrary"
Cohesion: 0.21
Nodes (5): parse_template(), render_template(), Template, TemplateLibrary, template_fields()

### Community 116 - "json"
Cohesion: 0.02
Nodes (51): explorer(), show_folder(), exe(), find_programs(), start(), _scale_from_config(), bar_sources(), new_id() (+43 more)

### Community 117 - "effects.py"
Cohesion: 0.19
Nodes (12): _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or(), _optional_number() (+4 more)

### Community 118 - "msst.py"
Cohesion: 0.04
Nodes (30): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), comfy_entrypoint() (+22 more)

### Community 119 - "Lm"
Cohesion: 0.13
Nodes (14): Am(), a(), n(), r(), s(), Bm(), Hu(), Lm (+6 more)

### Community 120 - "core/brief_list.py"
Cohesion: 0.14
Nodes (8): _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked, read_list()

### Community 121 - "CohereAsrV2DecoderConfig"
Cohesion: 0.09
Nodes (8): CohereAsrV2DecoderConfig, apply_rotary_pos_emb(), CohereAsrV2Attention, CohereAsrV2CrossAttention, CohereAsrV2DecoderLayer, CohereAsrV2DecoderMLP, CohereAsrV2RMSNorm, rotate_half()

### Community 122 - "yue2.py"
Cohesion: 0.07
Nodes (39): error(), Finding, has_errors(), info(), summarize(), warning(), check_budget(), check_lyrics() (+31 more)

### Community 123 - "read_plan"
Cohesion: 0.11
Nodes (10): _balanced(), _int(), _json_object(), _motif(), normalize_chord(), _one_motif(), PlanError, read_plan() (+2 more)

### Community 124 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 125 - "CohereAsrV2EncoderConfig"
Cohesion: 0.07
Nodes (11): CohereAsrV2AlignmentHeadConfig, CohereAsrV2EncoderConfig, CohereAsrV2EncoderAttention, CohereAsrV2EncoderBlock, CohereAsrV2EncoderConvolutionModule, CohereAsrV2EncoderFeedForward, CohereAsrV2EncoderRotaryEmbedding, CohereAsrV2EncoderSubsamplingConv2D (+3 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "CohereAsrV2Config"
Cohesion: 0.09
Nodes (7): CohereAsrV2Config, CohereAsrV2AlignmentHead, CohereAsrV2AlignmentHeadProjector, CohereAsrV2EncoderCTCHead, CohereAsrV2Model, CohereAsrV2MultiModalProjector, CohereAsrV2RotaryEmbedding

### Community 128 - "writing_rules"
Cohesion: 0.10
Nodes (10): Budget, capabilities(), describe_budget(), lyric_lines(), section_plan(), sparse_sections(), writing_rules(), sparse_form() (+2 more)

### Community 129 - "VideoJobs"
Cohesion: 0.08
Nodes (12): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+4 more)

### Community 130 - "Job"
Cohesion: 0.15
Nodes (3): Job, JobStore, _replace()

### Community 131 - "yue2_abc_tools.py"
Cohesion: 0.19
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 132 - "Qwen3ASRConfig"
Cohesion: 0.08
Nodes (8): Qwen3ASRConfig, Qwen3ASREncoderConfig, register(), Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASREncoder, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 133 - "zS"
Cohesion: 0.17
Nodes (17): zS(), a(), b(), c(), d(), E(), f(), h() (+9 more)

### Community 134 - "serve_guests"
Cohesion: 0.28
Nodes (17): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+9 more)

### Community 135 - "collections_abc"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "bar_match.py"
Cohesion: 0.26
Nodes (5): bar_prints(), has_evidence(), match_bars(), _score(), _voice_print()

### Community 137 - "wb"
Cohesion: 0.16
Nodes (17): Ss(), a(), e(), i(), n(), o(), r(), s() (+9 more)

### Community 138 - "sheet_music.py"
Cohesion: 0.15
Nodes (5): hand_placed(), Job, Jobs, _spans(), _workflow_node()

### Community 140 - "minimax.py"
Cohesion: 0.08
Nodes (15): Budget, budget(), capabilities(), caption_sections(), describe_budget(), enforce_style(), estimate_tokens(), instrumental_sections() (+7 more)

### Community 141 - "vM"
Cohesion: 0.20
Nodes (18): gM(), i(), l(), o(), hM(), Rr(), vM(), a() (+10 more)

### Community 142 - "scoremap.py"
Cohesion: 0.18
Nodes (7): cached_map(), _choice(), _line(), NoteOnsets, _on_the_notes(), score_map(), _shift()

### Community 143 - "player_api.py"
Cohesion: 0.19
Nodes (16): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+8 more)

### Community 144 - "reask.py"
Cohesion: 0.18
Nodes (9): schema(), _bar_count(), better(), _example(), Flag, flags(), Reask, repairs() (+1 more)

### Community 145 - "s"
Cohesion: 0.14
Nodes (18): Al(), ar(), cl(), $f(), Fo(), Fs(), gi(), ir() (+10 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "zo"
Cohesion: 0.14
Nodes (16): er(), Ks(), ln, mn(), nr(), qr(), uo, Vn() (+8 more)

### Community 148 - "rules_for"
Cohesion: 0.22
Nodes (5): budget_check(), _engine_name(), _estimated_lyrics(), harmony_text(), rules_for()

### Community 149 - "load"
Cohesion: 0.12
Nodes (7): Folder, forget(), list_dirs(), load(), places(), validate(), make_library()

### Community 150 - "variables.py"
Cohesion: 0.15
Nodes (16): expand_tags(), unknown_variables(), expand_pattern(), expand(), render(), value(), _Group, _has_var() (+8 more)

### Community 151 - "SongBrief"
Cohesion: 0.11
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 152 - "Library"
Cohesion: 0.15
Nodes (5): Compressor, Target, Library, load(), _named()

### Community 153 - "Qwen3ASRFeatureExtractor"
Cohesion: 0.13
Nodes (3): Qwen3ASRFeatureExtractor, models(), processor()

### Community 154 - "problem_report.py"
Cohesion: 0.05
Nodes (16): _first(), PlenioMatchSongForm, _unchecked(), PlenioSystemCheck, _public(), clean_text(), _cleaned(), _emptied() (+8 more)

### Community 155 - "state.py"
Cohesion: 0.08
Nodes (8): _arrangement_findings(), _cover_findings(), _follow_series(), _fingerprint(), canonical_json(), sha256_json(), _check_kind(), parse_sheet_state()

### Community 156 - "alike"
Cohesion: 0.13
Nodes (7): alike(), sound(), fold(), _likeness(), match_words(), _matched(), pair_words()

### Community 157 - "romanize.py"
Cohesion: 0.18
Nodes (4): _devanagari(), in_lyrics_script(), romanize(), script()

### Community 158 - "_line"
Cohesion: 0.18
Nodes (6): _complement(), _line(), _raw_line(), bars_of(), rests_of(), step_units()

### Community 159 - "Fm"
Cohesion: 0.18
Nodes (8): A3, dM(), Fm(), c(), l(), o(), qb(), uM()

### Community 160 - "bf"
Cohesion: 0.18
Nodes (11): _9(), bf(), C9(), M9(), ob(), e(), t(), S9() (+3 more)

### Community 161 - "Xs"
Cohesion: 0.23
Nodes (9): Fr(), kS(), Xs(), E(), k(), M(), P(), q() (+1 more)

### Community 162 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 163 - "visuals.py"
Cohesion: 0.21
Nodes (4): file_name(), list_presets(), prepare_folder(), save_copy()

### Community 164 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 166 - ".execute"
Cohesion: 0.24
Nodes (4): asr_language(), _new_lyrics_hint(), confidence(), prefer_stem()

### Community 167 - "Harmony"
Cohesion: 0.16
Nodes (4): _Emission, Harmony, _path(), _reckon_start()

### Community 170 - "song_page.py"
Cohesion: 0.11
Nodes (26): _block(), _card(), clock(), composer_facts(), _composer_name(), _copyable(), date_time(), describe_creativity() (+18 more)

### Community 171 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 172 - "T3"
Cohesion: 0.18
Nodes (3): S5(), T3, V5()

### Community 173 - "sb"
Cohesion: 0.33
Nodes (11): sb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "UniverSR"
Cohesion: 0.10
Nodes (5): OriginalCFMPath, CFGVectorFieldODE, TorchDiffeqSolver, UniverSR, AmplitudeCompressedComplexSTFT

### Community 176 - "party_date"
Cohesion: 0.40
Nodes (3): entry(), party_date(), party_maker()

### Community 178 - "workflow_for_record"
Cohesion: 0.22
Nodes (5): workflow_for_record(), scrub(), prompt_for_record(), redact(), secret_inputs()

### Community 179 - "best_python"
Cohesion: 0.28
Nodes (4): best_python(), console_encoding(), _has_needed(), tell_python()

### Community 180 - "ModeLibrary"
Cohesion: 0.15
Nodes (5): canonical_name(), CreativeMode, ModeLibrary, parse_mode(), _range()

### Community 182 - "songs.py"
Cohesion: 0.32
Nodes (4): listing(), matches(), song_id(), song_row()

### Community 186 - ".full"
Cohesion: 0.11
Nodes (3): brief_fields(), length_seconds(), record_kind()

### Community 187 - "ZC"
Cohesion: 0.46
Nodes (8): ZC(), a(), e(), i(), n(), o(), r(), s()

### Community 188 - "_md5"
Cohesion: 0.29
Nodes (3): _md5(), _output_place(), audio_md5()

### Community 191 - "fl"
Cohesion: 0.29
Nodes (7): fl(), fs, Gn(), gr(), In(), No(), ul()

### Community 192 - "llm/__init__.py"
Cohesion: 0.12
Nodes (10): model_identity(), request_key(), known_servers(), _ollama_url(), split_ref(), HttpError, memory_estimate(), native_writers() (+2 more)

### Community 193 - "YC"
Cohesion: 0.57
Nodes (7): YC(), c(), d(), f(), o(), u(), v()

### Community 195 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 196 - "downloads.py"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 198 - "MakerError"
Cohesion: 0.12
Nodes (4): _line(), MakerError, number(), _release_folder_ok()

### Community 203 - "_file"
Cohesion: 0.18
Nodes (10): gzipped_file(), _api_events(), end_headers(), _event(), _file(), _send(), send_response(), _unchanged() (+2 more)

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 209 - "_read_taken"
Cohesion: 0.40
Nodes (3): _read_taken(), taken_titles(), release_titles()

### Community 210 - "lyric_layout.py"
Cohesion: 0.04
Nodes (48): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+40 more)

### Community 225 - "lb"
Cohesion: 1.00
Nodes (3): lb(), a(), n()

### Community 267 - "Cohere Transcribe 2 (vendored inference code)"
Cohesion: 0.50
Nodes (3): Cohere Transcribe 2 (vendored inference code), Deliberate changes, Files

## Knowledge Gaps
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `n`, `g`, `zS`, `Mt`, `wb`, `vM`, `s`, `.draw`, `us`, `zo`, `ys`, `Gf`, `Fm`, `bf`, `Fs`, `Xs`, `yf`, `T3`, `sb`, `mw`, `as`, `eC`, `rs`, `os`, `ZC`, `YC`, `WM`, `c6`, `zc`, `fr`, `lb`, `ls`, `mb`, `Lm`, `pb`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `$$` (e.g. with `Dy()` and `l5()`) actually correct?**
  _`$$` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.0025201491639600627 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `export.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `sheet_music.py`, `math`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `rules_for`, `variables.py`, `Library`, `state.py`, `.execute`, `setup.py`, `models.py`, `continuation.py`, `_ids`, `ModeLibrary`, `require`, `llm/__init__.py`, `client.py`, `PlenioConfig`, `library.py`, `gemma.py`, `catalog.py`, `release.py`, `audio/hq.py`, `nodes/stems.py`, `.execute`, `mix`, `refine`, `TemplateLibrary`, `json`, `effects.py`, `msst.py`, `core/brief_list.py`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `make-CKaSQJ5X.js` be split into smaller, more focused modules?**
  _Cohesion score 0.011487037850731279 - nodes in this community are weakly interconnected._
- **Why does `GuestHub` connect `GuestHub` to `serve_guests`, `json`, `make_handler`, `__main__.py`, `Library`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._