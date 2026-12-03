# Graph Report - plenio  (2026-12-03)

## Corpus Check
- 236 files · ~401,130 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8650 nodes · 22459 edges · 253 communities (182 shown, 71 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1371 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ddd6a2e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- typing
- make-ajiqtSmd.js
- k5
- collections_abc
- export.py
- a
- Score
- song_api_v2.py
- host.py
- n
- edit.py
- Library
- core/brief.py
- native.py
- V2
- song_api_v1.py
- song_api.py
- modelplan.py
- Note
- Library
- writing.py
- make_handler
- lyric_layout.py
- StudioLauncher
- bars.py
- lines.py
- yue2.py
- shared.py
- midi.py
- evaluate.py
- refine
- workflow_prompt.py
- harmony.py
- canonical.py
- Accounts
- has
- package.py
- system.py
- DownloadManager
- setup.py
- lyrics_fit.py
- vf
- apply.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- model.py
- server.py
- _t
- node_info
- alignment.py
- lf
- routes.py
- audio/hq.py
- HC
- song_page.py
- as_channels
- audio/loudness.py
- musicxml_import.py
- fm
- unet.py
- UniverSREngine
- .execute
- writing_rules
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- math
- llm.py
- blocks.py
- PlenioUserError
- workers/asr.py
- universr/_compat.py
- subtitles.py
- .execute
- se
- er
- sw
- hs
- Jobs
- .forward
- analysis.py
- sheet.py
- require
- catalog.py
- PartySongs
- .__init__
- audio/stems.py
- SungLyrics
- ke
- .create
- numpy
- Any
- Qwen3ASRProcessor
- ac
- zC
- processing_qwen3_asr.py
- model
- other.py
- pitch.py
- core/access.py
- a2
- modeling_qwen3_asr.py
- apply
- client.py
- search.py
- jC
- check
- arguments
- song_api_doc_v2.py
- Hi
- .execute
- Qwen3ASRConfig
- aM
- ts
- wm
- UniverSR
- PlenioUserError
- cache.py
- musicxml.py
- serve_guests
- ._fetch
- NetworkAccess
- spectral_ops.py
- thin.py
- qC
- VideoJobs
- Job
- launch.py
- qwen3_asr/__init__.py
- Any
- models.py
- EventHub
- TemplateLibrary
- ko
- uf
- MakerError
- Any
- CreativeMode
- Dn
- player_api.py
- Cm
- hm
- TokenStore
- review.py
- operations.py
- syllables.py
- variables.py
- positions.py
- Library
- visuals.py
- bar_match.py
- template_workflows
- .on_load
- romanize.py
- lyrics_asr.py
- SongBrief
- jm
- attend.py
- _guest
- .forward
- _detect_and_fix_repetitions
- Ji
- lb
- get_max_seqlen
- path.py
- _Handler
- SheetEvaluation
- Tx
- mm
- gemma.py
- wrap_at
- Jl
- Ex
- d3
- FC
- _m
- Ox
- guarded
- song_row
- request_for
- BC
- V6
- RC
- SinusoidalTimeEmbedding
- .request_of
- Tokenizer
- with_preset
- AC
- gguf_metadata
- ModelFile
- .__init__
- party_date
- ._form_from_studio
- _S
- _fix_timestamps
- js
- Xw
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- token_of
- without_places
- _spell
- README.md
- gzipped_file
- fit_warp
- _guarded

## God Nodes (most connected - your core abstractions)
1. `$$` - 1410 edges
2. `PlenioUserError` - 218 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 116 edges
5. `Note` - 102 edges
6. `make_handler()` - 90 edges
7. `Report` - 79 edges
8. `PartySongs` - 77 edges
9. `n()` - 75 edges
10. `a()` - 69 edges

## Surprising Connections (you probably didn't know these)
- `system_facts()` --uses--> `ModelFile`  [INFERRED]
  comfy/host.py → core/models.py
- `depth_problem()` --uses--> `Component`  [INFERRED]
  comfy/setup.py → core/models.py
- `model_catalogue()` --uses--> `ModelFile`  [INFERRED]
  comfy/shared.py → core/models.py
- `PlenioBestTake` --uses--> `Choice`  [INFERRED]
  comfy/nodes/best_take.py → core/fidelity.py
- `PlenioEQ` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/eq.py → core/errors.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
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

## Communities (253 total, 71 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (729): $$, _1, $3, $5, $6, $7, $9, A2 (+721 more)

### Community 1 - "typing"
Cohesion: 0.02
Nodes (49): comfy_entrypoint(), PlenioExtension, PlenioApplyArrangement, PlenioComposeArrangement, PlenioAudioModelLoader, PlenioBestTake, PlenioEngine, PlenioEQ (+41 more)

### Community 2 - "make-ajiqtSmd.js"
Cohesion: 0.01
Nodes (164): $a, aa, af, Al, An(), au, Ba, bc (+156 more)

### Community 3 - "k5"
Cohesion: 0.02
Nodes (135): A3(), A5(), Ad(), Ah(), B3(), ba(), bh(), Bo() (+127 more)

### Community 4 - "collections_abc"
Cohesion: 0.02
Nodes (63): explorer(), show_folder(), exe(), find_programs(), start(), remember_start(), repeatable(), start() (+55 more)

### Community 5 - "export.py"
Cohesion: 0.02
Nodes (82): language_code(), asr_language(), brief_variables(), chosen_models(), expand_tags(), loaded_file(), made_facts(), _md5() (+74 more)

### Community 6 - "a"
Cohesion: 0.06
Nodes (144): Co(), ga(), il(), $1(), $8(), a(), be(), Bi() (+136 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (82): PlenioValidationError, ChordSymbol, _key_plan(), KeyChange, new_score(), Score, Section, _label() (+74 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (54): comfyui_version(), output_directory(), server_port(), is_here(), _approve(), create_job(), _create_job(), _editor() (+46 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (74): add_sibling_folders(), asset_root(), _asset_states(), audio_batch(), audio_facts(), audio_sha256(), _beats(), broadcast() (+66 more)

### Community 10 - "n"
Cohesion: 0.03
Nodes (74): $4(), ab(), s(), as(), a(), At(), $b(), c() (+66 more)

### Community 11 - "edit.py"
Cohesion: 0.09
Nodes (36): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+28 more)

### Community 12 - "Library"
Cohesion: 0.05
Nodes (34): _appeared(), brief_facts(), choice(), field_value(), number(), _brief_node(), _creativity(), _engine() (+26 more)

### Community 13 - "core/brief.py"
Cohesion: 0.04
Nodes (38): log_lines(), arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line() (+30 more)

### Community 14 - "native.py"
Cohesion: 0.06
Nodes (41): prepare_for_brief(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections(), Diagnostic (+33 more)

### Community 15 - "V2"
Cohesion: 0.03
Nodes (48): aa, al, ao(), Aw(), Ay(), BB, bo, cf() (+40 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (59): input_directory(), interrupt(), prompt_server(), admit(), _body(), briefs(), cancel_prompt(), _create() (+51 more)

### Community 17 - "song_api.py"
Cohesion: 0.05
Nodes (46): api_templates(), brief_node(), brief_values(), _choices(), _coerce(), _documents(), _effective(), Field (+38 more)

### Community 18 - "modelplan.py"
Cohesion: 0.11
Nodes (15): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), Plan (+7 more)

### Community 19 - "Note"
Cohesion: 0.05
Nodes (52): _pivots(), _triad(), _fits_all(), Key, _note_chords(), _rewritten(), _snapped(), _step_cost() (+44 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (40): writer_lines(), writer_lines(), EngineInfo, rules_for(), melody_register(), parse_lyrics(), tags_only(), artwork_rule() (+32 more)

### Community 22 - "make_handler"
Cohesion: 0.12
Nodes (51): session_cookie(), ratings_of(), error(), from_this_computer(), make_handler(), _api_error(), _api_events(), _api_songs() (+43 more)

### Community 23 - "lyric_layout.py"
Cohesion: 0.05
Nodes (41): _span(), co_adapt_melody(), _new_rhythm(), bars_of(), _abc_text(), _break_cost(), _by_onsets(), _ends() (+33 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.09
Nodes (5): load(), installed_root(), is_comfyui(), StudioLauncher, StudioLaunchError

### Community 25 - "bars.py"
Cohesion: 0.06
Nodes (31): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+23 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (29): _raw_line(), arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes() (+21 more)

### Community 27 - "yue2.py"
Cohesion: 0.05
Nodes (46): error(), Finding, has_errors(), info(), summarize(), warning(), budget(), caption_sections() (+38 more)

### Community 28 - "shared.py"
Cohesion: 0.13
Nodes (14): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+6 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (41): _power_of_two(), problems(), _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller() (+33 more)

### Community 30 - "evaluate.py"
Cohesion: 0.10
Nodes (12): approval_matches(), DocStatus, needs_upstream(), normalize_document(), Resolution, resolve(), ResolvedDoc, _check_kind() (+4 more)

### Community 31 - "refine"
Cohesion: 0.11
Nodes (10): ConditionedEngine, crossover(), Engine, _fade(), filter_zero_delay(), lowpass_kernel(), _lufs(), measure_bandwidth() (+2 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (23): Converter, decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget() (+15 more)

### Community 33 - "harmony.py"
Cohesion: 0.07
Nodes (35): clean(), fits(), Trouble, _trouble(), BarChoice, chord_name(), clashes(), clashing() (+27 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (26): _check(), canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint() (+18 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "has"
Cohesion: 0.08
Nodes (12): remember_start(), enabled(), has(), summary(), find_runtimes(), _free_port(), is_shim(), _Kept (+4 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (24): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.10
Nodes (23): size_text(), _addon_line(), _asset_rows(), _cell(), check_system(), Device, _file_findings(), Finding (+15 more)

### Community 40 - "setup.py"
Cohesion: 0.03
Nodes (65): active_vram_gib(), current_prompt_id(), load_config(), user_directory(), _components(), _fetches_itself(), _files(), PlenioModelChoice (+57 more)

### Community 41 - "lyrics_fit.py"
Cohesion: 0.07
Nodes (31): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+23 more)

### Community 42 - "vf"
Cohesion: 0.04
Nodes (54): Ri(), a8(), aj(), b8(), B8, bf(), Bs(), bt() (+46 more)

### Community 43 - "apply.py"
Cohesion: 0.03
Nodes (77): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+69 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.20
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (14): Attend, Attention, BandSplit, default(), exists(), FeedForward, l2norm(), LinearAttention (+6 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.09
Nodes (16): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), _find(), Fix (+8 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "model.py"
Cohesion: 0.13
Nodes (14): _nearby_pitch(), _annotation(), BarInfo, ChordMark, Display, display(), Element, element_at() (+6 more)

### Community 49 - "server.py"
Cohesion: 0.09
Nodes (13): main(), read_songs(), make_library(), say(), measured_for(), default_folders(), state_dir(), comfyui_at() (+5 more)

### Community 50 - "_t"
Cohesion: 0.08
Nodes (39): Wr(), b4(), d2(), d5(), e4(), Eo(), F4(), Gi() (+31 more)

### Community 52 - "alignment.py"
Cohesion: 0.08
Nodes (21): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+13 more)

### Community 53 - "lf"
Cohesion: 0.08
Nodes (8): K2(), l6(), lf, Q2, r6, rf, sf(), u1()

### Community 54 - "routes.py"
Cohesion: 0.08
Nodes (32): tls_enabled(), asr_note(), brief_choices(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+24 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.10
Nodes (27): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+19 more)

### Community 56 - "HC"
Cohesion: 0.06
Nodes (37): gb(), a(), n(), GC(), HC(), a(), c(), d() (+29 more)

### Community 57 - "song_page.py"
Cohesion: 0.06
Nodes (30): decode(), Measured, work(), work(), _block(), _card(), clock(), _copyable() (+22 more)

### Community 58 - "as_channels"
Cohesion: 0.08
Nodes (19): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target, apply(), RefineSettings (+11 more)

### Community 59 - "audio/loudness.py"
Cohesion: 0.16
Nodes (11): _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), measure(), Measurement (+3 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (28): words_of(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "fm"
Cohesion: 0.05
Nodes (54): ai(), b3, bb(), bm(), a(), i(), n(), r() (+46 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 64 - ".execute"
Cohesion: 0.15
Nodes (9): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not(), draft_words(), _joined() (+1 more)

### Community 65 - "writing_rules"
Cohesion: 0.08
Nodes (14): Budget, capabilities(), describe_budget(), instrumental_sections(), section_plan(), sparse_sections(), writing_rules(), lyric_lines() (+6 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.07
Nodes (25): _crosses(), _cut_at(), _melody(), _same(), split_long_rests(), split_long_sections(), from_abc(), _assemble() (+17 more)

### Community 69 - "CoverBrief"
Cohesion: 0.10
Nodes (3): _needs(), PlenioComposePrompt, CoverBrief

### Community 70 - "math"
Cohesion: 0.11
Nodes (17): _match_inputs(), _match_params(), _spectrum_grid(), _ui(), preset_library(), apply(), band_sos(), design_sos() (+9 more)

### Community 71 - "llm.py"
Cohesion: 0.08
Nodes (19): comfy_loads_gemma4_12b(), answer_cache(), auto_writer(), _capital(), discovery(), gemma_choice(), load_config(), native_installed() (+11 more)

### Community 72 - "blocks.py"
Cohesion: 0.12
Nodes (24): Block, _block_for(), _brief_output(), brief_outputs(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity() (+16 more)

### Community 73 - "PlenioUserError"
Cohesion: 0.19
Nodes (12): _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or(), _optional_number() (+4 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.06
Nodes (30): _without_places(), clean_text(), _cleaned(), _emptied(), empty_workflow(), nodes(), for_the_network(), _home() (+22 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.08
Nodes (29): _cuts(), _fill(), _finish(), _first_start(), _heard_starts(), HeardTiming, _increasing(), join_words() (+21 more)

### Community 77 - ".execute"
Cohesion: 0.12
Nodes (9): merge_intervals(), timeline_from_dict(), TimelineBar, CheckResult, ending(), Ending, judge(), TakeVerdict (+1 more)

### Community 78 - "se"
Cohesion: 0.08
Nodes (48): Ai(), Bn(), ce(), cl(), Cn(), Do(), en, fl() (+40 more)

### Community 79 - "er"
Cohesion: 0.11
Nodes (30): at(), Be(), bl(), Bs(), dr(), Ei(), er(), fr() (+22 more)

### Community 80 - "sw"
Cohesion: 0.08
Nodes (7): Cu(), Da(), I2, nw(), sw, tw(), US

### Community 81 - "hs"
Cohesion: 0.13
Nodes (21): b2(), Bn(), c3(), d4(), dh(), ed(), gm(), e() (+13 more)

### Community 82 - "Jobs"
Cohesion: 0.14
Nodes (5): bar_sources(), Job, Jobs, _spans(), _workflow_node()

### Community 83 - ".forward"
Cohesion: 0.10
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "sheet.py"
Cohesion: 0.06
Nodes (12): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), PlenioSongSheet, FinishSwitch, Input (+4 more)

### Community 86 - "require"
Cohesion: 0.05
Nodes (31): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), soft_empty_cache() (+23 more)

### Community 87 - "catalog.py"
Cohesion: 0.08
Nodes (27): app_stores(), as_json(), describe(), discover(), Discovery, _file_in(), _hf_repo_folder(), _inside() (+19 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (10): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+2 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.08
Nodes (14): peak_profile(), _saved_names(), _saved_signals(), _flag(), merge_ranges(), mix(), Mix, mute_envelope() (+6 more)

### Community 92 - "ke"
Cohesion: 0.07
Nodes (40): Ae(), ao(), bt(), Dt(), ee(), Fn(), He(), Ht() (+32 more)

### Community 93 - ".create"
Cohesion: 0.11
Nodes (4): model_of(), brief_fields(), length_seconds(), record_kind()

### Community 94 - "numpy"
Cohesion: 0.13
Nodes (16): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+8 more)

### Community 95 - "Any"
Cohesion: 0.11
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "ac"
Cohesion: 0.14
Nodes (31): A(), ac, b(), ca(), da(), et(), eu(), F() (+23 more)

### Community 98 - "zC"
Cohesion: 0.19
Nodes (19): ub(), zC(), ae(), B(), ce(), $e(), ee(), G() (+11 more)

### Community 99 - "processing_qwen3_asr.py"
Cohesion: 0.09
Nodes (11): is_nagisa_available(), is_soynlp_available(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes, Files, Qwen3-ASR (vendored inference code) (+3 more)

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.11
Nodes (14): parse_srt(), embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned() (+6 more)

### Community 102 - "pitch.py"
Cohesion: 0.09
Nodes (16): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k() (+8 more)

### Community 103 - "core/access.py"
Cohesion: 0.16
Nodes (7): _route(), _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "a2"
Cohesion: 0.14
Nodes (20): $2(), a2(), A4(), b5(), E5(), ew(), fi(), Gd() (+12 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.09
Nodes (11): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+3 more)

### Community 107 - "client.py"
Cohesion: 0.19
Nodes (16): Answer, chat(), _checked(), cut_off_error(), _error_text(), _http(), HttpError, list_models() (+8 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "jC"
Cohesion: 0.19
Nodes (17): ib(), r(), s(), jC(), c(), d(), E(), f() (+9 more)

### Community 110 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 111 - "arguments"
Cohesion: 0.18
Nodes (6): arguments(), command(), last_root(), python_of(), remembered_start(), parse_args()

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.18
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "Hi"
Cohesion: 0.11
Nodes (13): Bi(), bo, Di(), el(), Hi, je(), Ki(), Rn() (+5 more)

### Community 114 - ".execute"
Cohesion: 0.12
Nodes (11): require(), audio_items(), make_audio(), _choice(), _db(), _finish(), detail(), detail() (+3 more)

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.12
Nodes (5): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "aM"
Cohesion: 0.13
Nodes (23): aM(), d(), E(), f(), k(), P(), S(), u() (+15 more)

### Community 117 - "ts"
Cohesion: 0.06
Nodes (40): c2(), D3(), Do(), El(), en(), f3(), Ga(), h2() (+32 more)

### Community 118 - "wm"
Cohesion: 0.14
Nodes (18): rl(), wb(), e(), t(), wm(), a(), c(), d() (+10 more)

### Community 119 - "UniverSR"
Cohesion: 0.09
Nodes (6): _device(), load(), OriginalCFMPath, UniverSR, ConvNeXtUNetCond, AmplitudeCompressedComplexSTFT

### Community 120 - "PlenioUserError"
Cohesion: 0.07
Nodes (22): _entries(), PlenioBriefList, PlenioLoadAudioByName, relative_of(), parse_mode(), _range(), entries(), input_file() (+14 more)

### Community 121 - "cache.py"
Cohesion: 0.17
Nodes (6): _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), generate()

### Community 122 - "musicxml.py"
Cohesion: 0.14
Nodes (14): _clef_xml(), export_musicxml(), filename_for(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks() (+6 more)

### Community 123 - "serve_guests"
Cohesion: 0.35
Nodes (14): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _json(), _make() (+6 more)

### Community 124 - "._fetch"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 125 - "NetworkAccess"
Cohesion: 0.13
Nodes (3): Gateway, NetworkAccess, new_token()

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.16
Nodes (11): _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections(), thin(), _thin_chords() (+3 more)

### Community 128 - "qC"
Cohesion: 0.12
Nodes (11): qC(), a(), b(), E(), l(), n(), p(), r() (+3 more)

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (3): file_name(), mux(), VideoJobs

### Community 131 - "launch.py"
Cohesion: 0.19
Nodes (8): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player()

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "Any"
Cohesion: 0.29
Nodes (3): Budget, capabilities(), describe_budget()

### Community 134 - "models.py"
Cohesion: 0.12
Nodes (25): _problem(), file_problem(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices(), _layers() (+17 more)

### Community 135 - "EventHub"
Cohesion: 0.19
Nodes (4): Event, EventHub, _offer(), Subscriber

### Community 136 - "TemplateLibrary"
Cohesion: 0.21
Nodes (5): parse_template(), render_template(), Template, TemplateLibrary, template_fields()

### Community 137 - "ko"
Cohesion: 0.19
Nodes (15): Bo(), Ds(), Eo(), Gs(), Ls(), Ni(), _o(), ol() (+7 more)

### Community 138 - "uf"
Cohesion: 0.12
Nodes (17): fa(), A1(), d8(), Kk(), ly(), mb(), $O(), oy() (+9 more)

### Community 139 - "MakerError"
Cohesion: 0.11
Nodes (4): _line(), MakerError, number(), _release_folder_ok()

### Community 140 - "Any"
Cohesion: 0.20
Nodes (6): brief_fields(), _mode_answer(), cover_choice_hints(), cover_text_fields(), field_sources(), resolve_text_fields()

### Community 142 - "Dn"
Cohesion: 0.20
Nodes (11): As, Dn(), En(), fs(), hl(), mo(), nl(), Pi() (+3 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "Cm"
Cohesion: 0.09
Nodes (21): Bd(), Cm(), c(), i(), l(), o(), r(), s() (+13 more)

### Community 145 - "hm"
Cohesion: 0.57
Nodes (7): hm(), a(), c(), n(), r(), t(), u()

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "operations.py"
Cohesion: 0.16
Nodes (11): view(), element_dict(), apply(), editor_view(), _fit_notes(), _from_change(), _ids(), _int() (+3 more)

### Community 149 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 150 - "variables.py"
Cohesion: 0.24
Nodes (11): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+3 more)

### Community 151 - "positions.py"
Cohesion: 0.24
Nodes (8): bar_slots(), Group, Line, locate(), Slot, split_lines(), structure(), Structure

### Community 152 - "Library"
Cohesion: 0.30
Nodes (3): Library, load(), _named()

### Community 153 - "visuals.py"
Cohesion: 0.21
Nodes (4): file_name(), list_presets(), prepare_folder(), save_copy()

### Community 154 - "bar_match.py"
Cohesion: 0.23
Nodes (6): bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 155 - "template_workflows"
Cohesion: 0.21
Nodes (6): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), template_workflows()

### Community 156 - ".on_load"
Cohesion: 0.22
Nodes (5): _reset_peak_memory(), watch_runs(), get(), register(), register()

### Community 157 - "romanize.py"
Cohesion: 0.15
Nodes (5): _devanagari(), fold(), in_lyrics_script(), romanize(), script()

### Community 158 - "lyrics_asr.py"
Cohesion: 0.05
Nodes (30): Progress, raise_if_interrupted(), asr_cache(), asr_notes(), model_folder(), revision(), _run(), run_asr() (+22 more)

### Community 159 - "SongBrief"
Cohesion: 0.11
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 160 - "jm"
Cohesion: 0.44
Nodes (13): jm(), a(), b(), c(), h(), i(), l(), m() (+5 more)

### Community 161 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 162 - "_guest"
Cohesion: 0.24
Nodes (6): _guest(), guest_cookie(), guest_id(), new_guest_token(), token_of(), _maker_who()

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "Ji"
Cohesion: 0.18
Nodes (3): Ji, no, Yi

### Community 166 - "lb"
Cohesion: 0.33
Nodes (11): lb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 167 - "get_max_seqlen"
Cohesion: 0.14
Nodes (4): get_max_seqlen(), eager_attention_forward(), Qwen3ASRAudioAttention, repeat_kv()

### Community 171 - "Tx"
Cohesion: 0.20
Nodes (10): Oo(), bx(), Cx(), kx(), Mx(), Sx(), To(), Tx() (+2 more)

### Community 172 - "mm"
Cohesion: 0.33
Nodes (8): mm(), c(), i(), l(), o(), r(), s(), u()

### Community 173 - "gemma.py"
Cohesion: 0.09
Nodes (11): is_chat_model_file(), Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback() (+3 more)

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "Jl"
Cohesion: 0.18
Nodes (3): Jl, Uo(), ur()

### Community 176 - "Ex"
Cohesion: 0.31
Nodes (8): $d(), Ex(), Ix(), Lx(), nb(), Nx(), Rx(), tb()

### Community 178 - "FC"
Cohesion: 0.42
Nodes (9): FC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 179 - "_m"
Cohesion: 0.28
Nodes (7): _m(), e(), n(), t(), p3, u2(), Yd()

### Community 181 - "guarded"
Cohesion: 0.10
Nodes (9): error_response(), guarded(), wrapper(), only_here(), _own_names(), register(), register(), PlenioAccessError (+1 more)

### Community 182 - "song_row"
Cohesion: 0.32
Nodes (4): listing(), matches(), song_id(), song_row()

### Community 183 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 184 - "BC"
Cohesion: 0.29
Nodes (3): BC(), n(), t()

### Community 185 - "V6"
Cohesion: 0.36
Nodes (8): D6(), Ka(), m1(), Nr(), q6(), U6(), V6(), y1()

### Community 186 - "RC"
Cohesion: 0.46
Nodes (8): RC(), a(), e(), i(), n(), o(), r(), s()

### Community 192 - "with_preset"
Cohesion: 0.40
Nodes (3): Preset, template_changes(), with_preset()

### Community 193 - "AC"
Cohesion: 0.57
Nodes (7): AC(), c(), d(), f(), o(), p(), u()

### Community 194 - "gguf_metadata"
Cohesion: 0.38
Nodes (5): gguf_architecture(), gguf_metadata(), number(), skip(), text()

### Community 195 - "ModelFile"
Cohesion: 0.13
Nodes (9): by_file(), Inventory, ModelFile, parse_catalogue(), parse_components(), Readiness, readiness(), template_names() (+1 more)

### Community 197 - "party_date"
Cohesion: 0.40
Nodes (3): entry(), party_date(), party_maker()

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 203 - "js"
Cohesion: 0.60
Nodes (5): iu(), js(), mi(), ps(), si()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 209 - "without_places"
Cohesion: 0.40
Nodes (3): _event(), place_name(), without_places()

## Knowledge Gaps
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `collections_abc`, `export.py`, `models.py`, `Score`, `song_api_v2.py`, `host.py`, `TemplateLibrary`, `Any`, `CreativeMode`, `core/brief.py`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `Library`, `template_workflows`, `shared.py`, `lyrics_asr.py`, `refine`, `evaluate.py`, `setup.py`, `apply.py`, `continuation.py`, `guarded`, `routes.py`, `audio/hq.py`, `as_channels`, `ModelFile`, `math`, `llm.py`, `PlenioUserError`, `Jobs`, `sheet.py`, `require`, `catalog.py`, `PartySongs`, `audio/stems.py`, `client.py`, `.execute`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `dk()` and `o4()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.00268659078165688 - nodes in this community are weakly interconnected._
- **Why does `$$` connect `$$` to `qC`, `k5`, `a`, `ko`, `n`, `uf`, `V2`, `Cm`, `hm`, `jm`, `lb`, `vf`, `Tx`, `mm`, `Ex`, `d3`, `_t`, `FC`, `_m`, `lf`, `Ox`, `BC`, `V6`, `HC`, `RC`, `fm`, `AC`, `_S`, `Xw`, `se`, `sw`, `hs`, `ke`, `ac`, `zC`, `a2`, `jC`, `aM`, `ts`, `wm`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Are the 30 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 30 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.02239448751076658 - nodes in this community are weakly interconnected._
- **Why does `PartySongs` connect `PartySongs` to `collections_abc`, `._form_from_studio`, `TemplateLibrary`, `MakerError`, `server.py`, `Library`, `make_handler`, `.request_of`, `PlenioUserError`, `._file`, `.create`, `Any`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._