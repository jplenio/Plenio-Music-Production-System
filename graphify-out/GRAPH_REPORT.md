# Graph Report - plenio  (2026-12-14)

## Corpus Check
- 242 files · ~411,232 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .webmanifest 1)

## Summary
- 8897 nodes · 22929 edges · 264 communities (203 shown, 61 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1330 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `19cfc2b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- typing
- make-D-zNiick.js
- g
- json
- export.py
- A5
- Score
- song_api_v2.py
- host.py
- Om
- ScoreModel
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
- re
- n
- midi.py
- evaluate.py
- require
- workflow_prompt.py
- yf
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- hub.py
- setup.py
- lyrics_fit.py
- Hn
- plan.py
- yue2_abc_tools.py
- bs_roformer.py
- core/heard_check.py
- continuation.py
- Z2
- se
- nodes/stems.py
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
- Any
- unet.py
- Em
- Converter
- audio_models.py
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
- merge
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
- rest_to_note
- modeling_qwen3_asr.py
- apply
- client.py
- search.py
- s
- state.py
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
- models.py
- CreativeMode
- serve_guests
- edit.py
- server.py
- spectral_ops.py
- thin.py
- Template
- VideoJobs
- Job
- msst/_compat.py
- qwen3_asr/__init__.py
- guarded
- Path
- EventHub
- UniverSREngine
- ModelFile
- positions.py
- PartySongs
- TemplateLibrary
- current_prompt_id
- .execute
- player_api.py
- openapi
- prepare
- TokenStore
- review.py
- problem_report.py
- syllables.py
- variables.py
- model_facts
- Library
- bb
- Cm
- Im
- SungLyrics
- romanize.py
- lyrics_asr.py
- SongBrief
- Any
- attend.py
- _unchecked
- .forward
- _detect_and_fix_repetitions
- admit
- workflow_blocks
- get_max_seqlen
- path.py
- _Handler
- Measured
- build
- Series
- Any
- wrap_at
- Cs
- SheetEvaluation
- lo
- oo
- zo
- page_for
- .analyse
- songs.py
- verify
- Pm
- b3
- Bx
- J5
- nodes/loras.py
- maker.py
- check_sung_lyrics
- Nm
- Rm
- lM
- yb
- MakerError
- Rule
- parse_components
- ._form_from_studio
- qb
- _fix_timestamps
- sM
- has_evidence
- shutil
- j6
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- KC
- Yx
- lyric_layout.py
- README.md
- WC
- SinusoidalTimeEmbedding
- fit_warp
- extension.py
- po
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
- `PlenioFitLyrics` --uses--> `Report`  [INFERRED]
  comfy/nodes/fit_lyrics.py → core/reports.py
- `PlenioFitLyrics` --uses--> `Status`  [INFERRED]
  comfy/nodes/fit_lyrics.py → core/reports.py
- `PlenioLocalLLM` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/local_llm.py → core/errors.py
- `PlenioLoudness` --uses--> `Compressor`  [INFERRED]
  comfy/nodes/loudness.py → core/audio/dynamics.py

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

## Communities (264 total, 61 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _3, $6, $7, $9, A3 (+739 more)

### Community 1 - "typing"
Cohesion: 0.03
Nodes (40): PlenioApplyArrangement, PlenioComposeArrangement, PlenioBestTake, PlenioBriefList, PlenioCreativity, PlenioEngine, _match_inputs(), PlenioEQ (+32 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "g"
Cohesion: 0.07
Nodes (126): ar(), Hi(), ka(), _l(), Ot(), Po(), wa(), a3() (+118 more)

### Community 4 - "json"
Cohesion: 0.04
Nodes (24): explorer(), show_folder(), _replace(), _default_mode(), naming_values(), Folder, forget(), list_dirs() (+16 more)

### Community 5 - "export.py"
Cohesion: 0.02
Nodes (74): brief_variables(), chosen_models(), expand_tags(), loaded_file(), made_facts(), _md5(), _metadata(), _output_place() (+66 more)

### Community 6 - "A5"
Cohesion: 0.02
Nodes (163): $3, $4(), a2(), a4(), A5(), Ah(), an, ao() (+155 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (82): PlenioValidationError, ChordSymbol, _key_plan(), KeyChange, new_score(), Score, Section, _label() (+74 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.05
Nodes (59): output_directory(), server_port(), is_here(), _body(), from_record(), _lookup(), _approve(), create_job() (+51 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (83): ace_compose(), _ace_music_flash_model(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states(), audio_batch() (+75 more)

### Community 10 - "Om"
Cohesion: 0.25
Nodes (3): H3(), Om(), U3

### Community 11 - "ScoreModel"
Cohesion: 0.12
Nodes (14): _heads(), _nearby_pitch(), _note(), _annotation(), Display, display(), Element, element_at() (+6 more)

### Community 12 - "library.py"
Cohesion: 0.08
Nodes (18): from_reports(), numbered_title_in(), _component_titles(), distinguish_titles(), _estimated_lines(), _line_from_cues(), model_files(), other_detail() (+10 more)

### Community 13 - "core/brief.py"
Cohesion: 0.05
Nodes (34): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+26 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (58): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+50 more)

### Community 15 - "PlenioConfig"
Cohesion: 0.06
Nodes (26): active_vram_gib(), comfy_loads_gemma4_12b(), free_memory(), load_config(), user_directory(), answer_cache(), auto_writer(), _capital() (+18 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (44): prompt_server(), template_workflows(), cancel_prompt(), _create(), create_job(), _extra(), _finished_record(), _hidden() (+36 more)

### Community 17 - "song_api.py"
Cohesion: 0.10
Nodes (28): api_templates(), brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside() (+20 more)

### Community 18 - "modelplan.py"
Cohesion: 0.06
Nodes (31): _components(), _fetches_itself(), _files(), PlenioModelChoice, _value(), choose(), Chosen, file_listing() (+23 more)

### Community 19 - "Note"
Cohesion: 0.04
Nodes (70): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), _bars(), _complement() (+62 more)

### Community 20 - "Library"
Cohesion: 0.08
Nodes (3): _appeared(), Library, read()

### Community 21 - "writing.py"
Cohesion: 0.06
Nodes (35): writer_lines(), writer_lines(), EngineInfo, rules_for(), tags_only(), artwork_rule(), _blocks(), _clean_lyrics() (+27 more)

### Community 22 - "make_handler"
Cohesion: 0.10
Nodes (53): session_cookie(), ratings_of(), error(), from_this_computer(), make_handler(), _api_error(), _api_events(), _api_songs() (+45 more)

### Community 23 - "Note"
Cohesion: 0.05
Nodes (47): _pivots(), _triad(), Key, rests_of(), from_abc(), Note, to_abc(), _add_notes() (+39 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.06
Nodes (11): remember_start(), enabled(), has(), load(), summary(), find_runtimes(), installed_root(), is_comfyui() (+3 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (30): _raw_line(), _key_name(), arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root() (+22 more)

### Community 27 - "re"
Cohesion: 0.02
Nodes (114): PlenioAceRender, PlenioAceScore, _arrangement_findings(), abc_in(), abc_out(), check_plan(), Conflict, conflicts() (+106 more)

### Community 28 - "n"
Cohesion: 0.02
Nodes (117): $5(), a(), A1(), ab(), ae(), Am(), aT(), aw() (+109 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "evaluate.py"
Cohesion: 0.12
Nodes (10): effective_review(), evaluate_sheet(), _manual_lyrics_note(), _repair_drafts(), approval_matches(), DocStatus, normalize_document(), Resolution (+2 more)

### Community 31 - "require"
Cohesion: 0.06
Nodes (31): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), apply(), _block_powers(), integrated_from_blocks() (+23 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.10
Nodes (18): default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout(), _links() (+10 more)

### Community 33 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (27): fallback(), canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint() (+19 more)

### Community 35 - "Accounts"
Cohesion: 0.08
Nodes (8): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key(), token_of(), token()

### Community 36 - "llm/runtime.py"
Cohesion: 0.07
Nodes (17): PlenioWorkerError, _free_port(), is_shim(), _Kept, LocalServer, Runtime, serve_file(), _tail() (+9 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (24): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.08
Nodes (18): native_pick(), size_text(), _addon_line(), _asset_rows(), _cell(), check_system(), _file_findings(), Finding (+10 more)

### Community 39 - "hub.py"
Cohesion: 0.06
Nodes (16): Download, DownloadManager, _sha256(), _whole(), classify(), classify_error(), _header(), HubRedirects (+8 more)

### Community 40 - "setup.py"
Cohesion: 0.04
Nodes (58): comfyui_version(), drive_of(), is_interrupted(), log_lines(), access_check(), probe(), _acted(), components() (+50 more)

### Community 41 - "lyrics_fit.py"
Cohesion: 0.13
Nodes (19): _align(), check(), _fix(), _key(), _key_of(), _kind(), _label(), LineFit (+11 more)

### Community 42 - "Hn"
Cohesion: 0.06
Nodes (43): _6(), i(), l(), o(), a8(), c1(), D1(), El() (+35 more)

### Community 43 - "plan.py"
Cohesion: 0.07
Nodes (24): _bar_notes(), closeness_text(), _fit_text(), _int(), melody_of(), melody_voice(), _motif(), _name() (+16 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.08
Nodes (22): _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton, serve() (+14 more)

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
Nodes (26): Aa(), ad(), ah, fl, Fw(), Hb(), J8(), Ja() (+18 more)

### Community 49 - "se"
Cohesion: 0.07
Nodes (39): Bn(), bo(), ct(), De(), Di(), Fn(), go(), Hn() (+31 more)

### Community 50 - "nodes/stems.py"
Cohesion: 0.08
Nodes (15): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, _attacks() (+7 more)

### Community 51 - "Gf"
Cohesion: 0.04
Nodes (54): $b(), Bd(), cl(), db(), DC(), Dl(), Dx(), fb() (+46 more)

### Community 52 - "alignment.py"
Cohesion: 0.09
Nodes (18): align(), Alignment, AsrWord, _draft(), drop_inventions(), drop_known_inventions(), _is_head(), join_tokens() (+10 more)

### Community 53 - "xc"
Cohesion: 0.11
Nodes (44): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+36 more)

### Community 54 - "routes.py"
Cohesion: 0.07
Nodes (38): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics() (+30 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.10
Nodes (27): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), DeReverb, dereverb() (+19 more)

### Community 56 - "rs"
Cohesion: 0.07
Nodes (30): a6(), ai(), B1(), bf(), dt, F1(), G8(), h8() (+22 more)

### Community 57 - "song_page.py"
Cohesion: 0.16
Nodes (10): _card(), _copyable(), date_time(), _dl(), _e(), made_facts(), rating_html(), render() (+2 more)

### Community 58 - "rs"
Cohesion: 0.06
Nodes (35): $8(), bw(), c7(), d7(), Ed(), Fa(), g7(), gy() (+27 more)

### Community 59 - "pM"
Cohesion: 0.10
Nodes (26): fM(), hM(), pM(), a(), c(), d(), E(), f() (+18 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (28): words_of(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "Any"
Cohesion: 0.08
Nodes (21): base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _creativity(), _engine() (+13 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 63 - "Em"
Cohesion: 0.11
Nodes (23): Em(), a(), f(), n(), r(), s(), u(), v() (+15 more)

### Community 64 - "Converter"
Cohesion: 0.15
Nodes (5): Converter, decode_widgets(), _Scope, _wanted(), WorkflowError

### Community 65 - "audio_models.py"
Cohesion: 0.09
Nodes (8): adapters(), AudioModel, _ensure_registered(), load(), PlenioAudioModelLoader, vocal_stem(), PlenioSungPitch, _separation_choices()

### Community 66 - "PlayerRemote"
Cohesion: 0.07
Nodes (12): check_live(), check_queue(), check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError (+4 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.10
Nodes (18): _assemble(), better(), _blocks(), _fill(), Form, _form(), kind(), lyric_sections() (+10 more)

### Community 69 - "CoverBrief"
Cohesion: 0.07
Nodes (9): _needs(), PlenioComposePrompt, _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted(), CoverBrief (+1 more)

### Community 70 - "math"
Cohesion: 0.15
Nodes (15): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+7 more)

### Community 71 - "fetch.py"
Cohesion: 0.12
Nodes (15): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+7 more)

### Community 72 - "blocks.py"
Cohesion: 0.12
Nodes (24): Block, _block_for(), _brief_output(), brief_outputs(), current_blocks(), _fed_loaders(), _hand_changed(), has_creativity() (+16 more)

### Community 73 - "effects.py"
Cohesion: 0.19
Nodes (12): _choice(), delay(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or(), _optional_number() (+4 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (18): match_words(), Job, _add_cuda_dll_folders(), handle(), heard_pieces(), _kept_text(), _load(), _model_class() (+10 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.14
Nodes (10): drop_path(), ensure_dependencies(), _havable(), _install_timm(), forward(), __init__(), _install_torchdiffeq(), _module() (+2 more)

### Community 76 - "subtitles.py"
Cohesion: 0.08
Nodes (29): _cuts(), _fill(), _finish(), _first_start(), _heard_starts(), HeardTiming, _increasing(), join_words() (+21 more)

### Community 77 - ".execute"
Cohesion: 0.09
Nodes (12): _output(), PlenioAbcComposer, PlenioComposerChoice, choice(), engines_used(), fallback_note(), provenance(), seconds() (+4 more)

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
Cohesion: 0.10
Nodes (19): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+11 more)

### Community 85 - "align.py"
Cohesion: 0.17
Nodes (10): _audio_chroma(), cached_estimate(), cached_follow(), estimate(), follow(), _match(), _path(), _score_chroma() (+2 more)

### Community 86 - "vocals.py"
Cohesion: 0.11
Nodes (9): _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending, judge(), TakeVerdict (+1 more)

### Community 87 - "catalog.py"
Cohesion: 0.04
Nodes (45): model_identity(), request_key(), app_stores(), as_json(), describe(), discover(), Discovery, _file_in() (+37 more)

### Community 88 - "merge"
Cohesion: 0.11
Nodes (12): _answer_lines(), _capital(), _clean(), conform(), Fit, merge(), _number(), shorten() (+4 more)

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

### Community 93 - "Any"
Cohesion: 0.09
Nodes (3): brief_fields(), length_seconds(), record_kind()

### Community 94 - "numpy"
Cohesion: 0.12
Nodes (17): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+9 more)

### Community 95 - "Any"
Cohesion: 0.10
Nodes (5): as_v1_view(), _own_release(), Studio, StudioUnavailableError, template_of()

### Community 96 - "Qwen3ASRProcessor"
Cohesion: 0.10
Nodes (5): make_audio_chat_template_content(), make_list_of_audio_chat_template(), _multimodal_call(), Qwen3ASRProcessor, Qwen3ASRProcessorKwargs

### Community 97 - "rules_for"
Cohesion: 0.12
Nodes (12): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+4 more)

### Community 98 - "require"
Cohesion: 0.06
Nodes (26): Adapter, read_weights(), register(), soft_empty_cache(), torch_device(), BSRoformerSeparator, _fade(), instruments_of() (+18 more)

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
Cohesion: 0.16
Nodes (11): _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k(), _runs() (+3 more)

### Community 103 - "core/access.py"
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "rest_to_note"
Cohesion: 0.14
Nodes (14): bar_events(), Event, _merge_rests(), note_to_rest(), rest_to_note(), _rest_units(), _rewrite(), _select() (+6 more)

### Community 105 - "modeling_qwen3_asr.py"
Cohesion: 0.10
Nodes (3): get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRModelOutputWithPast

### Community 106 - "apply"
Cohesion: 0.14
Nodes (8): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of()

### Community 107 - "client.py"
Cohesion: 0.12
Nodes (19): _answer_from_dict(), _answer_to_dict(), AnswerCache, Answer, chat(), _checked(), cut_off_error(), _error_text() (+11 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "s"
Cohesion: 0.10
Nodes (22): Al(), an(), cl(), Co(), Fo(), Fs(), gi(), ir() (+14 more)

### Community 110 - "state.py"
Cohesion: 0.15
Nodes (6): needs_upstream(), _check_kind(), DocEntry, DocState, parse_sheet_state(), SheetState

### Community 111 - "studio_launcher.py"
Cohesion: 0.08
Nodes (18): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+10 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.37
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 113 - ".execute"
Cohesion: 0.18
Nodes (8): _heard_lines(), _language(), done(), _song(), _why_not(), draft_words(), _joined(), _spans()

### Community 114 - ".execute"
Cohesion: 0.08
Nodes (12): require(), audio_items(), _choice(), _db(), _finish(), detail(), PlenioHQMastering, detail() (+4 more)

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.10
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "NetworkAccess"
Cohesion: 0.11
Nodes (5): lan_addresses(), Gateway, NetworkAccess, new_token(), own_addresses()

### Community 117 - "reask.py"
Cohesion: 0.11
Nodes (15): Arrangement, _balanced(), for_score(), _json_object(), schema(), _bar_count(), better(), _example() (+7 more)

### Community 118 - "refine"
Cohesion: 0.12
Nodes (9): ConditionedEngine, crossover(), Engine, _fade(), filter_zero_delay(), lowpass_kernel(), _lufs(), refine() (+1 more)

### Community 119 - "UniverSR"
Cohesion: 0.10
Nodes (4): OriginalCFMPath, UniverSR, ConvNeXtUNetCond, AmplitudeCompressedComplexSTFT

### Community 120 - "nodes/brief_list.py"
Cohesion: 0.10
Nodes (18): input_directory(), _entries(), PlenioLoadAudioByName, entries(), input_file(), pick(), Picked, read_list() (+10 more)

### Community 121 - "models.py"
Cohesion: 0.22
Nodes (16): _ace_music_flash_checkpoint(), _flux2_klein(), _flux2_vae(), _gemma4(), _layer_indices(), _layers(), _minimax_dit(), _minimax_text_encoder() (+8 more)

### Community 122 - "CreativeMode"
Cohesion: 0.15
Nodes (5): canonical_name(), CreativeMode, ModeLibrary, parse_mode(), _range()

### Community 123 - "serve_guests"
Cohesion: 0.22
Nodes (20): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest(), _json() (+12 more)

### Community 124 - "edit.py"
Cohesion: 0.23
Nodes (14): _compress(), EditResult, _group_start_line(), _lines(), merge_section(), move_section_boundary(), rename_section(), replace_bars() (+6 more)

### Community 125 - "server.py"
Cohesion: 0.07
Nodes (15): main(), read_songs(), say(), measured_for(), comfyui_at(), find_comfyui(), _guarded(), run() (+7 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "thin.py"
Cohesion: 0.10
Nodes (14): _bar_prints(), bar_prints(), _voice_print(), _beats(), _importance(), kept_share(), _metric(), _phrases() (+6 more)

### Community 128 - "Template"
Cohesion: 0.12
Nodes (9): brief_values(), _documents(), model_of(), models_answer(), _prompt_node(), request_from_record(), Template, template_for_record() (+1 more)

### Community 129 - "VideoJobs"
Cohesion: 0.13
Nodes (4): file_name(), mux(), VideoJobs, videos_dir()

### Community 130 - "Job"
Cohesion: 0.16
Nodes (3): Job, JobStore, new_id()

### Community 131 - "msst/_compat.py"
Cohesion: 0.16
Nodes (10): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+2 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.12
Nodes (4): Qwen3ASRFeatureExtractor, models(), processor(), register()

### Community 133 - "guarded"
Cohesion: 0.11
Nodes (5): error_response(), guarded(), wrapper(), register(), public_error()

### Community 134 - "Path"
Cohesion: 0.10
Nodes (9): file_problem(), _key(), misplaced_file(), model_roots(), read_header(), sibling_folders(), yue2_checkpoint_problem(), yue2_depth_problem() (+1 more)

### Community 135 - "EventHub"
Cohesion: 0.15
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 137 - "ModelFile"
Cohesion: 0.17
Nodes (7): by_file(), Inventory, ModelFile, Readiness, readiness(), template_names(), _model_rows()

### Community 138 - "positions.py"
Cohesion: 0.24
Nodes (8): bar_slots(), Group, Line, locate(), Slot, split_lines(), structure(), Structure

### Community 140 - "TemplateLibrary"
Cohesion: 0.21
Nodes (5): parse_template(), render_template(), Template, TemplateLibrary, template_fields()

### Community 141 - "current_prompt_id"
Cohesion: 0.40
Nodes (3): current_prompt_id(), note_taken(), taken_in_this_run()

### Community 142 - ".execute"
Cohesion: 0.21
Nodes (4): _cover_findings(), _follow_series(), _form_findings(), _markdown()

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

### Community 148 - "problem_report.py"
Cohesion: 0.08
Nodes (14): PlenioSystemCheck, _public(), clean_text(), _cleaned(), _emptied(), empty_workflow(), nodes(), for_the_network() (+6 more)

### Community 149 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 150 - "variables.py"
Cohesion: 0.24
Nodes (11): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+3 more)

### Community 151 - "model_facts"
Cohesion: 0.14
Nodes (6): _block(), mastering_facts(), model_facts(), _model_file(), _plain_value(), _prompt_nodes()

### Community 152 - "Library"
Cohesion: 0.23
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

### Community 157 - "romanize.py"
Cohesion: 0.15
Nodes (5): _devanagari(), fold(), in_lyrics_script(), romanize(), script()

### Community 158 - "lyrics_asr.py"
Cohesion: 0.04
Nodes (35): Progress, raise_if_interrupted(), asr_cache(), asr_notes(), language_code(), model_folder(), revision(), _run() (+27 more)

### Community 159 - "SongBrief"
Cohesion: 0.15
Nodes (3): SongBrief, instrumental_plan_form(), plan_lyrics()

### Community 160 - "Any"
Cohesion: 0.29
Nodes (10): clock(), composer_facts(), _composer_name(), describe_creativity(), describe_sampling(), _plain_facts(), song_facts(), field() (+2 more)

### Community 161 - "attend.py"
Cohesion: 0.22
Nodes (3): default(), exists(), once()

### Community 162 - "_unchecked"
Cohesion: 0.21
Nodes (3): _first(), PlenioMatchSongForm, _unchecked()

### Community 164 - "_detect_and_fix_repetitions"
Cohesion: 0.18
Nodes (3): _detect_and_fix_repetitions(), fix_pattern_repeats(), _parse_single_output()

### Community 165 - "admit"
Cohesion: 0.15
Nodes (7): register(), admit(), _error(), guarded(), wrapper(), register(), bearer()

### Community 166 - "workflow_blocks"
Cohesion: 0.24
Nodes (5): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs()

### Community 167 - "get_max_seqlen"
Cohesion: 0.18
Nodes (3): get_max_seqlen(), eager_attention_forward(), repeat_kv()

### Community 170 - "Measured"
Cohesion: 0.16
Nodes (4): decode(), Measured, work(), work()

### Community 171 - "build"
Cohesion: 0.17
Nodes (7): remove_chord(), BarInfo, build(), ChordMark, view(), element_dict(), _written()

### Community 173 - "Any"
Cohesion: 0.24
Nodes (5): cover_choice_hints(), field_sources(), resolve_text_fields(), template_choice_hints(), typed_value()

### Community 174 - "wrap_at"
Cohesion: 0.25
Nodes (4): srt(), srt_time(), wrap_at(), wrapped()

### Community 175 - "Cs"
Cohesion: 0.13
Nodes (17): Cs(), c(), i(), l(), o(), di(), If(), iS() (+9 more)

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

### Community 183 - "verify"
Cohesion: 0.33
Nodes (4): _overlaps(), _parse(), verify(), _windows()

### Community 184 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 186 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 187 - "J5"
Cohesion: 0.22
Nodes (9): hs(), Ht, J5(), na(), Q5(), ta(), u3(), xl() (+1 more)

### Community 188 - "nodes/loras.py"
Cohesion: 0.27
Nodes (3): _lora_files(), PlenioLoras, _slot_inputs()

### Community 189 - "maker.py"
Cohesion: 0.15
Nodes (6): entry(), party_date(), party_maker(), _release_folder_ok(), StudioError, _today()

### Community 190 - "check_sung_lyrics"
Cohesion: 0.29
Nodes (4): _alignment_pairs(), check_sung_lyrics(), LyricsCheck, normalize_words()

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
Cohesion: 0.15
Nodes (3): _line(), MakerError, number()

### Community 196 - "Rule"
Cohesion: 0.39
Nodes (5): Device, largest_gpu(), matching_rule(), _recommendations(), Rule

### Community 197 - "parse_components"
Cohesion: 0.38
Nodes (4): flat(), parse_catalogue(), parse_components(), _variant()

### Community 198 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 199 - "qb"
Cohesion: 0.33
Nodes (8): qb(), c(), f(), i(), l(), o(), r(), u()

### Community 201 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 202 - "has_evidence"
Cohesion: 0.47
Nodes (3): has_evidence(), match_bars(), _score()

### Community 203 - "shutil"
Cohesion: 0.22
Nodes (3): exe(), find_programs(), start()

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
Nodes (50): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+42 more)

### Community 248 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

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
Cohesion: 0.15
Nodes (7): _ids(), PlenioPreset, load_presets(), offered(), Preset, template_changes(), with_preset()

### Community 267 - "Input"
Cohesion: 0.20
Nodes (3): FinishSwitch, Input, Input

## Knowledge Gaps
- **61 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `g`, `eb`, `pb`, `A5`, `FS`, `cr`, `s6`, `Om`, `vb`, `bb`, `Cm`, `Im`, `n`, `yf`, `Hn`, `Cs`, `Z2`, `Gf`, `zo`, `.analyse`, `xc`, `rs`, `b3`, `Bx`, `rs`, `pM`, `J5`, `Pm`, `Em`, `Nm`, `Rm`, `lM`, `yb`, `qb`, `sM`, `j6`, `dw`, `KC`, `XC`, `fr`, `Yx`, `ls`, `jC`, `s`, `WC`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002586767190952814 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `nodes/brief_list.py` to `typing`, `json`, `export.py`, `Score`, `song_api_v2.py`, `host.py`, `core/presets.py`, `TemplateLibrary`, `core/brief.py`, `library.py`, `PlenioConfig`, `song_api_v1.py`, `song_api.py`, `modelplan.py`, `TokenStore`, `Library`, `re`, `lyrics_asr.py`, `require`, `workflow_blocks`, `setup.py`, `continuation.py`, `nodes/stems.py`, `routes.py`, `songs.py`, `audio/hq.py`, `maker.py`, `audio_models.py`, `parse_components`, `math`, `fetch.py`, `effects.py`, `catalog.py`, `audio/stems.py`, `rules_for`, `client.py`, `state.py`, `.execute`, `refine`, `models.py`, `CreativeMode`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `asr_language()`) actually correct?**
  _`PlenioUserError` has 20 INFERRED edges - model-reasoned connections that need verification._
- **Should `typing` be split into smaller, more focused modules?**
  _Cohesion score 0.02795698924731183 - nodes in this community are weakly interconnected._
- **Why does `make_handler()` connect `make_handler` to `VideoJobs`, `PlayerRemote`, `GuestHub`, `Accounts`, `package.py`, `PartySongs`, `library.py`, `search.py`, `Library`, `analysis.py`, `NetworkAccess`, `StudioLauncher`, `song_page.py`, `serve_guests`, `server.py`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._