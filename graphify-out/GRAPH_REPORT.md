# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 251 files · ~429,067 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .webmanifest 1)

## Summary
- 9167 nodes · 23551 edges · 266 communities (205 shown, 61 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1305 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e0683e66`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- n
- make-D-zNiick.js
- g
- typing
- export.py
- A5
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- model.py
- Note
- nodes/brief.py
- native.py
- St
- song_api_v1.py
- song_api.py
- choose
- Z2
- Library
- writing.py
- make_handler
- harmony.py
- StudioLauncher
- bars.py
- lines.py
- writing_rules
- yf
- midi.py
- lyrics.py
- refine
- workflow_prompt.py
- Hn
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- DownloadManager
- setup.py
- re
- rs
- models.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- XC
- se
- core/presets.py
- plan.py
- alignment.py
- xc
- routes.py
- audio/hq.py
- edit.py
- nodes/stems.py
- audio/eq.py
- llm/__init__.py
- musicxml_import.py
- Any
- unet.py
- sf
- ace_plan.py
- client.py
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- numpy
- PlenioModelError
- blocks.py
- require
- workers/asr.py
- universr/_compat.py
- subtitles.py
- core/composer.py
- ace_music_flash.py
- qi
- gemma.py
- Tensor
- dw
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- release.py
- .__init__
- require
- time
- Em
- sS
- audio/stems.py
- Any
- processing_qwen3_asr.py
- jC
- pM
- processing_cohere_asr_v2.py
- model
- other.py
- pitch.py
- core/access.py
- measure
- modeling_cohere_asr_v2.py
- apply
- guarded
- search.py
- Cs
- ls
- t5
- song_api_doc_v2.py
- network.py
- .execute
- Qwen3ASRConfig
- server.py
- take_inventory
- collections_abc
- bb
- core/brief_list.py
- CohereAsrV2DecoderConfig
- yue2.py
- Im
- check
- CohereAsrV2EncoderConfig
- spectral_ops.py
- CohereAsrV2Config
- .starts
- VideoJobs
- Job
- musicxml.py
- qwen3_asr/__init__.py
- oo
- serve_guests
- collections_abc
- bar_match.py
- launch.py
- sheet_music.py
- PartySongs
- Tokenizer
- .execute
- system_report
- player_api.py
- move_section_boundary
- msst/_compat.py
- TokenStore
- review.py
- rules_for
- syllables.py
- variables.py
- skeleton.py
- Library
- ._fit
- report_files
- .execute
- SungLyrics
- romanize.py
- positions.py
- SongBrief
- vM
- Pm
- Block
- files_get
- attend.py
- Bx
- Nm
- s
- path.py
- _Handler
- song_page.py
- request_for
- Rm
- lM
- wrap_at
- UniverSR
- maker.py
- ne
- yb
- zo
- ModeLibrary
- ar
- songs.py
- .__init__
- qb
- CohereAsrFeatureExtractor
- sM
- verify
- J5
- j6
- KC
- Yx
- mr
- Om
- WC
- downloads.py
- Tokenizer
- .create
- CohereAsrV2AlignmentHeadConfig
- cache.py
- qC
- Plan
- eb
- pb
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- read_state
- vb
- lyric_layout.py
- README.md
- release_titles
- FS
- Input
- SinusoidalTimeEmbedding
- s6
- Component
- gguf_metadata
- fr
- ._form_from_studio
- numbered_title_in
- Cohere Transcribe 2 (vendored inference code)
- workflow_for_record
- known_servers
- accounts.py
- move_song

## God Nodes (most connected - your core abstractions)
1. `$$` - 1431 edges
2. `PlenioUserError` - 205 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 99 edges
7. `make_handler()` - 87 edges
8. `PartySongs` - 80 edges
9. `Report` - 80 edges
10. `a()` - 73 edges

## Surprising Connections (you probably didn't know these)
- `player_open()` --indirect_call--> `ensure_player()`  [INFERRED]
  comfy/routes.py → player/launch.py
- `_player_api()` --indirect_call--> `refused()`  [INFERRED]
  player/server.py → core/song_api_doc.py
- `serve()` --calls--> `Server`  [INFERRED]
  player/server.py → core/llm/client.py
- `PlenioBestTake` --uses--> `Report`  [INFERRED]
  comfy/nodes/best_take.py → core/reports.py
- `PlenioBestTake` --uses--> `Status`  [INFERRED]
  comfy/nodes/best_take.py → core/reports.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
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

## Communities (266 total, 61 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _3, $6, $7, $9, A3 (+739 more)

### Community 1 - "n"
Cohesion: 0.02
Nodes (112): a(), A1(), Aa(), aT(), aw(), $b(), b7(), bh() (+104 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "g"
Cohesion: 0.06
Nodes (135): Hi(), ka(), Ot(), Po(), wa(), a3(), A7, a9 (+127 more)

### Community 4 - "typing"
Cohesion: 0.02
Nodes (39): PlenioAceRender, PlenioAceScore, PlenioApplyArrangement, PlenioComposeArrangement, PlenioBriefList, PlenioLoadAudioByName, PlenioComposerChoice, PlenioEngine (+31 more)

### Community 5 - "export.py"
Cohesion: 0.05
Nodes (30): metadata_disabled(), run_started(), asr_language(), brief_variables(), chosen_models(), loaded_file(), made_facts(), _md5() (+22 more)

### Community 6 - "A5"
Cohesion: 0.03
Nodes (89): $4(), a4(), A5(), Ah(), an, ao(), b2(), b3 (+81 more)

### Community 7 - "Score"
Cohesion: 0.07
Nodes (79): PlenioValidationError, ChordSymbol, KeyChange, Score, Section, _label(), pitch_name(), _chord_name() (+71 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (55): output_directory(), server_port(), template_workflows(), _approve(), create_job(), _create_job(), _editor(), wrapped() (+47 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (75): exe(), find_programs(), remember_start(), ace_compose(), _ace_music_flash_model(), _ace_sampling(), _AceMusicFlashTokenizer, add_sibling_folders() (+67 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.05
Nodes (32): free_memory(), Progress, asr_cache(), asr_notes(), installed(), _installed_fallback(), language_code(), model_folder() (+24 more)

### Community 11 - "model.py"
Cohesion: 0.11
Nodes (17): _nearby_pitch(), _annotation(), BarInfo, build(), ChordMark, Display, display(), Element (+9 more)

### Community 12 - "Note"
Cohesion: 0.07
Nodes (39): rests_of(), Note, _add_notes(), apply(), _as_laid_out(), _assign(), _assign_part(), _donor() (+31 more)

### Community 13 - "nodes/brief.py"
Cohesion: 0.04
Nodes (48): user_directory(), arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line() (+40 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (53): prepare_for_brief(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections(), Diagnostic (+45 more)

### Community 15 - "St"
Cohesion: 0.03
Nodes (89): ci(), Gt(), hl(), Xs(), Yn(), $3, a2(), ae() (+81 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.06
Nodes (41): comfyui_version(), interrupt(), prompt_server(), tls_enabled(), cancel_prompt(), _create(), create_job(), _extra() (+33 more)

### Community 17 - "song_api.py"
Cohesion: 0.05
Nodes (52): _page_template(), api_templates(), brief_node(), brief_values(), _choices(), _coerce(), wrong(), _documents() (+44 more)

### Community 18 - "choose"
Cohesion: 0.11
Nodes (10): active_vram_gib(), current_prompt_id(), _components(), PlenioModelChoice, _value(), choose(), Chosen, depth_problem() (+2 more)

### Community 19 - "Z2"
Cohesion: 0.05
Nodes (26): ad(), ah, fl, Fw(), H2, Iu(), J8(), Ja() (+18 more)

### Community 20 - "Library"
Cohesion: 0.07
Nodes (4): _appeared(), Library, read(), song_id()

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (38): writer_lines(), writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), artwork_rule(), _blocks() (+30 more)

### Community 22 - "make_handler"
Cohesion: 0.09
Nodes (59): session_cookie(), ratings_of(), listing(), package_file(), packages_dir(), error(), from_this_computer(), make_handler() (+51 more)

### Community 23 - "harmony.py"
Cohesion: 0.05
Nodes (51): _fit_line(), clean(), _modulations(), _pivots(), _prepare_lifts(), fits(), _spelled(), _triad() (+43 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.05
Nodes (16): start(), arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable() (+8 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (30): _raw_line(), arpeggio(), Bar, bars_of(), below_voice(), chord_classes(), _chord_classes_or_key(), chord_root() (+22 more)

### Community 27 - "writing_rules"
Cohesion: 0.08
Nodes (14): instrumental_sections(), section_plan(), sparse_sections(), writing_rules(), Budget, capabilities(), describe_budget(), lyric_lines() (+6 more)

### Community 28 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "lyrics.py"
Cohesion: 0.07
Nodes (18): has_errors(), effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), SheetEvaluation, approval_matches(), DocStatus (+10 more)

### Community 31 - "refine"
Cohesion: 0.14
Nodes (9): crossover(), _fade(), filter_zero_delay(), lowpass_kernel(), _lufs(), measure_bandwidth(), refine(), run_chunked() (+1 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (22): Converter, default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout() (+14 more)

### Community 33 - "Hn"
Cohesion: 0.05
Nodes (49): _6(), i(), l(), o(), a8(), Bj(), c1(), D1() (+41 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (28): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+20 more)

### Community 35 - "Accounts"
Cohesion: 0.11
Nodes (3): AccountError, Accounts, session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.04
Nodes (25): comfy_entrypoint(), PlenioExtension, raise_if_interrupted(), level_of(), PlenioBestTake, PlenioLocalLLM, read_token(), PlenioCancelledError (+17 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (21): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), PackageJobs, _page() (+13 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (29): native_pick(), Inventory, ModelFile, readiness(), size_text(), template_names(), worst(), _addon_line() (+21 more)

### Community 40 - "setup.py"
Cohesion: 0.08
Nodes (26): is_interrupted(), access_check(), probe(), _acted(), _components(), consumed(), download_cancel(), download_pause() (+18 more)

### Community 41 - "re"
Cohesion: 0.07
Nodes (31): native_fallback(), _align(), _answer_lines(), check(), _clean(), conform(), Fit, _fix() (+23 more)

### Community 42 - "rs"
Cohesion: 0.05
Nodes (35): ab(), ai(), Am(), B1(), b9(), bf(), cf(), F1() (+27 more)

### Community 43 - "models.py"
Cohesion: 0.11
Nodes (22): _ace_music_flash_checkpoint(), by_file(), _flux2_klein(), _flux2_vae(), _gemma4(), _layer_indices(), _layers(), _minimax_dit() (+14 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.20
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (13): Attention, BandSplit, default(), exists(), FeedForward, l2norm(), LinearAttention, MaskEstimator (+5 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.08
Nodes (20): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), draft_words(), _find() (+12 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "XC"
Cohesion: 0.09
Nodes (28): bM(), Cb(), ci(), Cm(), O(), dM(), uM(), wb() (+20 more)

### Community 49 - "se"
Cohesion: 0.08
Nodes (35): Bn(), bo(), ct(), De(), Di(), et(), Fn(), go() (+27 more)

### Community 50 - "core/presets.py"
Cohesion: 0.14
Nodes (8): _ids(), PlenioPreset, presets_get(), load_presets(), offered(), Preset, template_changes(), with_preset()

### Community 51 - "plan.py"
Cohesion: 0.04
Nodes (62): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), fallback(), Arrangement (+54 more)

### Community 52 - "alignment.py"
Cohesion: 0.07
Nodes (22): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+14 more)

### Community 53 - "xc"
Cohesion: 0.13
Nodes (38): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+30 more)

### Community 54 - "routes.py"
Cohesion: 0.04
Nodes (64): asr_note(), brief_choices(), _engine_rules(), eq_response(), error_response(), export_sheet_music(), export_sheet_music_pending(), wrapper() (+56 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.09
Nodes (28): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), ConditionedEngine, DeReverb (+20 more)

### Community 56 - "edit.py"
Cohesion: 0.14
Nodes (19): bar_events(), _compress(), EditResult, Event, _heads(), _merge_rests(), _note(), note_to_rest() (+11 more)

### Community 57 - "nodes/stems.py"
Cohesion: 0.08
Nodes (13): make_audio(), peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems (+5 more)

### Community 58 - "audio/eq.py"
Cohesion: 0.13
Nodes (16): _match_inputs(), _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid() (+8 more)

### Community 59 - "llm/__init__.py"
Cohesion: 0.20
Nodes (6): describe(), resolve(), split_ref(), native_writers(), Route, route()

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (27): _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels(), _layout() (+19 more)

### Community 61 - "Any"
Cohesion: 0.05
Nodes (38): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+30 more)

### Community 62 - "unet.py"
Cohesion: 0.14
Nodes (5): EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE

### Community 63 - "sf"
Cohesion: 0.07
Nodes (31): $8(), bw(), d7(), Ed(), Fa(), gy(), h7(), ha() (+23 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.09
Nodes (21): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+13 more)

### Community 65 - "client.py"
Cohesion: 0.19
Nodes (16): Answer, chat(), _checked(), cut_off_error(), _error_text(), _http(), HttpError, list_models() (+8 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.06
Nodes (31): _first(), _check(), _crosses(), _cut_at(), _melody(), _same(), split_long_rests(), split_long_sections() (+23 more)

### Community 69 - "CoverBrief"
Cohesion: 0.09
Nodes (4): _needs(), PlenioComposePrompt, CoverBrief, kept_share()

### Community 70 - "numpy"
Cohesion: 0.11
Nodes (17): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+9 more)

### Community 71 - "PlenioModelError"
Cohesion: 0.06
Nodes (37): comfy_loads_gemma4_12b(), load_config(), model_files(), answer_cache(), auto_writer(), _capital(), discovery(), gemma_choice() (+29 more)

### Community 72 - "blocks.py"
Cohesion: 0.09
Nodes (32): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), Block, _block_for(), _brief_output() (+24 more)

### Community 73 - "require"
Cohesion: 0.16
Nodes (14): _choice(), delay(), apply(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or() (+6 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.06
Nodes (32): heard_language(), match_words(), Job, serve(), _add_cuda_dll_folders(), _answer(), _cohere(), _cohere_on() (+24 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.15
Nodes (10): drop_path(), ensure_dependencies(), _havable(), _install_timm(), forward(), __init__(), _install_torchdiffeq(), _module() (+2 more)

### Community 76 - "subtitles.py"
Cohesion: 0.08
Nodes (30): _cuts(), _fill(), _finish(), _first_start(), fit_warp(), _heard_starts(), HeardTiming, _increasing() (+22 more)

### Community 77 - "core/composer.py"
Cohesion: 0.07
Nodes (17): ace_unavailable(), _output(), PlenioAbcComposer, PlenioCreativity, caption(), choice(), engines_used(), fallback_note() (+9 more)

### Community 78 - "ace_music_flash.py"
Cohesion: 0.09
Nodes (16): Budget, budget(), capabilities(), _cut_section(), describe_budget(), enforce_style(), is_instrumental(), lyric_block() (+8 more)

### Community 79 - "qi"
Cohesion: 0.19
Nodes (8): ao(), Dn(), Ji(), li(), qi, Qi(), Sn(), Xi()

### Community 80 - "gemma.py"
Cohesion: 0.07
Nodes (22): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+14 more)

### Community 81 - "Tensor"
Cohesion: 0.07
Nodes (7): CohereAsrV2Decoder, CohereAsrV2EncoderModelOutput, CohereAsrV2ForConditionalGeneration, CohereAsrV2PreTrainedModel, eager_attention_forward(), repeat_kv(), shift_tokens_right()

### Community 82 - "dw"
Cohesion: 0.11
Nodes (3): cw(), dw, uw()

### Community 83 - ".forward"
Cohesion: 0.09
Nodes (6): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRModelOutputWithPast, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.08
Nodes (23): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+15 more)

### Community 85 - "align.py"
Cohesion: 0.13
Nodes (11): _audio_chroma(), cached_estimate(), cached_follow(), estimate(), follow(), _match(), _path(), _score_chroma() (+3 more)

### Community 86 - "vocals.py"
Cohesion: 0.10
Nodes (10): audio_facts(), _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending, judge() (+2 more)

### Community 87 - "catalog.py"
Cohesion: 0.10
Nodes (18): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), _hf_repo_folder(), is_chat_model_file() (+10 more)

### Community 88 - "release.py"
Cohesion: 0.06
Nodes (31): _comment_frame(), embed_cover(), embed_project(), file_facts(), _flac_blocks(), _flac_from_blocks(), _flac_with_picture(), _frames() (+23 more)

### Community 89 - ".__init__"
Cohesion: 0.09
Nodes (9): BlockWithEmbedding, ConditionalVectorFieldModel, ConvNeXtUNetCond, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, LayerNorm, main() (+1 more)

### Community 90 - "require"
Cohesion: 0.12
Nodes (10): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), _conversion_filter(), lowpass(), resample() (+2 more)

### Community 91 - "time"
Cohesion: 0.14
Nodes (11): atomic_write_text(), _default_mode(), _collect(), last_line(), _read_new_progress(), _remove_job(), run_worker(), _supervise() (+3 more)

### Community 92 - "Em"
Cohesion: 0.11
Nodes (23): Em(), a(), f(), n(), r(), s(), u(), v() (+15 more)

### Community 93 - "sS"
Cohesion: 0.12
Nodes (21): Bd(), db(), Dl(), Dx(), fb(), FC(), Gx(), Hx() (+13 more)

### Community 94 - "audio/stems.py"
Cohesion: 0.08
Nodes (20): k_weighting(), RefineSettings, check_rate(), db(), no_cancel(), number(), peak(), compressor_for() (+12 more)

### Community 95 - "Any"
Cohesion: 0.10
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "processing_qwen3_asr.py"
Cohesion: 0.05
Nodes (20): is_nagisa_available(), is_soynlp_available(), make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes (+12 more)

### Community 97 - "jC"
Cohesion: 0.12
Nodes (12): jC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 98 - "pM"
Cohesion: 0.17
Nodes (14): pM(), a(), c(), d(), E(), f(), h(), l() (+6 more)

### Community 99 - "processing_cohere_asr_v2.py"
Cohesion: 0.05
Nodes (12): make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_prompt_input(), forced_align(), merge_tokens(), TokenSpan, CohereAsrV2AlignmentLogits, CohereAsrV2Processor (+4 more)

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.11
Nodes (13): embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned(), probe() (+5 more)

### Community 102 - "pitch.py"
Cohesion: 0.09
Nodes (16): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k() (+8 more)

### Community 103 - "core/access.py"
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "measure"
Cohesion: 0.16
Nodes (9): _block_powers(), integrated_from_blocks(), _interpolation_filter(), loudness_range(), _lufs(), measure(), Measurement, true_peak() (+1 more)

### Community 105 - "modeling_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (8): apply_rotary_pos_emb(), CohereAsrV2GenerateOutput, rotate_half(), get_max_seqlen(), eager_attention_forward(), get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), repeat_kv()

### Community 106 - "apply"
Cohesion: 0.09
Nodes (11): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+3 more)

### Community 107 - "guarded"
Cohesion: 0.28
Nodes (5): guarded(), register(), register(), guarded(), register()

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "Cs"
Cohesion: 0.13
Nodes (17): Cs(), c(), i(), l(), o(), di(), If(), iS() (+9 more)

### Community 110 - "ls"
Cohesion: 0.17
Nodes (20): j4(), K4(), ls(), a(), b(), h(), i(), l() (+12 more)

### Community 111 - "t5"
Cohesion: 0.13
Nodes (18): $5(), a6(), dt, ef(), g2(), i6(), ia(), p2() (+10 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.17
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "network.py"
Cohesion: 0.06
Nodes (14): lan_addresses(), new_token(), cookie_value(), door(), forwarded_head(), Gateway, GatewayHandler, Head (+6 more)

### Community 114 - ".execute"
Cohesion: 0.24
Nodes (8): audio_items(), _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.11
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "server.py"
Cohesion: 0.05
Nodes (19): main(), read_songs(), make_library(), say(), measured_for(), default_folders(), state_dir(), comfyui_at() (+11 more)

### Community 117 - "take_inventory"
Cohesion: 0.14
Nodes (8): components(), _installed(), _plan_readiness(), _key(), misplaced_file(), model_roots(), sibling_folders(), take_inventory()

### Community 118 - "collections_abc"
Cohesion: 0.02
Nodes (47): explorer(), show_folder(), Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights() (+39 more)

### Community 119 - "bb"
Cohesion: 0.16
Nodes (12): bb(), d(), f(), h(), p(), v(), YC(), a() (+4 more)

### Community 120 - "core/brief_list.py"
Cohesion: 0.18
Nodes (7): input_directory(), _entries(), entries(), input_file(), pick(), Picked, read_list()

### Community 121 - "CohereAsrV2DecoderConfig"
Cohesion: 0.07
Nodes (9): CohereAsrV2DecoderConfig, CohereAsrV2Attention, CohereAsrV2CrossAttention, CohereAsrV2DecoderLayer, CohereAsrV2DecoderMLP, CohereAsrV2EncoderAttention, CohereAsrV2EncoderBlock, CohereAsrV2EncoderFeedForward (+1 more)

### Community 122 - "yue2.py"
Cohesion: 0.06
Nodes (42): error(), Finding, info(), summarize(), warning(), check_budget(), check_lyrics(), check_score() (+34 more)

### Community 123 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 124 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 125 - "CohereAsrV2EncoderConfig"
Cohesion: 0.09
Nodes (9): CohereAsrV2EncoderConfig, model(), processor(), register(), request(), CohereAsrV2Encoder, CohereAsrV2EncoderConvolutionModule, CohereAsrV2EncoderRotaryEmbedding (+1 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "CohereAsrV2Config"
Cohesion: 0.09
Nodes (7): CohereAsrV2Config, CohereAsrV2AlignmentHead, CohereAsrV2AlignmentHeadProjector, CohereAsrV2EncoderCTCHead, CohereAsrV2Model, CohereAsrV2MultiModalProjector, CohereAsrV2RotaryEmbedding

### Community 128 - ".starts"
Cohesion: 0.12
Nodes (14): strong(), _same_bars(), _split_point(), _weight(), _beats(), _importance(), _metric(), _phrases() (+6 more)

### Community 129 - "VideoJobs"
Cohesion: 0.12
Nodes (5): atomic_write_bytes(), _replace(), file_name(), mux(), VideoJobs

### Community 130 - "Job"
Cohesion: 0.14
Nodes (4): Job, JobStore, new_id(), _replace()

### Community 131 - "musicxml.py"
Cohesion: 0.13
Nodes (15): _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks(), _part() (+7 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.06
Nodes (6): GenericForTokenClassification, Qwen3ASRFeatureExtractor, models(), processor(), register(), Qwen3ASRForTokenClassification

### Community 133 - "oo"
Cohesion: 0.12
Nodes (8): jo(), Ki(), mi(), oo, or(), _r(), Ui(), Wi()

### Community 134 - "serve_guests"
Cohesion: 0.35
Nodes (14): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _json(), _make() (+6 more)

### Community 135 - "collections_abc"
Cohesion: 0.15
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "bar_match.py"
Cohesion: 0.26
Nodes (5): bar_prints(), has_evidence(), match_bars(), _score(), _voice_print()

### Community 137 - "launch.py"
Cohesion: 0.18
Nodes (9): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+1 more)

### Community 138 - "sheet_music.py"
Cohesion: 0.15
Nodes (5): hand_placed(), Job, Jobs, _spans(), _workflow_node()

### Community 140 - "Tokenizer"
Cohesion: 0.13
Nodes (6): Budget, budget(), capabilities(), describe_budget(), estimate_tokens(), Tokenizer

### Community 141 - ".execute"
Cohesion: 0.23
Nodes (6): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not()

### Community 142 - "system_report"
Cohesion: 0.17
Nodes (9): findings_get(), model_catalogue(), system_report(), flat(), load_catalogue(), load_components(), parse_catalogue(), parse_components() (+1 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "move_section_boundary"
Cohesion: 0.25
Nodes (11): _group_start_line(), _lines(), merge_section(), move_section_boundary(), rename_section(), _Section, _section(), _section_result() (+3 more)

### Community 145 - "msst/_compat.py"
Cohesion: 0.17
Nodes (10): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+2 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "rules_for"
Cohesion: 0.13
Nodes (10): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+2 more)

### Community 149 - "syllables.py"
Cohesion: 0.11
Nodes (16): estimate_syllables(), _capital(), shorten(), _shorter(), Lyrics, count(), count_word(), _cuts() (+8 more)

### Community 150 - "variables.py"
Cohesion: 0.17
Nodes (15): expand_tags(), expand_pattern(), expand(), render(), value(), _Group, _has_var(), names_in() (+7 more)

### Community 151 - "skeleton.py"
Cohesion: 0.19
Nodes (7): _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 152 - "Library"
Cohesion: 0.23
Nodes (4): Target, Library, load(), _named()

### Community 153 - "._fit"
Cohesion: 0.25
Nodes (5): _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted()

### Community 154 - "report_files"
Cohesion: 0.14
Nodes (9): log_lines(), report_post(), build(), _cleaned(), _emptied(), empty_workflow(), nodes(), report_files() (+1 more)

### Community 155 - ".execute"
Cohesion: 0.07
Nodes (9): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), PlenioSongSheet, SheetState, PlenioConflictError (+1 more)

### Community 157 - "romanize.py"
Cohesion: 0.15
Nodes (5): _devanagari(), fold(), in_lyrics_script(), romanize(), script()

### Community 158 - "positions.py"
Cohesion: 0.24
Nodes (8): bar_slots(), Group, Line, locate(), Slot, split_lines(), structure(), Structure

### Community 160 - "vM"
Cohesion: 0.23
Nodes (12): fM(), hM(), vM(), D(), E(), f(), i(), k() (+4 more)

### Community 161 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 162 - "Block"
Cohesion: 0.15
Nodes (3): Block, ConditioningEncoder2D, GRN

### Community 163 - "files_get"
Cohesion: 0.18
Nodes (7): file_listing(), files_get(), listing(), pick_of(), _problem(), problem_of(), file_problem()

### Community 164 - "attend.py"
Cohesion: 0.23
Nodes (4): Attend, default(), exists(), once()

### Community 165 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 166 - "Nm"
Cohesion: 0.25
Nodes (8): jf(), Nm(), c(), i(), l(), o(), r(), s()

### Community 167 - "s"
Cohesion: 0.12
Nodes (17): an(), Co(), Do(), En(), fs, Gn(), gr(), In() (+9 more)

### Community 170 - "song_page.py"
Cohesion: 0.06
Nodes (32): decode(), Measured, work(), work(), _block(), _card(), clock(), composer_facts() (+24 more)

### Community 171 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 172 - "Rm"
Cohesion: 0.29
Nodes (9): k3(), Rm(), c(), i(), l(), o(), r(), s() (+1 more)

### Community 173 - "lM"
Cohesion: 0.27
Nodes (9): lM(), c(), d(), f(), i(), l(), p(), s() (+1 more)

### Community 174 - "wrap_at"
Cohesion: 0.22
Nodes (5): srt(), srt_time(), wrap_at(), cost(), wrapped()

### Community 175 - "UniverSR"
Cohesion: 0.10
Nodes (4): OriginalCFMPath, CFGVectorFieldODE, UniverSR, AmplitudeCompressedComplexSTFT

### Community 176 - "maker.py"
Cohesion: 0.10
Nodes (13): entry(), _guest(), guest_cookie(), guest_id(), new_guest_token(), _own_release(), party_date(), party_maker() (+5 more)

### Community 177 - "ne"
Cohesion: 0.11
Nodes (27): ai(), Bi(), bs(), Fi(), ft(), $i(), ii(), io() (+19 more)

### Community 178 - "yb"
Cohesion: 0.33
Nodes (11): yb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 179 - "zo"
Cohesion: 0.15
Nodes (17): er(), Ks(), ln, mn(), nr(), qr(), tr(), Vn() (+9 more)

### Community 180 - "ModeLibrary"
Cohesion: 0.17
Nodes (3): canonical_name(), CreativeMode, ModeLibrary

### Community 181 - "ar"
Cohesion: 0.16
Nodes (15): Al(), ar(), Fo(), Fs(), gi(), ir(), Jn(), kr() (+7 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "qb"
Cohesion: 0.33
Nodes (8): qb(), c(), f(), i(), l(), o(), r(), u()

### Community 186 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 187 - "verify"
Cohesion: 0.33
Nodes (4): _overlaps(), _parse(), verify(), _windows()

### Community 189 - "J5"
Cohesion: 0.22
Nodes (9): hs(), Ht, J5(), na(), Q5(), ta(), u3(), xl() (+1 more)

### Community 190 - "j6"
Cohesion: 0.28
Nodes (9): j6(), j8, K6(), Ly(), Ny(), oy(), S1(), Ty() (+1 more)

### Community 191 - "KC"
Cohesion: 0.42
Nodes (9): KC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 193 - "mr"
Cohesion: 0.08
Nodes (22): Ao, cl(), Eo(), fl(), Hn(), Ko(), mr(), pi() (+14 more)

### Community 194 - "Om"
Cohesion: 0.25
Nodes (3): H3(), Om(), U3

### Community 195 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 196 - "downloads.py"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 198 - ".create"
Cohesion: 0.09
Nodes (6): brief_fields(), length_seconds(), _line(), MakerError, number(), record_kind()

### Community 199 - "CohereAsrV2AlignmentHeadConfig"
Cohesion: 0.19
Nodes (4): CohereAsrV2AlignmentHeadConfig, CohereAsrV2MaskedGroupNorm, CohereAsrV2WordBoundaryHead, CohereAsrV2WordBoundaryHeadBlock

### Community 200 - "cache.py"
Cohesion: 0.14
Nodes (9): _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), Model, generate(), memory_estimate() (+1 more)

### Community 201 - "qC"
Cohesion: 0.57
Nodes (7): qC(), c(), d(), f(), o(), p(), u()

### Community 203 - "eb"
Cohesion: 0.40
Nodes (6): d9(), eb(), e(), t(), Ir(), Q1()

### Community 204 - "pb"
Cohesion: 0.53
Nodes (5): pb(), a(), e(), n(), t()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 207 - "read_state"
Cohesion: 0.27
Nodes (6): state_post(), change(), read_state(), SetupState, update(), write_state()

### Community 209 - "vb"
Cohesion: 0.40
Nodes (3): vb(), r(), s()

### Community 210 - "lyric_layout.py"
Cohesion: 0.05
Nodes (35): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+27 more)

### Community 224 - "release_titles"
Cohesion: 0.40
Nodes (3): _read_taken(), taken_titles(), release_titles()

### Community 251 - "Component"
Cohesion: 0.11
Nodes (18): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), plan() (+10 more)

### Community 253 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 262 - "fr"
Cohesion: 0.12
Nodes (18): cr(), dr(), Ea(), fr(), gl(), Gs(), hr(), Il() (+10 more)

### Community 264 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 267 - "Cohere Transcribe 2 (vendored inference code)"
Cohesion: 0.50
Nodes (3): Cohere Transcribe 2 (vendored inference code), Deliberate changes, Files

### Community 268 - "workflow_for_record"
Cohesion: 0.29
Nodes (4): workflow_for_record(), scrub(), prompt_for_record(), redact()

### Community 270 - "accounts.py"
Cohesion: 0.20
Nodes (5): avatar_suffix(), group_of(), _hash(), token_of(), token()

## Knowledge Gaps
- **61 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `n`, `g`, `A5`, `fr`, `St`, `Z2`, `yf`, `vM`, `Hn`, `Pm`, `Bx`, `Nm`, `s`, `rs`, `Rm`, `lM`, `XC`, `yb`, `zo`, `xc`, `ar`, `qb`, `sM`, `J5`, `j6`, `sf`, `KC`, `Yx`, `Om`, `WC`, `qC`, `eb`, `pb`, `vb`, `dw`, `Em`, `sS`, `FS`, `jC`, `pM`, `Cs`, `ls`, `t5`, `bb`, `s6`, `Im`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002586767190952814 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioModelError` to `typing`, `export.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `sheet_music.py`, `numbered_title_in`, `nodes/brief.py`, `system_report`, `song_api_v1.py`, `song_api.py`, `choose`, `TokenStore`, `rules_for`, `variables.py`, `Library`, `.execute`, `lyrics.py`, `refine`, `files_get`, `llm/runtime.py`, `setup.py`, `models.py`, `continuation.py`, `maker.py`, `core/presets.py`, `ModeLibrary`, `routes.py`, `songs.py`, `audio/hq.py`, `nodes/stems.py`, `audio/eq.py`, `llm/__init__.py`, `client.py`, `blocks.py`, `require`, `core/composer.py`, `read_state`, `gemma.py`, `catalog.py`, `release.py`, `require`, `time`, `audio/stems.py`, `guarded`, `.execute`, `collections_abc`, `core/brief_list.py`, `Component`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `n` be split into smaller, more focused modules?**
  _Cohesion score 0.021950271950271952 - nodes in this community are weakly interconnected._
- **Why does `CohereAsrV2Processor` connect `processing_cohere_asr_v2.py` to `processing_qwen3_asr.py`, `CohereAsrV2EncoderConfig`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._