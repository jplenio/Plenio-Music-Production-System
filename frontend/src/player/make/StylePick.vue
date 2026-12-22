<script setup lang="ts">
/** The style of a song in the player's forms: its cover, its name, *Choose* and *Listen* - the first step, since it
 * decides more about the song than all fields below. The choice itself is the wall of covers (StyleWall.vue). */
import { computed, onBeforeUnmount, ref } from 'vue'

import ListenButton from '../../shared/ListenButton.vue'
import StyleWall from '../../shared/StyleWall.vue'
import '../../shared/styleWall.css'
import { coverStyle, factsOf, hasDemo, hearUrl, shortName, STYLE_COUNT, type StyleInfo } from '../../shared/styleChoice'
import { stopSample } from '../../shared/styleSample'
import type { StyleTemplate } from './form'

const props = defineProps<{ templates: readonly StyleTemplate[]; chosen: string; sheet: string }>()
const emit = defineEmits<{ pick: [id: string] }>()

const open = ref(false)
const styles = computed<StyleInfo[]>(() => props.templates.map((t) => ({ id: t.id, name: t.name, group: t.group, genre: t.fields.genre, vocals: t.fields.vocals, tempo: t.fields.tempo })))
const style = computed(() => styles.value.find((s) => s.id === props.chosen) ?? null)

onBeforeUnmount(stopSample)

function pick(id: string): void {
  open.value = false
  emit('pick', id)
}
</script>

<template>
  <div class="stylepick" :class="{ empty: !style }">
    <button type="button" class="art" tabindex="-1" aria-hidden="true" :style="style ? (coverStyle(style.id, sheet) ?? undefined) : undefined" @click="open = true">{{ style ? (hasDemo(style.id) ? '' : '♪') : '?' }}</button>
    <div class="text">
      <b>{{ style ? shortName(style) : 'Choose a style' }}</b>
      <span>{{ style ? factsOf(style) : 'It decides how your song sounds. Or describe it yourself below.' }}</span>
      <div class="do">
        <button type="button" class="choose" @click="open = true">{{ style ? 'Change style' : `Choose from ${templates.length || STYLE_COUNT} styles` }}</button>
        <ListenButton v-if="style && hasDemo(style.id)" :id="style.id" :name="shortName(style)" />
        <a :href="hearUrl()" target="_blank" rel="noopener noreferrer" title="Opens Plenio’s demo page on GitHub: a whole song made from every style">All {{ STYLE_COUNT }} songs ↗</a>
        <slot />
      </div>
    </div>
    <Teleport to="body">
      <StyleWall v-if="open" :styles="styles" :chosen="chosen" :sheet="sheet" @pick="pick" @close="open = false" />
    </Teleport>
  </div>
</template>

<style scoped>
.stylepick {
  display: flex;
  gap: 18px;
  align-items: stretch;
}
.art {
  flex: none;
  width: 128px;
  height: 128px;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1) no-repeat;
  color: #fff;
  font: 800 48px/1 var(--font);
  cursor: pointer;
}
.text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.text b {
  font: 800 28px/1.08 var(--font);
  letter-spacing: -0.03em;
  color: #fff;
  overflow-wrap: anywhere;
}
.text span {
  margin-top: 5px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 14px;
}
.do {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 12px;
}
.do button,
.do a,
.do :slotted(button) {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 15px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 9px;
  background: transparent;
  color: #fff;
  font: 700 13.5px var(--font);
  text-decoration: none;
  cursor: pointer;
}
.do .choose {
  background: #fff;
  border-color: #fff;
  color: #111;
}
.do a:hover,
.do :slotted(button:hover) {
  background: rgba(255, 255, 255, 0.12);
}
@media (max-width: 560px) {
  .stylepick {
    gap: 12px;
  }
  .art {
    width: 92px;
    height: 92px;
  }
  .text b {
    font-size: 22px;
  }
}
</style>
