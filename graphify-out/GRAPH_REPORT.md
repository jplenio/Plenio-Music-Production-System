# Graph Report - plenio  (2026-12-15)

## Corpus Check
- 242 files · ~412,464 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8877 nodes · 22928 edges · 258 communities (191 shown, 67 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1299 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `071d6866`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- PlenioUserError
- make-D-zNiick.js
- a
- typing
- release.py
- e5
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- build
- ace_music_flash.py
- template_library
- native.py
- Z2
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
- Ms
- workflow_prompt.py
- yf
- canonical.py
- Accounts
- extension.py
- package.py
- system.py
- DownloadManager
- setup.py
- re
- Gm
- apply.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- KC
- se
- kf
- se
- alignment.py
- xc
- routes.py
- audio/hq.py
- fw
- sf
- Us
- llm/__init__.py
- musicxml_import.py
- Any
- unet.py
- model.py
- ace_plan.py
- client.py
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
- musicxml.py
- qi
- gemma.py
- system_facts
- Converter
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- lM
- .__init__
- audio/stems.py
- edit.py
- wb
- Any
- Cs
- Any
- Qwen3ASRProcessor
- qC
- nodes/brief.py
- processing_qwen3_asr.py
- model
- other.py
- pitch.py
- core/access.py
- llm.py
- modeling_qwen3_asr.py
- apply
- rs
- search.py
- s
- PlenioConfig
- Am
- song_api_doc_v2.py
- launch.py
- .execute
- Qwen3ASRConfig
- main
- unet.py
- require
- UniverSR
- nodes/brief_list.py
- models.py
- minimax.py
- serve_guests
- check
- without_places
- spectral_ops.py
- .starts
- .execute
- VideoJobs
- Job
- operations.py
- qwen3_asr/__init__.py
- oo
- Rm
- EventHub
- bar_match.py
- lb
- hub.py
- PartySongs
- TemplateLibrary
- Nm
- positions.py
- player_api.py
- openapi
- prepare
- TokenStore
- review.py
- shared.py
- syllables.py
- variables.py
- Im
- Library
- Tm
- SongBrief
- Pm
- SungLyrics
- romanize.py
- _unchecked
- skeleton.py
- core/creativity.py
- folders.py
- library.py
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
- bb
- wrap_at
- .execute
- maker.py
- ne
- nodes/loras.py
- ci
- ModeLibrary
- ne
- songs.py
- .__init__
- Q6
- re
- Om
- PlenioApplySungCheck
- writer.py
- verify
- Ux
- jx
- w3
- XC
- YC
- .add
- lan_addresses
- ._form_from_studio
- DC
- _fix_timestamps
- _links
- tb
- gb
- qM
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- qS
- _3
- lyric_layout.py
- README.md
- a6
- eT
- SinusoidalTimeEmbedding
- gguf_metadata
- token_of
- cr
- core/presets.py
- Input
- move_song

## God Nodes (most connected - your core abstractions)
1. `$$` - 1434 edges
2. `PlenioUserError` - 206 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `n()` - 102 edges
6. `Note` - 102 edges
7. `make_handler()` - 87 edges
8. `Report` - 81 edges
9. `PartySongs` - 80 edges
10. `a()` - 73 edges

## Surprising Connections (you probably didn't know these)
- `_subtitles()` --indirect_call--> `seconds()`  [INFERRED]
  comfy/nodes/export.py → core/composer.py
- `shipped_blocks()` --uses--> `Block`  [INFERRED]
  comfy/shared.py → core/blocks.py
- `shipped_model_blocks()` --uses--> `Block`  [INFERRED]
  comfy/shared.py → core/blocks.py
- `number()` --calls--> `closeness_value()`  [EXTRACTED]
  player/library.py → core/brief.py
- `first()` --indirect_call--> `prompt()`  [INFERRED]
  player/library.py → core/arrangement/plan.py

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

## Communities (258 total, 67 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _6, $7, $9, A3, a5() (+739 more)

### Community 1 - "PlenioUserError"
Cohesion: 0.03
Nodes (50): input_file(), language_code(), _match_inputs(), PlenioEQ, PlenioHQRegenerateHighs, PlenioLoudness, PlenioScoreTools, asr_language() (+42 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "a"
Cohesion: 0.07
Nodes (131): Hi(), ka(), Ot(), Po(), wa(), a(), aA, aC (+123 more)

### Community 4 - "typing"
Cohesion: 0.02
Nodes (47): explorer(), show_folder(), exe(), find_programs(), start(), drive_of(), PlenioAceRender, PlenioAceScore (+39 more)

### Community 5 - "release.py"
Cohesion: 0.02
Nodes (92): make_audio(), raise_if_interrupted(), asr_language(), brief_variables(), chosen_models(), expand_tags(), loaded_file(), made_facts() (+84 more)

### Community 6 - "e5"
Cohesion: 0.02
Nodes (138): $4(), a2(), Ah(), an, ao(), b2(), b5(), Bi() (+130 more)

### Community 7 - "Score"
Cohesion: 0.07
Nodes (76): PlenioValidationError, ChordSymbol, KeyChange, new_score(), Score, Section, _label(), _chord_name() (+68 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (57): output_directory(), is_here(), _error(), _query_limit(), _approve(), create_job(), _create_job(), _editor() (+49 more)

### Community 9 - "host.py"
Cohesion: 0.03
Nodes (52): ace_compose(), _ace_music_flash_model(), _ace_sampling(), ace_unavailable(), _AceMusicFlashTokenizer, audio_batch(), audio_sha256(), _beats() (+44 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.08
Nodes (20): free_memory(), make_room(), asr_cache(), revision(), _run(), run_asr(), _with_note(), AsrCache (+12 more)

### Community 11 - "build"
Cohesion: 0.12
Nodes (19): bar_events(), Event, _heads(), _merge_rests(), _note(), note_to_rest(), remove_chord(), rest_to_note() (+11 more)

### Community 12 - "ace_music_flash.py"
Cohesion: 0.05
Nodes (30): Budget, budget(), capabilities(), check_lyrics(), check_score(), check_style(), _cut_section(), describe_budget() (+22 more)

### Community 13 - "template_library"
Cohesion: 0.12
Nodes (8): check_arrangement(), _sung_inputs(), PlenioCoverBrief, source_title(), mode_names(), template_library(), options(), source_cover_title()

### Community 14 - "native.py"
Cohesion: 0.05
Nodes (42): prepare_for_brief(), Analysis, analyze(), Bar, Change, _check_same_grid(), _core_sections(), Diagnostic (+34 more)

### Community 15 - "Z2"
Cohesion: 0.03
Nodes (63): Aa(), ab(), ad(), ah, ay(), b9(), ba(), bf() (+55 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.06
Nodes (46): prompt_server(), _body(), cancel_prompt(), _create(), create_job(), _extra(), _finished_record(), _hidden() (+38 more)

### Community 17 - "song_api.py"
Cohesion: 0.08
Nodes (32): brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside(), _is_link() (+24 more)

### Community 18 - "modelplan.py"
Cohesion: 0.06
Nodes (24): current_prompt_id(), _components(), _fetches_itself(), _files(), PlenioModelChoice, _value(), note_taken(), taken_in_this_run() (+16 more)

### Community 19 - "Note"
Cohesion: 0.07
Nodes (32): clean(), fits(), Trouble, _trouble(), BarChoice, chord_name(), clashes(), clashing() (+24 more)

### Community 20 - "Library"
Cohesion: 0.08
Nodes (4): _appeared(), Library, read(), song_id()

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (37): CreativeMode, writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), artwork_rule(), _blocks() (+29 more)

### Community 22 - "make_handler"
Cohesion: 0.10
Nodes (52): session_cookie(), ratings_of(), error(), make_handler(), _api_error(), _api_events(), _api_songs(), _binary_from_this_page() (+44 more)

### Community 23 - "Note"
Cohesion: 0.04
Nodes (57): _modulations(), _pivots(), _triad(), co_adapt_melody(), _fits_all(), Key, _new_rhythm(), _note_chords() (+49 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.06
Nodes (14): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+6 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.08
Nodes (27): arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes(), countermelody() (+19 more)

### Community 27 - "yue2.py"
Cohesion: 0.05
Nodes (32): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), PlenioSongSheet, error(), Finding (+24 more)

### Community 28 - "n"
Cohesion: 0.03
Nodes (73): A1(), cl(), Cm(), s(), Dh(), di(), Dl(), eS() (+65 more)

### Community 29 - "midi.py"
Cohesion: 0.04
Nodes (42): _power_of_two(), problems(), _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller() (+34 more)

### Community 30 - "evaluate.py"
Cohesion: 0.07
Nodes (17): effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), SheetEvaluation, approval_matches(), DocStatus, needs_upstream() (+9 more)

### Community 31 - "Ms"
Cohesion: 0.04
Nodes (54): $3(), as(), b3(), bh(), D3, Dm, Dn(), Eb() (+46 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.12
Nodes (14): default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout(), _ordered() (+6 more)

### Community 33 - "yf"
Cohesion: 0.06
Nodes (11): D6(), gf, ly, lz, m6(), nk(), pf(), ry() (+3 more)

### Community 34 - "canonical.py"
Cohesion: 0.06
Nodes (22): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+14 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "extension.py"
Cohesion: 0.08
Nodes (13): comfy_entrypoint(), PlenioExtension, remember_start(), watch_runs(), register(), guarded(), register(), register() (+5 more)

### Community 37 - "package.py"
Cohesion: 0.05
Nodes (24): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (30): native_pick(), by_file(), Inventory, ModelFile, readiness(), size_text(), template_names(), worst() (+22 more)

### Community 40 - "setup.py"
Cohesion: 0.04
Nodes (65): input_directory(), load_config(), user_directory(), access_check(), probe(), _acted(), choose(), Chosen (+57 more)

### Community 41 - "re"
Cohesion: 0.08
Nodes (25): _needs_reference(), _skip_reason(), _unfitted(), _align(), _answer_lines(), check(), _clean(), Fit (+17 more)

### Community 42 - "Gm"
Cohesion: 0.06
Nodes (45): ae(), C3, Ca(), ds(), e(), t(), Gm(), D() (+37 more)

### Community 43 - "apply.py"
Cohesion: 0.03
Nodes (72): _failed(), _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), fallback() (+64 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.19
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (14): Attend, Attention, BandSplit, default(), exists(), FeedForward, l2norm(), LinearAttention (+6 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.08
Nodes (20): alike(), _cased(), _changed(), check_prompt(), corrected(), _doubles(), draft_words(), _find() (+12 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "KC"
Cohesion: 0.07
Nodes (34): bM(), ci(), dM(), d(), f(), u(), fM(), n() (+26 more)

### Community 49 - "se"
Cohesion: 0.12
Nodes (17): De(), go(), ho, Js(), ke(), Kn(), mt(), oi() (+9 more)

### Community 50 - "kf"
Cohesion: 0.06
Nodes (41): $6(), A6(), i(), l(), o(), ai(), B1(), b8() (+33 more)

### Community 51 - "se"
Cohesion: 0.08
Nodes (29): Ao, Bn(), bo(), ct(), Di(), Eo(), et(), Fi() (+21 more)

### Community 52 - "alignment.py"
Cohesion: 0.08
Nodes (21): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+13 more)

### Community 53 - "xc"
Cohesion: 0.11
Nodes (44): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+36 more)

### Community 54 - "routes.py"
Cohesion: 0.05
Nodes (44): asr_notes(), _note_for(), asr_note(), brief_choices(), _engine_rules(), eq_response(), error_response(), export_sheet_music() (+36 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.07
Nodes (38): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+30 more)

### Community 56 - "fw"
Cohesion: 0.09
Nodes (4): dw(), fw, H2, uw()

### Community 57 - "sf"
Cohesion: 0.08
Nodes (31): $5(), $8(), A8(), bw(), C5(), d2(), ef(), F3() (+23 more)

### Community 58 - "Us"
Cohesion: 0.08
Nodes (27): Ed(), f7(), Fa(), G7(), ha(), Hy(), iS(), j1() (+19 more)

### Community 59 - "llm/__init__.py"
Cohesion: 0.13
Nodes (10): _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), describe(), Model, generate() (+2 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.12
Nodes (27): Element, _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+19 more)

### Community 61 - "Any"
Cohesion: 0.08
Nodes (23): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+15 more)

### Community 62 - "unet.py"
Cohesion: 0.16
Nodes (3): EulerSolver, ODE, Solver

### Community 63 - "model.py"
Cohesion: 0.12
Nodes (12): _nearby_pitch(), _annotation(), Display, display(), element_at(), _half_bar_rests(), ids(), _lyric_lines() (+4 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.10
Nodes (19): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+11 more)

### Community 65 - "client.py"
Cohesion: 0.18
Nodes (17): Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+9 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.07
Nodes (12): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+4 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.06
Nodes (33): _first(), _check(), _crosses(), _cut_at(), _melody(), _same(), split_long_rests(), split_long_sections() (+25 more)

### Community 69 - "CoverBrief"
Cohesion: 0.10
Nodes (3): _needs(), PlenioComposePrompt, CoverBrief

### Community 70 - "math"
Cohesion: 0.07
Nodes (31): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+23 more)

### Community 71 - "fetch.py"
Cohesion: 0.13
Nodes (15): model_folder(), asset_catalogue(), Asset, AssetFile, load_catalogue(), parse_catalogue(), asset_folder(), ensure_asset() (+7 more)

### Community 72 - "blocks.py"
Cohesion: 0.11
Nodes (27): Block, _block_for(), _brief_output(), brief_outputs(), _composers(), current_blocks(), _fed_loaders(), follows_creativity() (+19 more)

### Community 73 - "effects.py"
Cohesion: 0.27
Nodes (9): _choice(), delay_bus(), effects_for(), _known(), _number_or(), _optional_number(), reverb(), reverb_bus() (+1 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (18): match_words(), Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class() (+10 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.07
Nodes (31): fold(), _cuts(), _fill(), _finish(), _first_start(), fit_warp(), _heard_starts(), HeardTiming (+23 more)

### Community 77 - ".execute"
Cohesion: 0.10
Nodes (9): _output(), PlenioComposerChoice, caption(), choice(), engines_used(), fallback_note(), for_yue2(), provenance() (+1 more)

### Community 78 - "musicxml.py"
Cohesion: 0.12
Nodes (16): _clef_xml(), export_musicxml(), filename_for(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks() (+8 more)

### Community 79 - "qi"
Cohesion: 0.15
Nodes (9): ao(), Dn(), Ji(), li(), qi, Qi(), Sn(), Xi() (+1 more)

### Community 80 - "gemma.py"
Cohesion: 0.11
Nodes (10): is_chat_model_file(), Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback() (+2 more)

### Community 81 - "system_facts"
Cohesion: 0.06
Nodes (24): add_sibling_folders(), comfyui_version(), _devices(), _free_bytes(), frontend_version(), load_input_audio(), locate_model(), misplaced_model() (+16 more)

### Community 82 - "Converter"
Cohesion: 0.16
Nodes (6): Converter, decode_widgets(), _mode(), _Scope, _wanted(), WorkflowError

### Community 83 - ".forward"
Cohesion: 0.10
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "align.py"
Cohesion: 0.19
Nodes (9): _audio_chroma(), cached_estimate(), cached_follow(), estimate(), follow(), _match(), _path(), _score_chroma() (+1 more)

### Community 86 - "vocals.py"
Cohesion: 0.09
Nodes (11): audio_facts(), PlenioVocalCheck, _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending (+3 more)

### Community 87 - "catalog.py"
Cohesion: 0.09
Nodes (20): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), _hf_repo_folder(), known_servers() (+12 more)

### Community 88 - "lM"
Cohesion: 0.14
Nodes (17): lM(), a(), c(), d(), E(), f(), h(), l() (+9 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (9): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+1 more)

### Community 90 - "audio/stems.py"
Cohesion: 0.05
Nodes (29): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target, delay(), apply() (+21 more)

### Community 91 - "edit.py"
Cohesion: 0.20
Nodes (16): _compress(), EditResult, _group_start_line(), _lines(), merge_section(), move_section_boundary(), rename_section(), replace_bars() (+8 more)

### Community 92 - "wb"
Cohesion: 0.15
Nodes (17): jC(), a(), e(), i(), n(), o(), r(), s() (+9 more)

### Community 93 - "Any"
Cohesion: 0.09
Nodes (4): brief_fields(), MakerError, number(), record_kind()

### Community 94 - "Cs"
Cohesion: 0.18
Nodes (20): Cs(), a(), b(), h(), i(), l(), m(), n() (+12 more)

### Community 95 - "Any"
Cohesion: 0.10
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "qC"
Cohesion: 0.12
Nodes (11): qC(), a(), b(), E(), l(), n(), p(), r() (+3 more)

### Community 98 - "nodes/brief.py"
Cohesion: 0.21
Nodes (9): arrangement_line(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), _summary(), _summary() (+1 more)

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
Nodes (14): _summary(), _clean(), curve(), _despike(), _frames(), missing(), _runs(), SungPitch (+6 more)

### Community 103 - "core/access.py"
Cohesion: 0.16
Nodes (7): _route(), _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "llm.py"
Cohesion: 0.07
Nodes (23): active_vram_gib(), asset_root(), _asset_states(), comfy_loads_gemma4_12b(), llm_folders(), model_files(), answer_cache(), auto_writer() (+15 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.14
Nodes (8): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of()

### Community 107 - "rs"
Cohesion: 0.14
Nodes (20): by(), gw(), H8(), I2(), j8(), k8(), Lh(), Ll() (+12 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "s"
Cohesion: 0.11
Nodes (23): Al(), an(), ar(), cl(), Co(), Fo(), Fs(), gi() (+15 more)

### Community 110 - "PlenioConfig"
Cohesion: 0.23
Nodes (13): _note_start(), _watch_nodes(), load_models_gpu(), start_progress(), _apply_env(), _apply_file(), _choice(), _device() (+5 more)

### Community 111 - "Am"
Cohesion: 0.18
Nodes (18): Am(), a(), c(), e(), f(), i(), l(), o() (+10 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.34
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 113 - "launch.py"
Cohesion: 0.08
Nodes (17): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+9 more)

### Community 114 - ".execute"
Cohesion: 0.08
Nodes (16): require(), audio_items(), _choice(), _db(), _finish(), PlenioHQDeReverb, detail(), PlenioHQMastering (+8 more)

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.12
Nodes (5): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "main"
Cohesion: 0.06
Nodes (15): main(), read_songs(), say(), measured_for(), Gateway, NetworkAccess, new_token(), comfyui_at() (+7 more)

### Community 117 - "unet.py"
Cohesion: 0.16
Nodes (4): VectorFieldODE, ConditionalVectorFieldModel, ConvNeXtUNetCond, main()

### Community 118 - "require"
Cohesion: 0.03
Nodes (48): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), soft_empty_cache() (+40 more)

### Community 119 - "UniverSR"
Cohesion: 0.10
Nodes (5): OriginalCFMPath, CFGVectorFieldODE, TorchDiffeqSolver, UniverSR, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.18
Nodes (4): _entries(), PlenioBriefList, PlenioLoadAudioByName, entries()

### Community 121 - "models.py"
Cohesion: 0.07
Nodes (29): _ace_music_flash_checkpoint(), file_problem(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices(), _layers() (+21 more)

### Community 122 - "minimax.py"
Cohesion: 0.08
Nodes (18): Budget, budget(), capabilities(), caption_sections(), check_style(), describe_budget(), enforce_style(), estimate_tokens() (+10 more)

### Community 123 - "serve_guests"
Cohesion: 0.22
Nodes (20): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+12 more)

### Community 124 - "check"
Cohesion: 0.15
Nodes (6): check(), model_page(), _NoRedirect, _probe(), request_for(), token_for()

### Community 125 - "without_places"
Cohesion: 0.40
Nodes (3): _event(), place_name(), without_places()

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - ".starts"
Cohesion: 0.11
Nodes (13): bars_of(), step_units(), _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections() (+5 more)

### Community 128 - ".execute"
Cohesion: 0.21
Nodes (6): _heard_lines(), _language(), PlenioApplyHeardCheck, done(), _song(), _why_not()

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (4): file_name(), mux(), VideoJobs, videos_dir()

### Community 131 - "operations.py"
Cohesion: 0.18
Nodes (11): apply(), editor_view(), _fit_notes(), _from_change(), _ids(), _int(), model_view(), track() (+3 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "oo"
Cohesion: 0.12
Nodes (8): jo(), Ki(), mi(), oo, or(), _r(), Ui(), Wi()

### Community 134 - "Rm"
Cohesion: 0.29
Nodes (16): Rm(), c(), d(), E(), f(), h(), i(), k() (+8 more)

### Community 135 - "EventHub"
Cohesion: 0.19
Nodes (4): Event, EventHub, _offer(), Subscriber

### Community 136 - "bar_match.py"
Cohesion: 0.19
Nodes (7): _bar_prints(), bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 137 - "lb"
Cohesion: 0.17
Nodes (15): Bx(), Fx(), Ix(), lb(), a(), e(), n(), t() (+7 more)

### Community 138 - "hub.py"
Cohesion: 0.14
Nodes (8): classify(), classify_error(), _header(), mirrored(), no_room(), occupied(), Refusal, _seconds()

### Community 140 - "TemplateLibrary"
Cohesion: 0.25
Nodes (4): parse_template(), render_template(), Template, TemplateLibrary

### Community 141 - "Nm"
Cohesion: 0.29
Nodes (15): Nm(), a(), c(), d(), f(), i(), l(), n() (+7 more)

### Community 142 - "positions.py"
Cohesion: 0.24
Nodes (8): bar_slots(), Group, Line, locate(), Slot, split_lines(), structure(), Structure

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "openapi"
Cohesion: 0.11
Nodes (12): openapi(), answer(), ref(), refused(), _request(), _schema(), _documents(), _effective() (+4 more)

### Community 145 - "prepare"
Cohesion: 0.13
Nodes (9): _coerce(), wrong(), _fill_from_template(), prepare(), Prepared, _release_folder(), _seed_linked(), _set_widgets() (+1 more)

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "shared.py"
Cohesion: 0.04
Nodes (37): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), harmony_text(), _markdown(), PlenioApplyArrangement (+29 more)

### Community 149 - "syllables.py"
Cohesion: 0.16
Nodes (14): _capital(), shorten(), _shorter(), count(), count_word(), _cuts(), _english_groups(), _german_onset() (+6 more)

### Community 150 - "variables.py"
Cohesion: 0.23
Nodes (12): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+4 more)

### Community 151 - "Im"
Cohesion: 0.19
Nodes (9): Im(), c(), d(), f(), i(), l(), p(), u() (+1 more)

### Community 152 - "Library"
Cohesion: 0.30
Nodes (3): Library, load(), _named()

### Community 153 - "Tm"
Cohesion: 0.21
Nodes (8): Tm(), a(), f(), n(), r(), s(), u(), v()

### Community 155 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 157 - "romanize.py"
Cohesion: 0.18
Nodes (4): _devanagari(), in_lyrics_script(), romanize(), script()

### Community 159 - "skeleton.py"
Cohesion: 0.19
Nodes (7): _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 160 - "core/creativity.py"
Cohesion: 0.13
Nodes (7): PlenioCreativity, creativity_level(), creativity_value(), reference(), sampling(), writer_lines(), describe_creativity()

### Community 161 - "folders.py"
Cohesion: 0.13
Nodes (8): Folder, forget(), list_dirs(), load(), places(), save(), validate(), make_library()

### Community 162 - "library.py"
Cohesion: 0.09
Nodes (16): score_to_audio(), distinguish_titles(), _estimated_lines(), _line_from_cues(), _node_order(), other_detail(), owned_files(), remove_song() (+8 more)

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "score"
Cohesion: 0.12
Nodes (6): Progress, level_of(), score(), best(), Choice, needs_another()

### Community 166 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 167 - "get_max_seqlen"
Cohesion: 0.14
Nodes (4): get_max_seqlen(), eager_attention_forward(), Qwen3ASRAudioAttention, repeat_kv()

### Community 170 - "song_page.py"
Cohesion: 0.06
Nodes (31): decode(), Measured, work(), work(), _block(), _card(), clock(), composer_facts() (+23 more)

### Community 172 - "Series"
Cohesion: 0.12
Nodes (4): PlenioSongBrief, series_song(), Series, series_key()

### Community 173 - "bb"
Cohesion: 0.33
Nodes (11): bb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - ".execute"
Cohesion: 0.31
Nodes (3): loop_depth(), steps(), _whole()

### Community 176 - "maker.py"
Cohesion: 0.08
Nodes (11): brief_values(), model_of(), entry(), length_seconds(), _line(), _own_release(), party_date(), party_maker() (+3 more)

### Community 177 - "ne"
Cohesion: 0.20
Nodes (14): Bi(), bs(), ft(), $i(), ii(), io(), Jl(), Jt() (+6 more)

### Community 178 - "nodes/loras.py"
Cohesion: 0.27
Nodes (3): _lora_files(), PlenioLoras, _slot_inputs()

### Community 179 - "ci"
Cohesion: 0.12
Nodes (24): ci(), er(), gl(), hl(), Ks(), ln, mn(), nr() (+16 more)

### Community 181 - "ne"
Cohesion: 0.08
Nodes (36): ai(), Do(), dr(), En(), fl(), fr(), fs, Gn() (+28 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "Q6"
Cohesion: 0.24
Nodes (10): J6(), K6(), Ly(), Ny(), oy(), Q6(), S1(), Ty() (+2 more)

### Community 185 - "re"
Cohesion: 0.08
Nodes (20): lyrics_analyze(), check_lyrics(), check_lyrics(), compare_sections(), estimate_syllables(), conform(), _key(), _kind() (+12 more)

### Community 186 - "Om"
Cohesion: 0.33
Nodes (8): Om(), c(), i(), l(), o(), r(), s(), u()

### Community 189 - "writer.py"
Cohesion: 0.28
Nodes (4): split_ref(), native_writers(), Route, route()

### Community 190 - "verify"
Cohesion: 0.33
Nodes (4): _overlaps(), _parse(), verify(), _windows()

### Community 191 - "Ux"
Cohesion: 0.28
Nodes (9): Bd(), Gx(), hb(), Hx(), Qx, Ux(), Vx(), Wx() (+1 more)

### Community 194 - "XC"
Cohesion: 0.29
Nodes (3): XC(), n(), t()

### Community 195 - "YC"
Cohesion: 0.46
Nodes (8): YC(), a(), e(), i(), n(), o(), r(), s()

### Community 197 - "lan_addresses"
Cohesion: 0.29
Nodes (4): lan_addresses(), from_this_computer(), here(), own_addresses()

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 199 - "DC"
Cohesion: 0.57
Nodes (7): DC(), c(), d(), f(), o(), p(), u()

### Community 202 - "tb"
Cohesion: 0.33
Nodes (4): f9(), Ir(), Q1(), tb()

### Community 203 - "gb"
Cohesion: 0.40
Nodes (3): gb(), r(), s()

### Community 204 - "qM"
Cohesion: 0.60
Nodes (6): qM(), a(), e(), n(), r(), s()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 210 - "lyric_layout.py"
Cohesion: 0.05
Nodes (36): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+28 more)

### Community 253 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 262 - "cr"
Cohesion: 0.40
Nodes (5): cr(), Ea(), Pe(), sa(), qx()

### Community 266 - "core/presets.py"
Cohesion: 0.14
Nodes (8): _ids(), PlenioPreset, presets_get(), load_presets(), offered(), Preset, template_changes(), with_preset()

### Community 267 - "Input"
Cohesion: 0.18
Nodes (4): FinishSwitch, Input, SheetState, Input

## Knowledge Gaps
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `a`, `e5`, `cr`, `Rm`, `lb`, `Nm`, `Z2`, `Im`, `Tm`, `Pm`, `n`, `Ms`, `yf`, `Gm`, `bb`, `KC`, `kf`, `ci`, `xc`, `fw`, `sf`, `Us`, `Q6`, `Om`, `Ux`, `jx`, `w3`, `XC`, `YC`, `DC`, `tb`, `gb`, `qM`, `qS`, `_3`, `lM`, `wb`, `Cs`, `a6`, `eT`, `qC`, `rs`, `s`, `Am`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `g4()` and `n5()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002579889727406664 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `release.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `core/presets.py`, `TemplateLibrary`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `modelplan.py`, `shared.py`, `Library`, `yue2.py`, `evaluate.py`, `core/creativity.py`, `setup.py`, `continuation.py`, `maker.py`, `ModeLibrary`, `routes.py`, `songs.py`, `audio/hq.py`, `writer.py`, `client.py`, `math`, `fetch.py`, `effects.py`, `catalog.py`, `audio/stems.py`, `llm.py`, `PlenioConfig`, `.execute`, `require`, `models.py`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 17 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 17 INFERRED edges - model-reasoned connections that need verification._
- **Should `PlenioUserError` be split into smaller, more focused modules?**
  _Cohesion score 0.025953347663402595 - nodes in this community are weakly interconnected._
- **Why does `PartySongs` connect `PartySongs` to `PlayerRemote`, `typing`, `._form_from_studio`, `move_song`, `maker.py`, `main`, `Library`, `make_handler`, `Any`, `Any`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._