# Graph Report - plenio  (2026-12-15)

## Corpus Check
- 242 files · ~411,328 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8895 nodes · 22935 edges · 261 communities (190 shown, 71 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1330 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2d7fddb8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- typing
- make-D-zNiick.js
- g
- collections_abc
- release.py
- Pt
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- edit.py
- budget
- core/brief.py
- native.py
- choose
- song_api_v1.py
- song_api.py
- modelplan.py
- Note
- Library
- writing.py
- make_handler
- Note
- StudioLauncher
- bars.py
- lines.py
- yue2.py
- n
- midi.py
- evaluate.py
- audio/loudness.py
- workflow_prompt.py
- yf
- canonical.py
- Accounts
- LocalServer
- package.py
- system.py
- DownloadManager
- setup.py
- re
- kf
- apply.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- Z2
- se
- .execute
- fb
- alignment.py
- xc
- routes.py
- audio/hq.py
- rs
- song_page.py
- rs
- pM
- musicxml_import.py
- library.py
- unet.py
- n
- ace_plan.py
- writing_rules
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- math
- fetch.py
- blocks.py
- effects.py
- workers/asr.py
- universr/_compat.py
- subtitles.py
- .execute
- dw
- qi
- fr
- system_facts
- Converter
- .forward
- analysis.py
- align.py
- vocals.py
- PlenioUserError
- auto_writer
- .__init__
- audio/stems.py
- ls
- jC
- Any
- numpy
- Any
- Qwen3ASRProcessor
- rules_for
- msst.py
- processing_qwen3_asr.py
- model
- other.py
- pitch.py
- core/access.py
- llm.py
- modeling_qwen3_asr.py
- apply
- .save
- search.py
- s
- PlenioConfig
- Any
- song_api_doc_v2.py
- launch.py
- .execute
- Qwen3ASRConfig
- NetworkAccess
- Em
- require
- UniverSR
- nodes/brief_list.py
- models.py
- Tokenizer
- serve_guests
- check
- State
- spectral_ops.py
- .starts
- .execute
- VideoJobs
- Job
- Template
- qwen3_asr/__init__.py
- guarded
- .separate
- EventHub
- UniverSREngine
- SheetEvaluation
- ._fetch
- PartySongs
- TemplateLibrary
- _guest
- split
- player_api.py
- openapi
- prepare
- TokenStore
- review.py
- report_files
- syllables.py
- variables.py
- model_facts
- dynamics.py
- bb
- Cm
- Im
- SungLyrics
- romanize.py
- visuals.py
- SongBrief
- Any
- main
- owned_files
- .forward
- _detect_and_fix_repetitions
- watch_runs
- workflow_blocks
- get_max_seqlen
- path.py
- _Handler
- Measured
- request_for
- Series
- torch_device
- wrap_at
- Cs
- .request_of
- ne
- Tokenizer
- le
- page_for
- ne
- songs.py
- .__init__
- Pm
- without_playing_directions
- Bx
- J5
- .__init__
- party_date
- register
- Nm
- Rm
- lM
- yb
- MakerError
- fit_warp
- _guarded
- ._form_from_studio
- _fix_timestamps
- sM
- j6
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- KC
- Yx
- lyric_layout.py
- README.md
- WC
- extension.py
- gguf_metadata
- token_of
- eb
- pb
- vb
- cr
- FS
- s6
- core/presets.py
- Input
- move_song

## God Nodes (most connected - your core abstractions)
1. `$$` - 1431 edges
2. `PlenioUserError` - 209 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 99 edges
7. `make_handler()` - 87 edges
8. `Report` - 82 edges
9. `PartySongs` - 80 edges
10. `a()` - 73 edges

## Surprising Connections (you probably didn't know these)
- `PlenioEQ` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/eq.py → core/errors.py
- `PlenioLoudness` --uses--> `Compressor`  [INFERRED]
  comfy/nodes/loudness.py → core/audio/dynamics.py
- `PlenioLoudness` --uses--> `Target`  [INFERRED]
  comfy/nodes/loudness.py → core/audio/dynamics.py
- `PlenioLoudness` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/loudness.py → core/errors.py
- `PlenioParseDraft` --uses--> `Finding`  [INFERRED]
  comfy/nodes/parse.py → core/diagnostics.py

## Import Cycles
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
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

## Communities (261 total, 71 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (751): $$, _1, $2, _3, $6, $7, $9, A3 (+743 more)

### Community 1 - "typing"
Cohesion: 0.02
Nodes (64): adapters(), AudioModel, _ensure_registered(), load(), read_weights(), language_code(), PlenioAceRender, PlenioAceScore (+56 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "g"
Cohesion: 0.05
Nodes (152): ka(), Ot(), Po(), wa(), a3(), A7, a9, aC (+144 more)

### Community 4 - "collections_abc"
Cohesion: 0.02
Nodes (58): explorer(), show_folder(), exe(), find_programs(), start(), new_id(), _replace(), _digest() (+50 more)

### Community 5 - "release.py"
Cohesion: 0.02
Nodes (73): brief_variables(), chosen_models(), expand_tags(), loaded_file(), made_facts(), _md5(), _metadata(), _output_place() (+65 more)

### Community 6 - "Pt"
Cohesion: 0.06
Nodes (53): $4(), a4(), Ah(), an, ao(), b5(), bl(), Br (+45 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (81): PlenioValidationError, ChordSymbol, KeyChange, new_score(), Score, Section, _label(), _chord_name() (+73 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (55): output_directory(), server_port(), is_here(), template_workflows(), _approve(), create_job(), _create_job(), _editor() (+47 more)

### Community 9 - "host.py"
Cohesion: 0.03
Nodes (42): ace_compose(), _ace_music_flash_model(), _AceMusicFlashTokenizer, audio_batch(), _beats(), broadcast(), _cpu_name(), detect_engine() (+34 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.06
Nodes (28): Progress, raise_if_interrupted(), asr_cache(), asr_notes(), model_folder(), revision(), _run(), run_asr() (+20 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (71): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+63 more)

### Community 12 - "budget"
Cohesion: 0.10
Nodes (9): Budget, budget(), capabilities(), _cut_section(), describe_budget(), lyric_block(), normalized_lyrics(), Tokenizer (+1 more)

### Community 13 - "core/brief.py"
Cohesion: 0.04
Nodes (39): user_directory(), arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line() (+31 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (55): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+47 more)

### Community 15 - "choose"
Cohesion: 0.07
Nodes (17): current_prompt_id(), _components(), _files(), PlenioModelChoice, _value(), choose(), Chosen, depth_problem() (+9 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.04
Nodes (69): comfyui_version(), interrupt(), prompt_server(), hub_token(), test_song_post(), token_delete(), tokens_get(), tokens_post() (+61 more)

### Community 17 - "song_api.py"
Cohesion: 0.08
Nodes (32): api_templates(), brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside() (+24 more)

### Community 18 - "modelplan.py"
Cohesion: 0.08
Nodes (21): native_pick(), _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick() (+13 more)

### Community 19 - "Note"
Cohesion: 0.05
Nodes (54): _fit_line(), clean(), _modulations(), _pivots(), _prepare_lifts(), fits(), _spelled(), _triad() (+46 more)

### Community 20 - "Library"
Cohesion: 0.07
Nodes (7): _appeared(), distinguish_titles(), Library, read(), Song, song_id(), _summary_of()

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (37): writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), artwork_rule(), _blocks(), compose() (+29 more)

### Community 22 - "make_handler"
Cohesion: 0.13
Nodes (44): session_cookie(), ratings_of(), error(), from_this_computer(), make_handler(), _api_error(), _api_songs(), _binary_from_this_page() (+36 more)

### Community 23 - "Note"
Cohesion: 0.07
Nodes (38): rests_of(), Note, _add_notes(), apply(), _as_laid_out(), _assign(), _assign_part(), _donor() (+30 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.06
Nodes (15): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+7 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.06
Nodes (32): _raw_line(), arpeggio(), Bar, bars_of(), below_voice(), chord_classes(), _chord_classes_or_key(), chord_root() (+24 more)

### Community 27 - "yue2.py"
Cohesion: 0.05
Nodes (47): error(), Finding, has_errors(), info(), summarize(), warning(), check_budget(), check_lyrics() (+39 more)

### Community 28 - "n"
Cohesion: 0.02
Nodes (131): $5(), a(), A1(), ab(), ae(), Am(), aT(), aw() (+123 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "evaluate.py"
Cohesion: 0.09
Nodes (11): effective_review(), approval_matches(), DocStatus, needs_upstream(), normalize_document(), Resolution, resolve(), ResolvedDoc (+3 more)

### Community 31 - "audio/loudness.py"
Cohesion: 0.15
Nodes (12): _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), measure(), Measurement (+4 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.11
Nodes (18): default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout(), _links() (+10 more)

### Community 33 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (26): fallback(), canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint() (+18 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "LocalServer"
Cohesion: 0.08
Nodes (11): remember_start(), enabled(), has(), load(), summary(), find_runtimes(), _free_port(), is_shim() (+3 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (23): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+15 more)

### Community 38 - "system.py"
Cohesion: 0.06
Nodes (29): by_file(), Inventory, ModelFile, readiness(), size_text(), template_names(), worst(), _addon_line() (+21 more)

### Community 40 - "setup.py"
Cohesion: 0.05
Nodes (38): access_check(), probe(), _acted(), components(), _components(), consumed(), download_cancel(), download_pause() (+30 more)

### Community 41 - "re"
Cohesion: 0.05
Nodes (39): _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted(), native_fallback(), _align(), _answer_lines() (+31 more)

### Community 42 - "kf"
Cohesion: 0.07
Nodes (34): _6(), i(), l(), o(), a8(), Bj(), D1(), El() (+26 more)

### Community 43 - "apply.py"
Cohesion: 0.04
Nodes (65): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), Arrangement, _bars() (+57 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.20
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.07
Nodes (17): Attend, default(), exists(), once(), Attention, BandSplit, default(), exists() (+9 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.08
Nodes (20): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), draft_words(), _find() (+12 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "Z2"
Cohesion: 0.04
Nodes (30): Aa(), ad(), ah, fl, Fw(), Hb(), Iu(), J8() (+22 more)

### Community 49 - "se"
Cohesion: 0.08
Nodes (28): ct(), De(), Fn(), go(), Hn(), ho, j(), Js() (+20 more)

### Community 50 - ".execute"
Cohesion: 0.17
Nodes (5): require(), peak_profile(), _saved_names(), _saved_signals(), _take_indices()

### Community 51 - "fb"
Cohesion: 0.27
Nodes (9): Bd(), db(), Dx(), fb(), s(), Gx(), Hx(), Vx() (+1 more)

### Community 52 - "alignment.py"
Cohesion: 0.05
Nodes (27): audio_sha256(), _bar_prints(), align(), Alignment, _alignment_pairs(), check_sung_lyrics(), _draft(), drop_inventions() (+19 more)

### Community 53 - "xc"
Cohesion: 0.13
Nodes (37): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+29 more)

### Community 54 - "routes.py"
Cohesion: 0.08
Nodes (34): tls_enabled(), asr_note(), brief_choices(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+26 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.11
Nodes (26): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+18 more)

### Community 56 - "rs"
Cohesion: 0.08
Nodes (28): a6(), ay(), bf(), c1(), dt, Ei(), fy(), Hn() (+20 more)

### Community 57 - "song_page.py"
Cohesion: 0.16
Nodes (10): _card(), _copyable(), date_time(), _dl(), _e(), made_facts(), rating_html(), render() (+2 more)

### Community 58 - "rs"
Cohesion: 0.05
Nodes (46): $8(), ai(), B1(), bw(), d7(), Ed(), F1(), Fa() (+38 more)

### Community 59 - "pM"
Cohesion: 0.17
Nodes (14): pM(), a(), c(), d(), E(), f(), h(), l() (+6 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (28): phrase_gap(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "library.py"
Cohesion: 0.06
Nodes (30): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+22 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 63 - "n"
Cohesion: 0.02
Nodes (122): $3, a2(), A5(), as(), b2(), B3(), b4(), bh() (+114 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.09
Nodes (21): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+13 more)

### Community 65 - "writing_rules"
Cohesion: 0.08
Nodes (17): section_plan(), sparse_sections(), writing_rules(), instrumental_sections(), section_plan(), sparse_sections(), writing_rules(), Budget (+9 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.11
Nodes (4): Event, Page, PlayerRemote, _view()

### Community 68 - "core/song_form.py"
Cohesion: 0.08
Nodes (20): _first(), _unchecked(), _assemble(), better(), _blocks(), _fill(), Form, _form() (+12 more)

### Community 69 - "CoverBrief"
Cohesion: 0.10
Nodes (3): _needs(), PlenioComposePrompt, CoverBrief

### Community 70 - "math"
Cohesion: 0.13
Nodes (17): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+9 more)

### Community 71 - "fetch.py"
Cohesion: 0.13
Nodes (14): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+6 more)

### Community 72 - "blocks.py"
Cohesion: 0.12
Nodes (24): Block, _block_for(), _brief_output(), brief_outputs(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity() (+16 more)

### Community 73 - "effects.py"
Cohesion: 0.14
Nodes (15): _choice(), delay(), apply(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or() (+7 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (18): match_words(), Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class() (+10 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.09
Nodes (28): AsrWord, drop_known_inventions(), _cuts(), _fill(), _finish(), _first_start(), _heard_starts(), HeardTiming (+20 more)

### Community 77 - ".execute"
Cohesion: 0.09
Nodes (11): ace_unavailable(), model_file(), _yue2_checkpoints(), yue2_reads_depth(), caption(), choice(), engines_used(), fallback_note() (+3 more)

### Community 78 - "dw"
Cohesion: 0.09
Nodes (4): cw(), dw, H2, uw()

### Community 79 - "qi"
Cohesion: 0.10
Nodes (14): ao(), Ao, Dn(), Eo(), et(), Ji(), li(), qi (+6 more)

### Community 80 - "fr"
Cohesion: 0.12
Nodes (24): ai(), ci(), dr(), fr(), gl(), Gs(), Gt(), hl() (+16 more)

### Community 81 - "system_facts"
Cohesion: 0.06
Nodes (27): add_sibling_folders(), asset_root(), _asset_states(), _devices(), drive_of(), _free_bytes(), frontend_version(), input_file() (+19 more)

### Community 82 - "Converter"
Cohesion: 0.17
Nodes (4): Converter, _Scope, _wanted(), WorkflowError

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
Cohesion: 0.10
Nodes (10): audio_facts(), _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending, judge() (+2 more)

### Community 87 - "PlenioUserError"
Cohesion: 0.03
Nodes (67): parse_mode(), _range(), PlenioAccessError, PlenioUserError, _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity() (+59 more)

### Community 88 - "auto_writer"
Cohesion: 0.10
Nodes (9): active_vram_gib(), comfy_loads_gemma4_12b(), model_files(), auto_writer(), gemma_choice(), native_installed(), native_writer(), writer_summary() (+1 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (11): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+3 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.11
Nodes (13): compressor_for(), _flag(), make_stems(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix() (+5 more)

### Community 91 - "ls"
Cohesion: 0.15
Nodes (23): j4(), K4(), ls(), a(), b(), h(), i(), l() (+15 more)

### Community 92 - "jC"
Cohesion: 0.12
Nodes (12): jC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 93 - "Any"
Cohesion: 0.09
Nodes (4): brief_fields(), length_seconds(), record_kind(), _release_folder_ok()

### Community 94 - "numpy"
Cohesion: 0.12
Nodes (17): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+9 more)

### Community 95 - "Any"
Cohesion: 0.12
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "rules_for"
Cohesion: 0.13
Nodes (10): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+2 more)

### Community 98 - "msst.py"
Cohesion: 0.14
Nodes (14): Adapter, register(), instruments_of(), load(), _match_state_dict(), matches(), model_kwargs(), _read_checkpoint() (+6 more)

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
Cohesion: 0.08
Nodes (17): PlenioSungPitch, _separation_choices(), _summary(), _clean(), curve(), _despike(), _frames(), missing() (+9 more)

### Community 103 - "core/access.py"
Cohesion: 0.16
Nodes (7): only_here(), _own_names(), _address(), _addressed_here(), from_this_computer(), host_name(), _same_origin()

### Community 104 - "llm.py"
Cohesion: 0.13
Nodes (9): answer_cache(), _capital(), discovery(), load_config(), runtimes(), servers(), stores(), _model_list() (+1 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.09
Nodes (11): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+3 more)

### Community 107 - ".save"
Cohesion: 0.13
Nodes (6): bar_sources(), hand_placed(), Job, Jobs, _spans(), _workflow_node()

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "s"
Cohesion: 0.10
Nodes (24): Al(), an(), ar(), cl(), Co(), Fo(), Fs(), gi() (+16 more)

### Community 110 - "PlenioConfig"
Cohesion: 0.20
Nodes (14): load_config(), _fetches_itself(), llm_facts(), _apply_env(), _apply_file(), _choice(), _device(), _llm_settings() (+6 more)

### Community 111 - "Any"
Cohesion: 0.16
Nodes (8): brief_fields(), _mode_answer(), cover_choice_hints(), cover_text_fields(), field_sources(), resolve_text_fields(), template_choice_hints(), typed_value()

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.37
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 113 - "launch.py"
Cohesion: 0.21
Nodes (7): _ensure(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player()

### Community 114 - ".execute"
Cohesion: 0.24
Nodes (8): audio_items(), _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "NetworkAccess"
Cohesion: 0.13
Nodes (3): Gateway, NetworkAccess, new_token()

### Community 117 - "Em"
Cohesion: 0.11
Nodes (23): Em(), a(), f(), n(), r(), s(), u(), v() (+15 more)

### Community 118 - "require"
Cohesion: 0.07
Nodes (16): ConditionedEngine, crossover(), Engine, _fade(), filter_zero_delay(), lowpass_kernel(), _lufs(), measure_bandwidth() (+8 more)

### Community 119 - "UniverSR"
Cohesion: 0.08
Nodes (7): _config_for(), load(), _require_torch(), OriginalCFMPath, UniverSR, ConvNeXtUNetCond, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.13
Nodes (9): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked (+1 more)

### Community 121 - "models.py"
Cohesion: 0.08
Nodes (28): _ace_music_flash_checkpoint(), file_problem(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices(), _layers() (+20 more)

### Community 122 - "Tokenizer"
Cohesion: 0.13
Nodes (6): Budget, budget(), capabilities(), describe_budget(), estimate_tokens(), Tokenizer

### Community 123 - "serve_guests"
Cohesion: 0.35
Nodes (14): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _json(), _make() (+6 more)

### Community 124 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 125 - "State"
Cohesion: 0.13
Nodes (11): gzipped_file(), _api_events(), end_headers(), _event(), _file(), _send(), send_response(), _unchanged() (+3 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - ".starts"
Cohesion: 0.12
Nodes (12): pickups(), _same_bars(), _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections() (+4 more)

### Community 128 - ".execute"
Cohesion: 0.23
Nodes (6): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not()

### Community 131 - "Template"
Cohesion: 0.19
Nodes (5): brief_values(), _documents(), models_answer(), Template, template_for_record()

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "guarded"
Cohesion: 0.15
Nodes (5): error_response(), guarded(), wrapper(), register(), public_error()

### Community 134 - ".separate"
Cohesion: 0.24
Nodes (3): soft_empty_cache(), BSRoformerSeparator, _fade()

### Community 135 - "EventHub"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 138 - "._fetch"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 140 - "TemplateLibrary"
Cohesion: 0.24
Nodes (4): parse_template(), render_template(), Template, TemplateLibrary

### Community 141 - "_guest"
Cohesion: 0.24
Nodes (6): _guest(), guest_cookie(), guest_id(), new_guest_token(), token_of(), _maker_who()

### Community 143 - "player_api.py"
Cohesion: 0.12
Nodes (17): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+9 more)

### Community 144 - "openapi"
Cohesion: 0.15
Nodes (10): _coerce(), wrong(), openapi(), answer(), ref(), refused(), _request(), _schema() (+2 more)

### Community 145 - "prepare"
Cohesion: 0.13
Nodes (10): _fill_from_template(), _node_fields(), node_title(), prepare(), Prepared, _release_folder(), save_stems(), _set_widgets() (+2 more)

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "report_files"
Cohesion: 0.09
Nodes (16): findings_get(), report_post(), build(), system_report(), _without_places(), clean_text(), _cleaned(), _emptied() (+8 more)

### Community 149 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 150 - "variables.py"
Cohesion: 0.23
Nodes (12): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+4 more)

### Community 151 - "model_facts"
Cohesion: 0.14
Nodes (6): _block(), mastering_facts(), model_facts(), _model_file(), _plain_value(), _prompt_nodes()

### Community 152 - "dynamics.py"
Cohesion: 0.08
Nodes (13): _match_inputs(), preset_library(), compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target (+5 more)

### Community 153 - "bb"
Cohesion: 0.05
Nodes (40): b3, bb(), d(), f(), h(), p(), v(), FC() (+32 more)

### Community 154 - "Cm"
Cohesion: 0.08
Nodes (22): bM(), Cb(), ci(), Cm(), O(), dM(), fM(), hM() (+14 more)

### Community 155 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 157 - "romanize.py"
Cohesion: 0.15
Nodes (5): _devanagari(), fold(), in_lyrics_script(), romanize(), script()

### Community 158 - "visuals.py"
Cohesion: 0.21
Nodes (4): file_name(), list_presets(), prepare_folder(), save_copy()

### Community 159 - "SongBrief"
Cohesion: 0.07
Nodes (12): _arrangement_findings(), _cover_findings(), _form_findings(), _markdown(), SongBrief, _clock(), from_brief(), parse_key() (+4 more)

### Community 160 - "Any"
Cohesion: 0.29
Nodes (10): clock(), composer_facts(), _composer_name(), describe_creativity(), describe_sampling(), _plain_facts(), song_facts(), field() (+2 more)

### Community 161 - "main"
Cohesion: 0.20
Nodes (5): main(), read_songs(), make_library(), say(), serve()

### Community 162 - "owned_files"
Cohesion: 0.25
Nodes (5): other_detail(), owned_files(), remove_song(), retired_folder(), _retrying()

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "watch_runs"
Cohesion: 0.22
Nodes (7): _note_start(), _reset_peak_memory(), _watch_nodes(), load_models_gpu(), start_progress(), watch_runs(), get()

### Community 166 - "workflow_blocks"
Cohesion: 0.24
Nodes (5): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs()

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 171 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 173 - "torch_device"
Cohesion: 0.25
Nodes (4): free_memory(), torch_device(), make_room(), _device()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "Cs"
Cohesion: 0.18
Nodes (12): Cs(), c(), i(), l(), o(), If(), iS(), c() (+4 more)

### Community 177 - "ne"
Cohesion: 0.10
Nodes (18): Bi(), bs(), ft(), Hi(), $i(), ii(), io(), Jl() (+10 more)

### Community 179 - "le"
Cohesion: 0.13
Nodes (27): Bn(), bo(), Di(), er(), jo(), kl(), Ks(), le() (+19 more)

### Community 181 - "ne"
Cohesion: 0.09
Nodes (33): Do(), En(), Fi(), fl(), fs, Gn(), gr(), In() (+25 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 185 - "without_playing_directions"
Cohesion: 0.33
Nodes (4): playing_direction(), without_playing_directions(), close(), _clean_lyrics()

### Community 186 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 187 - "J5"
Cohesion: 0.22
Nodes (9): hs(), Ht, J5(), na(), Q5(), ta(), u3(), xl() (+1 more)

### Community 189 - "party_date"
Cohesion: 0.40
Nodes (3): entry(), party_date(), party_maker()

### Community 191 - "Nm"
Cohesion: 0.25
Nodes (8): jf(), Nm(), c(), i(), l(), o(), r(), s()

### Community 192 - "Rm"
Cohesion: 0.29
Nodes (9): k3(), Rm(), c(), i(), l(), o(), r(), s() (+1 more)

### Community 193 - "lM"
Cohesion: 0.27
Nodes (9): lM(), c(), d(), f(), i(), l(), p(), s() (+1 more)

### Community 194 - "yb"
Cohesion: 0.33
Nodes (11): yb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 195 - "MakerError"
Cohesion: 0.18
Nodes (3): _line(), MakerError, number()

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 201 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 204 - "j6"
Cohesion: 0.28
Nodes (9): j6(), j8, K6(), Ly(), Ny(), oy(), S1(), Ty() (+1 more)

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 207 - "KC"
Cohesion: 0.42
Nodes (9): KC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 210 - "lyric_layout.py"
Cohesion: 0.04
Nodes (48): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+40 more)

### Community 248 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 253 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 259 - "eb"
Cohesion: 0.40
Nodes (6): d9(), eb(), e(), t(), Ir(), Q1()

### Community 260 - "pb"
Cohesion: 0.53
Nodes (5): pb(), a(), e(), n(), t()

### Community 261 - "vb"
Cohesion: 0.40
Nodes (3): vb(), r(), s()

### Community 262 - "cr"
Cohesion: 0.40
Nodes (5): cr(), Ea(), Pe(), sa(), Fx()

### Community 266 - "core/presets.py"
Cohesion: 0.20
Nodes (4): _ids(), PlenioPreset, load_presets(), Preset

## Knowledge Gaps
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `g`, `eb`, `pb`, `Pt`, `FS`, `cr`, `s6`, `vb`, `bb`, `Cm`, `Im`, `n`, `yf`, `kf`, `Cs`, `Z2`, `fb`, `le`, `xc`, `rs`, `Pm`, `Bx`, `rs`, `J5`, `pM`, `n`, `Nm`, `Rm`, `lM`, `yb`, `sM`, `j6`, `dw`, `KC`, `Yx`, `ls`, `jC`, `s`, `Em`, `WC`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.00258310654751565 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `collections_abc`, `release.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `core/presets.py`, `TemplateLibrary`, `core/brief.py`, `choose`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `modelplan.py`, `dynamics.py`, `lines.py`, `workflow_blocks`, `setup.py`, `continuation.py`, `.execute`, `alignment.py`, `routes.py`, `songs.py`, `audio/hq.py`, `.__init__`, `math`, `fetch.py`, `effects.py`, `system_facts`, `audio/stems.py`, `rules_for`, `llm.py`, `.save`, `PlenioConfig`, `Any`, `.execute`, `require`, `nodes/brief_list.py`, `models.py`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 20 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.018530940801609927 - nodes in this community are weakly interconnected._
- **Why does `PartySongs` connect `PartySongs` to `main`, `MakerError`, `collections_abc`, `._form_from_studio`, `TemplateLibrary`, `move_song`, `.request_of`, `Library`, `make_handler`, `Any`, `Any`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._