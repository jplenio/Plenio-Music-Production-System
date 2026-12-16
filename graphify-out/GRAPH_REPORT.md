# Graph Report - plenio  (2026-12-16)

## Corpus Check
- 251 files · ~429,435 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .webmanifest 1)

## Summary
- 9170 nodes · 23565 edges · 249 communities (187 shown, 62 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 1305 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2096831f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- $$
- n
- make-D-zNiick.js
- g
- typing
- export.py
- A5
- Score
- song_api_v2.py
- host.py
- lyrics_asr.py
- edit.py
- Note
- nodes/brief.py
- native.py
- St
- song_api_v1.py
- song_api.py
- .execute
- Z2
- processing_cohere_asr_v2.py
- writing.py
- make_handler
- harmony.py
- StudioLauncher
- bars.py
- lines.py
- writing_rules
- yf
- midi.py
- sha256_text
- gemma.py
- workflow_prompt.py
- qt
- canonical.py
- Accounts
- llm/runtime.py
- package.py
- system.py
- DownloadManager
- setup.py
- re
- rs
- models.py
- Converter
- bs_roformer.py
- core/heard_check.py
- continuation.py
- XC
- se
- core/presets.py
- plan.py
- alignment.py
- xc
- routes.py
- audio/hq.py
- SheetEvaluation
- nodes/stems.py
- audio/eq.py
- llm/__init__.py
- musicxml_import.py
- Any
- unet.py
- sf
- ace_plan.py
- client.py
- PlayerRemote
- GuestHub
- core/song_form.py
- CoverBrief
- numpy
- PlenioModelError
- blocks.py
- require
- workers/asr.py
- universr/_compat.py
- subtitles.py
- core/composer.py
- ace_music_flash.py
- qi
- gemma.py
- Tensor
- dw
- .forward
- analysis.py
- align.py
- vocals.py
- catalog.py
- release.py
- .__init__
- numpy
- time
- Em
- Gf
- audio/stems.py
- Any
- processing_qwen3_asr.py
- jC
- pM
- processing_cohere_asr_v2.py
- model
- other.py
- pitch.py
- core/access.py
- openapi
- modeling_cohere_asr_v2.py
- apply
- guarded
- search.py
- hub.py
- prepare
- _lookup
- song_api_doc_v2.py
- NetworkAccess
- .execute
- TemplateLibrary
- json
- Template
- collections_abc
- bb
- core/brief_list.py
- CohereAsrV2DecoderConfig
- yue2.py
- Im
- check
- CohereAsrV2EncoderConfig
- spectral_ops.py
- CohereAsrV2Config
- math
- VideoJobs
- Job
- .analyse
- qwen3_asr/__init__.py
- oo
- serve_guests
- collections_abc
- bar_match.py
- launch.py
- PlenioUserError
- PartySongs
- minimax.py
- ci
- r8
- player_api.py
- llm_server.py
- workers/runtime.py
- TokenStore
- review.py
- rules_for
- b3
- variables.py
- SongBrief
- Library
- ._fit
- _cleaned
- .execute
- SungLyrics
- romanize.py
- PlenioSystemCheck
- ._load
- vM
- Pm
- PlenioEngine
- _preset
- attend.py
- Bx
- Nm
- PlenioSeed
- path.py
- _Handler
- song_page.py
- request_for
- Rm
- lM
- wrap_at
- UniverSR
- maker.py
- ne
- yb
- zo
- ModeLibrary
- ar
- songs.py
- .__init__
- qb
- CohereAsrFeatureExtractor
- sM
- j6
- KC
- Yx
- fr
- Om
- WC
- downloads.py
- .create
- cache.py
- qC
- eb
- pb
- BS-RoFormer (vendored inference code)
- UniverSR (vendored inference code)
- vb
- lyric_layout.py
- README.md
- FS
- Input
- s6
- Component
- cr
- Cohere Transcribe 2 (vendored inference code)
- move_song

## God Nodes (most connected - your core abstractions)
1. `$$` - 1431 edges
2. `PlenioUserError` - 205 edges
3. `Score` - 128 edges
4. `PlenioValidationError` - 122 edges
5. `Note` - 102 edges
6. `n()` - 99 edges
7. `make_handler()` - 87 edges
8. `PartySongs` - 80 edges
9. `Report` - 80 edges
10. `a()` - 73 edges

## Surprising Connections (you probably didn't know these)
- `player_open()` --indirect_call--> `ensure_player()`  [INFERRED]
  comfy/routes.py → player/launch.py
- `PlenioTranscribeScore` --uses--> `PlenioModelError`  [INFERRED]
  comfy/nodes/transcribe_score.py → core/errors.py
- `PlenioVocalCheck` --uses--> `PlenioModelError`  [INFERRED]
  comfy/nodes/vocal_check.py → core/errors.py
- `PlenioWriterChoice` --uses--> `PlenioModelError`  [INFERRED]
  comfy/nodes/writer_choice.py → core/errors.py
- `PlenioTranscribeScore` --uses--> `TimelineBar`  [INFERRED]
  comfy/nodes/transcribe_score.py → core/score/timeline.py

## Import Cycles
- 2-file cycle: `core/score/canonical.py -> core/score/native.py -> core/score/canonical.py`
- 2-file cycle: `core/score/__init__.py -> core/score/edit.py -> core/score/__init__.py`
- 2-file cycle: `comfy/setup.py -> comfy/song_api_v1.py -> comfy/setup.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/msst.py -> comfy/audio_models.py`
- 2-file cycle: `comfy/audio_models.py -> comfy/universr.py -> comfy/audio_models.py`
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

## Communities (249 total, 62 thin omitted)

### Community 0 - "$$"
Cohesion: 0.00
Nodes (747): $$, _1, $2, _3, $6, $7, $9, A3 (+739 more)

### Community 1 - "n"
Cohesion: 0.02
Nodes (144): $5(), a(), A1(), a2(), A5(), Aa(), aT(), aw() (+136 more)

### Community 2 - "make-D-zNiick.js"
Cohesion: 0.01
Nodes (160): _a, aa, ac, af, al, Ar, au, ba (+152 more)

### Community 3 - "g"
Cohesion: 0.07
Nodes (131): Hi(), ka(), Ot(), Po(), wa(), a3(), A7, a9 (+123 more)

### Community 4 - "typing"
Cohesion: 0.03
Nodes (42): PlenioAceRender, PlenioAceScore, PlenioBestTake, PlenioEQ, PlenioApplyHeardCheck, PlenioComposeHeardCheck, PlenioHQDeReverb, PlenioHQMastering (+34 more)

### Community 5 - "export.py"
Cohesion: 0.04
Nodes (42): metadata_disabled(), raise_if_interrupted(), run_started(), language_code(), asr_language(), brief_variables(), chosen_models(), expand_tags() (+34 more)

### Community 6 - "A5"
Cohesion: 0.04
Nodes (84): $4(), a4(), Ah(), an, ao(), b2(), b5(), bl() (+76 more)

### Community 7 - "Score"
Cohesion: 0.06
Nodes (79): PlenioValidationError, ChordSymbol, KeyChange, new_score(), Score, Section, _label(), _chord_name() (+71 more)

### Community 8 - "song_api_v2.py"
Cohesion: 0.06
Nodes (48): output_directory(), server_port(), _approve(), create_job(), _create_job(), events(), instance_id(), _into_input() (+40 more)

### Community 9 - "host.py"
Cohesion: 0.02
Nodes (78): ace_compose(), _ace_music_flash_model(), _ace_sampling(), ace_unavailable(), _AceMusicFlashTokenizer, add_sibling_folders(), asset_root(), _asset_states() (+70 more)

### Community 10 - "lyrics_asr.py"
Cohesion: 0.05
Nodes (32): Progress, asr_cache(), asr_notes(), installed(), _installed_fallback(), model_folder(), revision(), _run() (+24 more)

### Community 11 - "edit.py"
Cohesion: 0.04
Nodes (77): bar_events(), _compress(), EditResult, Event, _group_start_line(), _heads(), _lines(), _merge_rests() (+69 more)

### Community 12 - "Note"
Cohesion: 0.06
Nodes (45): _modulations(), _pivots(), _triad(), Key, rests_of(), Note, _add_notes(), apply() (+37 more)

### Community 13 - "nodes/brief.py"
Cohesion: 0.05
Nodes (30): arrangement_line(), check_arrangement(), creativity_line(), fidelity_line(), field_outputs(), field_values(), mode_line(), PlenioSongBrief (+22 more)

### Community 14 - "native.py"
Cohesion: 0.04
Nodes (55): check(), _check(), _crosses(), _cut_at(), _melody(), prepare_for_brief(), _same(), split_long_rests() (+47 more)

### Community 15 - "St"
Cohesion: 0.05
Nodes (53): $3, as(), B3(), b4(), bh(), Dm, Dn(), fr() (+45 more)

### Community 16 - "song_api_v1.py"
Cohesion: 0.05
Nodes (55): interrupt(), prompt_server(), tls_enabled(), template_workflows(), admit(), _body(), cancel_prompt(), _create() (+47 more)

### Community 17 - "song_api.py"
Cohesion: 0.09
Nodes (31): api_templates(), brief_node(), _choices(), _field_type(), _group_nodes(), group_number(), group_of(), _inside() (+23 more)

### Community 18 - ".execute"
Cohesion: 0.21
Nodes (5): _components(), _fetches_itself(), _files(), PlenioModelChoice, _value()

### Community 19 - "Z2"
Cohesion: 0.04
Nodes (47): a6(), ad(), ah, ay(), bf(), c1(), dt, Ei() (+39 more)

### Community 20 - "processing_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (10): make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_prompt_input(), model(), processor(), register(), request(), _is_chinese_or_japanese_char() (+2 more)

### Community 21 - "writing.py"
Cohesion: 0.05
Nodes (36): writer_lines(), writer_lines(), EngineInfo, rules_for(), tags_only(), artwork_rule(), _blocks(), compose() (+28 more)

### Community 22 - "make_handler"
Cohesion: 0.07
Nodes (61): session_cookie(), token_of(), ratings_of(), error(), check_live(), check_queue(), from_this_computer(), gzipped_file() (+53 more)

### Community 23 - "harmony.py"
Cohesion: 0.06
Nodes (44): fits(), Trouble, _trouble(), BarChoice, chord_name(), clashes(), clashing(), co_adapt_melody() (+36 more)

### Community 24 - "StudioLauncher"
Cohesion: 0.04
Nodes (21): arguments(), command(), last_root(), python_of(), remember_start(), remembered_start(), repeatable(), start() (+13 more)

### Community 25 - "bars.py"
Cohesion: 0.09
Nodes (21): _beat_chroma(), believable(), _Emission, find_bars(), _finite(), _first_sure_measure(), Harmony, _load_mono() (+13 more)

### Community 26 - "lines.py"
Cohesion: 0.07
Nodes (29): _raw_line(), arpeggio(), Bar, below_voice(), chord_classes(), _chord_classes_or_key(), chord_root(), _classes() (+21 more)

### Community 27 - "writing_rules"
Cohesion: 0.11
Nodes (9): Budget, capabilities(), describe_budget(), lyric_lines(), section_plan(), sparse_sections(), writing_rules(), sparse_form() (+1 more)

### Community 28 - "yf"
Cohesion: 0.07
Nodes (9): g6(), gf, ly, oz, pf(), ry(), tk(), y1() (+1 more)

### Community 29 - "midi.py"
Cohesion: 0.05
Nodes (39): _best(), _key_at(), _name(), Recognition, recognize_chords(), _speller(), canonical_guide(), _chunk() (+31 more)

### Community 30 - "sha256_text"
Cohesion: 0.10
Nodes (12): canonical_json(), sha256_json(), sha256_text(), needs_upstream(), normalize_document(), resolve(), ResolvedDoc, _check_kind() (+4 more)

### Community 31 - "gemma.py"
Cohesion: 0.10
Nodes (10): Choice, choose(), file_of(), how_to_run_files(), is_gemma_12b(), is_gemma_12b_of_app(), native_fallback(), native_pick() (+2 more)

### Community 32 - "workflow_prompt.py"
Cohesion: 0.09
Nodes (19): _set_widgets(), decode_widgets(), default_choice(), default_value(), _dynamic_option(), encode_widgets(), has_control(), is_widget() (+11 more)

### Community 33 - "qt"
Cohesion: 0.20
Nodes (15): _6(), i(), l(), o(), D1(), El(), fd(), ld() (+7 more)

### Community 34 - "canonical.py"
Cohesion: 0.05
Nodes (26): fallback(), canonical_text(), _comment_label(), decompose(), _duration_text(), _entering_key(), _field_lines(), _fingerprint() (+18 more)

### Community 35 - "Accounts"
Cohesion: 0.09
Nodes (6): AccountError, Accounts, avatar_suffix(), group_of(), _hash(), session_key()

### Community 36 - "llm/runtime.py"
Cohesion: 0.11
Nodes (6): _free_port(), is_shim(), _Kept, LocalServer, _tail(), last_line()

### Community 37 - "package.py"
Cohesion: 0.06
Nodes (24): build(), step(), Cancelled, encode_mp3(), encode_sound(), file_name(), listing(), package_file() (+16 more)

### Community 38 - "system.py"
Cohesion: 0.07
Nodes (30): by_file(), Inventory, ModelFile, readiness(), size_text(), template_names(), worst(), _addon_line() (+22 more)

### Community 40 - "setup.py"
Cohesion: 0.03
Nodes (60): current_prompt_id(), is_interrupted(), log_lines(), access_check(), probe(), _acted(), choose(), Chosen (+52 more)

### Community 41 - "re"
Cohesion: 0.05
Nodes (43): _align(), _answer_lines(), _capital(), check(), _clean(), conform(), Fit, _fix() (+35 more)

### Community 42 - "rs"
Cohesion: 0.07
Nodes (28): ab(), ai(), Am(), B1(), b9(), cf(), F1(), G8() (+20 more)

### Community 43 - "models.py"
Cohesion: 0.07
Nodes (29): _ace_music_flash_checkpoint(), file_problem(), flat(), _flux2_klein(), _flux2_vae(), _gemma4(), _key(), _layer_indices() (+21 more)

### Community 44 - "Converter"
Cohesion: 0.17
Nodes (5): Converter, _mode(), _Scope, _wanted(), WorkflowError

### Community 45 - "bs_roformer.py"
Cohesion: 0.09
Nodes (13): Attention, BandSplit, default(), exists(), FeedForward, l2norm(), LinearAttention, MaskEstimator (+5 more)

### Community 46 - "core/heard_check.py"
Cohesion: 0.07
Nodes (24): _heard_lines(), _language(), done(), _song(), _why_not(), alike(), _cased(), _changed() (+16 more)

### Community 47 - "continuation.py"
Cohesion: 0.08
Nodes (26): _activated(), _assign(), candidates(), free(), continuation(), documents(), _held(), is_link() (+18 more)

### Community 48 - "XC"
Cohesion: 0.07
Nodes (31): bM(), Cb(), ci(), Cm(), O(), dM(), kb(), f() (+23 more)

### Community 49 - "se"
Cohesion: 0.06
Nodes (43): Bn(), bo(), ct(), De(), Di(), et(), Fi(), Fn() (+35 more)

### Community 50 - "core/presets.py"
Cohesion: 0.15
Nodes (7): _ids(), PlenioPreset, load_presets(), offered(), Preset, template_changes(), with_preset()

### Community 51 - "plan.py"
Cohesion: 0.04
Nodes (66): _adapt_melody(), adapts_melody(), _apply_chords(), _apply_line(), _apply_shifts(), arrange(), Arrangement, _bars() (+58 more)

### Community 52 - "alignment.py"
Cohesion: 0.07
Nodes (19): align(), Alignment, _alignment_pairs(), check_sung_lyrics(), _draft(), drop_inventions(), _is_head(), join_tokens() (+11 more)

### Community 53 - "xc"
Cohesion: 0.11
Nodes (44): $a(), be(), bt(), Ca(), ce(), cu(), D(), Ei() (+36 more)

### Community 54 - "routes.py"
Cohesion: 0.05
Nodes (48): asr_note(), brief_choices(), brief_fields(), _engine_rules(), eq_response(), error_response(), export_sheet_music(), export_sheet_music_pending() (+40 more)

### Community 55 - "audio/hq.py"
Cohesion: 0.09
Nodes (27): _band_db(), _band_side_db(), _base_report(), _change(), chosen_profile(), condition_for(), ConditionedEngine, DeReverb (+19 more)

### Community 56 - "SheetEvaluation"
Cohesion: 0.21
Nodes (3): SheetEvaluation, approval_matches(), Resolution

### Community 57 - "nodes/stems.py"
Cohesion: 0.07
Nodes (16): peak_profile(), PlenioStemMixer, _saved_names(), _saved_signals(), _take_indices(), write_saved_stems(), SavedStems, _attacks() (+8 more)

### Community 58 - "audio/eq.py"
Cohesion: 0.11
Nodes (17): _match_inputs(), _match_params(), _spectrum_grid(), _ui(), preset_library(), apply(), band_sos(), design_sos() (+9 more)

### Community 59 - "llm/__init__.py"
Cohesion: 0.12
Nodes (13): model_identity(), request_key(), describe(), Model, split_ref(), generate(), memory_estimate(), Result (+5 more)

### Community 60 - "musicxml_import.py"
Cohesion: 0.10
Nodes (28): words_of(), _chord_name(), _field(), import_musicxml(), _int(), _key_name(), _Keyed, _labels() (+20 more)

### Community 61 - "Any"
Cohesion: 0.03
Nodes (44): from_reports(), base_title(), numbered_title_in(), score_to_audio(), _appeared(), brief_facts(), choice(), field_value() (+36 more)

### Community 62 - "unet.py"
Cohesion: 0.14
Nodes (5): EulerSolver, ODE, Solver, TorchDiffeqSolver, VectorFieldODE

### Community 63 - "sf"
Cohesion: 0.07
Nodes (30): $8(), bw(), d7(), Ed(), Fa(), gy(), h7(), ha() (+22 more)

### Community 64 - "ace_plan.py"
Cohesion: 0.10
Nodes (19): abc_in(), abc_out(), check_plan(), Conflict, conflicts(), effective_plan(), _field_span(), _key_of_score() (+11 more)

### Community 65 - "client.py"
Cohesion: 0.17
Nodes (17): _probe(), chat(), run(), _checked(), cut_off_error(), _error_text(), _http(), HttpError (+9 more)

### Community 66 - "PlayerRemote"
Cohesion: 0.08
Nodes (7): check_transport(), Event, Page, PlayerRemote, RemoteError, TooManyStreamsError, _view()

### Community 68 - "core/song_form.py"
Cohesion: 0.09
Nodes (19): _first(), _assemble(), better(), _blocks(), _fill(), Form, _form(), kind() (+11 more)

### Community 69 - "CoverBrief"
Cohesion: 0.06
Nodes (12): _needs(), PlenioComposePrompt, build_cover_brief(), closeness_value(), cover_choice_hints(), CoverBrief, field_sources(), _fingerprint() (+4 more)

### Community 70 - "numpy"
Cohesion: 0.12
Nodes (16): _beat(), _chroma(), _clock(), _length_asked(), measure_audio(), measure_record(), _mono(), _number() (+8 more)

### Community 71 - "PlenioModelError"
Cohesion: 0.07
Nodes (22): active_vram_gib(), comfy_loads_gemma4_12b(), free_memory(), answer_cache(), auto_writer(), _capital(), discovery(), gemma_choice() (+14 more)

### Community 72 - "blocks.py"
Cohesion: 0.09
Nodes (32): workflow_blocks(), _blueprint_files(), shipped_blocks(), shipped_model_blocks(), template_briefs(), Block, _block_for(), _brief_output() (+24 more)

### Community 73 - "require"
Cohesion: 0.27
Nodes (9): _choice(), delay_bus(), effects_for(), _known(), _number_or(), _optional_number(), reverb(), reverb_bus() (+1 more)

### Community 74 - "workers/asr.py"
Cohesion: 0.09
Nodes (28): heard_language(), _add_cuda_dll_folders(), _answer(), _cohere(), _cohere_on(), handle(), heard_pieces(), _joined() (+20 more)

### Community 75 - "universr/_compat.py"
Cohesion: 0.08
Nodes (20): BeartypeDecorator(), ensure_dependencies(), _havable(), _install_beartype(), _install_rotary(), rotary_embedding_class(), __init__(), no_autocast() (+12 more)

### Community 76 - "subtitles.py"
Cohesion: 0.07
Nodes (32): AsrWord, drop_known_inventions(), _cuts(), _fill(), _finish(), _first_start(), fit_warp(), _heard_starts() (+24 more)

### Community 77 - "core/composer.py"
Cohesion: 0.10
Nodes (11): _output(), PlenioAbcComposer, PlenioComposerChoice, caption(), choice(), engines_used(), fallback_note(), for_yue2() (+3 more)

### Community 78 - "ace_music_flash.py"
Cohesion: 0.07
Nodes (25): Budget, budget(), capabilities(), check_budget(), check_lyrics(), check_score(), check_style(), _cut_section() (+17 more)

### Community 79 - "qi"
Cohesion: 0.12
Nodes (12): ao(), Ao, Dn(), Eo(), Ji(), li(), qi, Qi() (+4 more)

### Community 80 - "gemma.py"
Cohesion: 0.13
Nodes (14): Asset, AssetFile, load_catalogue(), parse_catalogue(), _safe_relative(), asset_folder(), ensure_asset(), ensure_asset_in() (+6 more)

### Community 81 - "Tensor"
Cohesion: 0.06
Nodes (12): apply_rotary_pos_emb(), CohereAsrV2Decoder, CohereAsrV2Encoder, CohereAsrV2EncoderModelOutput, CohereAsrV2ForConditionalGeneration, CohereAsrV2GenerateOutput, CohereAsrV2Model, CohereAsrV2PreTrainedModel (+4 more)

### Community 83 - ".forward"
Cohesion: 0.13
Nodes (5): Qwen3ASRCausalLMOutputWithPast, Qwen3ASRForConditionalGeneration, Qwen3ASRModel, Qwen3ASRModelOutputWithPast, Qwen3ASRPreTrainedModel

### Community 84 - "analysis.py"
Cohesion: 0.12
Nodes (18): analyse(), band_envelopes(), beat_grid(), _bpm(), _cached(), _compute(), decode(), downbeats_of() (+10 more)

### Community 85 - "align.py"
Cohesion: 0.17
Nodes (10): _digest(), _audio_chroma(), cached_estimate(), cached_follow(), estimate(), follow(), _match(), _path() (+2 more)

### Community 86 - "vocals.py"
Cohesion: 0.09
Nodes (11): _reading(), _single(), merge_intervals(), timeline_from_dict(), TimelineBar, CheckResult, ending(), Ending (+3 more)

### Community 87 - "catalog.py"
Cohesion: 0.08
Nodes (24): app_stores(), as_json(), discover(), Discovery, _file_in(), gguf_architecture(), gguf_metadata(), number() (+16 more)

### Community 88 - "release.py"
Cohesion: 0.06
Nodes (31): workflow_for_record(), scrub(), _comment_frame(), embed_cover(), embed_project(), file_facts(), _flac_blocks(), _flac_from_blocks() (+23 more)

### Community 89 - ".__init__"
Cohesion: 0.05
Nodes (13): Block, BlockWithEmbedding, ConditionalVectorFieldModel, ConditioningEncoder2D, ConvNeXtUNetCond, DecoderBlock, EncoderBlock, FrequencyPositionalEmbedding (+5 more)

### Community 90 - "numpy"
Cohesion: 0.05
Nodes (42): compress(), Compressor, limit(), master(), soft_knee_reduction_db(), Target, delay(), apply() (+34 more)

### Community 91 - "time"
Cohesion: 0.20
Nodes (9): PlenioWorkerError, _collect(), _read_new_progress(), _remove_job(), run_worker(), _supervise(), _tail(), WorkerEnv (+1 more)

### Community 92 - "Em"
Cohesion: 0.12
Nodes (22): Em(), a(), f(), n(), r(), s(), u(), v() (+14 more)

### Community 93 - "Gf"
Cohesion: 0.04
Nodes (55): $b(), Bd(), cl(), Cs(), c(), i(), l(), o() (+47 more)

### Community 94 - "audio/stems.py"
Cohesion: 0.11
Nodes (13): compressor_for(), _flag(), make_stems(), merge_ranges(), mix(), Mix, mute_envelope(), parse_mix() (+5 more)

### Community 95 - "Any"
Cohesion: 0.09
Nodes (7): as_v1_view(), choices(), default(), field_of(), Studio, StudioError, StudioUnavailableError

### Community 96 - "processing_qwen3_asr.py"
Cohesion: 0.04
Nodes (20): is_nagisa_available(), is_soynlp_available(), make_audio_chat_template_content(), make_list_of_audio_chat_template(), prepare_language_inputs(), prepare_prompt_input(), resolve_language(), Deliberate changes (+12 more)

### Community 97 - "jC"
Cohesion: 0.12
Nodes (12): jC(), a(), b(), E(), l(), n(), p(), r() (+4 more)

### Community 98 - "pM"
Cohesion: 0.17
Nodes (14): pM(), a(), c(), d(), E(), f(), h(), l() (+6 more)

### Community 99 - "processing_cohere_asr_v2.py"
Cohesion: 0.07
Nodes (7): forced_align(), merge_tokens(), TokenSpan, CohereAsrV2AlignmentLogits, CohereAsrV2Processor, _rows_by_audio(), _unaligned_words()

### Community 100 - "model"
Cohesion: 0.07
Nodes (29): sigma_min, model, cond_dim, cond_dropout_prob, depths, dims, drop_path, feature_enc_layers (+21 more)

### Community 101 - "other.py"
Cohesion: 0.12
Nodes (14): parse_srt(), embedded_cover(), is_plenio_file(), lyrics_of(), open_media(), owned(), parse_lrc(), plenio_owned() (+6 more)

### Community 102 - "pitch.py"
Cohesion: 0.13
Nodes (12): PlenioSungPitch, _summary(), _clean(), curve(), _despike(), _frames(), missing(), mono_16k() (+4 more)

### Community 103 - "core/access.py"
Cohesion: 0.16
Nodes (7): _route(), _address(), _addressed_here(), from_this_computer(), host_name(), Route, _same_origin()

### Community 104 - "openapi"
Cohesion: 0.15
Nodes (10): _coerce(), wrong(), openapi(), answer(), ref(), refused(), _request(), _schema() (+2 more)

### Community 105 - "modeling_cohere_asr_v2.py"
Cohesion: 0.05
Nodes (9): get_max_seqlen(), eager_attention_forward(), get_audio_cu_seqlens(), _get_feat_extract_output_lengths(), Qwen3ASRAudioAttention, Qwen3ASRAudioEncoderLayer, Qwen3ASREncoder, repeat_kv() (+1 more)

### Community 106 - "apply"
Cohesion: 0.09
Nodes (11): Applied, apply(), _first_line(), is_original(), join_original(), _scale_from_config(), _shape_of(), _weights_of() (+3 more)

### Community 107 - "guarded"
Cohesion: 0.40
Nodes (3): guarded(), register(), register()

### Community 108 - "search.py"
Cohesion: 0.18
Nodes (18): _compare(), Context, creativity_level(), _creativity_test(), fold(), _has_test(), _is_test(), matches() (+10 more)

### Community 109 - "hub.py"
Cohesion: 0.16
Nodes (7): classify(), classify_error(), _header(), mirrored(), no_room(), Refusal, _seconds()

### Community 110 - "prepare"
Cohesion: 0.13
Nodes (8): _fill_from_template(), prepare(), Prepared, _promoted_inputs(), _release_folder(), save_stems(), _seed_linked(), _sheet_state()

### Community 111 - "_lookup"
Cohesion: 0.19
Nodes (11): comfyui_version(), from_record(), index(), _lookup(), models_info(), openapi_document(), templates(), _templates() (+3 more)

### Community 112 - "song_api_doc_v2.py"
Cohesion: 0.34
Nodes (10): _answer(), _editor(), _object(), openapi_v2(), _param(), _post(), ref(), _refused() (+2 more)

### Community 113 - "NetworkAccess"
Cohesion: 0.13
Nodes (3): Gateway, NetworkAccess, new_token()

### Community 114 - ".execute"
Cohesion: 0.11
Nodes (11): require(), audio_items(), make_audio(), _choice(), _db(), _finish(), detail(), detail() (+3 more)

### Community 115 - "TemplateLibrary"
Cohesion: 0.27
Nodes (4): parse_template(), render_template(), Template, TemplateLibrary

### Community 116 - "json"
Cohesion: 0.03
Nodes (35): explorer(), show_folder(), new_id(), Folder, forget(), list_dirs(), load(), places() (+27 more)

### Community 117 - "Template"
Cohesion: 0.19
Nodes (5): brief_values(), _documents(), models_answer(), Template, template_for_record()

### Community 118 - "collections_abc"
Cohesion: 0.04
Nodes (35): Adapter, adapters(), AudioModel, _ensure_registered(), load(), read_weights(), register(), soft_empty_cache() (+27 more)

### Community 119 - "bb"
Cohesion: 0.16
Nodes (12): bb(), d(), f(), h(), p(), v(), YC(), a() (+4 more)

### Community 120 - "core/brief_list.py"
Cohesion: 0.13
Nodes (9): input_directory(), _entries(), PlenioBriefList, PlenioLoadAudioByName, entries(), input_file(), pick(), Picked (+1 more)

### Community 121 - "CohereAsrV2DecoderConfig"
Cohesion: 0.07
Nodes (10): CohereAsrV2AlignmentHeadConfig, CohereAsrV2DecoderConfig, CohereAsrV2Attention, CohereAsrV2CrossAttention, CohereAsrV2DecoderLayer, CohereAsrV2DecoderMLP, CohereAsrV2MaskedGroupNorm, CohereAsrV2RMSNorm (+2 more)

### Community 122 - "yue2.py"
Cohesion: 0.05
Nodes (43): error(), Finding, has_errors(), info(), summarize(), warning(), check_lyrics(), check_style() (+35 more)

### Community 123 - "Im"
Cohesion: 0.27
Nodes (18): Im(), a(), c(), d(), E(), f(), h(), k() (+10 more)

### Community 124 - "check"
Cohesion: 0.20
Nodes (4): check(), model_page(), _NoRedirect, _probe()

### Community 125 - "CohereAsrV2EncoderConfig"
Cohesion: 0.11
Nodes (7): CohereAsrV2EncoderConfig, CohereAsrV2EncoderAttention, CohereAsrV2EncoderBlock, CohereAsrV2EncoderConvolutionModule, CohereAsrV2EncoderFeedForward, CohereAsrV2EncoderRotaryEmbedding, CohereAsrV2EncoderSubsamplingConv2D

### Community 126 - "spectral_ops.py"
Cohesion: 0.12
Nodes (3): ComplexSTFT, CompressAmplitudesAndScale, InvertibleFeatureExtractor

### Community 127 - "CohereAsrV2Config"
Cohesion: 0.09
Nodes (6): CohereAsrV2Config, CohereAsrV2AlignmentHead, CohereAsrV2AlignmentHeadProjector, CohereAsrV2EncoderCTCHead, CohereAsrV2MultiModalProjector, CohereAsrV2RotaryEmbedding

### Community 128 - "math"
Cohesion: 0.08
Nodes (22): _same_bars(), apply(), editor_view(), _fit_notes(), _from_change(), _ids(), _int(), model_view() (+14 more)

### Community 129 - "VideoJobs"
Cohesion: 0.12
Nodes (3): file_name(), mux(), VideoJobs

### Community 130 - "Job"
Cohesion: 0.15
Nodes (3): Job, JobStore, _replace()

### Community 131 - ".analyse"
Cohesion: 0.15
Nodes (6): cw(), H2, Iu(), Vb, Wa(), ZS

### Community 132 - "qwen3_asr/__init__.py"
Cohesion: 0.08
Nodes (8): GenericForTokenClassification, Qwen3ASRConfig, Qwen3ASREncoderConfig, models(), processor(), register(), Qwen3ASRForTokenClassification, Qwen3ASRMultiModalProjector

### Community 133 - "oo"
Cohesion: 0.15
Nodes (5): Ki(), mi(), oo, Ui(), Wi()

### Community 134 - "serve_guests"
Cohesion: 0.35
Nodes (14): serve_guests(), do_DELETE(), do_GET(), do_HEAD(), do_POST(), do_PUT(), _json(), _make() (+6 more)

### Community 135 - "collections_abc"
Cohesion: 0.16
Nodes (5): Event, EventHub, _offer(), Subscriber, TooManyStreamsError

### Community 136 - "bar_match.py"
Cohesion: 0.23
Nodes (6): bar_prints(), has_evidence(), is_identity(), match_bars(), _score(), _voice_print()

### Community 137 - "launch.py"
Cohesion: 0.08
Nodes (17): _ensure(), ensure_player(), find_player(), _listening(), player_at(), _port_free(), _same_state(), start_player() (+9 more)

### Community 138 - "PlenioUserError"
Cohesion: 0.07
Nodes (26): _note_start(), _watch_nodes(), load_models_gpu(), start_progress(), Job, Jobs, _spans(), _workflow_node() (+18 more)

### Community 140 - "minimax.py"
Cohesion: 0.08
Nodes (15): Budget, budget(), capabilities(), caption_sections(), describe_budget(), enforce_style(), estimate_tokens(), instrumental_sections() (+7 more)

### Community 141 - "ci"
Cohesion: 0.25
Nodes (11): Al(), ci(), Fo(), Fs(), gi(), gl(), hl(), tr() (+3 more)

### Community 142 - "r8"
Cohesion: 0.18
Nodes (11): a8(), Ey(), Lr(), my(), o8(), r8(), si(), t8() (+3 more)

### Community 143 - "player_api.py"
Cohesion: 0.25
Nodes (11): _answer(), index(), _json_body(), live_answer(), now_answer(), view(), openapi(), part() (+3 more)

### Community 144 - "llm_server.py"
Cohesion: 0.22
Nodes (3): exe(), find_programs(), start()

### Community 147 - "review.py"
Cohesion: 0.23
Nodes (6): edited(), set_stops(), stage_of(), stages(), unknown_stages(), waiting()

### Community 148 - "rules_for"
Cohesion: 0.07
Nodes (15): comfy_entrypoint(), PlenioExtension, budget_check(), _closeness(), _engine_name(), _estimated_lyrics(), _failed(), harmony_text() (+7 more)

### Community 150 - "variables.py"
Cohesion: 0.24
Nodes (11): expand(), render(), value(), _Group, _has_var(), names_in(), walk(), _parse() (+3 more)

### Community 151 - "SongBrief"
Cohesion: 0.09
Nodes (8): SongBrief, _clock(), from_brief(), parse_key(), parse_meter(), parse_tempo(), _pitch_class(), Skeleton

### Community 152 - "Library"
Cohesion: 0.30
Nodes (3): Library, load(), _named()

### Community 153 - "._fit"
Cohesion: 0.25
Nodes (5): _needs_reference(), _phrasing(), PlenioFitLyrics, _skip_reason(), _unfitted()

### Community 154 - "_cleaned"
Cohesion: 0.29
Nodes (4): _cleaned(), _emptied(), empty_workflow(), nodes()

### Community 155 - ".execute"
Cohesion: 0.07
Nodes (7): _arrangement_findings(), _cover_findings(), _follow_series(), _form_findings(), _markdown(), PlenioConflictError, Series

### Community 157 - "romanize.py"
Cohesion: 0.09
Nodes (8): _devanagari(), fold(), in_lyrics_script(), romanize(), script(), match_words(), pair_words(), owned_words()

### Community 160 - "vM"
Cohesion: 0.05
Nodes (52): ae(), Ca(), ds(), fM(), Gm(), a(), i(), o() (+44 more)

### Community 161 - "Pm"
Cohesion: 0.22
Nodes (4): Pm, Uu(), wh(), Yd()

### Community 164 - "attend.py"
Cohesion: 0.19
Nodes (4): Attend, default(), exists(), once()

### Community 165 - "Bx"
Cohesion: 0.18
Nodes (11): Bx(), Ex(), Ix(), Lx(), No(), Nx(), ob(), Ox() (+3 more)

### Community 166 - "Nm"
Cohesion: 0.25
Nodes (8): jf(), Nm(), c(), i(), l(), o(), r(), s()

### Community 170 - "song_page.py"
Cohesion: 0.06
Nodes (32): decode(), Measured, work(), work(), _block(), _card(), clock(), composer_facts() (+24 more)

### Community 172 - "Rm"
Cohesion: 0.29
Nodes (9): k3(), Rm(), c(), i(), l(), o(), r(), s() (+1 more)

### Community 173 - "lM"
Cohesion: 0.27
Nodes (9): lM(), c(), d(), f(), i(), l(), p(), s() (+1 more)

### Community 174 - "wrap_at"
Cohesion: 0.22
Nodes (5): srt(), srt_time(), wrap_at(), cost(), wrapped()

### Community 175 - "UniverSR"
Cohesion: 0.10
Nodes (4): OriginalCFMPath, CFGVectorFieldODE, UniverSR, AmplitudeCompressedComplexSTFT

### Community 176 - "maker.py"
Cohesion: 0.10
Nodes (13): entry(), _guest(), guest_cookie(), guest_id(), new_guest_token(), _own_release(), party_date(), party_maker() (+5 more)

### Community 177 - "ne"
Cohesion: 0.20
Nodes (14): Bi(), bs(), ft(), $i(), ii(), io(), Jl(), Jt() (+6 more)

### Community 178 - "yb"
Cohesion: 0.33
Nodes (11): yb(), a(), c(), e(), i(), l(), n(), o() (+3 more)

### Community 179 - "zo"
Cohesion: 0.11
Nodes (24): Do(), En(), er(), jo(), Ks(), ln, mn(), nr() (+16 more)

### Community 180 - "ModeLibrary"
Cohesion: 0.15
Nodes (5): canonical_name(), CreativeMode, ModeLibrary, parse_mode(), _range()

### Community 181 - "ar"
Cohesion: 0.13
Nodes (20): an(), ar(), cl(), Co(), ir(), Jn(), kr(), _l() (+12 more)

### Community 182 - "songs.py"
Cohesion: 0.22
Nodes (5): listing(), matches(), relative_of(), song_id(), song_row()

### Community 184 - "qb"
Cohesion: 0.33
Nodes (8): qb(), c(), f(), i(), l(), o(), r(), u()

### Community 186 - "sM"
Cohesion: 0.33
Nodes (9): sM(), a(), c(), f(), i(), l(), o(), r() (+1 more)

### Community 190 - "j6"
Cohesion: 0.28
Nodes (9): j6(), j8, K6(), Ly(), Ny(), oy(), S1(), Ty() (+1 more)

### Community 191 - "KC"
Cohesion: 0.42
Nodes (9): KC(), a(), e(), i(), n(), o(), r(), s() (+1 more)

### Community 193 - "fr"
Cohesion: 0.09
Nodes (31): ai(), dr(), fl(), fr(), fs, Gn(), Gs(), hr() (+23 more)

### Community 194 - "Om"
Cohesion: 0.22
Nodes (4): H3(), le(), Om(), U3

### Community 195 - "WC"
Cohesion: 0.46
Nodes (8): WC(), a(), e(), i(), n(), o(), r(), s()

### Community 196 - "downloads.py"
Cohesion: 0.22
Nodes (3): _sha256(), _whole(), occupied()

### Community 198 - ".create"
Cohesion: 0.07
Nodes (7): model_of(), brief_fields(), length_seconds(), _line(), MakerError, number(), record_kind()

### Community 200 - "cache.py"
Cohesion: 0.24
Nodes (4): _answer_from_dict(), _answer_to_dict(), AnswerCache, Answer

### Community 201 - "qC"
Cohesion: 0.57
Nodes (7): qC(), c(), d(), f(), o(), p(), u()

### Community 203 - "eb"
Cohesion: 0.40
Nodes (6): d9(), eb(), e(), t(), Ir(), Q1()

### Community 204 - "pb"
Cohesion: 0.53
Nodes (5): pb(), a(), e(), n(), t()

### Community 205 - "BS-RoFormer (vendored inference code)"
Cohesion: 0.50
Nodes (3): BS-RoFormer (vendored inference code), Deliberate changes to the upstream files, Files

### Community 206 - "UniverSR (vendored inference code)"
Cohesion: 0.50
Nodes (3): Deliberate changes to the upstream files, Files, UniverSR (vendored inference code)

### Community 209 - "vb"
Cohesion: 0.40
Nodes (3): vb(), r(), s()

### Community 210 - "lyric_layout.py"
Cohesion: 0.04
Nodes (48): _abc_text(), _break_cost(), _by_onsets(), _ends(), _entries(), _fit(), cost(), _flow() (+40 more)

### Community 251 - "Component"
Cohesion: 0.10
Nodes (18): _best(), _card(), fingerprint(), is_installed(), _order(), Pick, pick(), Plan (+10 more)

### Community 262 - "cr"
Cohesion: 0.40
Nodes (5): cr(), Ea(), Pe(), sa(), Fx()

### Community 267 - "Cohere Transcribe 2 (vendored inference code)"
Cohesion: 0.50
Nodes (3): Cohere Transcribe 2 (vendored inference code), Deliberate changes, Files

## Knowledge Gaps
- **62 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$$` connect `$$` to `n`, `g`, `.analyse`, `A5`, `cr`, `r8`, `St`, `Z2`, `b3`, `yf`, `vM`, `qt`, `Pm`, `Bx`, `Nm`, `rs`, `Rm`, `lM`, `XC`, `yb`, `zo`, `xc`, `ar`, `qb`, `sM`, `j6`, `sf`, `KC`, `Yx`, `Om`, `WC`, `qC`, `eb`, `pb`, `vb`, `dw`, `Em`, `Gf`, `FS`, `jC`, `pM`, `bb`, `s6`, `Im`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `$$` (e.g. with `bk()` and `Of()`) actually correct?**
  _`$$` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.002586767190952814 - nodes in this community are weakly interconnected._
- **Why does `PlenioUserError` connect `PlenioUserError` to `typing`, `export.py`, `Score`, `song_api_v2.py`, `host.py`, `lyrics_asr.py`, `nodes/brief.py`, `song_api_v1.py`, `song_api.py`, `TokenStore`, `rules_for`, `SongBrief`, `Library`, `.execute`, `sha256_text`, `setup.py`, `models.py`, `continuation.py`, `maker.py`, `core/presets.py`, `ModeLibrary`, `routes.py`, `songs.py`, `audio/hq.py`, `nodes/stems.py`, `audio/eq.py`, `llm/__init__.py`, `Any`, `client.py`, `CoverBrief`, `PlenioModelError`, `blocks.py`, `require`, `gemma.py`, `catalog.py`, `release.py`, `numpy`, `audio/stems.py`, `guarded`, `.execute`, `TemplateLibrary`, `json`, `collections_abc`, `core/brief_list.py`, `Component`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `PlenioUserError` (e.g. with `PlenioEQ` and `PlenioLocalLLM`) actually correct?**
  _`PlenioUserError` has 14 INFERRED edges - model-reasoned connections that need verification._
- **Should `n` be split into smaller, more focused modules?**
  _Cohesion score 0.020640167701362573 - nodes in this community are weakly interconnected._
- **Why does `GuestHub` connect `GuestHub` to `json`, `Any`, `serve_guests`, `make_handler`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._