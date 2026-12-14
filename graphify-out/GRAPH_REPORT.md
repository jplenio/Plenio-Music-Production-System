# Graph Report - plenio  (2026-12-14)

## Corpus Check
- 242 files · ~411,242 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8896 nodes · 22929 edges · 268 communities (194 shown, 74 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1330 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f6b65d44`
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
- release.py
- edit.py
- ace_music_flash.py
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
- ds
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
- qt
- apply.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- Z2
- se
- .execute
- Gf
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
- De
- Gt
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- gemma.py
- .__init__
- audio/stems.py
- ls
- jC
- Any
- numpy
- Any
- Qwen3ASRProcessor
- rules_for
- require
- processing_qwen3_asr.py
- model
- other.py
- pitch.py
- core/access.py
- cache.py
- modeling_qwen3_asr.py
- apply
- client.py
- search.py
- s
- PlenioUserError
- studio_launcher.py
- song_api_doc_v2.py
- launch.py
- .execute
- Qwen3ASRConfig
- NetworkAccess
- Tm
- require
- UniverSR
- nodes/brief_list.py
- models.py
- CreativeMode
- serve_guests
- check
- server.py
- spectral_ops.py
- thin.py
- features.py
- VideoJobs
- Job
- llm/__init__.py
- qwen3_asr/__init__.py
- guarded
- Path
- EventHub
- UniverSREngine
- Readiness
- ._fetch
- PartySongs
- TemplateLibrary
- ._fit
- time_sung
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
- match_words
- visuals.py
- SongBrief
- Any
- attend.py
- _unchecked
- .forward
- _detect_and_fix_repetitions
- .on_load
- workflow_blocks
- get_max_seqlen
- path.py
- _Handler
- Measured
- request_for
- Series
- StudioLaunchError
- wrap_at
- Cs
- .request_of
- ne
- stem_notes
- zo
- page_for
- Do
- songs.py
- .__init__
- Pm
- b3
- Bx
- a
- party_date
- _links
- Nm
- Rm
- lM
- yb
- MakerError
- .root
- system_report
- ._form_from_studio
- qb
- _fix_timestamps
- sM
- bar_match.py
- subprocess
- j6
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- KC
- Yx
- lyric_layout.py
- README.md
- WC
- SinusoidalTimeEmbedding
- ConditionedEngine
- extension.py
- time_heard
- gguf_metadata
- instance_id
- _self_url
- node_info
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
- `PlenioApplyArrangement` --uses--> `PlenioError`  [INFERRED]
  comfy/nodes/arrangement.py → core/errors.py
- `PlenioComposeArrangement` --uses--> `PlenioError`  [INFERRED]
  comfy/nodes/arrangement.py → core/errors.py
- `PlenioBestTake` --uses--> `Report`  [INFERRED]
  comfy/nodes/best_take.py → core/reports.py
- `PlenioBestTake` --uses--> `Status`  [INFERRED]
  comfy/nodes/best_take.py → core/reports.py
- `PlenioEQ` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/eq.py → core/errors.py

## Import Cycles
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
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

## Communities (268 total, 74 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _3, $6, $7, $9, A3 (+739 more)

### Community 1 - "typing"
Cohesion: 0.02
Nodes (52): PlenioAceRender, PlenioAceScore, PlenioApplyArrangement, PlenioComposeArrangement, PlenioAudioModelLoader, PlenioAbcComposer, PlenioCreativity, PlenioEngine (+44 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "g"
Cohesion: 0.06
Nodes (144): Hi(), ka(), Ot(), Po(), wa(), a3(), A7, a9 (+136 more)

### Community 4 - "collections_abc"
Cohesion: 0.03
Nodes (45): exe(), find_programs(), change(), new_id(), _replace(), looks_like_token(), read_token(), save_token() (+37 more)

### Community 5 - "export.py"
Cohesion: 0.02
Nodes (86): Progress, raise_if_interrupted(), asr_cache(), asr_notes(), language_code(), model_folder(), revision(), _run() (+78 more)

### Community 6 - "A5"
Cohesion: 0.03
Nodes (111): $4(), a2(), a4(), A5(), Ah(), an, ao(), b2() (+103 more)

### Community 7 - "Score"
Cohesion: 0.05
Nodes (85): PlenioValidationError, ChordSymbol, _key_plan(), KeyChange, new_score(), problems(), Score, ScoreModelError (+77 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (52): comfyui_version(), output_directory(), is_here(), template_workflows(), _approve(), create_job(), _editor(), wrapped() (+44 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (89): ace_compose(), _ace_music_flash_model(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states(), audio_batch() (+81 more)

### Community 10 - "release.py"
Cohesion: 0.05
Nodes (35): workflow_for_record(), scrub(), audio_md5(), build_record(), _comment_frame(), cover_jpeg(), feeds(), _flac_blocks() (+27 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (69): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+61 more)

### Community 12 - "ace_music_flash.py"
Cohesion: 0.07
Nodes (25): Budget, budget(), capabilities(), check_budget(), check_lyrics(), check_score(), check_style(), _cut_section() (+17 more)

### Community 13 - "core/brief.py"
Cohesion: 0.04
Nodes (43): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+35 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (54): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+46 more)

### Community 15 - "choose"
Cohesion: 0.07
Nodes (18): active_vram_gib(), comfy_loads_gemma4_12b(), yue2_reads_depth(), native_installed(), native_writer(), _components(), _files(), PlenioModelChoice (+10 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (64): interrupt(), prompt_server(), hub_token(), test_song_post(), token_delete(), tokens_get(), tokens_post(), admit() (+56 more)

### Community 17 - "song_api.py"
Cohesion: 0.08
Nodes (36): _stage(), api_templates(), brief_node(), _choices(), _coerce(), wrong(), _field_type(), _group_nodes() (+28 more)

### Community 18 - "modelplan.py"
Cohesion: 0.10
Nodes (19): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), Plan (+11 more)

### Community 19 - "Note"
Cohesion: 0.04
Nodes (59): _apply_chords(), _apply_line(), _fit_line(), clean(), _line(), _prepare_lifts(), fits(), _raw_line() (+51 more)

### Community 20 - "Library"
Cohesion: 0.07
Nodes (4): _appeared(), distinguish_titles(), Library, read()

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (39): writer_lines(), writer_lines(), EngineInfo, rules_for(), melody_register(), tags_only(), kept_share(), artwork_rule() (+31 more)

### Community 22 - "make_handler"
Cohesion: 0.13
Nodes (48): session_cookie(), ratings_of(), error(), make_handler(), _api_error(), _api_events(), _api_songs(), _binary_from_this_page() (+40 more)

### Community 23 - "Note"
Cohesion: 0.05
Nodes (46): _modulations(), _pivots(), _triad(), Key, rests_of(), Note, _add_notes(), apply() (+38 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.08
Nodes (27): arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes(), countermelody() (+19 more)

### Community 27 - "yue2.py"
Cohesion: 0.05
Nodes (43): check(), error(), Finding, has_errors(), info(), warning(), budget(), caption_sections() (+35 more)

### Community 28 - "ds"
Cohesion: 0.04
Nodes (57): ae(), Bj(), Ca(), ds(), F3(), Gm(), a(), i() (+49 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "evaluate.py"
Cohesion: 0.07
Nodes (16): summarize(), effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), SheetEvaluation, approval_matches(), DocStatus (+8 more)

### Community 31 - "audio/loudness.py"
Cohesion: 0.15
Nodes (11): _block_powers(), integrated_from_blocks(), _interpolation_filter(), k_weighting(), loudness_range(), _lufs(), measure(), Measurement (+3 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.09
Nodes (19): Converter, default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout() (+11 more)

### Community 33 - "yf"
Cohesion: 0.08
Nodes (8): g6(), gf, ly, pf(), ry(), tk(), y1(), yf

### Community 34 - "canonical.py"
Cohesion: 0.06
Nodes (22): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+14 more)

### Community 35 - "Accounts"
Cohesion: 0.08
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "LocalServer"
Cohesion: 0.11
Nodes (7): _free_port(), is_shim(), _Kept, LocalServer, Runtime, serve_file(), _tail()

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (25): Song, build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing() (+17 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (26): by_file(), Inventory, ModelFile, readiness(), size_text(), template_names(), _addon_line(), _asset_rows() (+18 more)

### Community 40 - "setup.py"
Cohesion: 0.05
Nodes (37): current_prompt_id(), drive_of(), is_interrupted(), model_folder(), model_folders(), access_check(), probe(), _acted() (+29 more)

### Community 41 - "re"
Cohesion: 0.07
Nodes (33): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+25 more)

### Community 42 - "qt"
Cohesion: 0.20
Nodes (15): _6(), i(), l(), o(), D1(), El(), fd(), ld() (+7 more)

### Community 43 - "apply.py"
Cohesion: 0.04
Nodes (58): _adapt_melody(), adapts_melody(), _apply_shifts(), arrange(), fallback(), Arrangement, _bars(), _complement() (+50 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.20
Nodes (14): AbcError, compare(), fail(), json_value(), key_accidentals(), main(), meter_value(), parse() (+6 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (15): Attend, Attention, BandSplit, BSRoformer, default(), exists(), FeedForward, l2norm() (+7 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.06
Nodes (25): _heard_lines(), _language(), _note_for(), done(), _song(), _why_not(), alike(), _cased() (+17 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "Z2"
Cohesion: 0.03
Nodes (42): Aa(), ad(), ah, c1(), fl, Fw(), fy(), Hn() (+34 more)

### Community 49 - "se"
Cohesion: 0.10
Nodes (25): Bn(), bo(), ct(), Di(), Fn(), go(), Hn(), ho (+17 more)

### Community 50 - ".execute"
Cohesion: 0.15
Nodes (6): peak_profile(), _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems

### Community 51 - "Gf"
Cohesion: 0.04
Nodes (53): $b(), Bd(), cl(), db(), DC(), Dl(), Dx(), fb() (+45 more)

### Community 52 - "alignment.py"
Cohesion: 0.05
Nodes (27): align(), Alignment, _alignment_pairs(), AsrWord, check_sung_lyrics(), _draft(), drop_inventions(), drop_known_inventions() (+19 more)

### Community 53 - "xc"
Cohesion: 0.13
Nodes (36): $a(), be(), Ca(), cu(), D(), Ei(), El(), g() (+28 more)

### Community 54 - "routes.py"
Cohesion: 0.08
Nodes (34): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+26 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.10
Nodes (27): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+19 more)

### Community 56 - "rs"
Cohesion: 0.06
Nodes (32): a6(), ab(), ay(), b9(), bf(), dt, Ei(), G8() (+24 more)

### Community 57 - "song_page.py"
Cohesion: 0.15
Nodes (10): _card(), _copyable(), date_time(), _dl(), _e(), made_facts(), rating_html(), render() (+2 more)

### Community 58 - "rs"
Cohesion: 0.08
Nodes (29): $8(), bw(), d7(), Ed(), Fa(), gy(), h7(), ha() (+21 more)

### Community 59 - "pM"
Cohesion: 0.10
Nodes (26): fM(), hM(), pM(), a(), c(), d(), E(), f() (+18 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (29): Element, ids(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed (+21 more)

### Community 61 - "library.py"
Cohesion: 0.06
Nodes (36): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+28 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 63 - "n"
Cohesion: 0.03
Nodes (94): $3, A1(), Am(), as(), aT(), aw(), B3(), b4() (+86 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.10
Nodes (19): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+11 more)

### Community 65 - "writing_rules"
Cohesion: 0.07
Nodes (16): Budget, capabilities(), describe_budget(), instrumental_sections(), section_plan(), sparse_sections(), writing_rules(), Budget (+8 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (9): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+1 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.15
Nodes (15): _assemble(), _blocks(), _fill(), _form(), kind(), lyric_sections(), match(), _merged() (+7 more)

### Community 69 - "CoverBrief"
Cohesion: 0.10
Nodes (3): _needs(), PlenioComposePrompt, CoverBrief

### Community 70 - "math"
Cohesion: 0.15
Nodes (15): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+7 more)

### Community 71 - "fetch.py"
Cohesion: 0.13
Nodes (14): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+6 more)

### Community 72 - "blocks.py"
Cohesion: 0.13
Nodes (23): Block, _block_for(), _brief_output(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity(), has_model_choice() (+15 more)

### Community 73 - "effects.py"
Cohesion: 0.27
Nodes (9): _choice(), delay_bus(), effects_for(), _known(), _number_or(), _optional_number(), reverb(), reverb_bus() (+1 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.11
Nodes (16): Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class(), pieces() (+8 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.12
Nodes (16): _cuts(), _fill(), _first_start(), fit_warp(), _heard_starts(), HeardTiming, _increasing(), _line_end() (+8 more)

### Community 77 - ".execute"
Cohesion: 0.09
Nodes (10): _output(), PlenioComposerChoice, caption(), choice(), engines_used(), fallback_note(), for_yue2(), provenance() (+2 more)

### Community 78 - "dw"
Cohesion: 0.09
Nodes (4): cw(), dw, H2, uw()

### Community 79 - "qi"
Cohesion: 0.18
Nodes (9): ao(), Dn(), et(), Ji(), li(), qi, Qi(), Sn() (+1 more)

### Community 80 - "fr"
Cohesion: 0.11
Nodes (26): ai(), dr(), fl(), fr(), gl(), Gs(), hr(), Is() (+18 more)

### Community 81 - "De"
Cohesion: 0.09
Nodes (21): Ao, bt(), De(), Eo(), j(), Js(), Kn(), mt() (+13 more)

### Community 82 - "Gt"
Cohesion: 0.80
Nodes (5): ci(), Gt(), hl(), Xs(), Yn()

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

### Community 87 - "catalog.py"
Cohesion: 0.10
Nodes (18): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), _hf_repo_folder(), _inside() (+10 more)

### Community 88 - "gemma.py"
Cohesion: 0.10
Nodes (10): Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback(), native_pick() (+2 more)

### Community 89 - ".__init__"
Cohesion: 0.07
Nodes (10): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+2 more)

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
Cohesion: 0.14
Nodes (9): budget_check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown(), _reask_round() (+1 more)

### Community 98 - "require"
Cohesion: 0.04
Nodes (32): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), free_memory() (+24 more)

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
Nodes (12): PlenioSungPitch, _separation_choices(), _summary(), _clean(), curve(), _despike(), _frames(), missing() (+4 more)

### Community 103 - "core/access.py"
Cohesion: 0.16
Nodes (7): _route(), _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "cache.py"
Cohesion: 0.14
Nodes (9): _answer_from_dict(), _answer_to_dict(), AnswerCache, model_identity(), request_key(), Model, generate(), memory_estimate() (+1 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.10
Nodes (10): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+2 more)

### Community 107 - "client.py"
Cohesion: 0.19
Nodes (17): _probe(), Answer, chat(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+9 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "s"
Cohesion: 0.10
Nodes (22): Al(), an(), cl(), Co(), Fo(), Fs(), gi(), ir() (+14 more)

### Community 110 - "PlenioUserError"
Cohesion: 0.09
Nodes (18): require(), parse_mode(), _range(), prepared_stages(), _apply_env(), _apply_file(), _choice(), _device() (+10 more)

### Community 111 - "studio_launcher.py"
Cohesion: 0.14
Nodes (9): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+1 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.37
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 113 - "launch.py"
Cohesion: 0.18
Nodes (9): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+1 more)

### Community 114 - ".execute"
Cohesion: 0.27
Nodes (7): _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 117 - "Tm"
Cohesion: 0.18
Nodes (21): qC(), c(), d(), f(), o(), p(), u(), Tm() (+13 more)

### Community 118 - "require"
Cohesion: 0.08
Nodes (23): delay(), apply(), impulse_response(), apply(), mono_16k(), crossover(), Engine, _fade() (+15 more)

### Community 119 - "UniverSR"
Cohesion: 0.10
Nodes (4): OriginalCFMPath, UniverSR, ConvNeXtUNetCond, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.13
Nodes (9): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked (+1 more)

### Community 121 - "models.py"
Cohesion: 0.13
Nodes (20): _ace_music_flash_checkpoint(), _flux2_klein(), _flux2_vae(), _gemma4(), _layer_indices(), _layers(), _minimax_dit(), _minimax_text_encoder() (+12 more)

### Community 123 - "serve_guests"
Cohesion: 0.22
Nodes (20): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+12 more)

### Community 124 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 125 - "server.py"
Cohesion: 0.05
Nodes (27): lan_addresses(), main(), read_songs(), make_library(), say(), measured_for(), default_folders(), state_dir() (+19 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.21
Nodes (7): _importance(), _phrases(), _sections(), thin(), _thin_chords(), _thin_notes(), Thinned

### Community 128 - "features.py"
Cohesion: 0.17
Nodes (6): remember_start(), enabled(), has(), load(), summary(), find_runtimes()

### Community 129 - "VideoJobs"
Cohesion: 0.14
Nodes (3): file_name(), mux(), VideoJobs

### Community 131 - "llm/__init__.py"
Cohesion: 0.17
Nodes (7): describe(), known_servers(), _ollama_url(), split_ref(), native_writers(), Route, route()

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "guarded"
Cohesion: 0.12
Nodes (7): error_response(), guarded(), wrapper(), only_here(), _own_names(), register(), public_error()

### Community 134 - "Path"
Cohesion: 0.20
Nodes (5): file_problem(), _key(), misplaced_file(), model_roots(), sibling_folders()

### Community 135 - "EventHub"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 138 - "._fetch"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 140 - "TemplateLibrary"
Cohesion: 0.24
Nodes (4): parse_template(), render_template(), Template, TemplateLibrary

### Community 141 - "._fit"
Cohesion: 0.25
Nodes (5): _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted()

### Community 142 - "time_sung"
Cohesion: 0.23
Nodes (7): join_words(), normalize(), split_cjk(), sung_lines(), time_sung(), split(), text_of()

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "openapi"
Cohesion: 0.10
Nodes (13): brief_values(), openapi(), answer(), ref(), refused(), _request(), _schema(), _documents() (+5 more)

### Community 145 - "prepare"
Cohesion: 0.12
Nodes (10): _fill_from_template(), prepare(), Prepared, _promoted_inputs(), _release_folder(), save_stems(), _seed_linked(), _set_widgets() (+2 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.15
Nodes (9): _create_job(), edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting(), template_changes() (+1 more)

### Community 148 - "report_files"
Cohesion: 0.12
Nodes (11): log_lines(), report_post(), build(), clean_text(), _cleaned(), _emptied(), empty_workflow(), nodes() (+3 more)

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
Cohesion: 0.11
Nodes (10): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target, Library, _named() (+2 more)

### Community 153 - "bb"
Cohesion: 0.16
Nodes (12): bb(), d(), f(), h(), p(), v(), YC(), a() (+4 more)

### Community 154 - "Cm"
Cohesion: 0.12
Nodes (10): bM(), Cb(), ci(), Cm(), O(), dM(), uM(), wb() (+2 more)

### Community 155 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 157 - "match_words"
Cohesion: 0.20
Nodes (4): fold(), match_words(), pair_words(), owned_words()

### Community 158 - "visuals.py"
Cohesion: 0.21
Nodes (4): file_name(), list_presets(), prepare_folder(), save_copy()

### Community 159 - "SongBrief"
Cohesion: 0.11
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 160 - "Any"
Cohesion: 0.29
Nodes (10): clock(), composer_facts(), _composer_name(), describe_creativity(), describe_sampling(), _plain_facts(), song_facts(), field() (+2 more)

### Community 161 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 162 - "_unchecked"
Cohesion: 0.14
Nodes (4): _first(), _unchecked(), better(), Form

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - ".on_load"
Cohesion: 0.22
Nodes (6): _reset_peak_memory(), watch_runs(), get(), register(), register(), register()

### Community 166 - "workflow_blocks"
Cohesion: 0.20
Nodes (6): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), brief_outputs()

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 171 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "Cs"
Cohesion: 0.08
Nodes (28): ar(), _l(), a8(), ai(), B1(), Cs(), c(), i() (+20 more)

### Community 177 - "ne"
Cohesion: 0.07
Nodes (34): Bi(), bs(), ce(), Fi(), ft(), $i(), ii(), io() (+26 more)

### Community 178 - "stem_notes"
Cohesion: 0.29
Nodes (4): _attacks(), stem_notes(), close(), StemNote

### Community 179 - "zo"
Cohesion: 0.16
Nodes (16): er(), Ks(), ln, mn(), nr(), qr(), tr(), Vn() (+8 more)

### Community 181 - "Do"
Cohesion: 0.25
Nodes (8): Do(), En(), fs, Gn(), gr(), In(), No(), ul()

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 186 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 187 - "a"
Cohesion: 0.04
Nodes (50): $5(), a(), b7(), bs(), Dh(), e4(), ef(), eS() (+42 more)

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

### Community 197 - "system_report"
Cohesion: 0.14
Nodes (10): model_catalogue(), system_report(), flat(), load_catalogue(), load_components(), parse_catalogue(), parse_components(), _variant() (+2 more)

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 199 - "qb"
Cohesion: 0.33
Nodes (8): qb(), c(), f(), i(), l(), o(), r(), u()

### Community 201 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 202 - "bar_match.py"
Cohesion: 0.23
Nodes (6): bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 203 - "subprocess"
Cohesion: 0.20
Nodes (3): explorer(), show_folder(), start()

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
Nodes (49): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+41 more)

### Community 248 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 252 - "time_heard"
Cohesion: 0.20
Nodes (6): _finish(), Subtitles, time_by_score(), time_heard(), TimedLine, Unit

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
Cohesion: 0.19
Nodes (5): _ids(), PlenioPreset, load_presets(), offered(), Preset

## Knowledge Gaps
- **74 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `g`, `eb`, `pb`, `A5`, `FS`, `cr`, `s6`, `vb`, `bb`, `Cm`, `Im`, `ds`, `yf`, `qt`, `Cs`, `Z2`, `Gf`, `zo`, `xc`, `rs`, `b3`, `Bx`, `pM`, `rs`, `a`, `Pm`, `n`, `Nm`, `Rm`, `lM`, `yb`, `qb`, `sM`, `j6`, `dw`, `KC`, `Yx`, `ls`, `jC`, `s`, `Tm`, `WC`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002586767190952814 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `llm/__init__.py`, `collections_abc`, `export.py`, `Score`, `song_api_v2.py`, `host.py`, `core/presets.py`, `release.py`, `TemplateLibrary`, `core/brief.py`, `choose`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `modelplan.py`, `dynamics.py`, `workflow_blocks`, `setup.py`, `continuation.py`, `routes.py`, `songs.py`, `audio/hq.py`, `system_report`, `math`, `fetch.py`, `effects.py`, `catalog.py`, `audio/stems.py`, `rules_for`, `require`, `client.py`, `.execute`, `require`, `nodes/brief_list.py`, `models.py`, `CreativeMode`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 20 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.0212594805791772 - nodes in this community are weakly interconnected._
- **Why does `NetworkAccess` connect `NetworkAccess` to `collections_abc`, `server.py`, `make_handler`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._