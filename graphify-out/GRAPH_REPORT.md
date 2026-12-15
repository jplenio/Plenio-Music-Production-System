# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 242 files · ~412,407 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8874 nodes · 22910 edges · 274 communities (199 shown, 75 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1306 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7439c9f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- core/brief.py
- make-D-zNiick.js
- a
- typing
- release.py
- n
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- edit.py
- ace_music_flash.py
- nodes/brief.py
- native.py
- A5
- song_api_v1.py
- song_api.py
- .execute
- Trouble
- Library
- writing.py
- make_handler
- Note
- StudioLauncher
- bars.py
- lines.py
- yue2.py
- Z2
- midi.py
- evaluate.py
- math
- workflow_prompt.py
- ds
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- DownloadManager
- setup.py
- re
- Gf
- apply.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- yf
- se
- Request
- plan.py
- alignment.py
- xc
- routes.py
- audio/hq.py
- XC
- nodes/stems.py
- audio/eq.py
- llm/__init__.py
- musicxml_import.py
- Any
- unet.py
- kf
- ace_plan.py
- client.py
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- numpy
- llm.py
- blocks.py
- effects.py
- workers/asr.py
- universr/_compat.py
- subtitles.py
- .execute
- sf
- qi
- gemma.py
- dependencies.py
- pM
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- arrangement/__init__.py
- .__init__
- require
- rs
- dw
- MakerError
- audio/stems.py
- Any
- Qwen3ASRProcessor
- Em
- Cs
- processing_qwen3_asr.py
- model
- other.py
- pitch.py
- core/access.py
- native_writer
- modeling_qwen3_asr.py
- apply
- .on_load
- search.py
- Wn
- ls
- song_api_doc_v2.py
- network.py
- .execute
- Qwen3ASRConfig
- server.py
- jC
- require
- UniverSR
- PlenioUserError
- models.py
- minimax.py
- serve_guests
- check
- ModelFile
- spectral_ops.py
- step_units
- .execute
- VideoJobs
- Job
- Path
- qwen3_asr/__init__.py
- oo
- state.py
- collections_abc
- bar_match.py
- launch.py
- hub.py
- PartySongs
- TemplateLibrary
- bb
- Im
- player_api.py
- Template
- msst/_compat.py
- TokenStore
- review.py
- PlenioError
- syllables.py
- variables.py
- Timeline
- Library
- t5
- report_files
- .execute
- SungLyrics
- romanize.py
- .remake
- skeleton.py
- core/creativity.py
- folders.py
- J5
- .forward
- _detect_and_fix_repetitions
- score
- attend.py
- get_max_seqlen
- path.py
- _Handler
- song_page.py
- request_for
- Series
- Pm
- wrap_at
- .execute
- .request_of
- ne
- nodes/loras.py
- le
- ModeLibrary
- ne
- songs.py
- .__init__
- Bx
- check_sung_lyrics
- SheetEvaluation
- Nm
- .__init__
- writer.py
- Rm
- lM
- yb
- qb
- sM
- discover
- downloads.py
- HeardTiming
- .full
- yr
- _fix_timestamps
- b3
- j6
- KC
- Yx
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- Any
- sha256_json
- lyric_layout.py
- README.md
- WC
- ._load
- Tokenizer
- SinusoidalTimeEmbedding
- qC
- Plan
- match_words
- gguf_metadata
- eb
- pb
- vb
- parse_components
- to_markdown
- workers/runtime.py
- FS
- instance_id
- fr
- s6
- native_pick
- series_key
- core/presets.py
- fit_warp
- move_song

## God Nodes (most connected - your core abstractions)
1. `$$` - 1431 edges
2. `PlenioUserError` - 206 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 99 edges
7. `make_handler()` - 87 edges
8. `Report` - 81 edges
9. `PartySongs` - 80 edges
10. `a()` - 73 edges

## Surprising Connections (you probably didn't know these)
- `shipped_blocks()` --uses--> `Block`  [INFERRED]
  comfy/shared.py → core/blocks.py
- `shipped_model_blocks()` --uses--> `Block`  [INFERRED]
  comfy/shared.py → core/blocks.py
- `ace_compose()` --uses--> `Sampling`  [INFERRED]
  comfy/host.py → core/creativity.py
- `_ace_sampling()` --uses--> `Sampling`  [INFERRED]
  comfy/host.py → core/creativity.py
- `PlenioEQ` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/eq.py → core/errors.py

## Import Cycles
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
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

## Communities (274 total, 75 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (750): $$, _1, $2, _3, $6, $7, $9, A3 (+742 more)

### Community 1 - "core/brief.py"
Cohesion: 0.11
Nodes (15): build_cover_brief(), build_song_brief(), closeness_value(), cover_choice_hints(), field_sources(), _fingerprint(), parse_template(), render_template() (+7 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (163): _a, aa, ac, af, al, Ar, au, ba (+155 more)

### Community 3 - "a"
Cohesion: 0.06
Nodes (144): ar(), Di(), Hi(), ka(), _l(), _o(), Ot(), Po() (+136 more)

### Community 4 - "typing"
Cohesion: 0.03
Nodes (32): PlenioAceRender, PlenioAceScore, PlenioBestTake, PlenioAbcComposer, PlenioComposerChoice, PlenioEngine, PlenioEQ, PlenioLocalLLM (+24 more)

### Community 5 - "release.py"
Cohesion: 0.02
Nodes (82): language_code(), asr_language(), brief_variables(), chosen_models(), expand_tags(), loaded_file(), made_facts(), _md5() (+74 more)

### Community 6 - "n"
Cohesion: 0.03
Nodes (108): $3, $4(), A1(), a4(), an, as(), aw(), B3() (+100 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (78): _apply_shifts(), _key_at(), _split_at(), PlenioValidationError, ChordSymbol, KeyChange, Score, Section (+70 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.06
Nodes (55): output_directory(), _body(), _query_limit(), _approve(), create_job(), _create_job(), _editor(), wrapped() (+47 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (63): ace_compose(), _ace_music_flash_model(), _ace_sampling(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states() (+55 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.06
Nodes (25): free_memory(), package_root(), temp_directory(), make_room(), asr_cache(), revision(), _run(), run_asr() (+17 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (74): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+66 more)

### Community 12 - "ace_music_flash.py"
Cohesion: 0.06
Nodes (23): Budget, budget(), capabilities(), _cut_section(), describe_budget(), enforce_style(), is_instrumental(), lyric_block() (+15 more)

### Community 13 - "nodes/brief.py"
Cohesion: 0.09
Nodes (21): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+13 more)

### Community 14 - "native.py"
Cohesion: 0.05
Nodes (48): check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+40 more)

### Community 15 - "A5"
Cohesion: 0.03
Nodes (76): a2(), A5(), Ah(), ao(), b2(), b5(), Bi(), bl() (+68 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.06
Nodes (40): interrupt(), prompt_server(), tls_enabled(), cancel_prompt(), _create(), create_job(), _extra(), _finished_record() (+32 more)

### Community 17 - "song_api.py"
Cohesion: 0.06
Nodes (44): _page_template(), api_templates(), brief_node(), _choices(), _coerce(), wrong(), _documents(), _effective() (+36 more)

### Community 18 - ".execute"
Cohesion: 0.17
Nodes (6): current_prompt_id(), _fetches_itself(), PlenioModelChoice, _value(), note_taken(), taken_in_this_run()

### Community 20 - "Library"
Cohesion: 0.06
Nodes (9): _appeared(), distinguish_titles(), read(), other_detail(), owned_files(), remove_song(), retired_folder(), _retrying() (+1 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (39): CreativeMode, writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), kept_share(), artwork_rule() (+31 more)

### Community 22 - "make_handler"
Cohesion: 0.10
Nodes (55): session_cookie(), sound_of(), error(), from_this_computer(), make_handler(), _api_error(), _api_events(), _api_songs() (+47 more)

### Community 23 - "Note"
Cohesion: 0.03
Nodes (100): _fit_line(), clean(), _modulations(), _pivots(), _prepare_lifts(), fits(), _spelled(), _triad() (+92 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.06
Nodes (15): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+7 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.08
Nodes (27): arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes(), countermelody() (+19 more)

### Community 27 - "yue2.py"
Cohesion: 0.07
Nodes (37): _arrangement_findings(), error(), Finding, info(), summarize(), warning(), check_budget(), check_lyrics() (+29 more)

### Community 28 - "Z2"
Cohesion: 0.03
Nodes (54): a6(), Aa(), ad(), ay(), bf(), c1(), dt, dT() (+46 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (40): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+32 more)

### Community 30 - "evaluate.py"
Cohesion: 0.12
Nodes (11): has_errors(), effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), approval_matches(), DocStatus, Resolution (+3 more)

### Community 31 - "math"
Cohesion: 0.06
Nodes (24): ConditionedEngine, _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), true_peak() (+16 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (22): Converter, default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout() (+14 more)

### Community 33 - "ds"
Cohesion: 0.05
Nodes (47): ae(), Ca(), ds(), eS(), r(), F3(), Gm(), a() (+39 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (26): _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key(), _Index (+18 more)

### Community 35 - "Accounts"
Cohesion: 0.08
Nodes (8): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key(), token_of(), token()

### Community 36 - "llm/runtime.py"
Cohesion: 0.04
Nodes (31): explorer(), show_folder(), exe(), find_programs(), start(), remember_start(), _free_bytes(), PlenioWorkerError (+23 more)

### Community 37 - "package.py"
Cohesion: 0.05
Nodes (24): Library, build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.11
Nodes (20): size_text(), worst(), _addon_line(), _asset_rows(), check_system(), Device, _file_findings(), Finding (+12 more)

### Community 40 - "setup.py"
Cohesion: 0.03
Nodes (69): active_vram_gib(), drive_of(), is_interrupted(), load_config(), locate_model(), model_folder(), model_folders(), user_directory() (+61 more)

### Community 41 - "re"
Cohesion: 0.08
Nodes (30): _align(), _answer_lines(), check(), _clean(), conform(), Fit, _fix(), _key() (+22 more)

### Community 42 - "Gf"
Cohesion: 0.05
Nodes (44): $b(), Bd(), cl(), db(), DC(), Dl(), Dx(), fb() (+36 more)

### Community 43 - "apply.py"
Cohesion: 0.08
Nodes (24): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), arrange(), _bars(), _complement(), _holding() (+16 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.20
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (15): Attend, Attention, BandSplit, BSRoformer, default(), exists(), FeedForward, l2norm() (+7 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.08
Nodes (19): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), draft_words(), _find() (+11 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 49 - "se"
Cohesion: 0.09
Nodes (25): bo(), De(), et(), go(), Hn(), ho, Js(), ke() (+17 more)

### Community 50 - "Request"
Cohesion: 0.08
Nodes (29): comfyui_version(), input_directory(), _acted(), download_cancel(), download_pause(), download_resume(), downloads_list(), findings_get() (+21 more)

### Community 51 - "plan.py"
Cohesion: 0.07
Nodes (22): _balanced(), closeness_text(), _fit_text(), _int(), _json_object(), melody_of(), _motif(), _name() (+14 more)

### Community 52 - "alignment.py"
Cohesion: 0.13
Nodes (14): align(), Alignment, AsrWord, _draft(), drop_inventions(), drop_known_inventions(), _is_head(), join_tokens() (+6 more)

### Community 53 - "xc"
Cohesion: 0.13
Nodes (37): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+29 more)

### Community 54 - "routes.py"
Cohesion: 0.05
Nodes (46): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), error_response(), export_sheet_music(), export_sheet_music_pending() (+38 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.10
Nodes (27): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+19 more)

### Community 56 - "XC"
Cohesion: 0.07
Nodes (31): bM(), Cb(), ci(), Cm(), O(), dM(), kb(), f() (+23 more)

### Community 57 - "nodes/stems.py"
Cohesion: 0.08
Nodes (14): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, stem_notes() (+6 more)

### Community 58 - "audio/eq.py"
Cohesion: 0.11
Nodes (17): _match_inputs(), _match_params(), _spectrum_grid(), _ui(), preset_library(), apply(), band_sos(), design_sos() (+9 more)

### Community 59 - "llm/__init__.py"
Cohesion: 0.13
Nodes (10): _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), describe(), Model, generate() (+2 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (29): words_of(), Element, _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed (+21 more)

### Community 61 - "Any"
Cohesion: 0.06
Nodes (29): from_reports(), base_title(), brief_facts(), choice(), field_value(), _brief_node(), _component_titles(), _creativity() (+21 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 63 - "kf"
Cohesion: 0.06
Nodes (37): _6(), i(), l(), o(), a8(), Bj(), D1(), El() (+29 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.09
Nodes (21): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+13 more)

### Community 65 - "client.py"
Cohesion: 0.20
Nodes (16): Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+8 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.07
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.07
Nodes (26): _check(), canonical_text(), from_abc(), musically_equal(), ScoreInternalError, to_abc(), TextResult, transform() (+18 more)

### Community 69 - "CoverBrief"
Cohesion: 0.08
Nodes (8): _needs(), PlenioComposePrompt, _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted(), CoverBrief

### Community 70 - "numpy"
Cohesion: 0.11
Nodes (17): _attacks(), _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono() (+9 more)

### Community 71 - "llm.py"
Cohesion: 0.05
Nodes (32): Progress, answer_cache(), auto_writer(), _capital(), discovery(), gemma_choice(), load_config(), runtimes() (+24 more)

### Community 72 - "blocks.py"
Cohesion: 0.11
Nodes (27): Block, _block_for(), _brief_output(), brief_outputs(), _composers(), current_blocks(), _fed_loaders(), follows_creativity() (+19 more)

### Community 73 - "effects.py"
Cohesion: 0.27
Nodes (9): _choice(), delay_bus(), effects_for(), _known(), _number_or(), _optional_number(), reverb(), reverb_bus() (+1 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.14
Nodes (16): Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class(), pieces() (+8 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.13
Nodes (10): drop_path(), ensure_dependencies(), _havable(), _install_timm(), forward(), __init__(), _install_torchdiffeq(), _module() (+2 more)

### Community 76 - "subtitles.py"
Cohesion: 0.09
Nodes (25): _cuts(), _fill(), _finish(), _increasing(), join_words(), _line_end(), _line_starts(), LyricLine (+17 more)

### Community 77 - ".execute"
Cohesion: 0.18
Nodes (6): _output(), choice(), engines_used(), provenance(), seconds(), summary()

### Community 78 - "sf"
Cohesion: 0.07
Nodes (33): $8(), bw(), c7(), d7(), Ed(), Fa(), gy(), h7() (+25 more)

### Community 79 - "qi"
Cohesion: 0.10
Nodes (13): ao(), Ao, Dn(), Eo(), Ji(), li(), qi, Qi() (+5 more)

### Community 80 - "gemma.py"
Cohesion: 0.12
Nodes (9): Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback(), pick() (+1 more)

### Community 81 - "dependencies.py"
Cohesion: 0.38
Nodes (3): _find(), OptionalPackage, probe()

### Community 82 - "pM"
Cohesion: 0.10
Nodes (26): fM(), hM(), pM(), a(), c(), d(), E(), f() (+18 more)

### Community 83 - ".forward"
Cohesion: 0.10
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "align.py"
Cohesion: 0.17
Nodes (10): _audio_chroma(), cached_estimate(), cached_follow(), estimate(), follow(), _match(), _path(), _score_chroma() (+2 more)

### Community 86 - "vocals.py"
Cohesion: 0.06
Nodes (18): adapters(), AudioModel, _ensure_registered(), load(), require(), audio_facts(), PlenioAudioModelLoader, PlenioVocalCheck (+10 more)

### Community 87 - "catalog.py"
Cohesion: 0.11
Nodes (17): app_stores(), _file_in(), gguf_architecture(), _hf_repo_folder(), is_chat_model_file(), known_servers(), _lm_studio_home(), _lm_studio_models() (+9 more)

### Community 88 - "arrangement/__init__.py"
Cohesion: 0.11
Nodes (17): _reask_round(), fallback(), Arrangement, skipped(), for_score(), Policy, schema(), _bar_count() (+9 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (10): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+2 more)

### Community 90 - "require"
Cohesion: 0.08
Nodes (21): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target, delay(), apply() (+13 more)

### Community 91 - "rs"
Cohesion: 0.07
Nodes (28): ab(), ai(), Am(), B1(), b9(), cf(), F1(), G8() (+20 more)

### Community 92 - "dw"
Cohesion: 0.09
Nodes (4): cw(), dw, H2, uw()

### Community 93 - "MakerError"
Cohesion: 0.16
Nodes (4): _line(), MakerError, number(), _release_folder_ok()

### Community 94 - "audio/stems.py"
Cohesion: 0.11
Nodes (12): compressor_for(), _flag(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix(), Separator (+4 more)

### Community 95 - "Any"
Cohesion: 0.10
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "Em"
Cohesion: 0.11
Nodes (23): Em(), a(), f(), n(), r(), s(), u(), v() (+15 more)

### Community 98 - "Cs"
Cohesion: 0.10
Nodes (22): aT(), Cs(), c(), i(), l(), o(), di(), If() (+14 more)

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
Cohesion: 0.11
Nodes (13): PlenioSungPitch, _separation_choices(), _summary(), _clean(), curve(), _despike(), _frames(), missing() (+5 more)

### Community 103 - "core/access.py"
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "native_writer"
Cohesion: 0.33
Nodes (3): comfy_loads_gemma4_12b(), native_installed(), native_writer()

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.14
Nodes (8): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of()

### Community 107 - ".on_load"
Cohesion: 0.09
Nodes (12): _reset_peak_memory(), watch_runs(), get(), guarded(), register(), register(), admit(), _error() (+4 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "Wn"
Cohesion: 0.25
Nodes (8): an(), Co(), ir(), kr(), Rn(), So(), Wn(), Mo()

### Community 111 - "ls"
Cohesion: 0.15
Nodes (23): j4(), K4(), ls(), a(), b(), h(), i(), l() (+15 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.17
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "network.py"
Cohesion: 0.07
Nodes (11): cookie_value(), door(), forwarded_head(), Gateway, GatewayHandler, Head, NetworkAccess, new_token() (+3 more)

### Community 114 - ".execute"
Cohesion: 0.08
Nodes (16): audio_items(), make_audio(), _choice(), _db(), _finish(), PlenioHQDeReverb, detail(), PlenioHQMastering (+8 more)

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "server.py"
Cohesion: 0.04
Nodes (25): new_id(), _default_mode(), lan_addresses(), main(), read_songs(), say(), measured_for(), ratings_of() (+17 more)

### Community 117 - "jC"
Cohesion: 0.12
Nodes (12): jC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 118 - "require"
Cohesion: 0.04
Nodes (24): Adapter, read_weights(), register(), soft_empty_cache(), torch_device(), BSRoformerSeparator, _fade(), instruments_of() (+16 more)

### Community 119 - "UniverSR"
Cohesion: 0.10
Nodes (4): OriginalCFMPath, UniverSR, ConvNeXtUNetCond, AmplitudeCompressedComplexSTFT

### Community 120 - "PlenioUserError"
Cohesion: 0.09
Nodes (21): input_file(), load_input_audio(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick() (+13 more)

### Community 121 - "models.py"
Cohesion: 0.18
Nodes (17): _ace_music_flash_checkpoint(), _flux2_klein(), _flux2_vae(), _gemma4(), _layer_indices(), _layers(), _minimax_dit(), _minimax_text_encoder() (+9 more)

### Community 122 - "minimax.py"
Cohesion: 0.08
Nodes (16): Budget, budget(), capabilities(), caption_sections(), describe_budget(), enforce_style(), estimate_tokens(), instrumental_sections() (+8 more)

### Community 123 - "serve_guests"
Cohesion: 0.15
Nodes (23): entry(), serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest() (+15 more)

### Community 124 - "check"
Cohesion: 0.20
Nodes (4): check(), model_page(), _NoRedirect, _probe()

### Community 125 - "ModelFile"
Cohesion: 0.13
Nodes (10): by_file(), flat(), Inventory, load_catalogue(), ModelFile, Readiness, readiness(), take_inventory() (+2 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 128 - ".execute"
Cohesion: 0.11
Nodes (12): asr_notes(), _heard_lines(), _language(), _note_for(), PlenioApplyHeardCheck, done(), PlenioComposeHeardCheck, _song() (+4 more)

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (4): file_name(), mux(), VideoJobs, videos_dir()

### Community 130 - "Job"
Cohesion: 0.15
Nodes (3): Job, JobStore, _replace()

### Community 131 - "Path"
Cohesion: 0.14
Nodes (7): file_problem(), _key(), misplaced_file(), model_roots(), read_header(), sibling_folders(), yue2_checkpoint_problem()

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "oo"
Cohesion: 0.17
Nodes (4): jo(), oo, or(), _r()

### Community 134 - "state.py"
Cohesion: 0.16
Nodes (5): needs_upstream(), _check_kind(), DocEntry, DocState, parse_sheet_state()

### Community 135 - "collections_abc"
Cohesion: 0.09
Nodes (8): Event, EventHub, _offer(), Subscriber, TooManyStreamsError, caption(), fallback_note(), for_yue2()

### Community 136 - "bar_match.py"
Cohesion: 0.23
Nodes (6): bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 137 - "launch.py"
Cohesion: 0.20
Nodes (8): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player()

### Community 138 - "hub.py"
Cohesion: 0.16
Nodes (7): classify(), classify_error(), _header(), mirrored(), no_room(), Refusal, _seconds()

### Community 141 - "bb"
Cohesion: 0.16
Nodes (12): bb(), d(), f(), h(), p(), v(), YC(), a() (+4 more)

### Community 142 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "Template"
Cohesion: 0.13
Nodes (8): brief_values(), model_of(), models_answer(), _prompt_node(), request_from_record(), Template, template_for_record(), _unique()

### Community 145 - "msst/_compat.py"
Cohesion: 0.17
Nodes (10): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+2 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "PlenioError"
Cohesion: 0.05
Nodes (21): comfy_entrypoint(), PlenioExtension, budget_check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text() (+13 more)

### Community 149 - "syllables.py"
Cohesion: 0.11
Nodes (16): estimate_syllables(), _capital(), shorten(), _shorter(), Lyrics, count(), count_word(), _cuts() (+8 more)

### Community 150 - "variables.py"
Cohesion: 0.24
Nodes (11): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+3 more)

### Community 151 - "Timeline"
Cohesion: 0.19
Nodes (3): matches_score(), Timeline, timeline_from_dict()

### Community 152 - "Library"
Cohesion: 0.26
Nodes (3): Library, load(), _named()

### Community 153 - "t5"
Cohesion: 0.20
Nodes (13): $5(), ef(), g2(), ia(), p2(), Sr(), t5(), p() (+5 more)

### Community 154 - "report_files"
Cohesion: 0.19
Nodes (7): log_lines(), build(), _cleaned(), _emptied(), empty_workflow(), nodes(), report_files()

### Community 155 - ".execute"
Cohesion: 0.21
Nodes (4): _cover_findings(), _follow_series(), _form_findings(), _markdown()

### Community 157 - "romanize.py"
Cohesion: 0.15
Nodes (5): _devanagari(), fold(), in_lyrics_script(), romanize(), script()

### Community 159 - "skeleton.py"
Cohesion: 0.11
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 160 - "core/creativity.py"
Cohesion: 0.15
Nodes (7): PlenioCreativity, creativity_level(), creativity_value(), describe(), Sampling, sampling(), writer_lines()

### Community 161 - "folders.py"
Cohesion: 0.13
Nodes (8): Folder, forget(), list_dirs(), load(), places(), save(), validate(), make_library()

### Community 162 - "J5"
Cohesion: 0.15
Nodes (13): Dh(), e4(), Fh(), hs(), Ht, J5(), na(), Q5() (+5 more)

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "score"
Cohesion: 0.16
Nodes (6): raise_if_interrupted(), level_of(), score(), best(), Choice, needs_another()

### Community 166 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "song_page.py"
Cohesion: 0.06
Nodes (32): decode(), Measured, work(), work(), _block(), _card(), clock(), composer_facts() (+24 more)

### Community 173 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - ".execute"
Cohesion: 0.22
Nodes (4): resolve_length(), loop_depth(), steps(), _whole()

### Community 176 - ".request_of"
Cohesion: 0.20
Nodes (3): _own_release(), template_of(), _today()

### Community 177 - "ne"
Cohesion: 0.14
Nodes (21): Bi(), bs(), ft(), $i(), ii(), io(), Jl(), Jt() (+13 more)

### Community 178 - "nodes/loras.py"
Cohesion: 0.27
Nodes (3): _lora_files(), PlenioLoras, _slot_inputs()

### Community 179 - "le"
Cohesion: 0.11
Nodes (29): Bn(), ct(), er(), Fi(), Fn(), kl(), Ks(), le() (+21 more)

### Community 180 - "ModeLibrary"
Cohesion: 0.17
Nodes (4): canonical_name(), ModeLibrary, parse_mode(), _range()

### Community 181 - "ne"
Cohesion: 0.07
Nodes (35): Al(), cl(), Do(), En(), fl(), Fo(), Fs(), fs (+27 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 185 - "check_sung_lyrics"
Cohesion: 0.20
Nodes (4): _alignment_pairs(), check_sung_lyrics(), LyricsCheck, normalize_words()

### Community 187 - "Nm"
Cohesion: 0.25
Nodes (8): jf(), Nm(), c(), i(), l(), o(), r(), s()

### Community 189 - "writer.py"
Cohesion: 0.28
Nodes (4): split_ref(), native_writers(), Route, route()

### Community 190 - "Rm"
Cohesion: 0.29
Nodes (9): k3(), Rm(), c(), i(), l(), o(), r(), s() (+1 more)

### Community 191 - "lM"
Cohesion: 0.27
Nodes (9): lM(), c(), d(), f(), i(), l(), p(), s() (+1 more)

### Community 192 - "yb"
Cohesion: 0.33
Nodes (11): yb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 193 - "qb"
Cohesion: 0.33
Nodes (8): qb(), c(), f(), i(), l(), o(), r(), u()

### Community 194 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 195 - "discover"
Cohesion: 0.22
Nodes (5): as_json(), discover(), Discovery, _probe(), list_models()

### Community 196 - "downloads.py"
Cohesion: 0.22
Nodes (3): _sha256(), _whole(), occupied()

### Community 197 - "HeardTiming"
Cohesion: 0.28
Nodes (5): _first_start(), _heard_starts(), HeardTiming, _stretched(), timing_for()

### Community 198 - ".full"
Cohesion: 0.13
Nodes (4): length_seconds(), choices(), default(), field_of()

### Community 199 - "yr"
Cohesion: 0.22
Nodes (5): ah, J8(), jg(), k7, yr()

### Community 202 - "j6"
Cohesion: 0.28
Nodes (9): j6(), j8, K6(), Ly(), Ny(), oy(), S1(), Ty() (+1 more)

### Community 203 - "KC"
Cohesion: 0.42
Nodes (9): KC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 207 - "Any"
Cohesion: 0.29
Nodes (3): Budget, capabilities(), describe_budget()

### Community 210 - "lyric_layout.py"
Cohesion: 0.04
Nodes (50): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+42 more)

### Community 224 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 250 - "qC"
Cohesion: 0.57
Nodes (7): qC(), c(), d(), f(), o(), p(), u()

### Community 253 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 254 - "eb"
Cohesion: 0.40
Nodes (6): d9(), eb(), e(), t(), Ir(), Q1()

### Community 255 - "pb"
Cohesion: 0.53
Nodes (5): pb(), a(), e(), n(), t()

### Community 256 - "vb"
Cohesion: 0.40
Nodes (3): vb(), r(), s()

### Community 257 - "parse_components"
Cohesion: 0.60
Nodes (3): parse_catalogue(), parse_components(), _variant()

### Community 258 - "to_markdown"
Cohesion: 0.40
Nodes (3): _cell(), _finding_line(), to_markdown()

### Community 262 - "fr"
Cohesion: 0.10
Nodes (29): ai(), ci(), cr(), dr(), Ea(), fr(), gl(), Gs() (+21 more)

### Community 266 - "core/presets.py"
Cohesion: 0.15
Nodes (7): _ids(), PlenioPreset, load_presets(), offered(), Preset, template_changes(), with_preset()

## Knowledge Gaps
- **75 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `vb`, `a`, `FS`, `n`, `fr`, `s6`, `bb`, `Im`, `A5`, `t5`, `Z2`, `ds`, `J5`, `Gf`, `Pm`, `yf`, `le`, `xc`, `XC`, `Bx`, `Nm`, `Rm`, `kf`, `lM`, `qb`, `sM`, `yb`, `yr`, `b3`, `j6`, `KC`, `Yx`, `sf`, `pM`, `rs`, `dw`, `WC`, `Em`, `Cs`, `Wn`, `ls`, `jC`, `qC`, `eb`, `pb`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.0025799960010061984 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `core/brief.py`, `parse_components`, `typing`, `release.py`, `state.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `core/presets.py`, `TemplateLibrary`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `PlenioError`, `Library`, `math`, `core/creativity.py`, `score`, `setup.py`, `.execute`, `continuation.py`, `Request`, `ModeLibrary`, `routes.py`, `songs.py`, `audio/hq.py`, `nodes/stems.py`, `audio/eq.py`, `writer.py`, `client.py`, `llm.py`, `effects.py`, `vocals.py`, `catalog.py`, `require`, `audio/stems.py`, `.execute`, `models.py`, `serve_guests`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Are the 17 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 17 INFERRED edges - model-reasoned connections that need verification._
- **Should `core/brief.py` be split into smaller, more focused modules?**
  _Cohesion score 0.11051693404634581 - nodes in this community are weakly interconnected._
- **Are the 87 inferred relationships involving `Score` (e.g. with `PlenioValidationError` and `export_midi()`) actually correct?**
  _`Score` has 87 INFERRED edges - model-reasoned connections that need verification._