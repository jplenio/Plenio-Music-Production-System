# Graph Report - plenio  (2026-12-14)

## Corpus Check
- 241 files · ~409,310 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 11420 nodes · 28248 edges · 277 communities (199 shown, 78 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1740 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73a928fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- nodes/__init__.py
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
- $$
- canonical.py
- Accounts
- llm/runtime.py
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
- make-DwtuGqyj.js
- n
- _t
- a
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
- gs
- pM
- minimax.py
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
- pe
- er
- sw
- cl
- wf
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
- .remake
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
- ace_plan.py
- modeling_qwen3_asr.py
- apply
- client.py
- search.py
- qf
- check
- arguments
- song_api_doc_v2.py
- Hi
- .execute
- Qwen3ASRConfig
- _m
- qu
- wm
- UniverSR
- nodes/brief_list.py
- cache.py
- iw
- serve_guests
- ._fetch
- server.py
- spectral_ops.py
- thin.py
- qC
- VideoJobs
- Job
- launch.py
- qwen3_asr/__init__.py
- hf
- models.py
- EventHub
- ace_music_flash.py
- ko
- bt
- Any
- Sm
- choose
- Dn
- player_api.py
- Cm
- Asset
- TokenStore
- review.py
- problem_report.py
- syllables.py
- variables.py
- KC
- Library
- s
- bar_match.py
- GC
- SongApiError
- romanize.py
- lyrics_asr.py
- SongBrief
- jm
- attend.py
- prepare
- .forward
- _detect_and_fix_repetitions
- Converter
- lb
- get_max_seqlen
- path.py
- _Handler
- Measured
- Tx
- mm
- gemma.py
- wrap_at
- Jl
- Ex
- d3
- FC
- zi
- Ox
- qC
- output_directory
- request_for
- V6
- RC
- SinusoidalTimeEmbedding
- km
- .request_of
- UC
- with_preset
- xm
- gguf_metadata
- ModelFile
- .__init__
- llm/__init__.py
- .full
- _S
- _fix_timestamps
- jC
- unet.py
- Template
- Xw
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- token_of
- WC
- _cpu_name
- README.md
- hb
- zM
- fb
- read_state
- Field
- Eb
- nb
- StudioLaunchError
- jl
- Lx
- sM
- tM
- zx
- BC
- FC
- start
- PlenioPreset
- Input
- ._too_long
- PC
- .root
- ._studio_values
- instance_id
- ES
- Jw
- log_lines
- known_servers

## God Nodes (most connected - your core abstractions)
1. `$$` - 1420 edges
2. `$$` - 1410 edges
3. `PlenioUserError` - 219 edges
4. `Score` - 128 edges
5. `PlenioValidationError` - 122 edges
6. `Note` - 102 edges
7. `n()` - 96 edges
8. `make_handler()` - 90 edges
9. `Report` - 82 edges
10. `PartySongs` - 80 edges

## Surprising Connections (you probably didn't know these)
- `system_facts()` --uses--> `ModelFile`  [INFERRED]
  comfy/host.py → core/models.py
- `score_variables()` --uses--> `PlenioError`  [INFERRED]
  comfy/nodes/export.py → core/errors.py
- `PlenioExportRelease` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/export.py → core/errors.py
- `PlenioExportRelease` --uses--> `Report`  [INFERRED]
  comfy/nodes/export.py → core/reports.py
- `PlenioExportRelease` --uses--> `Status`  [INFERRED]
  comfy/nodes/export.py → core/reports.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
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

## Communities (277 total, 78 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (729): $$, _1, $3, $5, $6, $7, $9, A2 (+721 more)

### Community 1 - "nodes/__init__.py"
Cohesion: 0.02
Nodes (44): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), harmony_text(), _markdown(), PlenioApplyArrangement (+36 more)

### Community 2 - "make-ajiqtSmd.js"
Cohesion: 0.01
Nodes (162): $a, aa, af, Al, An(), au, Ba, bc (+154 more)

### Community 3 - "k5"
Cohesion: 0.02
Nodes (154): a2(), A3(), A5(), Ad(), Ah(), b3, B3(), b5() (+146 more)

### Community 4 - "collections_abc"
Cohesion: 0.02
Nodes (48): explorer(), show_folder(), exe(), find_programs(), remember_start(), repeatable(), _free_bytes(), PlenioSongSheet (+40 more)

### Community 5 - "export.py"
Cohesion: 0.02
Nodes (86): brief_variables(), expand_tags(), loaded_file(), made_facts(), _md5(), _metadata(), _output_place(), _plain() (+78 more)

### Community 6 - "a"
Cohesion: 0.06
Nodes (145): Co(), ga(), il(), $1(), $8(), a(), be(), Bi() (+137 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (82): PlenioValidationError, ChordSymbol, _key_plan(), KeyChange, new_score(), Score, Section, _label() (+74 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (41): _approve(), create_job(), _create_job(), events(), index(), job_answer(), job_approve(), job_bars() (+33 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (58): comfy_entrypoint(), PlenioExtension, ace_compose(), _ace_music_flash_model(), _AceMusicFlashTokenizer, add_sibling_folders(), audio_batch(), audio_facts() (+50 more)

### Community 10 - "n"
Cohesion: 0.02
Nodes (96): ab(), s(), AC(), c(), d(), f(), o(), p() (+88 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (71): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+63 more)

### Community 12 - "Library"
Cohesion: 0.04
Nodes (37): from_reports(), base_title(), brief_facts(), choice(), field_value(), _brief_node(), _component_titles(), _creativity() (+29 more)

### Community 13 - "core/brief.py"
Cohesion: 0.03
Nodes (49): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+41 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (52): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+44 more)

### Community 15 - "V2"
Cohesion: 0.03
Nodes (67): aa, al, ao(), Aw(), Ay(), BB, bo, c2() (+59 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (56): comfyui_version(), input_directory(), interrupt(), prompt_server(), tls_enabled(), _body(), briefs(), cancel_prompt() (+48 more)

### Community 17 - "song_api.py"
Cohesion: 0.06
Nodes (32): api_templates(), brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside() (+24 more)

### Community 18 - "modelplan.py"
Cohesion: 0.10
Nodes (18): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), Plan (+10 more)

### Community 19 - "Note"
Cohesion: 0.03
Nodes (87): clean(), _modulations(), _pivots(), fits(), _triad(), BarChoice, chord_name(), clashes() (+79 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (37): CreativeMode, writer_lines(), EngineInfo, rules_for(), tags_only(), artwork_rule(), _blocks(), compose() (+29 more)

### Community 22 - "make_handler"
Cohesion: 0.09
Nodes (54): session_cookie(), ratings_of(), error(), from_this_computer(), make_handler(), _api_error(), _api_events(), _api_songs() (+46 more)

### Community 23 - "lyric_layout.py"
Cohesion: 0.04
Nodes (46): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+38 more)

### Community 25 - "bars.py"
Cohesion: 0.06
Nodes (31): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+23 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (31): _raw_line(), arpeggio(), Bar, bars_of(), below_voice(), chord_classes(), _chord_classes_or_key(), chord_root() (+23 more)

### Community 27 - "yue2.py"
Cohesion: 0.05
Nodes (43): error(), Finding, has_errors(), info(), summarize(), warning(), check_budget(), check_lyrics() (+35 more)

### Community 28 - "shared.py"
Cohesion: 0.14
Nodes (12): AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), ensure_asset(), ensure_asset_in(), Fetcher, http_fetch() (+4 more)

### Community 29 - "midi.py"
Cohesion: 0.06
Nodes (35): _power_of_two(), problems(), canonical_guide(), _chunk(), _Event, export_midi(), notes_track(), _firsts() (+27 more)

### Community 30 - "evaluate.py"
Cohesion: 0.07
Nodes (14): effective_review(), evaluate_sheet(), _manual_lyrics_note(), SheetEvaluation, approval_matches(), DocStatus, needs_upstream(), normalize_document() (+6 more)

### Community 31 - "refine"
Cohesion: 0.07
Nodes (16): ConditionedEngine, crossover(), Engine, _fade(), filter_zero_delay(), lowpass_kernel(), _lufs(), measure_bandwidth() (+8 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.10
Nodes (18): decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout() (+10 more)

### Community 33 - "$$"
Cohesion: 0.00
Nodes (777): $$, _1, _2, $3, $6, $7, $9, a2 (+769 more)

### Community 34 - "canonical.py"
Cohesion: 0.04
Nodes (30): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+22 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.05
Nodes (25): start(), remember_start(), PlenioCancelledError, PlenioWorkerError, enabled(), has(), load(), summary() (+17 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (24): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (27): Inventory, readiness(), size_text(), worst(), _addon_line(), _asset_rows(), _cell(), check_system() (+19 more)

### Community 40 - "setup.py"
Cohesion: 0.05
Nodes (47): drive_of(), is_interrupted(), load_config(), model_folder(), model_folders(), user_directory(), access_check(), probe() (+39 more)

### Community 41 - "lyrics_fit.py"
Cohesion: 0.07
Nodes (33): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+25 more)

### Community 42 - "vf"
Cohesion: 0.06
Nodes (39): a8(), aj(), b8(), B8, bf(), by(), cr(), df() (+31 more)

### Community 43 - "apply.py"
Cohesion: 0.03
Nodes (71): _failed(), _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), fallback() (+63 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.10
Nodes (21): _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton, AbcError (+13 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (14): Attend, Attention, BandSplit, default(), exists(), FeedForward, l2norm(), LinearAttention (+6 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.06
Nodes (25): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not(), alike(), _cased() (+17 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "make-DwtuGqyj.js"
Cohesion: 0.01
Nodes (358): _a, $a(), aa, ac, af, Ai(), al(), ao (+350 more)

### Community 49 - "n"
Cohesion: 0.02
Nodes (156): Ls(), $4(), $5(), a3(), A4(), aa(), af(), Ah() (+148 more)

### Community 50 - "_t"
Cohesion: 0.05
Nodes (53): Wr(), $2(), $4(), A4(), b4(), d2(), d5(), e4() (+45 more)

### Community 51 - "a"
Cohesion: 0.06
Nodes (142): an(), ba(), ee(), Ms(), $1(), $2(), a(), a5() (+134 more)

### Community 52 - "alignment.py"
Cohesion: 0.08
Nodes (21): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+13 more)

### Community 53 - "lf"
Cohesion: 0.08
Nodes (8): K2(), l6(), lf, Q2, r6, rf, sf(), u1()

### Community 54 - "routes.py"
Cohesion: 0.06
Nodes (43): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+35 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.11
Nodes (26): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+18 more)

### Community 56 - "HC"
Cohesion: 0.12
Nodes (21): HC(), a(), c(), d(), f(), i(), l(), o() (+13 more)

### Community 57 - "song_page.py"
Cohesion: 0.08
Nodes (27): _block(), _card(), clock(), composer_facts(), _composer_name(), _copyable(), date_time(), describe_creativity() (+19 more)

### Community 58 - "as_channels"
Cohesion: 0.10
Nodes (14): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target, delay(), apply() (+6 more)

### Community 59 - "audio/loudness.py"
Cohesion: 0.15
Nodes (12): _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), measure(), Measurement (+4 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (28): words_of(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "fm"
Cohesion: 0.03
Nodes (80): ai(), aM(), d(), E(), f(), k(), P(), S() (+72 more)

### Community 62 - "unet.py"
Cohesion: 0.16
Nodes (3): EulerSolver, ODE, Solver

### Community 63 - "gs"
Cohesion: 0.03
Nodes (98): b3, Bs(), bw(), Ca(), Cn(), d5(), Da(), Dd() (+90 more)

### Community 64 - "pM"
Cohesion: 0.04
Nodes (82): ae(), $b(), n(), r(), s(), Bi, bM(), br() (+74 more)

### Community 65 - "minimax.py"
Cohesion: 0.06
Nodes (21): PlenioAceRender, PlenioAceScore, Budget, budget(), capabilities(), caption_sections(), describe_budget(), enforce_style() (+13 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.07
Nodes (12): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+4 more)

### Community 67 - "GuestHub"
Cohesion: 0.06
Nodes (4): GuestHub, entry(), party_date(), party_maker()

### Community 68 - "core/song_form.py"
Cohesion: 0.11
Nodes (18): _first(), _assemble(), better(), _blocks(), _fill(), Form, _form(), kind() (+10 more)

### Community 69 - "CoverBrief"
Cohesion: 0.10
Nodes (3): _needs(), PlenioComposePrompt, CoverBrief

### Community 70 - "math"
Cohesion: 0.13
Nodes (17): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+9 more)

### Community 71 - "llm.py"
Cohesion: 0.05
Nodes (24): free_memory(), llm_folders(), model_files(), text_encoder_folders(), answer_cache(), auto_writer(), _capital(), discovery() (+16 more)

### Community 72 - "blocks.py"
Cohesion: 0.12
Nodes (24): Block, _block_for(), _brief_output(), brief_outputs(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity() (+16 more)

### Community 73 - "PlenioUserError"
Cohesion: 0.08
Nodes (26): input_file(), ModeLibrary, parse_mode(), _range(), looks_like_token(), save_token(), _choice(), delay_bus() (+18 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.10
Nodes (17): Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class(), owned_words() (+9 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.07
Nodes (30): _cuts(), _fill(), _finish(), _first_start(), fit_warp(), _heard_starts(), HeardTiming, _increasing() (+22 more)

### Community 77 - ".execute"
Cohesion: 0.07
Nodes (14): _bar_prints(), PlenioTranscribeScore, PlenioVocalCheck, _reading(), _single(), merge_intervals(), timeline_from_dict(), TimelineBar (+6 more)

### Community 78 - "pe"
Cohesion: 0.09
Nodes (29): Ae(), Bn(), Cn(), Do(), ee(), en, In(), Ji (+21 more)

### Community 79 - "er"
Cohesion: 0.08
Nodes (39): Ai(), bl(), Bs(), ce(), cl(), dr(), el(), er() (+31 more)

### Community 80 - "sw"
Cohesion: 0.08
Nodes (6): Cu(), Da(), I2, nw(), sw, US

### Community 81 - "cl"
Cohesion: 0.03
Nodes (48): ga(), _a(), Ai(), B2, c1(), cl, co(), dy() (+40 more)

### Community 82 - "wf"
Cohesion: 0.04
Nodes (67): rr(), $8(), a1(), B4(), b8(), bf(), bn(), by() (+59 more)

### Community 83 - ".forward"
Cohesion: 0.10
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "sheet.py"
Cohesion: 0.09
Nodes (6): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), Series

### Community 86 - "require"
Cohesion: 0.04
Nodes (33): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), require() (+25 more)

### Community 87 - "catalog.py"
Cohesion: 0.10
Nodes (19): app_stores(), as_json(), discover(), Discovery, _file_in(), _hf_repo_folder(), _inside(), is_chat_model_file() (+11 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (9): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+1 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.11
Nodes (12): compressor_for(), _flag(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix(), Separator (+4 more)

### Community 92 - "ke"
Cohesion: 0.10
Nodes (25): bt(), He(), Ht(), it(), j(), ji(), jn(), jt() (+17 more)

### Community 94 - "numpy"
Cohesion: 0.09
Nodes (20): _attacks(), stem_notes(), close(), StemNote, _beat(), _chroma(), _clock(), _length_asked() (+12 more)

### Community 95 - "Any"
Cohesion: 0.09
Nodes (5): start_progress(), as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "ac"
Cohesion: 0.16
Nodes (30): A(), ac, b(), ca(), da(), Dt(), eu(), F() (+22 more)

### Community 98 - "zC"
Cohesion: 0.14
Nodes (20): BC(), n(), t(), zC(), ae(), B(), ce(), $e() (+12 more)

### Community 99 - "processing_qwen3_asr.py"
Cohesion: 0.09
Nodes (11): is_nagisa_available(), is_soynlp_available(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes, Files, Qwen3-ASR (vendored inference code) (+3 more)

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.08
Nodes (15): _appeared(), song_id(), embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc() (+7 more)

### Community 102 - "pitch.py"
Cohesion: 0.11
Nodes (12): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k() (+4 more)

### Community 103 - "core/access.py"
Cohesion: 0.07
Nodes (13): error_response(), guarded(), wrapper(), is_here(), register(), models_plan(), _address(), _addressed_here() (+5 more)

### Community 104 - "ace_plan.py"
Cohesion: 0.05
Nodes (30): missing_engines(), _output(), abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan() (+22 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.09
Nodes (11): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+3 more)

### Community 107 - "client.py"
Cohesion: 0.20
Nodes (16): Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+8 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "qf"
Cohesion: 0.04
Nodes (52): Ab(), i(), l(), m(), bk(), db(), DC(), a() (+44 more)

### Community 110 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 111 - "arguments"
Cohesion: 0.24
Nodes (5): arguments(), command(), last_root(), python_of(), remembered_start()

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.18
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "Hi"
Cohesion: 0.10
Nodes (14): Bi(), bo, Di(), fl(), Hi, ii(), je(), Ki() (+6 more)

### Community 114 - ".execute"
Cohesion: 0.17
Nodes (9): audio_items(), make_audio(), _choice(), _db(), _finish(), detail(), detail(), detail() (+1 more)

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "_m"
Cohesion: 0.36
Nodes (9): kb(), a(), e(), n(), t(), _m(), e(), n() (+1 more)

### Community 117 - "qu"
Cohesion: 0.31
Nodes (11): Do(), kl(), Ot, P3(), qu(), w6(), i(), l() (+3 more)

### Community 118 - "wm"
Cohesion: 0.07
Nodes (40): b2(), Bn(), c3(), d4(), dh(), ed(), gm(), e() (+32 more)

### Community 119 - "UniverSR"
Cohesion: 0.10
Nodes (5): OriginalCFMPath, CFGVectorFieldODE, TorchDiffeqSolver, UniverSR, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.14
Nodes (8): _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked, read_list()

### Community 121 - "cache.py"
Cohesion: 0.19
Nodes (5): _answer_from_dict(), _answer_to_dict(), AnswerCache, generate(), Result

### Community 122 - "iw"
Cohesion: 0.06
Nodes (11): aw(), Ew(), iw, Iw(), Lw(), Ma(), sw(), _w() (+3 more)

### Community 123 - "serve_guests"
Cohesion: 0.21
Nodes (19): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+11 more)

### Community 124 - "._fetch"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 125 - "server.py"
Cohesion: 0.05
Nodes (19): lan_addresses(), main(), read_songs(), make_library(), say(), measured_for(), Gateway, NetworkAccess (+11 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.14
Nodes (11): _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections(), thin(), _thin_chords() (+3 more)

### Community 128 - "qC"
Cohesion: 0.11
Nodes (12): qC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (4): file_name(), mux(), VideoJobs, videos_dir()

### Community 131 - "launch.py"
Cohesion: 0.20
Nodes (8): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player()

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "hf"
Cohesion: 0.08
Nodes (7): cf(), df, h1(), hf, N6(), ny, u6()

### Community 134 - "models.py"
Cohesion: 0.08
Nodes (26): _ace_music_flash_checkpoint(), file_problem(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices(), _layers() (+18 more)

### Community 135 - "EventHub"
Cohesion: 0.19
Nodes (4): Event, EventHub, _offer(), Subscriber

### Community 136 - "ace_music_flash.py"
Cohesion: 0.06
Nodes (22): Budget, budget(), capabilities(), _cut_section(), describe_budget(), enforce_style(), is_instrumental(), lyric_block() (+14 more)

### Community 137 - "ko"
Cohesion: 0.16
Nodes (18): ao(), Bo(), Ds(), Eo(), Fn(), Gs(), ko(), Ls() (+10 more)

### Community 138 - "bt"
Cohesion: 0.09
Nodes (26): fa(), A1(), Bs(), bt(), c8(), D1(), d8(), Dy() (+18 more)

### Community 139 - "Any"
Cohesion: 0.16
Nodes (3): _line(), MakerError, number()

### Community 140 - "Sm"
Cohesion: 0.07
Nodes (21): Am(), n(), t(), B3(), Bu(), Em(), le(), $m() (+13 more)

### Community 141 - "choose"
Cohesion: 0.07
Nodes (15): active_vram_gib(), comfy_loads_gemma4_12b(), current_prompt_id(), native_installed(), native_writer(), chosen_models(), _components(), _fetches_itself() (+7 more)

### Community 142 - "Dn"
Cohesion: 0.14
Nodes (17): As, Dn(), En(), fs(), hl(), iu(), js(), mi() (+9 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "Cm"
Cohesion: 0.19
Nodes (15): Cm(), c(), i(), l(), o(), r(), s(), xM() (+7 more)

### Community 145 - "Asset"
Cohesion: 0.08
Nodes (18): asset_root(), _asset_states(), _devices(), load_input_audio(), locate_model(), model_file(), models_directory(), system_facts() (+10 more)

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "problem_report.py"
Cohesion: 0.09
Nodes (12): PlenioSystemCheck, _public(), clean_text(), _cleaned(), _emptied(), empty_workflow(), nodes(), for_the_network() (+4 more)

### Community 149 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 150 - "variables.py"
Cohesion: 0.24
Nodes (11): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+3 more)

### Community 151 - "KC"
Cohesion: 0.11
Nodes (24): cb(), r(), s(), KC(), c(), d(), E(), f() (+16 more)

### Community 152 - "Library"
Cohesion: 0.30
Nodes (3): Library, load(), _named()

### Community 153 - "s"
Cohesion: 0.11
Nodes (28): at(), Be(), Ei(), et(), Fi(), Gl(), go(), ha() (+20 more)

### Community 154 - "bar_match.py"
Cohesion: 0.23
Nodes (6): bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 155 - "GC"
Cohesion: 0.12
Nodes (21): GC(), a(), f(), n(), r(), s(), u(), v() (+13 more)

### Community 156 - "SongApiError"
Cohesion: 0.11
Nodes (9): admit(), _error(), guarded(), wrapper(), register(), _editor(), wrapped(), bearer() (+1 more)

### Community 157 - "romanize.py"
Cohesion: 0.11
Nodes (7): _devanagari(), fold(), in_lyrics_script(), romanize(), script(), match_words(), pair_words()

### Community 158 - "lyrics_asr.py"
Cohesion: 0.04
Nodes (38): audio_sha256(), Progress, raise_if_interrupted(), asr_cache(), asr_notes(), language_code(), model_folder(), revision() (+30 more)

### Community 160 - "jm"
Cohesion: 0.44
Nodes (13): jm(), a(), b(), c(), h(), i(), l(), m() (+5 more)

### Community 161 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 162 - "prepare"
Cohesion: 0.09
Nodes (8): _fill_from_template(), prepare(), Prepared, _promoted_inputs(), _release_folder(), save_stems(), _seed_linked(), _sheet_state()

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "Converter"
Cohesion: 0.17
Nodes (5): Converter, _mode(), _Scope, _wanted(), WorkflowError

### Community 166 - "lb"
Cohesion: 0.33
Nodes (11): lb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 171 - "Tx"
Cohesion: 0.20
Nodes (10): Oo(), bx(), Cx(), kx(), Mx(), Sx(), To(), Tx() (+2 more)

### Community 172 - "mm"
Cohesion: 0.33
Nodes (8): mm(), c(), i(), l(), o(), r(), s(), u()

### Community 173 - "gemma.py"
Cohesion: 0.10
Nodes (10): Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback(), native_pick() (+2 more)

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 176 - "Ex"
Cohesion: 0.31
Nodes (8): $d(), Ex(), Ix(), Lx(), nb(), Nx(), Rx(), tb()

### Community 178 - "FC"
Cohesion: 0.42
Nodes (9): FC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 179 - "zi"
Cohesion: 0.13
Nodes (10): Bi(), fn, Ki(), Mo, _n(), Nn(), to(), Ui() (+2 more)

### Community 181 - "qC"
Cohesion: 0.17
Nodes (20): pb(), qC(), Ae(), B(), be(), de(), $e(), H() (+12 more)

### Community 182 - "output_directory"
Cohesion: 0.08
Nodes (15): output_directory(), _query_limit(), _into_input(), _read_song(), _record_of(), song_again(), song_file(), song_get() (+7 more)

### Community 183 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 185 - "V6"
Cohesion: 0.36
Nodes (8): D6(), Ka(), m1(), Nr(), q6(), U6(), V6(), y1()

### Community 186 - "RC"
Cohesion: 0.46
Nodes (8): RC(), a(), e(), i(), n(), o(), r(), s()

### Community 188 - "km"
Cohesion: 0.13
Nodes (7): Bd(), fh(), fn, km, Lu(), Sm(), Tm()

### Community 191 - "UC"
Cohesion: 0.13
Nodes (11): UC(), a(), b(), E(), l(), n(), p(), r() (+3 more)

### Community 192 - "with_preset"
Cohesion: 0.29
Nodes (4): load_presets(), Preset, template_changes(), with_preset()

### Community 193 - "xm"
Cohesion: 0.17
Nodes (14): xm(), a(), c(), d(), E(), f(), h(), l() (+6 more)

### Community 194 - "gguf_metadata"
Cohesion: 0.38
Nodes (5): gguf_architecture(), gguf_metadata(), number(), skip(), text()

### Community 195 - "ModelFile"
Cohesion: 0.13
Nodes (11): _installed(), model_catalogue(), by_file(), flat(), load_catalogue(), ModelFile, parse_catalogue(), parse_components() (+3 more)

### Community 197 - "llm/__init__.py"
Cohesion: 0.16
Nodes (9): model_identity(), request_key(), describe(), Model, split_ref(), memory_estimate(), native_writers(), Route (+1 more)

### Community 198 - ".full"
Cohesion: 0.14
Nodes (3): choices(), default(), field_of()

### Community 201 - "jC"
Cohesion: 0.17
Nodes (15): bb(), jC(), a(), c(), f(), i(), l(), o() (+7 more)

### Community 202 - "unet.py"
Cohesion: 0.16
Nodes (4): VectorFieldODE, ConditionalVectorFieldModel, ConvNeXtUNetCond, main()

### Community 203 - "Template"
Cohesion: 0.14
Nodes (5): brief_values(), _documents(), models_answer(), Template, template_for_record()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 209 - "WC"
Cohesion: 0.17
Nodes (14): gb(), a(), n(), GC(), vb(), WC(), a(), c() (+6 more)

### Community 248 - "hb"
Cohesion: 0.16
Nodes (12): hb(), d(), f(), h(), p(), v(), zC(), a() (+4 more)

### Community 249 - "zM"
Cohesion: 0.35
Nodes (13): zM(), a(), b(), h(), i(), l(), m(), n() (+5 more)

### Community 250 - "fb"
Cohesion: 0.29
Nodes (12): fb(), a(), c(), e(), i(), l(), n(), o() (+4 more)

### Community 251 - "read_state"
Cohesion: 0.29
Nodes (5): change(), read_state(), SetupState, update(), write_state()

### Community 253 - "Field"
Cohesion: 0.20
Nodes (4): _coerce(), wrong(), _effective(), Field

### Community 254 - "Eb"
Cohesion: 0.33
Nodes (8): Eb(), c(), f(), i(), l(), o(), r(), u()

### Community 255 - "nb"
Cohesion: 0.33
Nodes (8): nb(), c(), f(), i(), l(), o(), r(), u()

### Community 258 - "Lx"
Cohesion: 0.28
Nodes (8): Bx(), ib(), s(), Lx(), Nx(), Ox(), rb(), Rx()

### Community 259 - "sM"
Cohesion: 0.33
Nodes (8): Hf(), sM(), c(), i(), l(), o(), r(), s()

### Community 260 - "tM"
Cohesion: 0.39
Nodes (8): tM(), c(), i(), l(), o(), r(), s(), u()

### Community 263 - "BC"
Cohesion: 0.46
Nodes (8): BC(), a(), e(), i(), n(), o(), r(), s()

### Community 264 - "FC"
Cohesion: 0.29
Nodes (3): FC(), n(), t()

### Community 265 - "start"
Cohesion: 0.29
Nodes (3): start(), stop(), windowless()

### Community 269 - "PC"
Cohesion: 0.57
Nodes (7): PC(), c(), d(), f(), o(), p(), u()

## Knowledge Gaps
- **78 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PlenioUserError` connect `PlenioUserError` to `nodes/__init__.py`, `collections_abc`, `export.py`, `models.py`, `Score`, `song_api_v2.py`, `host.py`, `core/brief.py`, `choose`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `modelplan.py`, `Library`, `SongApiError`, `shared.py`, `lyrics_asr.py`, `refine`, `setup.py`, `continuation.py`, `routes.py`, `output_directory`, `audio/hq.py`, `as_channels`, `with_preset`, `ModelFile`, `llm/__init__.py`, `math`, `llm.py`, `.execute`, `require`, `catalog.py`, `PartySongs`, `audio/stems.py`, `client.py`, `.execute`, `nodes/brief_list.py`, `read_state`, `Field`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `$$` (e.g. with `c4()` and `Cr()`) actually correct?**
  _`$$` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.00268659078165688 - nodes in this community are weakly interconnected._
- **Why does `$$` connect `$$` to `Lx`, `sM`, `tM`, `hf`, `zx`, `BC`, `FC`, `Sm`, `PC`, `ES`, `Jw`, `KC`, `GC`, `make-DwtuGqyj.js`, `n`, `a`, `qC`, `gs`, `pM`, `UC`, `xm`, `jC`, `cl`, `wf`, `iw`, `qf`, `hb`, `zM`, `fb`, `nb`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `dk()` and `o4()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `nodes/__init__.py` be split into smaller, more focused modules?**
  _Cohesion score 0.02385271177217486 - nodes in this community are weakly interconnected._
- **Why does `$$` connect `$$` to `qC`, `k5`, `a`, `ko`, `bt`, `n`, `V2`, `Cm`, `jm`, `lb`, `vf`, `Tx`, `mm`, `Ex`, `d3`, `_t`, `FC`, `Ox`, `lf`, `HC`, `V6`, `RC`, `km`, `fm`, `_S`, `Xw`, `pe`, `er`, `sw`, `WC`, `ke`, `ac`, `zC`, `_m`, `qu`, `wm`, `Eb`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._