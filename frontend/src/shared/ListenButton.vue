<script setup lang="ts">
/** *Listen* to a style: plays its sample, stops it, and is a link to the demo page where the sample does not come. */
import { computed, onBeforeUnmount, shallowRef } from 'vue'

import { hearUrl } from './styleChoice'
import { FAILED_HINT, SAMPLE_HINT, samplePlayed, sampleState, toggleSample, watchSample } from './styleSample'

const props = defineProps<{ id: string; name: string }>()
const tick = shallowRef(0)
onBeforeUnmount(watchSample(() => (tick.value += 1)))
const state = computed(() => (void tick.value, sampleState(props.id)))
const played = computed(() => (void tick.value, state.value === 'playing' ? samplePlayed() : 0))
const WORDS = { idle: 'Listen', loading: 'Loading …', playing: 'Stop', failed: 'Demo page ↗' }
</script>

<template>
  <a v-if="state === 'failed'" class="listen failed" :href="hearUrl(id)" target="_blank" rel="noopener noreferrer" :title="FAILED_HINT" :aria-label="`Hear ${name} on the demo page`">▶<span>&nbsp;{{ WORDS.failed }}</span></a>
  <button v-else type="button" class="listen" :class="state" :title="SAMPLE_HINT" :aria-label="state === 'idle' ? `Listen to ${name}` : `Stop ${name}`" :style="{ '--played': `${(played * 100).toFixed(1)}%` }" @click.stop="toggleSample(id)">{{ state === 'playing' ? '■' : '▶' }}<span>&nbsp;{{ WORDS[state] }}</span></button>
</template>
