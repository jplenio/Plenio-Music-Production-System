# Graph Report - plenio  (2026-12-03)

## Corpus Check
- 236 files · ~400,407 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8638 nodes · 22438 edges · 248 communities (180 shown, 68 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1377 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `494acb30`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- typing
- make-ajiqtSmd.js
- k5
- re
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
- setup.py
- Note
- release.py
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
- audio/refine.py
- workflow_prompt.py
- harmony.py
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- DownloadManager
- StreamResponse
- lyrics_fit.py
- vf
- Policy
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- plan.py
- server.py
- _t
- Any
- alignment.py
- lf
- routes.py
- audio/hq.py
- HC
- song_page.py
- as_channels
- nodes/stems.py
- musicxml_import.py
- fm
- unet.py
- universr.py
- apply.py
- minimax.py
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- math
- choose
- blocks.py
- PlenioUserError
- workers/asr.py
- universr/_compat.py
- subtitles.py
- .execute
- pe
- er
- sw
- hs
- sheet_music.py
- .forward
- analysis.py
- sheet.py
- PlenioModelError
- catalog.py
- PartySongs
- .__init__
- audio/stems.py
- time_sung
- ke
- .create
- numpy
- Any
- Qwen3ASRProcessor
- ac
- km
- processing_qwen3_asr.py
- model
- other.py
- pitch.py
- core/access.py
- s
- modeling_qwen3_asr.py
- apply
- client.py
- search.py
- jC
- problem_report.py
- repair
- song_api_doc_v2.py
- Hi
- .execute
- Qwen3ASRConfig
- aM
- ts
- wm
- UniverSR
- nodes/brief_list.py
- cache.py
- musicxml.py
- serve_guests
- Measured
- NetworkAccess
- spectral_ops.py
- thin.py
- qC
- VideoJobs
- Job
- launch.py
- qwen3_asr/__init__.py
- writing_rules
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
- Eb
- TokenStore
- llm/__init__.py
- operations.py
- syllables.py
- variables.py
- Library
- load
- bar_match.py
- template_workflows
- admit
- romanize.py
- .execute
- SongBrief
- jm
- player_open
- bm
- .forward
- _detect_and_fix_repetitions
- Path
- lb
- get_max_seqlen
- path.py
- _Handler
- SheetEvaluation
- Tx
- mm
- Choice
- wrap_at
- Jl
- Ex
- d3
- FC
- _m
- Ox
- error_response
- song_row
- .events
- BC
- V6
- RC
- SinusoidalTimeEmbedding
- Input
- .request_of
- Plan
- with_preset
- PlenioExtension
- gguf_metadata
- parse_components
- load
- party_date
- ._form_from_studio
- _S
- _fix_timestamps
- instance_id
- TimelineBar
- uM
- Xw
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- token_of
- filename_for
- filename_for
- README.md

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
- `start()` --uses--> `StudioLauncher`  [INFERRED]
  addons/studio_launcher.py → player/studio.py
- `read_weights()` --uses--> `PlenioDependencyError`  [INFERRED]
  comfy/audio_models.py → core/errors.py
- `PlenioExtension` --uses--> `PlenioError`  [INFERRED]
  comfy/extension.py → core/errors.py
- `system_facts()` --uses--> `PlenioError`  [INFERRED]
  comfy/host.py → core/errors.py
- `system_facts()` --uses--> `ModelFile`  [INFERRED]
  comfy/host.py → core/models.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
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

## Communities (248 total, 68 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (729): $$, _1, $3, $5, $6, $7, $9, A2 (+721 more)

### Community 1 - "typing"
Cohesion: 0.03
Nodes (38): PlenioApplyArrangement, PlenioComposeArrangement, PlenioBestTake, PlenioEQ, PlenioFitLyrics, PlenioApplyHeardCheck, PlenioComposeHeardCheck, PlenioHQDeReverb (+30 more)

### Community 2 - "make-ajiqtSmd.js"
Cohesion: 0.01
Nodes (162): $a, aa, af, Al, An(), au, Ba, bc (+154 more)

### Community 3 - "k5"
Cohesion: 0.02
Nodes (135): a2(), A3(), A5(), Ad(), Ah(), b3, B3(), b5() (+127 more)

### Community 4 - "re"
Cohesion: 0.03
Nodes (37): exe(), find_programs(), remember_start(), repeatable(), start(), stop(), new_id(), _replace() (+29 more)

### Community 5 - "export.py"
Cohesion: 0.03
Nodes (60): audio_sha256(), Progress, raise_if_interrupted(), asr_cache(), language_code(), revision(), _run(), run_asr() (+52 more)

### Community 6 - "a"
Cohesion: 0.06
Nodes (144): Co(), ga(), il(), $1(), $8(), a(), be(), Bi() (+136 more)

### Community 7 - "Score"
Cohesion: 0.07
Nodes (78): _span(), PlenioValidationError, ChordSymbol, KeyChange, Score, Section, _label(), _chord_name() (+70 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.04
Nodes (61): comfyui_version(), output_directory(), _approve(), create_job(), _create_job(), _editor(), wrapped(), events() (+53 more)

### Community 9 - "host.py"
Cohesion: 0.03
Nodes (60): add_sibling_folders(), asset_root(), _asset_states(), _cpu_name(), _devices(), drive_of(), _free_bytes(), frontend_version() (+52 more)

### Community 10 - "n"
Cohesion: 0.03
Nodes (80): ab(), s(), as(), a(), At(), $b(), c(), d() (+72 more)

### Community 11 - "edit.py"
Cohesion: 0.05
Nodes (60): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+52 more)

### Community 12 - "Library"
Cohesion: 0.03
Nodes (37): _appeared(), brief_facts(), choice(), field_value(), number(), _brief_node(), _creativity(), distinguish_titles() (+29 more)

### Community 13 - "core/brief.py"
Cohesion: 0.04
Nodes (36): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+28 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (51): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+43 more)

### Community 15 - "V2"
Cohesion: 0.03
Nodes (59): aa, al, ao(), Aw(), Ay(), BB, bo, cf() (+51 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (55): input_directory(), interrupt(), prompt_server(), run_started(), _body(), briefs(), cancel_prompt(), _create() (+47 more)

### Community 17 - "song_api.py"
Cohesion: 0.05
Nodes (47): api_templates(), brief_node(), brief_values(), _choices(), _coerce(), _documents(), _effective(), Field (+39 more)

### Community 18 - "setup.py"
Cohesion: 0.05
Nodes (35): Chosen, consumed(), downloads_start(), fetch_now(), file_listing(), _folders(), _local(), _problem() (+27 more)

### Community 19 - "Note"
Cohesion: 0.06
Nodes (38): Note, _add_notes(), apply(), _as_laid_out(), _assign(), _assign_part(), _donor(), fit_notes() (+30 more)

### Community 20 - "release.py"
Cohesion: 0.05
Nodes (38): _read_taken(), taken_titles(), workflow_for_record(), scrub(), audio_md5(), base_title(), build_record(), _comment_frame() (+30 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (36): writer_lines(), EngineInfo, melody_register(), tags_only(), artwork_rule(), _blocks(), compose(), _compose_cover() (+28 more)

### Community 22 - "make_handler"
Cohesion: 0.09
Nodes (56): session_cookie(), ratings_of(), error(), from_this_computer(), make_handler(), _api_error(), _api_events(), _api_songs() (+48 more)

### Community 23 - "lyric_layout.py"
Cohesion: 0.05
Nodes (36): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+28 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.05
Nodes (16): arguments(), command(), last_root(), python_of(), remembered_start(), remember_start(), enabled(), has() (+8 more)

### Community 25 - "bars.py"
Cohesion: 0.06
Nodes (31): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+23 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (32): _line(), _raw_line(), arpeggio(), Bar, bars_of(), below_voice(), chord_classes(), _chord_classes_or_key() (+24 more)

### Community 27 - "yue2.py"
Cohesion: 0.06
Nodes (34): error(), Finding, info(), summarize(), warning(), check_lyrics(), budget(), check_lyrics() (+26 more)

### Community 28 - "shared.py"
Cohesion: 0.06
Nodes (28): _capital(), model_folder(), asset_catalogue(), Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative() (+20 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (38): new_score(), _power_of_two(), problems(), ScoreModelError, validate(), canonical_guide(), _chunk(), _Event (+30 more)

### Community 30 - "evaluate.py"
Cohesion: 0.06
Nodes (20): asr_notes(), _note_for(), canonical_json(), sha256_json(), sha256_text(), short(), series_key(), effective_review() (+12 more)

### Community 31 - "audio/refine.py"
Cohesion: 0.06
Nodes (26): ConditionedEngine, _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), measure() (+18 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (23): Converter, decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget() (+15 more)

### Community 33 - "harmony.py"
Cohesion: 0.06
Nodes (36): _modulations(), _pivots(), _prepare_lifts(), fits(), _triad(), _trouble(), clashes(), clashing() (+28 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (24): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+16 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.06
Nodes (20): explorer(), show_folder(), start(), PlenioWorkerError, _free_port(), is_shim(), _Kept, LocalServer (+12 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (24): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (32): native_pick(), by_file(), Inventory, ModelFile, Readiness, readiness(), size_text(), template_names() (+24 more)

### Community 39 - "DownloadManager"
Cohesion: 0.06
Nodes (13): Download, DownloadManager, _sha256(), _whole(), classify(), classify_error(), _header(), HubRedirects (+5 more)

### Community 40 - "StreamResponse"
Cohesion: 0.06
Nodes (33): log_lines(), access_check(), probe(), _acted(), _components(), download_cancel(), download_pause(), download_resume() (+25 more)

### Community 41 - "lyrics_fit.py"
Cohesion: 0.07
Nodes (30): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+22 more)

### Community 42 - "vf"
Cohesion: 0.04
Nodes (53): a8(), aj(), b8(), B8, bf(), Bs(), bt(), by() (+45 more)

### Community 43 - "Policy"
Cohesion: 0.07
Nodes (27): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+19 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.06
Nodes (27): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), _clock(), from_brief() (+19 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.07
Nodes (17): Attend, default(), exists(), once(), Attention, BandSplit, default(), exists() (+9 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.07
Nodes (24): _heard_lines(), _language(), done(), _song(), _why_not(), alike(), _cased(), _changed() (+16 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "plan.py"
Cohesion: 0.07
Nodes (25): _bar_notes(), chord_at(), closeness_text(), _fit_text(), _int(), melody_of(), melody_voice(), _motif() (+17 more)

### Community 49 - "server.py"
Cohesion: 0.06
Nodes (20): lan_addresses(), main(), read_songs(), make_library(), say(), measured_for(), comfyui_at(), find_comfyui() (+12 more)

### Community 50 - "_t"
Cohesion: 0.06
Nodes (49): Wr(), $2(), $4(), A4(), b4(), d5(), e4(), Eo() (+41 more)

### Community 51 - "Any"
Cohesion: 0.05
Nodes (21): _beats(), broadcast(), detect_engine(), execution_blocker(), image_array(), linked_file(), _MiniMaxTokenizer, mono_16k() (+13 more)

### Community 52 - "alignment.py"
Cohesion: 0.07
Nodes (21): align(), Alignment, _alignment_pairs(), check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions(), _is_head() (+13 more)

### Community 53 - "lf"
Cohesion: 0.08
Nodes (8): K2(), l6(), lf, Q2, r6, rf, sf(), u1()

### Community 54 - "routes.py"
Cohesion: 0.11
Nodes (27): asr_note(), brief_choices(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics(), lyrics_analyze() (+19 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.10
Nodes (26): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+18 more)

### Community 56 - "HC"
Cohesion: 0.06
Nodes (37): gb(), a(), n(), GC(), HC(), a(), c(), d() (+29 more)

### Community 57 - "song_page.py"
Cohesion: 0.09
Nodes (26): _block(), _card(), clock(), _copyable(), date_time(), describe_creativity(), describe_sampling(), _dl() (+18 more)

### Community 58 - "as_channels"
Cohesion: 0.10
Nodes (15): PlenioLoudness, preset_library(), compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target (+7 more)

### Community 59 - "nodes/stems.py"
Cohesion: 0.07
Nodes (17): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, _attacks() (+9 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (30): words_of(), Element, ids(), _chord_name(), _field(), import_musicxml(), _int(), _key_name() (+22 more)

### Community 61 - "fm"
Cohesion: 0.07
Nodes (39): ai(), eM(), fb(), fm(), n(), R(), hb(), KC() (+31 more)

### Community 62 - "unet.py"
Cohesion: 0.08
Nodes (9): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel, ConvNeXtUNetCond (+1 more)

### Community 63 - "universr.py"
Cohesion: 0.06
Nodes (15): Adapter, register(), free_memory(), torch_device(), make_room(), matches(), _register(), _config_for() (+7 more)

### Community 64 - "apply.py"
Cohesion: 0.07
Nodes (23): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), fallback(), _bars() (+15 more)

### Community 65 - "minimax.py"
Cohesion: 0.07
Nodes (20): Budget, budget(), capabilities(), caption_sections(), check_style(), describe_budget(), enforce_style(), estimate_tokens() (+12 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.09
Nodes (19): _first(), _assemble(), better(), _blocks(), _fill(), Form, _form(), kind() (+11 more)

### Community 69 - "CoverBrief"
Cohesion: 0.06
Nodes (10): _needs(), PlenioComposePrompt, _needs_reference(), _phrasing(), _skip_reason(), _unfitted(), asr_language(), _new_lyrics_hint() (+2 more)

### Community 70 - "math"
Cohesion: 0.10
Nodes (19): _match_inputs(), _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid() (+11 more)

### Community 71 - "choose"
Cohesion: 0.06
Nodes (19): active_vram_gib(), comfy_loads_gemma4_12b(), current_prompt_id(), send_event(), native_installed(), native_writer(), _components(), _fetches_itself() (+11 more)

### Community 72 - "blocks.py"
Cohesion: 0.13
Nodes (23): Block, _block_for(), _brief_output(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity(), has_model_choice() (+15 more)

### Community 73 - "PlenioUserError"
Cohesion: 0.11
Nodes (24): looks_like_token(), save_token(), _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known() (+16 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (19): PlenioDependencyError, match_words(), Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load() (+11 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.10
Nodes (19): AsrWord, fold(), _cuts(), _fill(), _first_start(), fit_warp(), _heard_starts(), HeardTiming (+11 more)

### Community 77 - ".execute"
Cohesion: 0.07
Nodes (14): audio_batch(), audio_facts(), is_interruption(), is_out_of_memory(), is_sheetsage_encoder(), _reading(), _single(), merge_intervals() (+6 more)

### Community 78 - "pe"
Cohesion: 0.09
Nodes (29): Ae(), Bn(), Cn(), Do(), ee(), en, In(), Ji (+21 more)

### Community 79 - "er"
Cohesion: 0.08
Nodes (39): Ai(), bl(), Bs(), ce(), cl(), dr(), el(), er() (+31 more)

### Community 80 - "sw"
Cohesion: 0.08
Nodes (7): Cu(), Da(), I2, nw(), sw, tw(), US

### Community 81 - "hs"
Cohesion: 0.09
Nodes (34): b2(), Bn(), c3(), d4(), dh(), ed(), gm(), e() (+26 more)

### Community 82 - "sheet_music.py"
Cohesion: 0.09
Nodes (10): bar_sources(), Job, Jobs, _spans(), _workflow_node(), atomic_write_bytes(), atomic_write_text(), _default_mode() (+2 more)

### Community 83 - ".forward"
Cohesion: 0.10
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "sheet.py"
Cohesion: 0.09
Nodes (12): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), PlenioSongSheet, SheetState, has_errors() (+4 more)

### Community 86 - "PlenioModelError"
Cohesion: 0.11
Nodes (13): read_weights(), soft_empty_cache(), BSRoformerSeparator, _fade(), instruments_of(), load(), _match_state_dict(), model_kwargs() (+5 more)

### Community 87 - "catalog.py"
Cohesion: 0.11
Nodes (17): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), _hf_repo_folder(), _inside() (+9 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (9): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+1 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.11
Nodes (13): compressor_for(), _flag(), make_stems(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix() (+5 more)

### Community 91 - "time_sung"
Cohesion: 0.10
Nodes (14): _finish(), join_words(), normalize(), plain_lyrics(), Subtitles, sung_lines(), SungLyrics, time_by_score() (+6 more)

### Community 92 - "ke"
Cohesion: 0.10
Nodes (25): bt(), He(), Ht(), it(), j(), ji(), jn(), jt() (+17 more)

### Community 93 - ".create"
Cohesion: 0.10
Nodes (3): brief_fields(), length_seconds(), record_kind()

### Community 94 - "numpy"
Cohesion: 0.13
Nodes (15): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+7 more)

### Community 95 - "Any"
Cohesion: 0.14
Nodes (3): as_v1_view(), Studio, StudioError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "ac"
Cohesion: 0.16
Nodes (30): A(), ac, b(), ca(), da(), Dt(), eu(), F() (+22 more)

### Community 98 - "km"
Cohesion: 0.08
Nodes (13): Bd(), D3(), fh(), fn, h2(), h3(), km, Lu() (+5 more)

### Community 99 - "processing_qwen3_asr.py"
Cohesion: 0.09
Nodes (11): is_nagisa_available(), is_soynlp_available(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes, Files, Qwen3-ASR (vendored inference code) (+3 more)

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.12
Nodes (14): parse_srt(), embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned() (+6 more)

### Community 102 - "pitch.py"
Cohesion: 0.13
Nodes (11): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), _runs() (+3 more)

### Community 103 - "core/access.py"
Cohesion: 0.10
Nodes (12): guarded(), wrapper(), is_here(), only_here(), _own_names(), register(), _address(), _addressed_here() (+4 more)

### Community 104 - "s"
Cohesion: 0.11
Nodes (28): at(), Be(), Ei(), et(), Fi(), Gl(), go(), ha() (+20 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.09
Nodes (10): lora_key_map(), lora_patches(), Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config() (+2 more)

### Community 107 - "client.py"
Cohesion: 0.19
Nodes (17): _probe(), Answer, chat(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+9 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "jC"
Cohesion: 0.14
Nodes (24): AC(), c(), d(), f(), o(), p(), u(), ib() (+16 more)

### Community 110 - "problem_report.py"
Cohesion: 0.11
Nodes (10): _public(), clean_text(), _cleaned(), _emptied(), empty_workflow(), for_the_network(), _home(), report_files() (+2 more)

### Community 111 - "repair"
Cohesion: 0.15
Nodes (14): _spelled(), BarChoice, chord_name(), fit_cost(), parse_chord(), Piece, repair(), bar_cost() (+6 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.18
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "Hi"
Cohesion: 0.10
Nodes (14): Bi(), bo, Di(), fl(), Hi, ii(), je(), Ki() (+6 more)

### Community 114 - ".execute"
Cohesion: 0.15
Nodes (10): require(), audio_items(), make_audio(), _choice(), _db(), _finish(), detail(), detail() (+2 more)

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "aM"
Cohesion: 0.13
Nodes (23): aM(), d(), E(), f(), k(), P(), S(), u() (+15 more)

### Community 117 - "ts"
Cohesion: 0.11
Nodes (25): Do(), El(), en(), f3(), Ga(), Hi(), I8(), kl() (+17 more)

### Community 118 - "wm"
Cohesion: 0.14
Nodes (18): rl(), wb(), e(), t(), wm(), a(), c(), d() (+10 more)

### Community 119 - "UniverSR"
Cohesion: 0.13
Nodes (3): OriginalCFMPath, UniverSR, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.14
Nodes (8): _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked, read_list()

### Community 121 - "cache.py"
Cohesion: 0.14
Nodes (9): _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), Model, generate(), memory_estimate() (+1 more)

### Community 122 - "musicxml.py"
Cohesion: 0.14
Nodes (14): _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks(), _part() (+6 more)

### Community 123 - "serve_guests"
Cohesion: 0.22
Nodes (20): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+12 more)

### Community 124 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.15
Nodes (11): _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections(), thin(), _thin_chords() (+3 more)

### Community 128 - "qC"
Cohesion: 0.12
Nodes (11): qC(), a(), b(), E(), l(), n(), p(), r() (+3 more)

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (3): file_name(), mux(), VideoJobs

### Community 131 - "launch.py"
Cohesion: 0.18
Nodes (9): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+1 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "writing_rules"
Cohesion: 0.11
Nodes (9): Budget, capabilities(), describe_budget(), lyric_lines(), section_plan(), sparse_sections(), writing_rules(), sparse_form() (+1 more)

### Community 134 - "models.py"
Cohesion: 0.23
Nodes (14): flat(), _flux2_klein(), _flux2_vae(), _gemma4(), _layers(), _minimax_dit(), _minimax_text_encoder(), _minimax_vae() (+6 more)

### Community 135 - "EventHub"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "TemplateLibrary"
Cohesion: 0.21
Nodes (5): parse_template(), render_template(), Template, TemplateLibrary, template_fields()

### Community 137 - "ko"
Cohesion: 0.16
Nodes (18): ao(), Bo(), Ds(), Eo(), Fn(), Gs(), ko(), Ls() (+10 more)

### Community 138 - "uf"
Cohesion: 0.12
Nodes (17): fa(), A1(), d8(), Kk(), ly(), mb(), $O(), oy() (+9 more)

### Community 139 - "MakerError"
Cohesion: 0.16
Nodes (3): _line(), MakerError, number()

### Community 140 - "Any"
Cohesion: 0.16
Nodes (8): brief_fields(), _mode_answer(), cover_choice_hints(), cover_text_fields(), field_sources(), resolve_text_fields(), template_choice_hints(), typed_value()

### Community 141 - "CreativeMode"
Cohesion: 0.17
Nodes (4): CreativeMode, ModeLibrary, parse_mode(), _range()

### Community 142 - "Dn"
Cohesion: 0.14
Nodes (17): As, Dn(), En(), fs(), hl(), iu(), js(), mi() (+9 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "Cm"
Cohesion: 0.19
Nodes (15): Cm(), c(), i(), l(), o(), r(), s(), xM() (+7 more)

### Community 145 - "Eb"
Cohesion: 0.20
Nodes (15): Eb(), c(), f(), i(), l(), o(), r(), u() (+7 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "llm/__init__.py"
Cohesion: 0.17
Nodes (7): describe(), known_servers(), _ollama_url(), split_ref(), native_writers(), Route, route()

### Community 148 - "operations.py"
Cohesion: 0.21
Nodes (10): apply(), editor_view(), _fit_notes(), _from_change(), _ids(), _int(), model_view(), track() (+2 more)

### Community 149 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 150 - "variables.py"
Cohesion: 0.24
Nodes (11): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+3 more)

### Community 152 - "Library"
Cohesion: 0.30
Nodes (3): Library, load(), _named()

### Community 153 - "load"
Cohesion: 0.15
Nodes (5): adapters(), AudioModel, _ensure_registered(), load(), PlenioAudioModelLoader

### Community 154 - "bar_match.py"
Cohesion: 0.21
Nodes (6): _bar_prints(), bar_prints(), has_evidence(), match_bars(), _score(), _voice_print()

### Community 155 - "template_workflows"
Cohesion: 0.18
Nodes (7): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), template_workflows(), brief_outputs()

### Community 156 - "admit"
Cohesion: 0.14
Nodes (7): admit(), _error(), guarded(), wrapper(), register(), register(), bearer()

### Community 157 - "romanize.py"
Cohesion: 0.18
Nodes (4): _devanagari(), in_lyrics_script(), romanize(), script()

### Community 158 - ".execute"
Cohesion: 0.18
Nodes (4): level_of(), best(), Choice, needs_another()

### Community 160 - "jm"
Cohesion: 0.44
Nodes (13): jm(), a(), b(), c(), h(), i(), l(), m() (+5 more)

### Community 161 - "player_open"
Cohesion: 0.18
Nodes (4): player_open(), _self_url(), default_folders(), state_dir()

### Community 162 - "bm"
Cohesion: 0.26
Nodes (11): bb(), bm(), a(), i(), n(), r(), s(), ym() (+3 more)

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "Path"
Cohesion: 0.27
Nodes (6): _key(), misplaced_file(), model_roots(), sibling_folders(), _yue2_checkpoint(), yue2_checkpoint_problem()

### Community 166 - "lb"
Cohesion: 0.33
Nodes (11): lb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 171 - "Tx"
Cohesion: 0.20
Nodes (10): Oo(), bx(), Cx(), kx(), Mx(), Sx(), To(), Tx() (+2 more)

### Community 172 - "mm"
Cohesion: 0.33
Nodes (8): mm(), c(), i(), l(), o(), r(), s(), u()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 176 - "Ex"
Cohesion: 0.31
Nodes (8): $d(), Ex(), Ix(), Lx(), nb(), Nx(), Rx(), tb()

### Community 178 - "FC"
Cohesion: 0.42
Nodes (9): FC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 179 - "_m"
Cohesion: 0.28
Nodes (7): _m(), e(), n(), t(), p3, u2(), Yd()

### Community 181 - "error_response"
Cohesion: 0.25
Nodes (3): error_response(), _without_paths(), public_error()

### Community 182 - "song_row"
Cohesion: 0.32
Nodes (4): listing(), matches(), song_id(), song_row()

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

### Community 194 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 195 - "parse_components"
Cohesion: 0.60
Nodes (3): parse_catalogue(), parse_components(), _variant()

### Community 197 - "party_date"
Cohesion: 0.40
Nodes (3): entry(), party_date(), party_maker()

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 203 - "uM"
Cohesion: 1.00
Nodes (4): uM(), e(), n(), t()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

## Knowledge Gaps
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `qC`, `k5`, `a`, `ko`, `uf`, `n`, `V2`, `Cm`, `Eb`, `jm`, `bm`, `lb`, `vf`, `Tx`, `mm`, `Ex`, `d3`, `_t`, `FC`, `_m`, `lf`, `Ox`, `BC`, `V6`, `HC`, `RC`, `fm`, `_S`, `uM`, `Xw`, `pe`, `er`, `sw`, `hs`, `ke`, `ac`, `km`, `jC`, `aM`, `ts`, `wm`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `dk()` and `o4()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.00268659078165688 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `re`, `export.py`, `models.py`, `Score`, `song_api_v2.py`, `host.py`, `TemplateLibrary`, `Any`, `CreativeMode`, `core/brief.py`, `song_api_v1.py`, `song_api.py`, `setup.py`, `TokenStore`, `release.py`, `llm/__init__.py`, `Library`, `load`, `template_workflows`, `shared.py`, `evaluate.py`, `audio/refine.py`, `player_open`, `StreamResponse`, `Policy`, `yue2_abc_tools.py`, `continuation.py`, `routes.py`, `audio/hq.py`, `as_channels`, `nodes/stems.py`, `parse_components`, `math`, `choose`, `.execute`, `sheet_music.py`, `sheet.py`, `catalog.py`, `PartySongs`, `audio/stems.py`, `core/access.py`, `client.py`, `.execute`, `nodes/brief_list.py`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Are the 30 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 30 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.025573961057832027 - nodes in this community are weakly interconnected._
- **Why does `PartySongs` connect `PartySongs` to `re`, `._form_from_studio`, `TemplateLibrary`, `PlenioUserError`, `MakerError`, `Library`, `server.py`, `.request_of`, `make_handler`, `.view`, `.events`, `.create`, `Any`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._