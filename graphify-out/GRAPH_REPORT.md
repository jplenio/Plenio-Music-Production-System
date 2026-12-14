# Graph Report - plenio  (2026-12-14)

## Corpus Check
- 242 files · ~410,727 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8982 nodes · 23103 edges · 265 communities (188 shown, 77 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1372 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b089cd0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- typing
- make-DScMg9_Z.js
- n
- collections_abc
- export.py
- a
- Score
- song_api_v2.py
- host.py
- wt
- edit.py
- Any
- core/brief.py
- native.py
- .draw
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
- jC
- midi.py
- evaluate.py
- require
- workflow_prompt.py
- gf
- canonical.py
- Accounts
- has
- package.py
- system.py
- DownloadManager
- setup.py
- lyrics_fit.py
- Cf
- apply.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- T5
- lw
- Lm
- release.py
- alignment.py
- yc
- routes.py
- audio/hq.py
- tt
- song_page.py
- rs
- Ki
- musicxml_import.py
- yb
- unet.py
- kt
- model.py
- writing_rules
- PlayerRemote
- GuestHub
- core/song_form.py
- _needs
- math
- PlenioUserError
- blocks.py
- effects.py
- workers/asr.py
- universr/_compat.py
- subtitles.py
- .execute
- fM
- ur
- wr
- load
- se
- .forward
- analysis.py
- sheet.py
- PlenioModelError
- catalog.py
- PartySongs
- .__init__
- audio/stems.py
- $m
- sheet_music.py
- .remake
- numpy
- Any
- Qwen3ASRProcessor
- nM
- load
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
- Any
- check
- arguments
- song_api_doc_v2.py
- Path
- .execute
- Qwen3ASRConfig
- NetworkAccess
- qC
- .execute
- UniverSR
- nodes/brief_list.py
- cache.py
- CreativeMode
- serve_guests
- ._fetch
- __main__.py
- spectral_ops.py
- thin.py
- Any
- VideoJobs
- Job
- launch.py
- qwen3_asr/__init__.py
- guarded
- models.py
- EventHub
- budget
- operations.py
- Js
- Any
- TemplateLibrary
- choose
- budget
- player_api.py
- gb
- Qt
- TokenStore
- review.py
- report_files
- syllables.py
- variables.py
- model_facts
- Library
- iw
- bar_match.py
- wl
- positions.py
- romanize.py
- lyrics_asr.py
- SongBrief
- Any
- attend.py
- sampling_facts
- .forward
- _detect_and_fix_repetitions
- workflow_blocks
- get_max_seqlen
- path.py
- _Handler
- Measured
- iS
- Tokenizer
- gemma.py
- wrap_at
- Nx
- vb
- yr
- _md5
- workflow_for_record
- page_for
- g3
- Vx
- request_for
- YC
- Engine
- GC
- HC
- nodes/loras.py
- .request_of
- .execute
- offered
- party_date
- gguf_metadata
- ModelFile
- .__init__
- llm/__init__.py
- .full
- yo
- _fix_timestamps
- sl
- BC
- s
- _estimated_lines
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- _line_from_cues
- alike
- musicxml.py
- README.md
- Jm
- OS
- Trouble
- read_state
- e6
- M3
- node_info
- _emptied
- fit_warp
- KS
- q2
- core/presets.py
- Input
- ._studio_values

## God Nodes (most connected - your core abstractions)
1. `$$` - 1431 edges
2. `PlenioUserError` - 210 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 97 edges
7. `make_handler()` - 90 edges
8. `Report` - 82 edges
9. `PartySongs` - 80 edges
10. `a()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `_without_places()` --calls--> `clean_text()`  [INFERRED]
  comfy/song_api_v1.py → core/problem_report.py
- `_progress()` --indirect_call--> `nodes()`  [INFERRED]
  comfy/song_api_v1.py → core/problem_report.py
- `_progress()` --indirect_call--> `value()`  [INFERRED]
  comfy/song_api_v1.py → core/variables.py
- `job_bars()` --indirect_call--> `record_bars()`  [INFERRED]
  comfy/song_api_v1.py → core/bars.py
- `job_bars()` --indirect_call--> `record_bars()`  [INFERRED]
  comfy/song_api_v2.py → core/bars.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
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

## Communities (265 total, 77 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (753): $$, $3, _4, $6, $7, $9, a1, A2 (+745 more)

### Community 1 - "typing"
Cohesion: 0.02
Nodes (63): asr_notes(), PlenioAceRender, PlenioAceScore, PlenioApplyArrangement, PlenioComposeArrangement, PlenioAbcComposer, PlenioCreativity, PlenioEngine (+55 more)

### Community 2 - "make-DScMg9_Z.js"
Cohesion: 0.01
Nodes (164): $a, aa, ac, af, ao, As(), au, Ba (+156 more)

### Community 3 - "n"
Cohesion: 0.02
Nodes (122): $1(), _3(), a3(), aM(), c(), d(), f(), i() (+114 more)

### Community 4 - "collections_abc"
Cohesion: 0.02
Nodes (55): explorer(), show_folder(), exe(), find_programs(), start(), remember_start(), repeatable(), start() (+47 more)

### Community 5 - "export.py"
Cohesion: 0.04
Nodes (28): metadata_disabled(), run_started(), brief_variables(), chosen_models(), loaded_file(), made_facts(), _metadata(), _plain() (+20 more)

### Community 6 - "a"
Cohesion: 0.07
Nodes (135): an(), ba(), dl(), Gt(), It(), a(), a6(), a8() (+127 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (84): PlenioValidationError, split_long_rests(), split_long_sections(), ChordSymbol, KeyChange, new_score(), Score, Section (+76 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (55): output_directory(), server_port(), is_here(), template_workflows(), _approve(), create_job(), _create_job(), _editor() (+47 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (80): comfy_entrypoint(), PlenioExtension, ace_compose(), _ace_music_flash_model(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root() (+72 more)

### Community 10 - "wt"
Cohesion: 0.03
Nodes (90): $2(), a2(), aa(), Ah(), ao(), b5(), Bo(), c2() (+82 more)

### Community 11 - "edit.py"
Cohesion: 0.09
Nodes (37): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+29 more)

### Community 12 - "Any"
Cohesion: 0.08
Nodes (17): base_title(), brief_facts(), choice(), field_value(), _brief_node(), _component_titles(), _engine(), _files() (+9 more)

### Community 13 - "core/brief.py"
Cohesion: 0.05
Nodes (35): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+27 more)

### Community 14 - "native.py"
Cohesion: 0.06
Nodes (41): prepare_for_brief(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections(), Diagnostic (+33 more)

### Community 15 - ".draw"
Cohesion: 0.04
Nodes (46): _a(), aT(), bk(), cT(), cy(), Db, di(), dT() (+38 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.04
Nodes (64): comfyui_version(), interrupt(), prompt_server(), tls_enabled(), admit(), _body(), briefs(), cancel_prompt() (+56 more)

### Community 17 - "song_api.py"
Cohesion: 0.05
Nodes (50): api_templates(), brief_node(), brief_values(), _choices(), _coerce(), wrong(), _documents(), _effective() (+42 more)

### Community 18 - "modelplan.py"
Cohesion: 0.09
Nodes (20): native_pick(), _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick() (+12 more)

### Community 19 - "Note"
Cohesion: 0.04
Nodes (59): clean(), _modulations(), _pivots(), _prepare_lifts(), fits(), _spelled(), _triad(), _trouble() (+51 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (39): writer_lines(), writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), artwork_rule(), _blocks() (+31 more)

### Community 22 - "make_handler"
Cohesion: 0.06
Nodes (67): session_cookie(), token_of(), guest_cookie(), token_of(), ratings_of(), error(), check_live(), check_queue() (+59 more)

### Community 23 - "Note"
Cohesion: 0.03
Nodes (73): Note, _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost() (+65 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.10
Nodes (4): load(), installed_root(), is_comfyui(), StudioLauncher

### Community 25 - "bars.py"
Cohesion: 0.06
Nodes (31): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+23 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (30): _raw_line(), arpeggio(), Bar, bars_of(), below_voice(), chord_classes(), _chord_classes_or_key(), chord_root() (+22 more)

### Community 27 - "yue2.py"
Cohesion: 0.06
Nodes (42): error(), Finding, info(), warning(), check_budget(), check_lyrics(), check_score(), check_style() (+34 more)

### Community 28 - "jC"
Cohesion: 0.06
Nodes (43): DC(), FC(), Hf(), O(), R(), T(), jC(), a() (+35 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "evaluate.py"
Cohesion: 0.07
Nodes (15): has_errors(), effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), SheetEvaluation, approval_matches(), DocStatus (+7 more)

### Community 31 - "require"
Cohesion: 0.07
Nodes (29): apply(), _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), measure() (+21 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.07
Nodes (23): Converter, decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget() (+15 more)

### Community 33 - "gf"
Cohesion: 0.07
Nodes (10): B6(), d6, ff(), g1(), gf, h6(), iy, pf (+2 more)

### Community 34 - "canonical.py"
Cohesion: 0.04
Nodes (37): budget_check(), check(), _engine_name(), _estimated_lyrics(), harmony_text(), _reask_round(), rules_for(), _check() (+29 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "has"
Cohesion: 0.08
Nodes (12): enabled(), has(), summary(), how_to_run_files(), find_runtimes(), _free_port(), is_shim(), _Kept (+4 more)

### Community 37 - "package.py"
Cohesion: 0.04
Nodes (32): track(), other_detail(), owned_files(), remove_song(), retired_folder(), _retrying(), Song, song_detail() (+24 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (26): Inventory, readiness(), size_text(), worst(), _addon_line(), _asset_rows(), _cell(), check_system() (+18 more)

### Community 40 - "setup.py"
Cohesion: 0.06
Nodes (40): is_interrupted(), log_lines(), model_folder(), model_folders(), access_check(), probe(), _acted(), _components() (+32 more)

### Community 41 - "lyrics_fit.py"
Cohesion: 0.08
Nodes (29): enforce_style(), _align(), _answer_lines(), check(), _clean(), conform(), Fit, _fix() (+21 more)

### Community 42 - "Cf"
Cohesion: 0.05
Nodes (46): Di(), $8(), Al(), bf(), C6(), C8(), Cf(), e2() (+38 more)

### Community 43 - "apply.py"
Cohesion: 0.03
Nodes (65): _closeness(), _failed(), _markdown(), _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts() (+57 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.20
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (15): Attend, Attention, BandSplit, BSRoformer, default(), exists(), FeedForward, l2norm() (+7 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.07
Nodes (20): _heard_lines(), _language(), done(), _song(), _why_not(), _cased(), _changed(), check_prompt() (+12 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "T5"
Cohesion: 0.06
Nodes (46): $5(), a5(), Bi(), bl(), Ch(), Da(), Do(), ef() (+38 more)

### Community 49 - "lw"
Cohesion: 0.07
Nodes (7): K2, lw, Lw(), Ma(), Nw(), rw(), Za()

### Community 50 - "Lm"
Cohesion: 0.07
Nodes (32): Em(), a(), c(), f(), i(), l(), n(), o() (+24 more)

### Community 51 - "release.py"
Cohesion: 0.07
Nodes (20): write_stem_midi(), atomic_write_bytes(), _comment_frame(), embed_cover(), _flac_from_blocks(), _flac_with_picture(), _id3_text(), _id3v23_pair() (+12 more)

### Community 52 - "alignment.py"
Cohesion: 0.07
Nodes (21): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+13 more)

### Community 53 - "yc"
Cohesion: 0.11
Nodes (42): _a(), Aa(), bl(), bt(), C(), ce(), Cl(), cu() (+34 more)

### Community 54 - "routes.py"
Cohesion: 0.09
Nodes (30): asr_note(), brief_choices(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics(), lyrics_analyze() (+22 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.11
Nodes (26): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+18 more)

### Community 56 - "tt"
Cohesion: 0.08
Nodes (30): Bi(), Bn(), co, ct(), De(), Dt(), el, Fi() (+22 more)

### Community 57 - "song_page.py"
Cohesion: 0.16
Nodes (10): _card(), _copyable(), date_time(), _dl(), _e(), made_facts(), rating_html(), render() (+2 more)

### Community 58 - "rs"
Cohesion: 0.06
Nodes (33): a4(), An(), d8(), E4(), eS(), f9(), fw(), g9() (+25 more)

### Community 59 - "Ki"
Cohesion: 0.08
Nodes (19): et(), Fn(), Gi(), Hn(), Ji(), Ki, ll(), ni() (+11 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (28): words_of(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "yb"
Cohesion: 0.07
Nodes (31): cb(), a(), n(), d4(), Dx(), Fx(), Hx(), j4() (+23 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (6): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE

### Community 63 - "kt"
Cohesion: 0.07
Nodes (32): a7(), by(), Cd(), D7(), _d(), Ds(), t(), Dy() (+24 more)

### Community 64 - "model.py"
Cohesion: 0.11
Nodes (16): _nearby_pitch(), _annotation(), BarInfo, ChordMark, Display, display(), Element, element_at() (+8 more)

### Community 65 - "writing_rules"
Cohesion: 0.09
Nodes (16): section_plan(), sparse_sections(), writing_rules(), capabilities(), describe_budget(), instrumental_sections(), section_plan(), sparse_sections() (+8 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.11
Nodes (4): Event, Page, PlayerRemote, _view()

### Community 68 - "core/song_form.py"
Cohesion: 0.08
Nodes (19): _first(), _unchecked(), _assemble(), better(), _blocks(), _fill(), Form, _form() (+11 more)

### Community 70 - "math"
Cohesion: 0.16
Nodes (13): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+5 more)

### Community 71 - "PlenioUserError"
Cohesion: 0.04
Nodes (45): answer_cache(), auto_writer(), _capital(), discovery(), gemma_choice(), load_config(), runtimes(), servers() (+37 more)

### Community 72 - "blocks.py"
Cohesion: 0.13
Nodes (23): Block, _block_for(), _brief_output(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity(), has_model_choice() (+15 more)

### Community 73 - "effects.py"
Cohesion: 0.19
Nodes (12): _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or(), _optional_number() (+4 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (18): match_words(), Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class() (+10 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.07
Nodes (30): fold(), _cuts(), _fill(), _finish(), _first_start(), _heard_starts(), HeardTiming, _increasing() (+22 more)

### Community 77 - ".execute"
Cohesion: 0.09
Nodes (11): _output(), PlenioComposerChoice, caption(), choice(), engines_used(), fallback_note(), for_yue2(), from_reports() (+3 more)

### Community 78 - "fM"
Cohesion: 0.09
Nodes (25): ae(), dM(), i(), r(), fM(), E(), F(), k() (+17 more)

### Community 79 - "ur"
Cohesion: 0.08
Nodes (21): ar(), at(), cr(), cs(), Ds(), ea(), Es(), fr() (+13 more)

### Community 80 - "wr"
Cohesion: 0.10
Nodes (28): al(), Ao(), Bo(), br(), dr(), El(), Eo(), Fs (+20 more)

### Community 81 - "load"
Cohesion: 0.09
Nodes (5): _config_for(), _free_gpu_memory(), load(), _require_torch(), UniverSREngine

### Community 82 - "se"
Cohesion: 0.13
Nodes (27): Bs(), ci(), Cn(), En(), Ge, _i(), ir(), Jo() (+19 more)

### Community 83 - ".forward"
Cohesion: 0.10
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.08
Nodes (22): listing(), matches(), relative_of(), song_id(), song_row(), analyse(), band_envelopes(), beat_grid() (+14 more)

### Community 86 - "PlenioModelError"
Cohesion: 0.04
Nodes (30): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), require() (+22 more)

### Community 87 - "catalog.py"
Cohesion: 0.09
Nodes (20): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), _hf_repo_folder(), _inside() (+12 more)

### Community 89 - ".__init__"
Cohesion: 0.05
Nodes (13): Block, BlockWithEmbedding, ConditionalVectorFieldModel, ConditioningEncoder2D, ConvNeXtUNetCond, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding (+5 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.07
Nodes (20): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), gain(), number(), compressor_for() (+12 more)

### Community 91 - "$m"
Cohesion: 0.19
Nodes (24): $b(), a(), e(), n(), t(), hl(), $m(), a() (+16 more)

### Community 92 - "sheet_music.py"
Cohesion: 0.11
Nodes (8): bar_sources(), hand_placed(), Job, Jobs, _spans(), _workflow_node(), record_fingerprint(), with_sheet_music()

### Community 94 - "numpy"
Cohesion: 0.12
Nodes (18): residual(), settings_of(), _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record() (+10 more)

### Community 95 - "Any"
Cohesion: 0.10
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "nM"
Cohesion: 0.15
Nodes (21): fb(), r(), s(), hb(), nM(), a(), c(), d() (+13 more)

### Community 98 - "load"
Cohesion: 0.13
Nodes (9): soft_empty_cache(), BSRoformerSeparator, _fade(), load(), _match_state_dict(), model_kwargs(), _read_checkpoint(), _reconcile_rotary() (+1 more)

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
Cohesion: 0.09
Nodes (16): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k() (+8 more)

### Community 103 - "core/access.py"
Cohesion: 0.16
Nodes (7): _route(), _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "ace_plan.py"
Cohesion: 0.09
Nodes (21): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+13 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.12
Nodes (8): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of()

### Community 107 - "client.py"
Cohesion: 0.18
Nodes (17): Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+9 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "Any"
Cohesion: 0.13
Nodes (13): embed_project(), file_facts(), _flac_blocks(), _frames(), _is_project(), mp3_rate(), project_block(), project_of() (+5 more)

### Community 110 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 111 - "arguments"
Cohesion: 0.14
Nodes (7): arguments(), command(), last_root(), python_of(), remembered_start(), parse_args(), StudioLaunchError

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.18
Nodes (16): openapi(), answer(), ref(), refused(), _request(), _schema(), _answer(), _editor() (+8 more)

### Community 113 - "Path"
Cohesion: 0.11
Nodes (3): _appeared(), distinguish_titles(), song_id()

### Community 114 - ".execute"
Cohesion: 0.24
Nodes (8): audio_items(), _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 117 - "qC"
Cohesion: 0.15
Nodes (21): bb(), c(), f(), i(), l(), o(), r(), u() (+13 more)

### Community 118 - ".execute"
Cohesion: 0.13
Nodes (7): peak_profile(), _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, feeds()

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.13
Nodes (9): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked (+1 more)

### Community 121 - "cache.py"
Cohesion: 0.23
Nodes (3): _answer_from_dict(), _answer_to_dict(), AnswerCache

### Community 122 - "CreativeMode"
Cohesion: 0.15
Nodes (5): canonical_name(), CreativeMode, ModeLibrary, parse_mode(), _range()

### Community 123 - "serve_guests"
Cohesion: 0.26
Nodes (16): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+8 more)

### Community 124 - "._fetch"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 125 - "__main__.py"
Cohesion: 0.07
Nodes (18): remember_start(), main(), read_songs(), make_library(), say(), measured_for(), default_folders(), state_dir() (+10 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.11
Nodes (11): _crosses(), _cut_at(), _melody(), _same(), kept_share(), _phrases(), _sections(), thin() (+3 more)

### Community 128 - "Any"
Cohesion: 0.13
Nodes (10): brief_fields(), _mode_answer(), closeness_value(), cover_choice_hints(), cover_text_fields(), field_sources(), resolve_text_fields(), template_choice_hints() (+2 more)

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (3): file_name(), mux(), VideoJobs

### Community 131 - "launch.py"
Cohesion: 0.18
Nodes (9): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+1 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "guarded"
Cohesion: 0.10
Nodes (9): error_response(), guarded(), wrapper(), only_here(), _own_names(), _without_paths(), register(), PlenioAccessError (+1 more)

### Community 134 - "models.py"
Cohesion: 0.08
Nodes (26): _ace_music_flash_checkpoint(), file_problem(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices(), _layers() (+18 more)

### Community 135 - "EventHub"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "budget"
Cohesion: 0.10
Nodes (9): Budget, budget(), capabilities(), _cut_section(), describe_budget(), lyric_block(), normalized_lyrics(), Tokenizer (+1 more)

### Community 137 - "operations.py"
Cohesion: 0.15
Nodes (9): apply(), editor_view(), _fit_notes(), _from_change(), _ids(), _int(), _pitch(), _segments() (+1 more)

### Community 138 - "Js"
Cohesion: 0.12
Nodes (14): db(), eb(), r(), s(), jf(), a(), s(), Js() (+6 more)

### Community 139 - "Any"
Cohesion: 0.10
Nodes (3): _line(), MakerError, number()

### Community 140 - "TemplateLibrary"
Cohesion: 0.19
Nodes (5): parse_template(), render_template(), Template, TemplateLibrary, template_fields()

### Community 141 - "choose"
Cohesion: 0.06
Nodes (22): active_vram_gib(), comfy_loads_gemma4_12b(), current_prompt_id(), locate_model(), yue2_reads_depth(), native_installed(), native_writer(), _components() (+14 more)

### Community 142 - "budget"
Cohesion: 0.12
Nodes (6): Budget, budget(), capabilities(), describe_budget(), planning_mode(), Tokenizer

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "gb"
Cohesion: 0.16
Nodes (12): gb(), d(), f(), h(), p(), v(), VC(), a() (+4 more)

### Community 145 - "Qt"
Cohesion: 0.15
Nodes (16): ai(), Do(), fl(), gu(), jn(), Nl(), no(), Ns() (+8 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "report_files"
Cohesion: 0.32
Nodes (4): clean_text(), _cleaned(), report_files(), _short()

### Community 149 - "syllables.py"
Cohesion: 0.10
Nodes (17): syllables(), estimate_syllables(), _capital(), shorten(), _shorter(), Lyrics, count(), count_word() (+9 more)

### Community 150 - "variables.py"
Cohesion: 0.16
Nodes (15): expand_tags(), expand_pattern(), expand(), render(), value(), _Group, _has_var(), names_in() (+7 more)

### Community 151 - "model_facts"
Cohesion: 0.14
Nodes (6): _block(), mastering_facts(), model_facts(), _model_file(), _plain_value(), _prompt_nodes()

### Community 152 - "Library"
Cohesion: 0.28
Nodes (4): Target, Library, load(), _named()

### Community 153 - "iw"
Cohesion: 0.14
Nodes (15): aw(), ed(), H8(), iw(), Ly(), o1(), py(), Qk() (+7 more)

### Community 154 - "bar_match.py"
Cohesion: 0.23
Nodes (6): bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 155 - "wl"
Cohesion: 0.18
Nodes (15): er(), Gn(), kl(), lr(), ls(), ml(), or(), _r() (+7 more)

### Community 156 - "positions.py"
Cohesion: 0.24
Nodes (8): bar_slots(), Group, Line, locate(), Slot, split_lines(), structure(), Structure

### Community 157 - "romanize.py"
Cohesion: 0.10
Nodes (7): _subtitles(), _devanagari(), in_lyrics_script(), romanize(), script(), SungLyrics, timing_for()

### Community 158 - "lyrics_asr.py"
Cohesion: 0.04
Nodes (33): Progress, raise_if_interrupted(), asr_cache(), language_code(), revision(), _run(), run_asr(), _with_note() (+25 more)

### Community 159 - "SongBrief"
Cohesion: 0.10
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 160 - "Any"
Cohesion: 0.29
Nodes (10): clock(), composer_facts(), _composer_name(), describe_creativity(), describe_sampling(), _plain_facts(), song_facts(), field() (+2 more)

### Community 161 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 162 - "sampling_facts"
Cohesion: 0.14
Nodes (5): _creativity(), _node_order(), sampling_facts(), first(), _sampling_value()

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 166 - "workflow_blocks"
Cohesion: 0.20
Nodes (6): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), brief_outputs()

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 171 - "iS"
Cohesion: 0.38
Nodes (12): iS(), a(), b(), h(), i(), l(), m(), n() (+4 more)

### Community 172 - "Tokenizer"
Cohesion: 0.20
Nodes (4): Budget, budget(), estimate_tokens(), Tokenizer

### Community 173 - "gemma.py"
Cohesion: 0.13
Nodes (8): Choice, choose(), file_of(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback(), pick(), wanted()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "Nx"
Cohesion: 0.20
Nodes (10): ab(), Ax(), Ex(), Ix(), Lo(), Lx(), Nx(), Px() (+2 more)

### Community 176 - "vb"
Cohesion: 0.33
Nodes (11): vb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 177 - "yr"
Cohesion: 0.20
Nodes (6): j8(), nh, Ny(), Wg(), y7, yr()

### Community 178 - "_md5"
Cohesion: 0.22
Nodes (3): _md5(), _output_place(), audio_md5()

### Community 179 - "workflow_for_record"
Cohesion: 0.22
Nodes (5): workflow_for_record(), scrub(), prompt_for_record(), redact(), secret_inputs()

### Community 183 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 184 - "YC"
Cohesion: 0.42
Nodes (9): YC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 186 - "GC"
Cohesion: 0.29
Nodes (3): GC(), n(), t()

### Community 187 - "HC"
Cohesion: 0.46
Nodes (8): HC(), a(), e(), i(), n(), o(), r(), s()

### Community 188 - "nodes/loras.py"
Cohesion: 0.38
Nodes (3): _lora_files(), PlenioLoras, _slot_inputs()

### Community 191 - ".execute"
Cohesion: 0.29
Nodes (3): _read_taken(), taken_titles(), summarize()

### Community 192 - "offered"
Cohesion: 0.32
Nodes (4): offered(), Preset, template_changes(), with_preset()

### Community 193 - "party_date"
Cohesion: 0.29
Nodes (3): entry(), party_date(), party_maker()

### Community 194 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 195 - "ModelFile"
Cohesion: 0.13
Nodes (11): _installed(), model_catalogue(), by_file(), flat(), load_catalogue(), ModelFile, parse_catalogue(), parse_components() (+3 more)

### Community 197 - "llm/__init__.py"
Cohesion: 0.14
Nodes (12): model_identity(), request_key(), describe(), Model, resolve(), split_ref(), generate(), memory_estimate() (+4 more)

### Community 198 - ".full"
Cohesion: 0.11
Nodes (4): length_seconds(), choices(), default(), field_of()

### Community 199 - "yo"
Cohesion: 0.29
Nodes (7): Dn(), il(), j(), Li(), pl(), Ss(), yo()

### Community 201 - "sl"
Cohesion: 0.38
Nodes (7): ai(), B1(), b8(), Ll(), e(), r1(), sl()

### Community 202 - "BC"
Cohesion: 0.57
Nodes (7): BC(), c(), d(), f(), o(), p(), u()

### Community 203 - "s"
Cohesion: 0.40
Nodes (6): Hi(), ka(), Mf(), s(), so(), We()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 210 - "musicxml.py"
Cohesion: 0.13
Nodes (15): _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks(), _part() (+7 more)

### Community 248 - "Jm"
Cohesion: 0.80
Nodes (5): Jm(), a(), n(), r(), s()

### Community 251 - "read_state"
Cohesion: 0.19
Nodes (7): change(), Drive, read_state(), room_problem(), SetupState, update(), write_state()

### Community 266 - "core/presets.py"
Cohesion: 0.21
Nodes (3): _ids(), PlenioPreset, load_presets()

## Knowledge Gaps
- **77 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `n`, `KS`, `q2`, `a`, `wt`, `Js`, `.draw`, `gb`, `iw`, `jC`, `gf`, `Cf`, `iS`, `Nx`, `T5`, `yr`, `Lm`, `lw`, `vb`, `yc`, `g3`, `Vx`, `YC`, `rs`, `GC`, `HC`, `yb`, `kt`, `sl`, `BC`, `fM`, `ur`, `$m`, `nM`, `qC`, `Jm`, `OS`, `e6`, `M3`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `f4()` and `gk()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002579243443099412 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `Any`, `typing`, `collections_abc`, `export.py`, `guarded`, `Score`, `song_api_v2.py`, `host.py`, `models.py`, `core/presets.py`, `TemplateLibrary`, `choose`, `core/brief.py`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `modelplan.py`, `variables.py`, `Library`, `lyrics_asr.py`, `require`, `canonical.py`, `workflow_blocks`, `setup.py`, `continuation.py`, `release.py`, `routes.py`, `audio/hq.py`, `ModelFile`, `llm/__init__.py`, `math`, `effects.py`, `analysis.py`, `PlenioModelError`, `catalog.py`, `PartySongs`, `audio/stems.py`, `sheet_music.py`, `client.py`, `Any`, `.execute`, `nodes/brief_list.py`, `CreativeMode`, `read_state`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 21 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.01721879094141868 - nodes in this community are weakly interconnected._
- **Why does `PlenioValidationError` connect `Score` to `model.py`, `typing`, `canonical.py`, `math`, `PlenioUserError`, `ace_plan.py`, `operations.py`, `apply.py`, `edit.py`, `native.py`, `Note`, `writing.py`, `Note`, `musicxml_import.py`, `midi.py`, `.__init__`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._