# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 251 files · ~429,029 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .webmanifest 1)

## Summary
- 9173 nodes · 23554 edges · 278 communities (201 shown, 77 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1311 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f439d92`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- Any
- make-D-zNiick.js
- a
- typing
- export.py
- n
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- edit.py
- Note
- nodes/brief.py
- native.py
- A5
- song_api_v1.py
- song_api.py
- choose
- Trouble
- Library
- writing.py
- make_handler
- harmony.py
- StudioLauncher
- bars.py
- lines.py
- yue2.py
- Z2
- midi.py
- lyrics.py
- refine
- workflow_prompt.py
- ds
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- shared.py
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
- _lookup
- plan.py
- alignment.py
- xc
- routes.py
- audio/hq.py
- jo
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
- _needs
- numpy
- PlenioModelError
- blocks.py
- require
- workers/asr.py
- universr/_compat.py
- subtitles.py
- core/composer.py
- sf
- qi
- gemma.py
- Tensor
- pM
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- release.py
- .__init__
- require
- Em
- dw
- MakerError
- audio/stems.py
- Any
- processing_qwen3_asr.py
- Tm
- Cs
- processing_cohere_asr_v2.py
- model
- other.py
- pitch.py
- core/access.py
- library.py
- modeling_cohere_asr_v2.py
- apply
- .on_load
- search.py
- ce
- rs
- ls
- song_api_doc_v2.py
- NetworkAccess
- .execute
- Qwen3ASRConfig
- collections_abc
- jC
- load
- universr.py
- PlenioUserError
- CohereAsrV2DecoderConfig
- ace_music_flash.py
- party_date
- check
- CohereAsrV2EncoderConfig
- spectral_ops.py
- CohereAsrV2Config
- .starts
- VideoJobs
- Job
- musicxml.py
- qwen3_asr/__init__.py
- oo
- Converter
- collections_abc
- bar_match.py
- launch.py
- sheet_music.py
- PartySongs
- TemplateLibrary
- bb
- Im
- player_api.py
- Template
- msst/_compat.py
- TokenStore
- review.py
- rules_for
- syllables.py
- variables.py
- Timeline
- Library
- t5
- problem_report.py
- .execute
- time_sung
- romanize.py
- studio_launcher.py
- SongBrief
- do_GET
- _prepare_lifts
- J5
- prepare
- guarded
- _subtitles
- openapi
- ne
- path.py
- _Handler
- song_page.py
- request_for
- UniverSREngine
- Pm
- wrap_at
- .request_of
- ne
- _id3v24_frame_to_v23
- zo
- ModeLibrary
- fr
- songs.py
- .__init__
- Bx
- CohereAsrFeatureExtractor
- SheetEvaluation
- Nm
- load
- Rm
- lM
- yb
- mr
- sM
- discover
- downloads.py
- AsrWord
- .create
- CohereAsrV2AlignmentHeadConfig
- AnswerCache
- b3
- j6
- KC
- Yx
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- read_state
- template_workflows
- lyric_layout.py
- README.md
- WC
- StudioLaunchError
- Input
- RemoteError
- Component
- _joined
- gguf_metadata
- without_playing_directions
- pb
- vb
- po
- _line_ends
- FS
- syllable_fit
- cr
- s6
- ._form_from_studio
- heard_language.py
- numbered_title_in
- Cohere Transcribe 2 (vendored inference code)
- workflow_for_record
- known_servers
- token_of
- move_song
- _guarded
- avatar_suffix
- server_bind

## God Nodes (most connected - your core abstractions)
1. `$$` - 1431 edges
2. `PlenioUserError` - 203 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 99 edges
7. `make_handler()` - 87 edges
8. `PartySongs` - 80 edges
9. `Report` - 80 edges
10. `a()` - 73 edges

## Surprising Connections (you probably didn't know these)
- `PlenioTranscribeLyrics` --uses--> `AsrSettings`  [INFERRED]
  comfy/nodes/transcribe_lyrics.py → core/asr.py
- `guarded()` --uses--> `Route`  [INFERRED]
  comfy/routes.py → core/access.py
- `UniverSREngine` --uses--> `PlenioModelError`  [INFERRED]
  comfy/universr.py → core/errors.py
- `PlenioEQ` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/eq.py → core/errors.py
- `PlenioLocalLLM` --uses--> `PlenioUserError`  [INFERRED]
  comfy/nodes/local_llm.py → core/errors.py

## Import Cycles
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/apply.py -> core/arrangement/__init__.py`
- 2-file cycle: `core/arrangement/__init__.py -> core/arrangement/reask.py -> core/arrangement/__init__.py`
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

## Communities (278 total, 77 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _3, $6, $7, $9, A3 (+739 more)

### Community 1 - "Any"
Cohesion: 0.16
Nodes (8): brief_fields(), _mode_answer(), cover_choice_hints(), cover_text_fields(), field_sources(), resolve_text_fields(), template_choice_hints(), typed_value()

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "a"
Cohesion: 0.07
Nodes (128): Hi(), ka(), Ot(), Po(), wa(), a(), a3(), A7 (+120 more)

### Community 4 - "typing"
Cohesion: 0.02
Nodes (56): asr_notes(), PlenioAceRender, PlenioAceScore, PlenioApplyArrangement, PlenioComposeArrangement, _output(), PlenioAbcComposer, PlenioCreativity (+48 more)

### Community 5 - "export.py"
Cohesion: 0.06
Nodes (24): metadata_disabled(), run_started(), brief_variables(), chosen_models(), loaded_file(), made_facts(), _md5(), _metadata() (+16 more)

### Community 6 - "n"
Cohesion: 0.03
Nodes (74): $3, A1(), as(), aT(), aw(), B3(), b4(), bh() (+66 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (82): _apply_shifts(), _key_at(), _span(), _split_at(), PlenioValidationError, ChordSymbol, KeyChange, new_score() (+74 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.06
Nodes (51): output_directory(), server_port(), is_here(), _query_limit(), _approve(), create_job(), _create_job(), events() (+43 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (82): ace_compose(), _ace_music_flash_model(), _ace_sampling(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states() (+74 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.04
Nodes (34): Progress, raise_if_interrupted(), asr_cache(), installed(), _installed_fallback(), model_folder(), revision(), _run() (+26 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (70): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+62 more)

### Community 12 - "Note"
Cohesion: 0.06
Nodes (38): Note, LyricLayout, _add_notes(), apply(), _as_laid_out(), _assign(), _assign_part(), _donor() (+30 more)

### Community 13 - "nodes/brief.py"
Cohesion: 0.05
Nodes (34): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+26 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (53): _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests(), split_long_sections() (+45 more)

### Community 15 - "A5"
Cohesion: 0.02
Nodes (133): ci(), Gt(), hl(), Xs(), Yn(), $4(), a2(), a4() (+125 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.07
Nodes (38): interrupt(), prompt_server(), tls_enabled(), _body(), cancel_prompt(), _create(), create_job(), _extra() (+30 more)

### Community 17 - "song_api.py"
Cohesion: 0.08
Nodes (32): api_templates(), brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside() (+24 more)

### Community 18 - "choose"
Cohesion: 0.09
Nodes (14): current_prompt_id(), _components(), PlenioModelChoice, _value(), choose(), Chosen, file_listing(), listing() (+6 more)

### Community 20 - "Library"
Cohesion: 0.08
Nodes (4): _appeared(), Library, read(), song_id()

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (37): CreativeMode, writer_lines(), writer_lines(), EngineInfo, rules_for(), tags_only(), artwork_rule(), _blocks() (+29 more)

### Community 22 - "make_handler"
Cohesion: 0.17
Nodes (36): session_cookie(), error(), make_handler(), _api_error(), _api_songs(), _binary_from_this_page(), _body(), do_DELETE() (+28 more)

### Community 23 - "harmony.py"
Cohesion: 0.07
Nodes (40): _fit_line(), clean(), fits(), _trouble(), BarChoice, chord_name(), clashes(), clashing() (+32 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (30): _raw_line(), arpeggio(), Bar, bars_of(), below_voice(), chord_classes(), _chord_classes_or_key(), chord_root() (+22 more)

### Community 27 - "yue2.py"
Cohesion: 0.06
Nodes (24): Budget, budget(), capabilities(), check_lyrics(), check_register(), check_style(), check_vocal_range(), describe_budget() (+16 more)

### Community 28 - "Z2"
Cohesion: 0.04
Nodes (29): Aa(), ad(), ah, fl, Fw(), H2, Iu(), J8() (+21 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "lyrics.py"
Cohesion: 0.06
Nodes (23): Finding, has_errors(), info(), summarize(), check_lyrics(), compare_sections(), section_head(), section_kind() (+15 more)

### Community 31 - "refine"
Cohesion: 0.10
Nodes (10): crossover(), _fade(), filter_zero_delay(), lowpass_kernel(), measure_bandwidth(), prepared_stages(), refine(), RefineSettings (+2 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.10
Nodes (18): default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget(), _layout(), _links() (+10 more)

### Community 33 - "ds"
Cohesion: 0.05
Nodes (47): ae(), Ca(), ds(), eS(), r(), F3(), Gm(), a() (+39 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (28): canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint(), _header_key() (+20 more)

### Community 35 - "Accounts"
Cohesion: 0.10
Nodes (5): AccountError, Accounts, group_of(), _hash(), session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.04
Nodes (29): start(), comfy_entrypoint(), PlenioExtension, remember_start(), PlenioLocalLLM, PlenioCancelledError, PlenioError, PlenioWorkerError (+21 more)

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (23): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+15 more)

### Community 38 - "shared.py"
Cohesion: 0.04
Nodes (62): model_catalogue(), system_report(), _ace_music_flash_checkpoint(), by_file(), flat(), _flux2_klein(), _flux2_vae(), _gemma4() (+54 more)

### Community 40 - "setup.py"
Cohesion: 0.04
Nodes (48): is_interrupted(), access_check(), probe(), _acted(), components(), _components(), consumed(), download_cancel() (+40 more)

### Community 41 - "re"
Cohesion: 0.07
Nodes (34): enforce_style(), native_fallback(), _align(), _answer_lines(), _capital(), check(), _clean(), conform() (+26 more)

### Community 42 - "Gf"
Cohesion: 0.04
Nodes (54): $b(), Bd(), cl(), db(), DC(), Dl(), Dx(), fb() (+46 more)

### Community 43 - "apply.py"
Cohesion: 0.08
Nodes (22): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), arrange(), fallback(), _bars(), _complement() (+14 more)

### Community 44 - "yue2_abc_tools.py"
Cohesion: 0.10
Nodes (21): _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton, AbcError (+13 more)

### Community 45 - "bs_roformer.py"
Cohesion: 0.07
Nodes (18): Attend, default(), exists(), once(), Attention, BandSplit, BSRoformer, default() (+10 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.07
Nodes (24): _heard_lines(), _language(), done(), _song(), _why_not(), alike(), _cased(), _changed() (+16 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (28): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+20 more)

### Community 48 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 49 - "se"
Cohesion: 0.10
Nodes (28): Bn(), bo(), ct(), Di(), Fn(), go(), Hn(), j() (+20 more)

### Community 50 - "_lookup"
Cohesion: 0.10
Nodes (17): comfyui_version(), from_record(), index(), _lookup(), models_info(), openapi_document(), _page_template(), presets_get() (+9 more)

### Community 51 - "plan.py"
Cohesion: 0.05
Nodes (39): Arrangement, skipped(), canonical_name(), _balanced(), _bar_notes(), closeness_text(), _fit_text(), for_score() (+31 more)

### Community 52 - "alignment.py"
Cohesion: 0.09
Nodes (17): align(), Alignment, _alignment_pairs(), check_sung_lyrics(), _draft(), drop_known_inventions(), _is_head(), join_tokens() (+9 more)

### Community 53 - "xc"
Cohesion: 0.13
Nodes (35): $a(), Ca(), cu(), D(), Ei(), El(), g(), ge() (+27 more)

### Community 54 - "routes.py"
Cohesion: 0.09
Nodes (31): asr_note(), brief_choices(), _engine_rules(), eq_response(), export_sheet_music(), export_sheet_music_pending(), _lyrics(), lyrics_analyze() (+23 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.09
Nodes (28): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), ConditionedEngine, DeReverb (+20 more)

### Community 56 - "jo"
Cohesion: 0.11
Nodes (30): by(), C_(), Jk(), jo, l8(), p8(), Qk(), si() (+22 more)

### Community 57 - "nodes/stems.py"
Cohesion: 0.09
Nodes (12): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, write_stem_midi() (+4 more)

### Community 58 - "audio/eq.py"
Cohesion: 0.15
Nodes (15): _match_params(), _spectrum_grid(), _ui(), apply(), band_sos(), design_sos(), display_grid(), fit() (+7 more)

### Community 59 - "llm/__init__.py"
Cohesion: 0.15
Nodes (11): model_identity(), request_key(), describe(), Model, split_ref(), generate(), memory_estimate(), Result (+3 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.11
Nodes (28): Element, _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "Any"
Cohesion: 0.08
Nodes (23): from_reports(), base_title(), brief_facts(), choice(), field_value(), number(), _brief_node(), _component_titles() (+15 more)

### Community 62 - "unet.py"
Cohesion: 0.11
Nodes (7): CFGVectorFieldODE, EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE, ConditionalVectorFieldModel

### Community 63 - "kf"
Cohesion: 0.08
Nodes (36): _6(), i(), l(), o(), Bj(), c1(), D1(), El() (+28 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.09
Nodes (21): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+13 more)

### Community 65 - "client.py"
Cohesion: 0.20
Nodes (16): Answer, chat(), run(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+8 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.10
Nodes (5): Event, Page, PlayerRemote, _view(), serve()

### Community 67 - "GuestHub"
Cohesion: 0.06
Nodes (21): GuestHub, serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _guest() (+13 more)

### Community 68 - "core/song_form.py"
Cohesion: 0.09
Nodes (19): _first(), _assemble(), better(), _blocks(), _fill(), Form, _form(), kind() (+11 more)

### Community 70 - "numpy"
Cohesion: 0.10
Nodes (18): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+10 more)

### Community 71 - "PlenioModelError"
Cohesion: 0.04
Nodes (31): adapters(), AudioModel, _ensure_registered(), load(), read_weights(), require(), active_vram_gib(), comfy_loads_gemma4_12b() (+23 more)

### Community 72 - "blocks.py"
Cohesion: 0.11
Nodes (27): Block, _block_for(), _brief_output(), brief_outputs(), _composers(), current_blocks(), _fed_loaders(), follows_creativity() (+19 more)

### Community 73 - "require"
Cohesion: 0.12
Nodes (17): _choice(), delay(), apply(), delay_bus(), effects_for(), impulse_response(), _known(), _number_or() (+9 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.13
Nodes (22): PlenioDependencyError, _add_cuda_dll_folders(), _answer(), _cohere(), _cohere_on(), handle(), heard_pieces(), _load() (+14 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.14
Nodes (10): drop_path(), ensure_dependencies(), _havable(), _install_timm(), forward(), __init__(), _install_torchdiffeq(), _module() (+2 more)

### Community 76 - "subtitles.py"
Cohesion: 0.09
Nodes (20): _cuts(), _fill(), _finish(), fit_warp(), _increasing(), _line_end(), _line_starts(), LyricLine (+12 more)

### Community 77 - "core/composer.py"
Cohesion: 0.09
Nodes (11): PlenioComposerChoice, caption(), choice(), engines_used(), fallback_note(), for_yue2(), provenance(), seconds() (+3 more)

### Community 78 - "sf"
Cohesion: 0.07
Nodes (33): $8(), bw(), d7(), Ed(), Fa(), gy(), h7(), ha() (+25 more)

### Community 79 - "qi"
Cohesion: 0.10
Nodes (14): ao(), Ao, Dn(), Eo(), et(), Ji(), li(), qi (+6 more)

### Community 80 - "gemma.py"
Cohesion: 0.07
Nodes (23): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+15 more)

### Community 81 - "Tensor"
Cohesion: 0.07
Nodes (7): CohereAsrV2Decoder, CohereAsrV2EncoderModelOutput, CohereAsrV2ForConditionalGeneration, CohereAsrV2PreTrainedModel, eager_attention_forward(), repeat_kv(), shift_tokens_right()

### Community 82 - "pM"
Cohesion: 0.10
Nodes (26): fM(), hM(), pM(), a(), c(), d(), E(), f() (+18 more)

### Community 83 - ".forward"
Cohesion: 0.09
Nodes (6): Qwen3ASRCausalLMOutputWithPast, Qwen3ASREncoder, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRModelOutputWithPast, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "align.py"
Cohesion: 0.19
Nodes (9): _audio_chroma(), cached_estimate(), cached_follow(), estimate(), follow(), _match(), _path(), _score_chroma() (+1 more)

### Community 86 - "vocals.py"
Cohesion: 0.10
Nodes (11): audio_facts(), PlenioVocalCheck, _reading(), _single(), merge_intervals(), CheckResult, ending(), Ending (+3 more)

### Community 87 - "catalog.py"
Cohesion: 0.12
Nodes (15): app_stores(), _file_in(), gguf_architecture(), _hf_repo_folder(), is_chat_model_file(), _lm_studio_home(), _lm_studio_models(), resolve() (+7 more)

### Community 88 - "release.py"
Cohesion: 0.07
Nodes (25): audio_md5(), embed_project(), file_facts(), _flac_blocks(), _flac_from_blocks(), _flac_with_picture(), _frames(), _is_project() (+17 more)

### Community 89 - ".__init__"
Cohesion: 0.06
Nodes (11): Block, BlockWithEmbedding, ConditioningEncoder2D, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding, GRN, LayerNorm (+3 more)

### Community 90 - "require"
Cohesion: 0.08
Nodes (26): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), _block_powers(), integrated_from_blocks(), _interpolation_filter() (+18 more)

### Community 91 - "Em"
Cohesion: 0.05
Nodes (32): ab(), Am(), b9(), bf(), bM(), Cb(), ci(), Cm() (+24 more)

### Community 92 - "dw"
Cohesion: 0.11
Nodes (3): cw(), dw, uw()

### Community 93 - "MakerError"
Cohesion: 0.18
Nodes (3): _line(), MakerError, number()

### Community 94 - "audio/stems.py"
Cohesion: 0.10
Nodes (12): compressor_for(), _flag(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix(), Separator (+4 more)

### Community 95 - "Any"
Cohesion: 0.12
Nodes (4): as_v1_view(), Studio, StudioError, StudioUnavailableError

### Community 96 - "processing_qwen3_asr.py"
Cohesion: 0.05
Nodes (20): is_nagisa_available(), is_soynlp_available(), make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes (+12 more)

### Community 97 - "Tm"
Cohesion: 0.27
Nodes (14): Tm(), a(), c(), d(), e(), f(), i(), l() (+6 more)

### Community 98 - "Cs"
Cohesion: 0.09
Nodes (25): Cs(), c(), i(), l(), o(), di(), If(), iS() (+17 more)

### Community 99 - "processing_cohere_asr_v2.py"
Cohesion: 0.05
Nodes (12): make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_prompt_input(), forced_align(), merge_tokens(), TokenSpan, CohereAsrV2AlignmentLogits, CohereAsrV2Processor (+4 more)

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
Cohesion: 0.18
Nodes (6): _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "library.py"
Cohesion: 0.09
Nodes (16): score_to_audio(), distinguish_titles(), _estimated_lines(), _line_from_cues(), _node_order(), other_detail(), owned_files(), remove_song() (+8 more)

### Community 105 - "modeling_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (8): apply_rotary_pos_emb(), CohereAsrV2GenerateOutput, rotate_half(), get_max_seqlen(), eager_attention_forward(), get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), repeat_kv()

### Community 106 - "apply"
Cohesion: 0.09
Nodes (11): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+3 more)

### Community 107 - ".on_load"
Cohesion: 0.12
Nodes (11): register(), admit(), _error(), guarded(), wrapper(), register(), _editor(), wrapped() (+3 more)

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "ce"
Cohesion: 0.15
Nodes (22): an(), be(), bt(), ce(), Co(), De(), ho, jo() (+14 more)

### Community 110 - "rs"
Cohesion: 0.06
Nodes (34): ar(), _l(), a8(), ai(), B1(), Ey(), F1(), G8() (+26 more)

### Community 111 - "ls"
Cohesion: 0.15
Nodes (23): j4(), K4(), ls(), a(), b(), h(), i(), l() (+15 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.37
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 114 - ".execute"
Cohesion: 0.19
Nodes (8): audio_items(), _choice(), _db(), _finish(), detail(), detail(), detail(), resolve()

### Community 115 - "Qwen3ASRConfig"
Cohesion: 0.11
Nodes (6): Qwen3ASRConfig, Qwen3ASREncoderConfig, Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASRMultiModalProjector, SinusoidsPositionEmbedding

### Community 116 - "collections_abc"
Cohesion: 0.02
Nodes (55): explorer(), show_folder(), exe(), find_programs(), new_id(), atomic_write_text(), _default_mode(), _replace() (+47 more)

### Community 117 - "jC"
Cohesion: 0.12
Nodes (12): jC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 118 - "load"
Cohesion: 0.11
Nodes (10): soft_empty_cache(), torch_device(), BSRoformerSeparator, _fade(), load(), _match_state_dict(), model_kwargs(), _read_checkpoint() (+2 more)

### Community 119 - "universr.py"
Cohesion: 0.09
Nodes (15): Adapter, register(), matches(), _register(), _config_for(), _device(), _free_gpu_memory(), load() (+7 more)

### Community 120 - "PlenioUserError"
Cohesion: 0.07
Nodes (24): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, parse_mode(), _range(), looks_like_token(), save_token() (+16 more)

### Community 121 - "CohereAsrV2DecoderConfig"
Cohesion: 0.07
Nodes (9): CohereAsrV2DecoderConfig, CohereAsrV2Attention, CohereAsrV2CrossAttention, CohereAsrV2DecoderLayer, CohereAsrV2DecoderMLP, CohereAsrV2EncoderAttention, CohereAsrV2EncoderBlock, CohereAsrV2EncoderFeedForward (+1 more)

### Community 122 - "ace_music_flash.py"
Cohesion: 0.04
Nodes (45): error(), warning(), Budget, budget(), capabilities(), check_budget(), check_lyrics(), check_score() (+37 more)

### Community 123 - "party_date"
Cohesion: 0.40
Nodes (3): entry(), party_date(), party_maker()

### Community 124 - "check"
Cohesion: 0.12
Nodes (8): check(), model_page(), _NoRedirect, _probe(), classify(), classify_error(), _header(), _seconds()

### Community 125 - "CohereAsrV2EncoderConfig"
Cohesion: 0.09
Nodes (9): CohereAsrV2EncoderConfig, model(), processor(), register(), request(), CohereAsrV2Encoder, CohereAsrV2EncoderConvolutionModule, CohereAsrV2EncoderRotaryEmbedding (+1 more)

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "CohereAsrV2Config"
Cohesion: 0.09
Nodes (7): CohereAsrV2Config, CohereAsrV2AlignmentHead, CohereAsrV2AlignmentHeadProjector, CohereAsrV2EncoderCTCHead, CohereAsrV2Model, CohereAsrV2MultiModalProjector, CohereAsrV2RotaryEmbedding

### Community 128 - ".starts"
Cohesion: 0.13
Nodes (11): _same_bars(), _beats(), _importance(), kept_share(), _metric(), _phrases(), _sections(), _thin_chords() (+3 more)

### Community 130 - "Job"
Cohesion: 0.15
Nodes (3): Job, JobStore, _replace()

### Community 131 - "musicxml.py"
Cohesion: 0.13
Nodes (15): _clef_xml(), export_musicxml(), _harmony_xml(), _key_xml(), _lyric_xml(), _Marks, _marks(), _part() (+7 more)

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.06
Nodes (6): GenericForTokenClassification, Qwen3ASRFeatureExtractor, models(), processor(), register(), Qwen3ASRForTokenClassification

### Community 133 - "oo"
Cohesion: 0.17
Nodes (4): Ki(), oo, Ui(), Wi()

### Community 134 - "Converter"
Cohesion: 0.17
Nodes (4): Converter, _Scope, _wanted(), WorkflowError

### Community 135 - "collections_abc"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "bar_match.py"
Cohesion: 0.26
Nodes (5): bar_prints(), has_evidence(), match_bars(), _score(), _voice_print()

### Community 137 - "launch.py"
Cohesion: 0.18
Nodes (9): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+1 more)

### Community 138 - "sheet_music.py"
Cohesion: 0.12
Nodes (7): hand_placed(), Job, Jobs, _spans(), _workflow_node(), atomic_write_bytes(), embed_cover()

### Community 140 - "TemplateLibrary"
Cohesion: 0.24
Nodes (4): parse_template(), render_template(), Template, TemplateLibrary

### Community 141 - "bb"
Cohesion: 0.16
Nodes (12): bb(), d(), f(), h(), p(), v(), YC(), a() (+4 more)

### Community 142 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 143 - "player_api.py"
Cohesion: 0.18
Nodes (14): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+6 more)

### Community 144 - "Template"
Cohesion: 0.19
Nodes (5): brief_values(), _documents(), models_answer(), Template, template_for_record()

### Community 145 - "msst/_compat.py"
Cohesion: 0.16
Nodes (10): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+2 more)

### Community 146 - "TokenStore"
Cohesion: 0.19
Nodes (3): _digest(), Token, TokenStore

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "rules_for"
Cohesion: 0.13
Nodes (10): budget_check(), check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text(), _markdown() (+2 more)

### Community 149 - "syllables.py"
Cohesion: 0.23
Nodes (10): count_word(), _cuts(), _english_groups(), _german_onset(), _groups(), _language(), _listed(), _sibilant() (+2 more)

### Community 150 - "variables.py"
Cohesion: 0.15
Nodes (16): expand_tags(), unknown_variables(), expand_pattern(), expand(), render(), value(), _Group, _has_var() (+8 more)

### Community 151 - "Timeline"
Cohesion: 0.18
Nodes (3): drop_inventions(), matches_score(), Timeline

### Community 152 - "Library"
Cohesion: 0.21
Nodes (4): Target, Library, load(), _named()

### Community 153 - "t5"
Cohesion: 0.11
Nodes (20): $5(), a6(), dt, ef(), g2(), i6(), ia(), p2() (+12 more)

### Community 154 - "problem_report.py"
Cohesion: 0.10
Nodes (13): log_lines(), PlenioSystemCheck, build(), clean_text(), _cleaned(), _emptied(), empty_workflow(), nodes() (+5 more)

### Community 155 - ".execute"
Cohesion: 0.09
Nodes (6): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), Series

### Community 156 - "time_sung"
Cohesion: 0.18
Nodes (6): join_words(), split_cjk(), SungLyrics, time_sung(), split(), text_of()

### Community 157 - "romanize.py"
Cohesion: 0.13
Nodes (6): _devanagari(), fold(), in_lyrics_script(), romanize(), script(), pair_words()

### Community 158 - "studio_launcher.py"
Cohesion: 0.14
Nodes (9): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+1 more)

### Community 160 - "do_GET"
Cohesion: 0.12
Nodes (16): ratings_of(), from_this_computer(), gzipped_file(), _api_events(), do_GET(), do_HEAD(), end_headers(), _event() (+8 more)

### Community 161 - "_prepare_lifts"
Cohesion: 0.13
Nodes (12): _modulations(), _pivots(), _prepare_lifts(), _spelled(), _triad(), Key, key_of(), _step_cost() (+4 more)

### Community 162 - "J5"
Cohesion: 0.12
Nodes (16): d9(), Dh(), e4(), eb(), e(), t(), Fh(), hs() (+8 more)

### Community 163 - "prepare"
Cohesion: 0.14
Nodes (10): _fill_from_template(), _node_fields(), node_title(), prepare(), Prepared, _release_folder(), save_stems(), _set_widgets() (+2 more)

### Community 164 - "guarded"
Cohesion: 0.10
Nodes (9): error_response(), guarded(), wrapper(), only_here(), _own_names(), register(), _without_paths(), PlenioAccessError (+1 more)

### Community 165 - "_subtitles"
Cohesion: 0.11
Nodes (6): make_audio(), language_code(), asr_language(), _subtitle_notes(), _subtitles(), StepClock

### Community 166 - "openapi"
Cohesion: 0.15
Nodes (10): _coerce(), wrong(), openapi(), answer(), ref(), refused(), _request(), _schema() (+2 more)

### Community 167 - "ne"
Cohesion: 0.13
Nodes (19): Do(), En(), Fi(), fs, Gn(), gr(), In(), ne() (+11 more)

### Community 170 - "song_page.py"
Cohesion: 0.06
Nodes (32): decode(), Measured, work(), work(), _block(), _card(), clock(), composer_facts() (+24 more)

### Community 171 - "request_for"
Cohesion: 0.20
Nodes (3): HubRedirects, request_for(), token_for()

### Community 173 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 174 - "wrap_at"
Cohesion: 0.22
Nodes (5): srt(), srt_time(), wrap_at(), cost(), wrapped()

### Community 177 - "ne"
Cohesion: 0.20
Nodes (14): Bi(), bs(), ft(), $i(), ii(), io(), Jl(), Jt() (+6 more)

### Community 178 - "_id3v24_frame_to_v23"
Cohesion: 0.16
Nodes (9): _comment_frame(), _id3_text(), _id3v23_pair(), _id3v23_text(), _id3v24_frame_to_v23(), _mp3_with_picture(), _split_encoded(), _syncsafe() (+1 more)

### Community 179 - "zo"
Cohesion: 0.15
Nodes (17): er(), Ks(), ln, mn(), nr(), qr(), tr(), Vn() (+9 more)

### Community 181 - "fr"
Cohesion: 0.09
Nodes (29): ai(), Al(), cl(), dr(), Fo(), fr(), Fs(), gi() (+21 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 187 - "Nm"
Cohesion: 0.25
Nodes (8): jf(), Nm(), c(), i(), l(), o(), r(), s()

### Community 189 - "load"
Cohesion: 0.21
Nodes (3): load(), installed_root(), is_comfyui()

### Community 190 - "Rm"
Cohesion: 0.29
Nodes (9): k3(), Rm(), c(), i(), l(), o(), r(), s() (+1 more)

### Community 191 - "lM"
Cohesion: 0.27
Nodes (9): lM(), c(), d(), f(), i(), l(), p(), s() (+1 more)

### Community 192 - "yb"
Cohesion: 0.33
Nodes (11): yb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 193 - "mr"
Cohesion: 0.22
Nodes (13): fl(), Ko(), mr(), pi(), pl(), qs(), _s(), ts() (+5 more)

### Community 194 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 195 - "discover"
Cohesion: 0.22
Nodes (5): as_json(), discover(), Discovery, _probe(), list_models()

### Community 196 - "downloads.py"
Cohesion: 0.19
Nodes (5): _sha256(), _whole(), no_room(), occupied(), Refusal

### Community 197 - "AsrWord"
Cohesion: 0.20
Nodes (7): AsrWord, words_from(), _first_start(), _heard_starts(), HeardTiming, _stretched(), timing_for()

### Community 198 - ".create"
Cohesion: 0.09
Nodes (4): brief_fields(), length_seconds(), record_kind(), _release_folder_ok()

### Community 199 - "CohereAsrV2AlignmentHeadConfig"
Cohesion: 0.19
Nodes (4): CohereAsrV2AlignmentHeadConfig, CohereAsrV2MaskedGroupNorm, CohereAsrV2WordBoundaryHead, CohereAsrV2WordBoundaryHeadBlock

### Community 200 - "AnswerCache"
Cohesion: 0.23
Nodes (3): _answer_from_dict(), _answer_to_dict(), AnswerCache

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

### Community 207 - "read_state"
Cohesion: 0.29
Nodes (5): change(), read_state(), SetupState, update(), write_state()

### Community 209 - "template_workflows"
Cohesion: 0.22
Nodes (5): _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), template_workflows()

### Community 210 - "lyric_layout.py"
Cohesion: 0.06
Nodes (36): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+28 more)

### Community 224 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 251 - "Component"
Cohesion: 0.10
Nodes (19): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), Plan (+11 more)

### Community 252 - "_joined"
Cohesion: 0.17
Nodes (5): match_words(), _joined(), _kept_text(), _one_line(), owned_words()

### Community 253 - "gguf_metadata"
Cohesion: 0.60
Nodes (4): gguf_metadata(), number(), skip(), text()

### Community 254 - "without_playing_directions"
Cohesion: 0.33
Nodes (4): playing_direction(), without_playing_directions(), close(), _clean_lyrics()

### Community 255 - "pb"
Cohesion: 0.53
Nodes (5): pb(), a(), e(), n(), t()

### Community 256 - "vb"
Cohesion: 0.40
Nodes (3): vb(), r(), s()

### Community 259 - "_line_ends"
Cohesion: 0.33
Nodes (3): _line_ends(), _sentence_texts(), _sentences()

### Community 262 - "cr"
Cohesion: 0.40
Nodes (5): cr(), Ea(), Pe(), sa(), Fx()

### Community 264 - "._form_from_studio"
Cohesion: 0.60
Nodes (3): choices(), default(), field_of()

### Community 267 - "Cohere Transcribe 2 (vendored inference code)"
Cohesion: 0.50
Nodes (3): Cohere Transcribe 2 (vendored inference code), Deliberate changes, Files

## Knowledge Gaps
- **77 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `vb`, `a`, `FS`, `n`, `cr`, `s6`, `bb`, `Im`, `A5`, `t5`, `Z2`, `ds`, `J5`, `Gf`, `Pm`, `yf`, `zo`, `xc`, `fr`, `Bx`, `jo`, `Nm`, `Rm`, `kf`, `lM`, `yb`, `sM`, `b3`, `j6`, `KC`, `Yx`, `sf`, `pM`, `Em`, `dw`, `WC`, `Tm`, `Cs`, `rs`, `ls`, `jC`, `pb`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.0025835174834264916 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `Any`, `typing`, `export.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `sheet_music.py`, `TemplateLibrary`, `nodes/brief.py`, `numbered_title_in`, `song_api_v1.py`, `song_api.py`, `choose`, `TokenStore`, `rules_for`, `variables.py`, `Library`, `lyrics.py`, `refine`, `llm/runtime.py`, `_subtitles`, `guarded`, `shared.py`, `setup.py`, `continuation.py`, `ModeLibrary`, `routes.py`, `songs.py`, `audio/hq.py`, `nodes/stems.py`, `audio/eq.py`, `llm/__init__.py`, `client.py`, `PlenioModelError`, `require`, `core/composer.py`, `read_state`, `gemma.py`, `catalog.py`, `release.py`, `require`, `audio/stems.py`, `.execute`, `collections_abc`, `Component`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `make-D-zNiick.js` be split into smaller, more focused modules?**
  _Cohesion score 0.011493506493506493 - nodes in this community are weakly interconnected._
- **Are the 87 inferred relationships involving `Score` (e.g. with `PlenioValidationError` and `export_midi()`) actually correct?**
  _`Score` has 87 INFERRED edges - model-reasoned connections that need verification._