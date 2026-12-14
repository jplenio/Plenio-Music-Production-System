# Graph Report - plenio  (2026-12-14)

## Corpus Check
- 242 files · ~411,227 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8897 nodes · 22929 edges · 270 communities (201 shown, 69 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1332 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f8b7e2d8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- typing
- make-D-zNiick.js
- g
- collections_abc
- export.py
- A5
- Score
- song_api_v2.py
- host.py
- n
- edit.py
- library.py
- core/brief.py
- native.py
- PlenioConfig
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
- a
- midi.py
- evaluate.py
- require
- workflow_prompt.py
- yf
- canonical.py
- Accounts
- has
- package.py
- system.py
- DownloadManager
- setup.py
- lyrics_fit.py
- ds
- plan.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- Z2
- se
- apply.py
- Gf
- alignment.py
- xc
- routes.py
- audio/hq.py
- _t
- song_page.py
- rs
- pM
- musicxml_import.py
- sS
- unet.py
- Em
- Converter
- minimax.py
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
- mr
- XC
- fr
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- ._learn
- .__init__
- audio/stems.py
- ls
- jC
- Any
- numpy
- Any
- Qwen3ASRProcessor
- rules_for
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
- s
- check
- studio_launcher.py
- song_api_doc_v2.py
- .execute
- .execute
- Qwen3ASRConfig
- NetworkAccess
- reask.py
- refine
- UniverSR
- nodes/brief_list.py
- cache.py
- CreativeMode
- serve_guests
- ._fetch
- server.py
- spectral_ops.py
- thin.py
- Template
- VideoJobs
- Job
- launch.py
- qwen3_asr/__init__.py
- guarded
- models.py
- EventHub
- ace_music_flash.py
- operations.py
- config.py
- PartySongs
- PlenioUserError
- choose
- writing_rules
- player_api.py
- openapi
- prepare
- TokenStore
- review.py
- report_files
- syllables.py
- variables.py
- model_facts
- Library
- bb
- Cm
- Im
- time_sung
- romanize.py
- lyrics_asr.py
- SongBrief
- Any
- attend.py
- features.py
- .forward
- _detect_and_fix_repetitions
- Ul
- workflow_blocks
- get_max_seqlen
- path.py
- _Handler
- Measured
- forwarded_head
- qt
- gemma.py
- wrap_at
- Cs
- hashlib
- lo
- oo
- zo
- page_for
- .analyse
- songs.py
- request_for
- Pm
- ace_unavailable
- Bx
- .on_load
- nodes/loras.py
- maker.py
- Nm
- Rm
- lM
- yb
- MakerError
- .__init__
- llm/__init__.py
- ._form_from_studio
- qb
- _fix_timestamps
- sM
- StudioLaunchError
- shutil
- j6
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- KC
- Yx
- musicxml.py
- README.md
- WC
- SinusoidalTimeEmbedding
- Trouble
- extension.py
- native_writer
- for_the_network
- Tokenizer
- .root
- torch_device
- po
- eb
- pb
- vb
- cr
- FS
- s6
- _editor
- core/presets.py
- Input
- filename_for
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
- `_without_places()` --calls--> `clean_text()`  [INFERRED]
  comfy/song_api_v1.py → core/problem_report.py
- `_progress()` --indirect_call--> `nodes()`  [INFERRED]
  comfy/song_api_v1.py → core/problem_report.py
- `_progress()` --indirect_call--> `value()`  [INFERRED]
  comfy/song_api_v1.py → core/variables.py
- `job_bars()` --indirect_call--> `record_bars()`  [INFERRED]
  comfy/song_api_v1.py → core/bars.py
- `_subtitles()` --indirect_call--> `seconds()`  [INFERRED]
  comfy/nodes/export.py → core/composer.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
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

## Communities (270 total, 69 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _3, $6, $7, $9, A3 (+739 more)

### Community 1 - "typing"
Cohesion: 0.02
Nodes (52): make_audio(), PlenioAceRender, PlenioAceScore, PlenioApplyArrangement, PlenioComposeArrangement, PlenioAbcComposer, PlenioComposerChoice, PlenioEngine (+44 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "g"
Cohesion: 0.07
Nodes (129): ar(), Hi(), ka(), _l(), Ot(), Po(), wa(), a3() (+121 more)

### Community 4 - "collections_abc"
Cohesion: 0.02
Nodes (52): explorer(), show_folder(), start(), Adapter, adapters(), AudioModel, _ensure_registered(), load() (+44 more)

### Community 5 - "export.py"
Cohesion: 0.02
Nodes (81): metadata_disabled(), brief_variables(), expand_tags(), loaded_file(), made_facts(), _md5(), _metadata(), _output_place() (+73 more)

### Community 6 - "A5"
Cohesion: 0.03
Nodes (107): $4(), a2(), a4(), A5(), Ah(), an, ao(), b2() (+99 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (79): _span(), PlenioValidationError, ChordSymbol, KeyChange, new_score(), Score, Section, _chord_name() (+71 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (53): output_directory(), is_here(), template_workflows(), _approve(), create_job(), _create_job(), events(), index() (+45 more)

### Community 9 - "host.py"
Cohesion: 0.03
Nodes (44): ace_compose(), _ace_music_flash_model(), _AceMusicFlashTokenizer, audio_batch(), _beats(), broadcast(), _cpu_name(), detect_engine() (+36 more)

### Community 10 - "n"
Cohesion: 0.03
Nodes (88): $3, A1(), ae(), as(), aw(), B3(), b4(), bh() (+80 more)

### Community 11 - "edit.py"
Cohesion: 0.05
Nodes (60): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _label(), _lines() (+52 more)

### Community 12 - "library.py"
Cohesion: 0.06
Nodes (37): base_title(), numbered_title_in(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+29 more)

### Community 13 - "core/brief.py"
Cohesion: 0.05
Nodes (26): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+18 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (52): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+44 more)

### Community 15 - "PlenioConfig"
Cohesion: 0.05
Nodes (34): add_sibling_folders(), asset_root(), _asset_states(), _free_bytes(), input_file(), llm_folders(), load_config(), locate_model() (+26 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.04
Nodes (59): comfyui_version(), prompt_server(), register(), admit(), _body(), cancel_prompt(), _create(), create_job() (+51 more)

### Community 17 - "song_api.py"
Cohesion: 0.10
Nodes (28): api_templates(), brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside() (+20 more)

### Community 18 - "modelplan.py"
Cohesion: 0.10
Nodes (18): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), Plan (+10 more)

### Community 19 - "Note"
Cohesion: 0.06
Nodes (45): _fit_line(), clean(), fits(), _trouble(), BarChoice, chord_name(), clashes(), clashing() (+37 more)

### Community 20 - "Library"
Cohesion: 0.07
Nodes (4): _appeared(), Library, read(), song_id()

### Community 21 - "writing.py"
Cohesion: 0.06
Nodes (34): writer_lines(), EngineInfo, tags_only(), artwork_rule(), _blocks(), compose(), _compose_cover(), _compose_given() (+26 more)

### Community 22 - "make_handler"
Cohesion: 0.13
Nodes (49): session_cookie(), ratings_of(), error(), check_queue(), make_handler(), _api_error(), _api_events(), _api_songs() (+41 more)

### Community 23 - "Note"
Cohesion: 0.03
Nodes (83): _modulations(), _pivots(), _prepare_lifts(), _spelled(), _triad(), Key, bars_of(), _bar_notes() (+75 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (29): _raw_line(), arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes() (+21 more)

### Community 27 - "yue2.py"
Cohesion: 0.08
Nodes (31): error(), Finding, info(), summarize(), warning(), check_lyrics(), check_style(), budget() (+23 more)

### Community 28 - "a"
Cohesion: 0.04
Nodes (61): $5(), a(), aT(), b7(), c1(), Dh(), e4(), ef() (+53 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (37): _power_of_two(), problems(), validate(), canonical_guide(), _chunk(), _Event, export_midi(), notes_track() (+29 more)

### Community 30 - "evaluate.py"
Cohesion: 0.04
Nodes (28): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), PlenioSongSheet, SheetState, has_errors() (+20 more)

### Community 31 - "require"
Cohesion: 0.07
Nodes (30): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), apply(), _block_powers(), integrated_from_blocks() (+22 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.10
Nodes (18): default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout(), _links() (+10 more)

### Community 33 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (25): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+17 more)

### Community 35 - "Accounts"
Cohesion: 0.08
Nodes (8): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key(), token_of(), token()

### Community 36 - "has"
Cohesion: 0.12
Nodes (6): _free_port(), is_shim(), _Kept, LocalServer, serve_file(), _tail()

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (23): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+15 more)

### Community 38 - "system.py"
Cohesion: 0.06
Nodes (28): by_file(), Inventory, ModelFile, Readiness, readiness(), size_text(), template_names(), _addon_line() (+20 more)

### Community 40 - "setup.py"
Cohesion: 0.04
Nodes (55): access_check(), probe(), _acted(), components(), _components(), consumed(), download_cancel(), download_pause() (+47 more)

### Community 41 - "lyrics_fit.py"
Cohesion: 0.08
Nodes (30): _align(), _answer_lines(), check(), _clean(), conform(), Fit, _fix(), _key() (+22 more)

### Community 42 - "ds"
Cohesion: 0.05
Nodes (47): a8(), Bj(), ds(), eS(), r(), Ey(), Gr(), i8() (+39 more)

### Community 43 - "plan.py"
Cohesion: 0.07
Nodes (25): skipped(), _balanced(), closeness_text(), _fit_text(), for_score(), _int(), _json_object(), melody_of() (+17 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.07
Nodes (27): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), _clock(), from_brief() (+19 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (15): Attend, Attention, BandSplit, BSRoformer, default(), exists(), FeedForward, l2norm() (+7 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.09
Nodes (16): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), _find(), Fix (+8 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "Z2"
Cohesion: 0.05
Nodes (25): Aa(), ad(), ah, fl, Fw(), J8(), Ja(), jg() (+17 more)

### Community 49 - "se"
Cohesion: 0.07
Nodes (39): Bn(), bo(), ct(), De(), Di(), Fn(), go(), Hn() (+31 more)

### Community 50 - "apply.py"
Cohesion: 0.08
Nodes (24): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), _bars(), _complement() (+16 more)

### Community 51 - "Gf"
Cohesion: 0.06
Nodes (30): $b(), cl(), DC(), gb(), GC(), Gf(), O(), R() (+22 more)

### Community 52 - "alignment.py"
Cohesion: 0.04
Nodes (33): language_code(), asr_language(), _new_lyrics_hint(), _bar_prints(), bar_sources(), align(), Alignment, _alignment_pairs() (+25 more)

### Community 53 - "xc"
Cohesion: 0.11
Nodes (44): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+36 more)

### Community 54 - "routes.py"
Cohesion: 0.08
Nodes (33): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+25 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.09
Nodes (28): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), ConditionedEngine, DeReverb (+20 more)

### Community 56 - "_t"
Cohesion: 0.06
Nodes (31): a6(), ab(), Am(), b9(), bf(), bs(), cf(), d4() (+23 more)

### Community 57 - "song_page.py"
Cohesion: 0.16
Nodes (10): _card(), _copyable(), date_time(), _dl(), _e(), made_facts(), rating_html(), render() (+2 more)

### Community 58 - "rs"
Cohesion: 0.06
Nodes (35): $8(), ai(), B1(), bw(), F1(), G8(), gy(), h8() (+27 more)

### Community 59 - "pM"
Cohesion: 0.10
Nodes (26): fM(), hM(), pM(), a(), c(), d(), E(), f() (+18 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.12
Nodes (27): Element, _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+19 more)

### Community 61 - "sS"
Cohesion: 0.09
Nodes (29): Bd(), db(), Dl(), Dx(), fb(), s(), FC(), Gx() (+21 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 63 - "Em"
Cohesion: 0.11
Nodes (23): Em(), a(), f(), n(), r(), s(), u(), v() (+15 more)

### Community 64 - "Converter"
Cohesion: 0.15
Nodes (5): Converter, decode_widgets(), _Scope, _wanted(), WorkflowError

### Community 65 - "minimax.py"
Cohesion: 0.08
Nodes (17): Budget, budget(), capabilities(), caption_sections(), describe_budget(), enforce_style(), estimate_tokens(), instrumental_sections() (+9 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.07
Nodes (11): check_live(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError, _view() (+3 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.10
Nodes (18): _assemble(), better(), _blocks(), _fill(), Form, _form(), kind(), lyric_sections() (+10 more)

### Community 69 - "CoverBrief"
Cohesion: 0.10
Nodes (3): _needs(), PlenioComposePrompt, CoverBrief

### Community 70 - "math"
Cohesion: 0.12
Nodes (17): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+9 more)

### Community 71 - "fetch.py"
Cohesion: 0.11
Nodes (15): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+7 more)

### Community 72 - "blocks.py"
Cohesion: 0.12
Nodes (24): Block, _block_for(), _brief_output(), brief_outputs(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity() (+16 more)

### Community 73 - "effects.py"
Cohesion: 0.19
Nodes (12): _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or(), _optional_number() (+4 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (19): PlenioDependencyError, match_words(), Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load() (+11 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.09
Nodes (24): AsrWord, drop_known_inventions(), _cuts(), _fill(), _finish(), _first_start(), fit_warp(), _heard_starts() (+16 more)

### Community 77 - ".execute"
Cohesion: 0.12
Nodes (10): _output(), caption(), choice(), engines_used(), fallback_note(), for_yue2(), from_reports(), provenance() (+2 more)

### Community 79 - "qi"
Cohesion: 0.11
Nodes (13): ao(), Ao, Dn(), Eo(), et(), Ji(), li(), qi (+5 more)

### Community 80 - "mr"
Cohesion: 0.10
Nodes (25): Do(), En(), Fi(), fl(), fs, Gn(), In(), Ko() (+17 more)

### Community 81 - "XC"
Cohesion: 0.15
Nodes (24): ay(), E1(), Ei(), g$, o6(), $w(), XC(), Ae() (+16 more)

### Community 82 - "fr"
Cohesion: 0.12
Nodes (24): ai(), ci(), dr(), er(), fr(), gl(), Gs(), Gt() (+16 more)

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
Cohesion: 0.09
Nodes (11): audio_facts(), is_sheetsage_encoder(), _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending (+3 more)

### Community 87 - "catalog.py"
Cohesion: 0.09
Nodes (21): as_json(), discover(), Discovery, _file_in(), gguf_architecture(), gguf_metadata(), number(), skip() (+13 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (10): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+2 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.11
Nodes (11): _flag(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix(), Separator, Stems (+3 more)

### Community 91 - "ls"
Cohesion: 0.15
Nodes (23): j4(), K4(), ls(), a(), b(), h(), i(), l() (+15 more)

### Community 92 - "jC"
Cohesion: 0.12
Nodes (12): jC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 94 - "numpy"
Cohesion: 0.12
Nodes (17): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+9 more)

### Community 95 - "Any"
Cohesion: 0.10
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "rules_for"
Cohesion: 0.13
Nodes (10): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+2 more)

### Community 98 - "load"
Cohesion: 0.06
Nodes (11): soft_empty_cache(), BSRoformerSeparator, _fade(), load(), _match_state_dict(), model_kwargs(), _read_checkpoint(), _reconcile_rotary() (+3 more)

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
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "ace_plan.py"
Cohesion: 0.10
Nodes (19): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+11 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.14
Nodes (8): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of()

### Community 107 - "client.py"
Cohesion: 0.19
Nodes (16): Answer, chat(), _checked(), cut_off_error(), _error_text(), _http(), HttpError, list_models() (+8 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "s"
Cohesion: 0.10
Nodes (22): Al(), an(), cl(), Co(), Fo(), Fs(), gi(), ir() (+14 more)

### Community 110 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 111 - "studio_launcher.py"
Cohesion: 0.13
Nodes (10): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+2 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.37
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 113 - ".execute"
Cohesion: 0.15
Nodes (9): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not(), draft_words(), _joined() (+1 more)

### Community 114 - ".execute"
Cohesion: 0.24
Nodes (8): audio_items(), _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "NetworkAccess"
Cohesion: 0.08
Nodes (10): main(), read_songs(), make_library(), say(), measured_for(), Gateway, NetworkAccess, new_token() (+2 more)

### Community 117 - "reask.py"
Cohesion: 0.17
Nodes (12): fallback(), Arrangement, _bar_count(), better(), _example(), Flag, flags(), merged_answer() (+4 more)

### Community 118 - "refine"
Cohesion: 0.14
Nodes (8): crossover(), _fade(), filter_zero_delay(), lowpass_kernel(), measure_bandwidth(), refine(), RefineSettings, run_chunked()

### Community 119 - "UniverSR"
Cohesion: 0.10
Nodes (4): OriginalCFMPath, UniverSR, ConvNeXtUNetCond, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.13
Nodes (9): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked (+1 more)

### Community 121 - "cache.py"
Cohesion: 0.23
Nodes (3): _answer_from_dict(), _answer_to_dict(), AnswerCache

### Community 122 - "CreativeMode"
Cohesion: 0.17
Nodes (3): canonical_name(), CreativeMode, ModeLibrary

### Community 123 - "serve_guests"
Cohesion: 0.22
Nodes (20): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+12 more)

### Community 124 - "._fetch"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 125 - "server.py"
Cohesion: 0.05
Nodes (18): lan_addresses(), comfyui_at(), find_comfyui(), from_this_computer(), _guarded(), run(), gzipped_file(), here() (+10 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.16
Nodes (11): _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections(), thin(), _thin_chords() (+3 more)

### Community 128 - "Template"
Cohesion: 0.12
Nodes (9): brief_values(), _documents(), model_of(), models_answer(), _prompt_node(), request_from_record(), Template, template_for_record() (+1 more)

### Community 129 - "VideoJobs"
Cohesion: 0.12
Nodes (4): file_name(), mux(), VideoJobs, videos_dir()

### Community 130 - "Job"
Cohesion: 0.16
Nodes (3): Job, JobStore, new_id()

### Community 131 - "launch.py"
Cohesion: 0.20
Nodes (8): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player()

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "guarded"
Cohesion: 0.14
Nodes (6): error_response(), guarded(), wrapper(), register(), _without_paths(), public_error()

### Community 134 - "models.py"
Cohesion: 0.07
Nodes (29): _ace_music_flash_checkpoint(), file_problem(), flat(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices() (+21 more)

### Community 135 - "EventHub"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "ace_music_flash.py"
Cohesion: 0.07
Nodes (25): Budget, budget(), capabilities(), check_budget(), check_lyrics(), check_score(), check_style(), _cut_section() (+17 more)

### Community 137 - "operations.py"
Cohesion: 0.13
Nodes (14): _abc_text(), unsung_words(), w_token(), apply(), editor_view(), _fit_notes(), _from_change(), _ids() (+6 more)

### Community 138 - "config.py"
Cohesion: 0.23
Nodes (13): _note_start(), _watch_nodes(), load_models_gpu(), start_progress(), _apply_env(), _apply_file(), _choice(), _device() (+5 more)

### Community 140 - "PlenioUserError"
Cohesion: 0.05
Nodes (31): require(), PlenioCreativity, parse_mode(), _range(), looks_like_token(), save_token(), build_cover_brief(), build_song_brief() (+23 more)

### Community 141 - "choose"
Cohesion: 0.11
Nodes (11): active_vram_gib(), current_prompt_id(), chosen_models(), _components(), _files(), PlenioModelChoice, _value(), choose() (+3 more)

### Community 142 - "writing_rules"
Cohesion: 0.11
Nodes (9): Budget, capabilities(), describe_budget(), lyric_lines(), section_plan(), sparse_sections(), writing_rules(), sparse_form() (+1 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "openapi"
Cohesion: 0.15
Nodes (10): _coerce(), wrong(), openapi(), answer(), ref(), refused(), _request(), _schema() (+2 more)

### Community 145 - "prepare"
Cohesion: 0.12
Nodes (9): _fill_from_template(), prepare(), Prepared, _promoted_inputs(), _release_folder(), save_stems(), _seed_linked(), _set_widgets() (+1 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "report_files"
Cohesion: 0.27
Nodes (5): _cleaned(), _emptied(), empty_workflow(), nodes(), report_files()

### Community 149 - "syllables.py"
Cohesion: 0.16
Nodes (14): _capital(), shorten(), _shorter(), count(), count_word(), _cuts(), _english_groups(), _german_onset() (+6 more)

### Community 150 - "variables.py"
Cohesion: 0.23
Nodes (12): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+4 more)

### Community 151 - "model_facts"
Cohesion: 0.14
Nodes (6): _block(), mastering_facts(), model_facts(), _model_file(), _plain_value(), _prompt_nodes()

### Community 152 - "Library"
Cohesion: 0.25
Nodes (4): Target, Library, load(), _named()

### Community 153 - "bb"
Cohesion: 0.16
Nodes (12): bb(), d(), f(), h(), p(), v(), YC(), a() (+4 more)

### Community 154 - "Cm"
Cohesion: 0.12
Nodes (10): bM(), Cb(), ci(), Cm(), O(), dM(), uM(), wb() (+2 more)

### Community 155 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 156 - "time_sung"
Cohesion: 0.15
Nodes (8): join_words(), normalize(), plain_lyrics(), sung_lines(), SungLyrics, time_sung(), split(), text_of()

### Community 157 - "romanize.py"
Cohesion: 0.13
Nodes (6): _devanagari(), fold(), in_lyrics_script(), romanize(), script(), pair_words()

### Community 158 - "lyrics_asr.py"
Cohesion: 0.05
Nodes (34): audio_sha256(), Progress, raise_if_interrupted(), asr_cache(), asr_notes(), model_folder(), revision(), _run() (+26 more)

### Community 160 - "Any"
Cohesion: 0.29
Nodes (10): clock(), composer_facts(), _composer_name(), describe_creativity(), describe_sampling(), _plain_facts(), song_facts(), field() (+2 more)

### Community 161 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 162 - "features.py"
Cohesion: 0.17
Nodes (6): remember_start(), enabled(), has(), load(), summary(), find_runtimes()

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "Ul"
Cohesion: 0.14
Nodes (15): c7(), d7(), Ed(), Fa(), g7(), h7(), ha(), Hl() (+7 more)

### Community 166 - "workflow_blocks"
Cohesion: 0.24
Nodes (5): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs()

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 171 - "forwarded_head"
Cohesion: 0.17
Nodes (7): cookie_value(), door(), forwarded_head(), GatewayHandler, Head, read_head(), without_cookie()

### Community 172 - "qt"
Cohesion: 0.20
Nodes (15): _6(), i(), l(), o(), D1(), El(), fd(), ld() (+7 more)

### Community 173 - "gemma.py"
Cohesion: 0.09
Nodes (11): is_chat_model_file(), Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback() (+3 more)

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "Cs"
Cohesion: 0.18
Nodes (12): Cs(), c(), i(), l(), o(), If(), iS(), c() (+4 more)

### Community 176 - "hashlib"
Cohesion: 0.18
Nodes (3): new_token(), peaks(), thumbnail()

### Community 177 - "lo"
Cohesion: 0.20
Nodes (14): Bi(), bs(), ft(), $i(), ii(), io(), Jl(), Jt() (+6 more)

### Community 178 - "oo"
Cohesion: 0.14
Nodes (6): jo(), Ki(), oo, _r(), Ui(), Wi()

### Community 179 - "zo"
Cohesion: 0.20
Nodes (14): ln, mn(), nr(), qr(), Vn(), Vo(), We, wr() (+6 more)

### Community 181 - ".analyse"
Cohesion: 0.15
Nodes (6): cw(), H2, Iu(), Vb, Wa(), ZS

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 183 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 184 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 185 - "ace_unavailable"
Cohesion: 0.17
Nodes (6): ace_unavailable(), missing_engines(), model_file(), _yue2_checkpoints(), yue2_reads_depth(), depth_problem()

### Community 186 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 187 - ".on_load"
Cohesion: 0.18
Nodes (7): prompt_server_routes(), register_model_folders(), _reset_peak_memory(), watch_runs(), get(), _find(), probe()

### Community 188 - "nodes/loras.py"
Cohesion: 0.27
Nodes (3): _lora_files(), PlenioLoras, _slot_inputs()

### Community 189 - "maker.py"
Cohesion: 0.12
Nodes (8): entry(), _line(), _own_release(), party_date(), party_maker(), _release_folder_ok(), template_of(), _today()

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

### Community 197 - "llm/__init__.py"
Cohesion: 0.11
Nodes (15): model_identity(), request_key(), app_stores(), describe(), Model, resolve(), split_ref(), Store (+7 more)

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 199 - "qb"
Cohesion: 0.33
Nodes (8): qb(), c(), f(), i(), l(), o(), r(), u()

### Community 201 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 203 - "shutil"
Cohesion: 0.22
Nodes (4): exe(), find_programs(), drive_of(), _folders()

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

### Community 210 - "musicxml.py"
Cohesion: 0.13
Nodes (16): Syllable, _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks() (+8 more)

### Community 248 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 253 - "native_writer"
Cohesion: 0.33
Nodes (3): comfy_loads_gemma4_12b(), native_installed(), native_writer()

### Community 254 - "for_the_network"
Cohesion: 0.29
Nodes (3): for_the_network(), _home(), user_names()

### Community 257 - "torch_device"
Cohesion: 0.33
Nodes (3): free_memory(), torch_device(), make_room()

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
Cohesion: 0.13
Nodes (10): _ids(), PlenioPreset, _presets(), presets_get(), presets(), load_presets(), offered(), Preset (+2 more)

## Knowledge Gaps
- **69 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `g`, `eb`, `pb`, `A5`, `FS`, `cr`, `s6`, `n`, `vb`, `bb`, `Cm`, `Im`, `a`, `yf`, `Ul`, `ds`, `qt`, `Cs`, `Z2`, `Gf`, `zo`, `.analyse`, `xc`, `_t`, `Pm`, `Bx`, `rs`, `pM`, `sS`, `Em`, `Nm`, `Rm`, `lM`, `yb`, `qb`, `sM`, `j6`, `dw`, `KC`, `XC`, `fr`, `Yx`, `ls`, `jC`, `s`, `WC`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002586767190952814 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `collections_abc`, `export.py`, `models.py`, `Score`, `song_api_v2.py`, `host.py`, `config.py`, `core/presets.py`, `library.py`, `choose`, `PlenioConfig`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `modelplan.py`, `Library`, `lyrics_asr.py`, `require`, `evaluate.py`, `workflow_blocks`, `setup.py`, `continuation.py`, `alignment.py`, `routes.py`, `songs.py`, `audio/hq.py`, `maker.py`, `llm/__init__.py`, `math`, `fetch.py`, `effects.py`, `catalog.py`, `audio/stems.py`, `rules_for`, `client.py`, `.execute`, `refine`, `nodes/brief_list.py`, `CreativeMode`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 20 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.019281725164078105 - nodes in this community are weakly interconnected._
- **Why does `PartySongs` connect `PartySongs` to `PlayerRemote`, `MakerError`, `._form_from_studio`, `PlenioUserError`, `move_song`, `Library`, `NetworkAccess`, `make_handler`, `maker.py`, `._learn`, `Any`, `Any`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._