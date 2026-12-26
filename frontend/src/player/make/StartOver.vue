<script setup lang="ts">
/**
 * The form keeps everything until one clears it here (2.5.3): *New song* empties the song - the style, the words, every
 * field - and keeps the configuration (quality, folder, tags, how many); *Reset everything* empties that too.
 */
import Icon from '../components/Icon.vue'
import { newSong, type Remembered } from './remember'

const props = defineProps<{ remembered: Remembered | null }>()
const emit = defineEmits<{ over: [values: Remembered | null] }>()

function song(): void {
  if (window.confirm('Start a new song? The style, the words and every field are emptied. Quality, folder, tags and how many stay.')) emit('over', newSong(props.remembered))
}
function all(): void {
  if (window.confirm('Reset everything? The song and all settings of this form - quality, folder, tags, how many - go back to how Plenio starts. Your own presets and section tags stay.')) emit('over', null)
}
</script>

<template>
  <div class="over">
    <button type="button" class="ghost small" title="Empty the style, the words and every field - quality, folder and tags stay" @click="song"><Icon name="plus" :size="15" /> New song</button>
    <button type="button" class="ghost small" title="Everything in this form as Plenio starts it" @click="all"><Icon name="refresh" :size="15" /> Reset everything</button>
  </div>
</template>

<style scoped>
.over {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 14px;
}
</style>
