# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 253 files · ~434,864 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .webmanifest 1)

## Summary
- 9242 nodes · 23780 edges · 261 communities (190 shown, 71 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1307 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `abd094e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- make-CKaSQJ5X.js
- O5
- g
- typing
- export.py
- nodes/brief.py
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
- gemma.py
- workflow_prompt.py
- Fs
- canonical.py
- Accounts
- generate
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
- core/presets.py
- harmony.py
- alignment.py
- ne
- routes.py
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
- core/song_form.py
- CoverBrief
- numpy
- PlenioConfig
- blocks.py
- preparation.py
- workers/asr.py
- universr/_compat.py
- SungLyrics
- PlenioUserError
- ace_music_flash.py
- apply.py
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
- mf
- .on_load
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
- apply
- qi
- song_api_doc_v2.py
- network.py
- .execute
- .execute
- json
- effects.py
- msst.py
- Lm
- core/brief_list.py
- CohereAsrV2DecoderConfig
- yue2.py
- ty
- check
- CohereAsrV2EncoderConfig
- spectral_ops.py
- CohereAsrV2Config
- writing_rules
- VideoJobs
- Job
- yue2_abc_tools.py
- qwen3_asr/__init__.py
- zS
- serve_guests
- collections_abc
- bar_match.py
- wb
- sheet_music.py
- PartySongs
- Tokenizer
- vM
- scoremap.py
- player_api.py
- audio_models.py
- s
- TokenStore
- zo
- PlenioError
- load
- variables.py
- SongBrief
- Library
- .execute
- problem_report.py
- hashing.py
- _likeness
- romanize.py
- _id3v24_frame_to_v23
- Fm
- bf
- review.py
- syllables.py
- visuals.py
- config.py
- _unchecked
- template_workflows
- cache.py
- path.py
- _Handler
- song_page.py
- request_for
- setup_plan.py
- sb
- wrap_at
- nodes/loras.py
- .listen
- workflow_for_record
- tb
- ModeLibrary
- maker.py
- songs.py
- .__init__
- eC
- CohereAsrFeatureExtractor
- .full
- ZC
- _md5
- Ss
- comfy/loras.py
- fl
- llm/__init__.py
- YC
- po
- ._form_from_studio
- hub.py
- WM
- shipped_blocks
- core/composer.py
- c6
- _place
- seed.py
- error_response
- .add
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- torch_device
- musicxml.py
- README.md
- gguf_metadata
- lb
- nodes/hq.py
- pb
- _self_url
- modelplan.py
- known_servers
- fit_warp
- filename_for
- filename_for
- Cohere Transcribe 2 (vendored inference code)

## God Nodes (most connected - your core abstractions)
1. `$$` - 1429 edges
2. `PlenioUserError` - 206 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 93 edges
7. `make_handler()` - 88 edges
8. `PartySongs` - 79 edges
9. `Report` - 79 edges
10. `a()` - 74 edges

## Surprising Connections (you probably didn't know these)
- `_files()` --uses--> `Component`  [INFERRED]
  comfy/nodes/model_choice.py → core/models.py
- `_components()` --uses--> `Component`  [INFERRED]
  comfy/nodes/model_choice.py → core/models.py
- `model_catalogue()` --uses--> `ModelFile`  [INFERRED]
  comfy/shared.py → core/models.py
- `installed()` --uses--> `AsrEngine`  [INFERRED]
  comfy/lyrics_asr.py → core/asr.py
- `PlenioLocalLLM` --uses--> `PlenioCancelledError`  [INFERRED]
  comfy/nodes/local_llm.py → core/errors.py

## Import Cycles
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 3-file cycle: `comfy/routes.py -> comfy/song_api_v1.py -> comfy/setup.py -> comfy/routes.py`
- 3-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/shared.py -> comfy/llm.py`
- 3-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 3-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/plan.py -> core/arrangement/__init__.py`
- 3-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/plan.py -> core/arrangement/__init__.py`
- 3-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/native.py -> core/score/__init__.py`
- 4-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/routes.py -> comfy/shared.py -> comfy/llm.py`
- 4-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/song_api_v1.py -> comfy/shared.py -> comfy/llm.py`
- 4-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/apply.py -> core/arrangement/plan.py -> core/arrangement/__init__.py`
- 4-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/score/operations.py -> core/score/note_repair.py -> core/arrangement/__init__.py`
- 5-file cycle: `comfy/llm.py -> comfy/setup.py -> comfy/routes.py -> comfy/song_api_v1.py -> comfy/shared.py -> comfy/llm.py`
- 5-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/apply.py -> core/score/operations.py -> core/score/note_repair.py -> core/arrangement/__init__.py`

## Communities (261 total, 71 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (771): $$, _1, _2, $4, $6, $9, A2, A4 (+763 more)

### Community 1 - "make-CKaSQJ5X.js"
Cohesion: 0.01
Nodes (164): _a, aa, ac, af, al, Ar, au, ba (+156 more)

### Community 2 - "O5"
Cohesion: 0.02
Nodes (133): $3(), $5(), a2(), a5(), Ah(), an, ao(), b2() (+125 more)

### Community 3 - "g"
Cohesion: 0.08
Nodes (131): ka(), Nn(), Ot(), pl(), Po(), qs(), _s(), xa() (+123 more)

### Community 4 - "typing"
Cohesion: 0.04
Nodes (27): PlenioAudioModelLoader, PlenioEngine, _match_inputs(), PlenioEQ, PlenioApplyHeardCheck, PlenioComposeHeardCheck, PlenioLocalLLM, PlenioLoudness (+19 more)

### Community 5 - "export.py"
Cohesion: 0.05
Nodes (26): metadata_disabled(), run_started(), asr_language(), brief_variables(), chosen_models(), loaded_file(), made_facts(), _metadata() (+18 more)

### Community 6 - "nodes/brief.py"
Cohesion: 0.06
Nodes (27): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+19 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (77): _apply_shifts(), _key_at(), PlenioValidationError, ChordSymbol, KeyChange, Score, Section, _label() (+69 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (54): comfyui_version(), output_directory(), server_port(), _approve(), create_job(), _create_job(), _editor(), wrapped() (+46 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (71): ace_compose(), _ace_music_flash_model(), _ace_sampling(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states() (+63 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.05
Nodes (34): raise_if_interrupted(), asr_cache(), asr_notes(), _installed_fallback(), language_code(), revision(), _run(), run_asr() (+26 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (70): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+62 more)

### Community 12 - "Note"
Cohesion: 0.03
Nodes (95): _apply_chords(), _apply_line(), _fit_line(), _line(), _modulations(), _pivots(), _prepare_lifts(), _span() (+87 more)

### Community 14 - "native.py"
Cohesion: 0.05
Nodes (42): prepare_for_brief(), split_long_rests(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections() (+34 more)

### Community 15 - "math"
Cohesion: 0.08
Nodes (27): compress(), limit(), master(), soft_knee_reduction_db(), apply(), _block_powers(), integrated_from_blocks(), _interpolation_filter() (+19 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (59): interrupt(), prompt_server(), admit(), _body(), briefs(), cancel_prompt(), _create(), create_job() (+51 more)

### Community 17 - "song_api.py"
Cohesion: 0.05
Nodes (51): as_in_v1(), brief_node(), brief_values(), _choices(), _coerce(), wrong(), _documents(), _effective() (+43 more)

### Community 18 - ".draw"
Cohesion: 0.03
Nodes (52): wa(), _7, a3(), a7(), ah, AT(), br(), d$() (+44 more)

### Community 19 - "us"
Cohesion: 0.08
Nodes (30): eS(), a(), n(), O(), r(), s(), t(), Fr() (+22 more)

### Community 20 - "processing_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (10): make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_prompt_input(), model(), processor(), register(), request(), _is_chinese_or_japanese_char() (+2 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (38): writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), artwork_rule(), _blocks(), _clean_lyrics() (+30 more)

### Community 22 - "make_handler"
Cohesion: 0.09
Nodes (58): session_cookie(), ratings_of(), error(), check_queue(), check_transport(), from_this_computer(), gzipped_file(), make_handler() (+50 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.05
Nodes (16): arguments(), command(), last_root(), python_of(), remembered_start(), remember_start(), enabled(), has() (+8 more)

### Community 25 - "bars.py"
Cohesion: 0.08
Nodes (22): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+14 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (29): _raw_line(), arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes() (+21 more)

### Community 27 - "ys"
Cohesion: 0.03
Nodes (71): Ab(), An(), Bb(), a(), e(), n(), t(), bh() (+63 more)

### Community 28 - "Gf"
Cohesion: 0.03
Nodes (83): A1(), ad(), ak(), $b(), b8(), f(), u(), c1() (+75 more)

### Community 29 - "midi.py"
Cohesion: 0.06
Nodes (33): canonical_guide(), _chunk(), _Event, export_midi(), notes_track(), _firsts(), _grid(), guide_from_json() (+25 more)

### Community 30 - "evaluate.py"
Cohesion: 0.07
Nodes (14): effective_review(), evaluate_sheet(), _repair_drafts(), SheetEvaluation, approval_matches(), DocStatus, needs_upstream(), normalize_document() (+6 more)

### Community 31 - "gemma.py"
Cohesion: 0.12
Nodes (9): Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback(), pick() (+1 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (23): Converter, decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget() (+15 more)

### Community 33 - "Fs"
Cohesion: 0.08
Nodes (41): cb(), Fs(), c(), d(), E(), f(), h(), i() (+33 more)

### Community 34 - "canonical.py"
Cohesion: 0.04
Nodes (35): _check(), canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint() (+27 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "generate"
Cohesion: 0.15
Nodes (6): AnswerCache, generate(), memory_estimate(), Result, Runtime, serve_file()

### Community 37 - "package.py"
Cohesion: 0.05
Nodes (27): track(), build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing() (+19 more)

### Community 38 - "system.py"
Cohesion: 0.08
Nodes (28): by_file(), Inventory, ModelFile, Readiness, readiness(), size_text(), template_names(), _addon_line() (+20 more)

### Community 40 - "setup.py"
Cohesion: 0.04
Nodes (62): active_vram_gib(), locate_model(), file_for_run(), access_check(), probe(), _acted(), choose(), Chosen (+54 more)

### Community 41 - "re"
Cohesion: 0.06
Nodes (37): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+29 more)

### Community 42 - "se"
Cohesion: 0.07
Nodes (43): an(), Bn(), bo(), bt(), Co(), ct(), De(), Di() (+35 more)

### Community 43 - "models.py"
Cohesion: 0.09
Nodes (31): _problem(), _ace_music_flash_checkpoint(), file_problem(), flat(), _flux2_klein(), _flux2_vae(), _gemma4(), _key() (+23 more)

### Community 44 - "yf"
Cohesion: 0.07
Nodes (10): gf, ly(), ok(), pf(), uy, w6, W6(), x6() (+2 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.07
Nodes (17): Attend, default(), exists(), once(), Attention, BandSplit, default(), exists() (+9 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.08
Nodes (20): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), draft_words(), _find() (+12 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 49 - "as"
Cohesion: 0.07
Nodes (32): as(), a(), b(), E(), l(), m(), n(), p() (+24 more)

### Community 50 - "core/presets.py"
Cohesion: 0.15
Nodes (7): _ids(), PlenioPreset, load_presets(), offered(), Preset, template_changes(), with_preset()

### Community 51 - "harmony.py"
Cohesion: 0.06
Nodes (46): clean(), fits(), section_vocabulary(), _trouble(), BarChoice, chord_name(), clashes(), clashing() (+38 more)

### Community 52 - "alignment.py"
Cohesion: 0.08
Nodes (20): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+12 more)

### Community 53 - "ne"
Cohesion: 0.07
Nodes (37): Bi(), bs(), ce(), Do(), En(), Fi(), ft(), Hi() (+29 more)

### Community 54 - "routes.py"
Cohesion: 0.09
Nodes (32): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+24 more)

### Community 55 - "subtitles.py"
Cohesion: 0.06
Nodes (34): fold(), _cuts(), _finish(), _first_start(), _heard_starts(), heard_words(), HeardTiming, _increasing() (+26 more)

### Community 56 - "__main__.py"
Cohesion: 0.05
Nodes (25): token_of(), best_python(), can_hear(), console_encoding(), _has_needed(), tell_python(), main(), read_songs() (+17 more)

### Community 57 - "rs"
Cohesion: 0.06
Nodes (35): a4(), Cl(), D1(), d8(), Dh(), e7(), Ei(), Fh() (+27 more)

### Community 58 - "require"
Cohesion: 0.13
Nodes (17): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+9 more)

### Community 59 - "os"
Cohesion: 0.07
Nodes (24): $8(), ai(), B1(), by(), f8(), Ir(), Nr(), o8() (+16 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.12
Nodes (24): _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels(), _layout() (+16 more)

### Community 61 - "library.py"
Cohesion: 0.05
Nodes (41): from_reports(), base_title(), numbered_title_in(), brief_facts(), choice(), field_value(), number(), _brief_node() (+33 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (6): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE

### Community 63 - "Library"
Cohesion: 0.08
Nodes (3): _appeared(), Library, read()

### Community 64 - "ace_plan.py"
Cohesion: 0.08
Nodes (21): PlenioAceRender, PlenioAceScore, abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan() (+13 more)

### Community 65 - "client.py"
Cohesion: 0.17
Nodes (18): _probe(), Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http() (+10 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (7): check_live(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError, _view()

### Community 68 - "core/song_form.py"
Cohesion: 0.12
Nodes (17): _assemble(), better(), _blocks(), _fill(), Form, _form(), kind(), lyric_sections() (+9 more)

### Community 69 - "CoverBrief"
Cohesion: 0.07
Nodes (9): _needs(), PlenioComposePrompt, _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted(), CoverBrief (+1 more)

### Community 70 - "numpy"
Cohesion: 0.14
Nodes (14): _beat(), _chroma(), _length_asked(), measure_audio(), measure_record(), _mono(), _number(), _onsets() (+6 more)

### Community 71 - "PlenioConfig"
Cohesion: 0.06
Nodes (25): comfy_loads_gemma4_12b(), load_config(), Progress, user_directory(), answer_cache(), auto_writer(), _capital(), discovery() (+17 more)

### Community 72 - "blocks.py"
Cohesion: 0.11
Nodes (27): shipped_model_blocks(), Block, _block_for(), _brief_output(), _composers(), current_blocks(), _fed_loaders(), follows_creativity() (+19 more)

### Community 73 - "preparation.py"
Cohesion: 0.11
Nodes (15): _crosses(), _cut_at(), _melody(), _same(), split_long_sections(), _beats(), _importance(), _metric() (+7 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.06
Nodes (32): PlenioDependencyError, heard_language(), Job, serve(), _add_cuda_dll_folders(), _answer(), _cohere(), _cohere_on() (+24 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 77 - "PlenioUserError"
Cohesion: 0.04
Nodes (28): _output(), PlenioAbcComposer, PlenioComposerChoice, PlenioCreativity, build_cover_brief(), build_song_brief(), closeness_value(), cover_choice_hints() (+20 more)

### Community 78 - "ace_music_flash.py"
Cohesion: 0.07
Nodes (25): Budget, budget(), capabilities(), check_budget(), check_lyrics(), check_score(), check_style(), _cut_section() (+17 more)

### Community 79 - "apply.py"
Cohesion: 0.04
Nodes (51): _adapt_melody(), adapts_melody(), arrange(), fallback(), Arrangement, _bars(), _complement(), _holding() (+43 more)

### Community 80 - "gemma.py"
Cohesion: 0.12
Nodes (15): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+7 more)

### Community 81 - "Tensor"
Cohesion: 0.06
Nodes (12): apply_rotary_pos_emb(), CohereAsrV2Decoder, CohereAsrV2Encoder, CohereAsrV2EncoderModelOutput, CohereAsrV2ForConditionalGeneration, CohereAsrV2GenerateOutput, CohereAsrV2Model, CohereAsrV2PreTrainedModel (+4 more)

### Community 82 - "zc"
Cohesion: 0.13
Nodes (35): $a(), be(), Ca(), cf, D(), df, Ei(), El() (+27 more)

### Community 83 - ".forward"
Cohesion: 0.13
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRModelOutputWithPast, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (17): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+9 more)

### Community 85 - "align.py"
Cohesion: 0.14
Nodes (12): _audio_chroma(), chroma_of(), estimate(), _match(), matches(), _path(), path_through(), samples_of() (+4 more)

### Community 86 - "vocals.py"
Cohesion: 0.12
Nodes (7): merge_intervals(), CheckResult, ending(), Ending, judge(), TakeVerdict, VocalReading

### Community 87 - "catalog.py"
Cohesion: 0.10
Nodes (17): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), _hf_repo_folder(), is_chat_model_file() (+9 more)

### Community 88 - "release.py"
Cohesion: 0.07
Nodes (27): build_record(), cover_jpeg(), embed_cover(), embed_project(), feeds(), _flac_blocks(), _flac_from_blocks(), _flac_with_picture() (+19 more)

### Community 89 - ".__init__"
Cohesion: 0.06
Nodes (11): Block, BlockWithEmbedding, ConditionalVectorFieldModel, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN (+3 more)

### Community 90 - "audio/hq.py"
Cohesion: 0.11
Nodes (26): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+18 more)

### Community 91 - "UniverSREngine"
Cohesion: 0.06
Nodes (11): _config_for(), _device(), _free_gpu_memory(), load(), matches(), _require_torch(), UniverSREngine, UniverSR (+3 more)

### Community 92 - "fr"
Cohesion: 0.09
Nodes (33): ai(), ci(), dr(), fr(), gl(), Gs(), Gt(), hl() (+25 more)

### Community 93 - "CohereAsrV2Processor"
Cohesion: 0.07
Nodes (7): forced_align(), merge_tokens(), TokenSpan, CohereAsrV2AlignmentLogits, CohereAsrV2Processor, _rows_by_audio(), _unaligned_words()

### Community 94 - "nodes/stems.py"
Cohesion: 0.07
Nodes (15): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, _attacks() (+7 more)

### Community 95 - "Any"
Cohesion: 0.13
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "processing_qwen3_asr.py"
Cohesion: 0.04
Nodes (20): is_nagisa_available(), is_soynlp_available(), make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes (+12 more)

### Community 97 - ".execute"
Cohesion: 0.24
Nodes (8): audio_items(), _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 98 - "mf"
Cohesion: 0.11
Nodes (24): cd(), dd(), E8(), Em(), c(), t(), ey(), l() (+16 more)

### Community 99 - ".on_load"
Cohesion: 0.11
Nodes (11): _note_start(), prompt_server_routes(), _reset_peak_memory(), _watch_nodes(), load_models_gpu(), start_progress(), watch_runs(), get() (+3 more)

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.11
Nodes (14): parse_srt(), embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned() (+6 more)

### Community 102 - "pitch.py"
Cohesion: 0.25
Nodes (7): _clean(), curve(), _despike(), _frames(), mono_16k(), _runs(), _yin()

### Community 103 - "core/access.py"
Cohesion: 0.13
Nodes (10): wrapper(), is_here(), only_here(), _own_names(), _address(), _addressed_here(), from_this_computer(), host_name() (+2 more)

### Community 104 - "ls"
Cohesion: 0.10
Nodes (31): Ar(), aw(), ed(), ew(), j4(), k4(), ls(), a() (+23 more)

### Community 105 - "modeling_cohere_asr_v2.py"
Cohesion: 0.05
Nodes (9): get_max_seqlen(), eager_attention_forward(), get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASREncoder, repeat_kv() (+1 more)

### Community 106 - "mix"
Cohesion: 0.10
Nodes (12): compressor_for(), _flag(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix(), Separator (+4 more)

### Community 107 - "refine"
Cohesion: 0.08
Nodes (12): ConditionedEngine, crossover(), Engine, _fade(), filter_zero_delay(), lowpass_kernel(), _lufs(), prepared_stages() (+4 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "mb"
Cohesion: 0.09
Nodes (21): Bd(), Bx(), Dx(), Fx(), Gx(), hb(), Hx(), jx() (+13 more)

### Community 110 - "apply"
Cohesion: 0.14
Nodes (8): lora_key_map(), lora_patches(), Applied, apply(), is_original(), join_original(), _shape_of(), _weights_of()

### Community 111 - "qi"
Cohesion: 0.12
Nodes (12): ao(), Ao, Dn(), Eo(), Ji(), li(), qi, Qi() (+4 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.18
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "network.py"
Cohesion: 0.06
Nodes (13): lan_addresses(), cookie_value(), door(), forwarded_head(), Gateway, GatewayHandler, Head, NetworkAccess (+5 more)

### Community 114 - ".execute"
Cohesion: 0.14
Nodes (5): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown()

### Community 115 - ".execute"
Cohesion: 0.16
Nodes (7): current_prompt_id(), _components(), _files(), PlenioModelChoice, _value(), note_taken(), taken_in_this_run()

### Community 116 - "json"
Cohesion: 0.04
Nodes (26): explorer(), show_folder(), exe(), find_programs(), start(), remember_start(), repeatable(), start() (+18 more)

### Community 117 - "effects.py"
Cohesion: 0.13
Nodes (15): _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or(), _optional_number() (+7 more)

### Community 118 - "msst.py"
Cohesion: 0.10
Nodes (16): Adapter, register(), soft_empty_cache(), BSRoformerSeparator, _fade(), instruments_of(), load(), _match_state_dict() (+8 more)

### Community 119 - "Lm"
Cohesion: 0.08
Nodes (23): Am(), a(), n(), r(), s(), Bm(), Hu(), k3() (+15 more)

### Community 120 - "core/brief_list.py"
Cohesion: 0.13
Nodes (9): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked (+1 more)

### Community 121 - "CohereAsrV2DecoderConfig"
Cohesion: 0.07
Nodes (10): CohereAsrV2AlignmentHeadConfig, CohereAsrV2DecoderConfig, CohereAsrV2Attention, CohereAsrV2CrossAttention, CohereAsrV2DecoderLayer, CohereAsrV2DecoderMLP, CohereAsrV2MaskedGroupNorm, CohereAsrV2RMSNorm (+2 more)

### Community 122 - "yue2.py"
Cohesion: 0.05
Nodes (40): check(), error(), Finding, has_errors(), info(), summarize(), warning(), caption_sections() (+32 more)

### Community 123 - "ty"
Cohesion: 0.19
Nodes (3): Dw(), ty, Za()

### Community 124 - "check"
Cohesion: 0.15
Nodes (6): check(), model_page(), _NoRedirect, _probe(), request_for(), token_for()

### Community 125 - "CohereAsrV2EncoderConfig"
Cohesion: 0.11
Nodes (7): CohereAsrV2EncoderConfig, CohereAsrV2EncoderAttention, CohereAsrV2EncoderBlock, CohereAsrV2EncoderConvolutionModule, CohereAsrV2EncoderFeedForward, CohereAsrV2EncoderRotaryEmbedding, CohereAsrV2EncoderSubsamplingConv2D

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "CohereAsrV2Config"
Cohesion: 0.09
Nodes (6): CohereAsrV2Config, CohereAsrV2AlignmentHead, CohereAsrV2AlignmentHeadProjector, CohereAsrV2EncoderCTCHead, CohereAsrV2MultiModalProjector, CohereAsrV2RotaryEmbedding

### Community 128 - "writing_rules"
Cohesion: 0.07
Nodes (15): capabilities(), describe_budget(), instrumental_sections(), section_plan(), sparse_sections(), writing_rules(), Budget, capabilities() (+7 more)

### Community 129 - "VideoJobs"
Cohesion: 0.07
Nodes (14): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+6 more)

### Community 130 - "Job"
Cohesion: 0.15
Nodes (3): Job, JobStore, _replace()

### Community 131 - "yue2_abc_tools.py"
Cohesion: 0.11
Nodes (20): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), AbcError, compare() (+12 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.08
Nodes (8): GenericForTokenClassification, Qwen3ASRConfig, Qwen3ASREncoderConfig, models(), processor(), register(), Qwen3ASRForTokenClassification, Qwen3ASRMultiModalProjector

### Community 133 - "zS"
Cohesion: 0.17
Nodes (17): zS(), a(), b(), c(), d(), E(), f(), h() (+9 more)

### Community 134 - "serve_guests"
Cohesion: 0.35
Nodes (14): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _json(), _make() (+6 more)

### Community 135 - "collections_abc"
Cohesion: 0.15
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "bar_match.py"
Cohesion: 0.19
Nodes (7): _bar_prints(), bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 137 - "wb"
Cohesion: 0.29
Nodes (8): wb(), c(), f(), i(), l(), o(), r(), u()

### Community 138 - "sheet_music.py"
Cohesion: 0.10
Nodes (11): bar_sources(), hand_placed(), Job, Jobs, _spans(), _workflow_node(), atomic_write_bytes(), atomic_write_text() (+3 more)

### Community 140 - "Tokenizer"
Cohesion: 0.20
Nodes (4): Budget, budget(), estimate_tokens(), Tokenizer

### Community 141 - "vM"
Cohesion: 0.33
Nodes (13): Rr(), vM(), a(), b(), h(), i(), l(), m() (+5 more)

### Community 142 - "scoremap.py"
Cohesion: 0.19
Nodes (6): cached_map(), _choice(), _line(), NoteOnsets, _on_the_notes(), score_map()

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "audio_models.py"
Cohesion: 0.18
Nodes (6): adapters(), AudioModel, _ensure_registered(), load(), read_weights(), require()

### Community 145 - "s"
Cohesion: 0.14
Nodes (18): Al(), ar(), cl(), $f(), Fo(), Fs(), gi(), ir() (+10 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "zo"
Cohesion: 0.14
Nodes (16): er(), Ks(), ln, mn(), nr(), qr(), uo, Vn() (+8 more)

### Community 148 - "PlenioError"
Cohesion: 0.06
Nodes (18): comfy_entrypoint(), PlenioExtension, budget_check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text() (+10 more)

### Community 149 - "load"
Cohesion: 0.16
Nodes (7): Folder, forget(), list_dirs(), load(), places(), save(), validate()

### Community 150 - "variables.py"
Cohesion: 0.17
Nodes (15): expand_tags(), expand_pattern(), expand(), render(), value(), _Group, _has_var(), names_in() (+7 more)

### Community 151 - "SongBrief"
Cohesion: 0.11
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 152 - "Library"
Cohesion: 0.17
Nodes (5): Compressor, Target, Library, load(), _named()

### Community 153 - ".execute"
Cohesion: 0.23
Nodes (6): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not()

### Community 154 - "problem_report.py"
Cohesion: 0.06
Nodes (19): _catalogued(), PlenioSungPitch, _separation_choices(), _summary(), PlenioSystemCheck, missing(), SungPitch, track() (+11 more)

### Community 155 - "hashing.py"
Cohesion: 0.10
Nodes (8): canonical_json(), sha256_json(), short(), timeline_from_dict(), TimelineBar, series_key(), _check_kind(), parse_sheet_state()

### Community 157 - "romanize.py"
Cohesion: 0.18
Nodes (4): _devanagari(), in_lyrics_script(), romanize(), script()

### Community 158 - "_id3v24_frame_to_v23"
Cohesion: 0.16
Nodes (9): _comment_frame(), _id3_text(), _id3v23_pair(), _id3v23_text(), _id3v24_frame_to_v23(), _mp3_with_picture(), _split_encoded(), _syncsafe() (+1 more)

### Community 159 - "Fm"
Cohesion: 0.13
Nodes (13): A3, dM(), Fm(), c(), l(), o(), gM(), i() (+5 more)

### Community 160 - "bf"
Cohesion: 0.18
Nodes (11): _9(), bf(), C9(), M9(), ob(), e(), t(), S9() (+3 more)

### Community 161 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 162 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 164 - "config.py"
Cohesion: 0.38
Nodes (9): _apply_env(), _apply_file(), _choice(), _device(), _llm_settings(), _model_settings(), _parse_bool(), _parse_seconds() (+1 more)

### Community 165 - "_unchecked"
Cohesion: 0.21
Nodes (3): _first(), PlenioMatchSongForm, _unchecked()

### Community 166 - "template_workflows"
Cohesion: 0.22
Nodes (7): unavailable_switches(), template_workflows(), _page_template(), _template(), _templates(), unsupported_engine(), api_templates()

### Community 167 - "cache.py"
Cohesion: 0.22
Nodes (6): _answer_from_dict(), _answer_to_dict(), model_identity(), request_key(), describe(), Model

### Community 170 - "song_page.py"
Cohesion: 0.06
Nodes (32): decode(), Measured, work(), work(), _block(), _card(), clock(), composer_facts() (+24 more)

### Community 172 - "setup_plan.py"
Cohesion: 0.26
Nodes (5): download_request(), find_variant(), _pick(), _variant(), Wanted

### Community 173 - "sb"
Cohesion: 0.33
Nodes (11): sb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 176 - "nodes/loras.py"
Cohesion: 0.27
Nodes (3): _lora_files(), PlenioLoras, _slot_inputs()

### Community 179 - "tb"
Cohesion: 0.24
Nodes (9): c7(), f7(), Fa(), g7(), pa(), tb(), Vl(), w7() (+1 more)

### Community 180 - "ModeLibrary"
Cohesion: 0.15
Nodes (5): canonical_name(), CreativeMode, ModeLibrary, parse_mode(), _range()

### Community 181 - "maker.py"
Cohesion: 0.10
Nodes (13): entry(), _guest(), guest_cookie(), guest_id(), new_guest_token(), _own_release(), party_date(), party_maker() (+5 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 186 - ".full"
Cohesion: 0.08
Nodes (6): brief_fields(), length_seconds(), _line(), MakerError, number(), record_kind()

### Community 187 - "ZC"
Cohesion: 0.46
Nodes (8): ZC(), a(), e(), i(), n(), o(), r(), s()

### Community 188 - "_md5"
Cohesion: 0.29
Nodes (3): _md5(), _output_place(), audio_md5()

### Community 189 - "Ss"
Cohesion: 0.42
Nodes (9): Ss(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 191 - "fl"
Cohesion: 0.29
Nodes (7): fl(), fs, Gn(), gr(), In(), No(), ul()

### Community 192 - "llm/__init__.py"
Cohesion: 0.24
Nodes (5): resolve(), split_ref(), native_writers(), Route, route()

### Community 193 - "YC"
Cohesion: 0.57
Nodes (7): YC(), c(), d(), f(), o(), u(), v()

### Community 195 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 196 - "hub.py"
Cohesion: 0.15
Nodes (8): classify(), classify_error(), _header(), mirrored(), no_room(), occupied(), Refusal, _seconds()

### Community 198 - "shipped_blocks"
Cohesion: 0.25
Nodes (4): _blueprint_files(), shipped_blocks(), template_briefs(), brief_outputs()

### Community 199 - "core/composer.py"
Cohesion: 0.25
Nodes (3): caption(), fallback_note(), for_yue2()

### Community 201 - "_place"
Cohesion: 0.29
Nodes (4): _expected(), _on_notes(), _place(), _Syllable

### Community 203 - "error_response"
Cohesion: 0.29
Nodes (3): error_response(), _without_paths(), public_error()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 209 - "torch_device"
Cohesion: 0.33
Nodes (3): free_memory(), torch_device(), make_room()

### Community 210 - "musicxml.py"
Cohesion: 0.13
Nodes (15): _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks(), _part() (+7 more)

### Community 224 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 225 - "lb"
Cohesion: 1.00
Nodes (3): lb(), a(), n()

### Community 248 - "nodes/hq.py"
Cohesion: 0.11
Nodes (8): PlenioHQDeReverb, PlenioHQMastering, PlenioHQRegenerateHighs, PlenioHQStereoCleanup, _preset(), FinishSwitch, Input, Input

### Community 251 - "modelplan.py"
Cohesion: 0.10
Nodes (13): native_pick(), _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick() (+5 more)

### Community 267 - "Cohere Transcribe 2 (vendored inference code)"
Cohesion: 0.50
Nodes (3): Cohere Transcribe 2 (vendored inference code), Deliberate changes, Files

## Knowledge Gaps
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `O5`, `g`, `zS`, `wb`, `vM`, `s`, `.draw`, `us`, `zo`, `ys`, `Gf`, `Fm`, `bf`, `Fs`, `yf`, `sb`, `mw`, `as`, `tb`, `eC`, `rs`, `os`, `ZC`, `Ss`, `YC`, `WM`, `c6`, `zc`, `fr`, `lb`, `mf`, `ls`, `mb`, `Lm`, `pb`, `ty`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `$$` (e.g. with `Dy()` and `l5()`) actually correct?**
  _`$$` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.0025168111613542298 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `export.py`, `nodes/brief.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `sheet_music.py`, `math`, `audio_models.py`, `song_api_v1.py`, `TokenStore`, `song_api.py`, `PlenioError`, `variables.py`, `Library`, `problem_report.py`, `hashing.py`, `config.py`, `setup.py`, `models.py`, `setup_plan.py`, `continuation.py`, `core/presets.py`, `ModeLibrary`, `maker.py`, `routes.py`, `songs.py`, `require`, `library.py`, `llm/__init__.py`, `client.py`, `PlenioConfig`, `gemma.py`, `catalog.py`, `release.py`, `audio/hq.py`, `core/brief_list.py`, `nodes/stems.py`, `.execute`, `.on_load`, `core/access.py`, `mix`, `refine`, `json`, `effects.py`, `nodes/hq.py`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `make-CKaSQJ5X.js` be split into smaller, more focused modules?**
  _Cohesion score 0.011487037850731279 - nodes in this community are weakly interconnected._
- **Why does `PlenioValidationError` connect `Score` to `ace_plan.py`, `canonical.py`, `typing`, `workers/asr.py`, `edit.py`, `Note`, `PlenioUserError`, `native.py`, `apply.py`, `.execute`, `writing.py`, `require`, `hashing.py`, `musicxml_import.py`, `midi.py`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._