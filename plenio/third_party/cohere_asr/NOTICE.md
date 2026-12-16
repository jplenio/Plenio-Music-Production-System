# Cohere Transcribe 2 (vendored inference code)

Upstream: the `cohere_asr_v2` model of [huggingface/transformers](https://github.com/huggingface/transformers)
**5.27.1** (Apache-2.0, see `LICENSE`), written by `tools/vendor_cohere_asr.py`; do not edit by hand.
Weights: [CohereLabs/cohere-transcribe-2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) (Apache-2.0).

Vendored for Plenio's lyrics ASR (Transcribe Lyrics, Best Take, the lyrics subtitles of Export Release):
transformers supports the model natively only from 5.27 on, ComfyUI ships an older 5.x, and Plenio installs no
packages. The code runs only in the ASR worker process (`plenio.workers.asr`), never in ComfyUI's process.

## Files

| Path | Upstream | SHA-256 upstream | SHA-256 vendored |
|---|---|---|---|
| `configuration_cohere_asr_v2.py` | `transformers/models/cohere_asr_v2/configuration_cohere_asr_v2.py` | `e47e3ee944ac05fd1233145b10c61f7626751bb6a994bb4a82e38abd3185083a` | `1c7a6288abf4fa3eb04c60e36878da15b2c2285838708f3d9675498ffd2b10ae` |
| `feature_extraction_cohere_asr.py` | `transformers/models/cohere_asr/feature_extraction_cohere_asr.py` | `3f3491af00c7857037aa97e0976e9098da5d7cd1ca810d8aad8e64909d834161` | `af81a7b54bc7b3c1023775525b63a7287ddb911bc9a6b53441d545e263fb2bb4` |
| `modeling_cohere_asr_v2.py` | `transformers/models/cohere_asr_v2/modeling_cohere_asr_v2.py` | `220a344c940f7adc8ee9195f7728d3c310fb084f7f24d41b88b8000e09193865` | `ab808d25ca845a4c310936512c1995c73b989c8bc3af7d2bd6da0ca1a6876bcc` |
| `processing_cohere_asr_v2.py` | `transformers/models/cohere_asr_v2/processing_cohere_asr_v2.py` | `b6a2fc6b1edb47fafa82cb33657e49b3197985851454eda10c918b25dcddacae` | `daf028a1f2d096e4a917a2cf5f7804b796aa5c1d1bcb83e47023991f87f24e99` |
| `_compat.py` | copies from `transformers/{audio_utils,conversion_mapping,processing_utils}.py` | `-` | `3d5fcc3bea4b65cb638a5208f061a6ec97a70ecbbccc5134b38bc8cc0609484c` |
| `LICENSE` | transformers' LICENSE (Apache-2.0) | `-` | `77fd4710def9ec3c0f6225800e0235f15a425abd4a8b03559127fcd782612049` |

## Deliberate changes

- `configuration_cohere_asr_v2.py`: `from ...configuration_utils import PreTrainedConfig` -> `from transformers.configuration_utils import PreTrainedConfig`
- `configuration_cohere_asr_v2.py`: `from ...modeling_rope_utils import RopeParameters` -> `from transformers.modeling_rope_utils import RopeParameters`
- `configuration_cohere_asr_v2.py`: `from ...utils import auto_docstring` -> `from transformers.utils import auto_docstring`
- `configuration_cohere_asr_v2.py`: `from ...utils.type_validators import interval` -> `from transformers.utils.type_validators import interval`
- `configuration_cohere_asr_v2.py`: `sub_configs_defaults = {` changed: transformers before 5.27 makes no parts of a configuration from `sub_configs_defaults`
- `configuration_cohere_asr_v2.py`: `alignment_head_config: dict | CohereAsrV2AlignmentHeadConfig | None = None` changed: the parts are made after the fields are set
- `feature_extraction_cohere_asr.py`: `from ...audio_utils import mel_filter_bank` -> `from transformers.audio_utils import mel_filter_bank`
- `feature_extraction_cohere_asr.py`: `from ...feature_extraction_sequence_utils import SequenceFeatureExtractor` -> `from transformers.feature_extraction_sequence_utils import SequenceFeatureExtractor`
- `feature_extraction_cohere_asr.py`: `from ...feature_extraction_utils import BatchFeature` -> `from transformers.feature_extraction_utils import BatchFeature`
- `feature_extraction_cohere_asr.py`: `from ...utils import TensorType, is_torch_available, logging` -> `from transformers.utils import TensorType, is_torch_available, logging`
- `feature_extraction_cohere_asr.py`: `from ...utils.import_utils import requires` -> `from transformers.utils.import_utils import requires`
- `feature_extraction_cohere_asr.py`: `dtype=np.float32,` changed: the older `mel_filter_bank` has no `dtype`: the filters are rounded to float32 afterwards
- `feature_extraction_cohere_asr.py`: `np.ascontiguousarray(mel_filters.T)` changed: as above
- `modeling_cohere_asr_v2.py`: `from ... import initialization as init` -> `from transformers import initialization as init`
- `modeling_cohere_asr_v2.py`: `from ...activations import ACT2FN` -> `from transformers.activations import ACT2FN`
- `modeling_cohere_asr_v2.py`: `from ...cache_utils import Cache, DynamicCache, EncoderDecoderCache` -> `from transformers.cache_utils import Cache, DynamicCache, EncoderDecoderCache`
- `modeling_cohere_asr_v2.py`: `from ...generation import GenerateEncoderDecoderOutput, GenerationMixin` -> `from transformers.generation import GenerateEncoderDecoderOutput, GenerationMixin`
- `modeling_cohere_asr_v2.py`: `from ...integrations import use_kernel_forward_from_hub, use_kernelized_func` -> `from transformers.integrations import use_kernel_forward_from_hub, use_kernelized_func`
- `modeling_cohere_asr_v2.py`: `from ...masking_utils import create_bidirectional_mask, create_causal_mask` -> `from transformers.masking_utils import create_bidirectional_mask, create_causal_mask`
- `modeling_cohere_asr_v2.py`: `from ...modeling_layers import GradientCheckpointingLayer` -> `from transformers.modeling_layers import GradientCheckpointingLayer`
- `modeling_cohere_asr_v2.py`: `from ...modeling_outputs import (` -> `from transformers.modeling_outputs import (`
- `modeling_cohere_asr_v2.py`: `from ...modeling_rope_utils import ROPE_INIT_FUNCTIONS, dynamic_rope_update` -> `from transformers.modeling_rope_utils import ROPE_INIT_FUNCTIONS, dynamic_rope_update`
- `modeling_cohere_asr_v2.py`: `from ...modeling_utils import ALL_ATTENTION_FUNCTIONS, PreTrainedModel` -> `from transformers.modeling_utils import ALL_ATTENTION_FUNCTIONS, PreTrainedModel`
- `modeling_cohere_asr_v2.py`: `from ...processing_utils import Unpack` -> `from transformers.processing_utils import Unpack`
- `modeling_cohere_asr_v2.py`: `from ...utils import ModelOutput, TransformersKwargs, auto_docstring, is_torch_available` -> `from transformers.utils import ModelOutput, TransformersKwargs, auto_docstring, is_torch_available`
- `modeling_cohere_asr_v2.py`: `from ...utils.deprecation import deprecate_kwarg` -> `from transformers.utils.deprecation import deprecate_kwarg`
- `modeling_cohere_asr_v2.py`: `from ...utils.generic import can_return_tuple, merge_with_config_defaults` -> `from transformers.utils.generic import can_return_tuple, merge_with_config_defaults`
- `modeling_cohere_asr_v2.py`: `from ...utils.output_capturing import OutputRecorder, capture_outputs` -> `from transformers.utils.output_capturing import OutputRecorder, capture_outputs`
- `modeling_cohere_asr_v2.py`: `from ..auto.modeling_auto import AutoModel` -> `from transformers.models.auto.modeling_auto import AutoModel`
- `modeling_cohere_asr_v2.py`: the decoder's `cache` -> `past_key_values`, its name before transformers 5.27
- `modeling_cohere_asr_v2.py`: `output_hidden_states=layers` changed: the older encoder keeps all hidden states or none; the heads read the same two
- `processing_cohere_asr_v2.py`: `from ...audio_utils import AudioInput, make_audio_chat_template_content, make_list_of_audio_chat_template` -> `from transformers.audio_utils import AudioInput, make_audio_chat_template_content, make_list_of_audio_chat_template`
- `processing_cohere_asr_v2.py`: `from ...feature_extraction_utils import BatchFeature` -> `from transformers.feature_extraction_utils import BatchFeature`
- `processing_cohere_asr_v2.py`: `from ...processing_utils import ProcessingKwargs, ProcessorMixin, Unpack, prepare_prompt_input` -> `from transformers.processing_utils import ProcessingKwargs, ProcessorMixin, Unpack, prepare_prompt_input`
- `processing_cohere_asr_v2.py`: `from ...tokenization_utils_base import PreTokenizedInput, TextInput` -> `from transformers.tokenization_utils_base import PreTokenizedInput, TextInput`
- `processing_cohere_asr_v2.py`: `from ...utils import auto_docstring, is_torch_available, is_torchaudio_available` -> `from transformers.utils import auto_docstring, is_torch_available, is_torchaudio_available`
- `processing_cohere_asr_v2.py`: `from ...utils.import_utils import requires` -> `from transformers.utils.import_utils import requires`
- `processing_cohere_asr_v2.py`: `make_audio_chat_template_content` from `._compat`
- `processing_cohere_asr_v2.py`: `make_list_of_audio_chat_template` from `._compat`
- `processing_cohere_asr_v2.py`: `prepare_prompt_input` from `._compat`
- `processing_cohere_asr_v2.py`: `if is_torchaudio_available():` changed: torchaudio has deprecated its forced alignment; `_ctc.py` is Plenio's, with the same results
- `processing_cohere_asr_v2.py`: `@requires(backends=("torchaudio",))` changed: as above
- `_compat.py`: `make_audio_chat_template_content`, `make_list_of_audio_chat_template`, `prepare_prompt_input` copied unchanged from transformers 5.27.1,
  and `WEIGHT_NAMES`, the model's entry of its table of checkpoint names
- `__init__.py` and `_ctc.py` are Plenio's: the first registers the model in the worker and builds the processor
  and the request, the second is the forced alignment of the word times
