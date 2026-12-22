<script setup lang="ts">
/**
 * The style choice at full size: the 250 styles as a wall of the covers Plenio painted for them, by family, with a
 * search, sung or instrumental, and a sample of each to listen to. A click takes the style.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'

import ListenButton from './ListenButton.vue'
import { coverStyle, factsOf, hasDemo, hearUrl, shortName, STYLE_COUNT, wall, type StyleInfo, type Sung } from './styleChoice'
import { sampleState, stopSample, watchSample } from './styleSample'

const props = defineProps<{
  styles: readonly StyleInfo[]
  chosen: string
  /** The address of the covers' sheet. */
  sheet: string
  /** What the choice without a style is called. */
  none?: string
}>()
const emit = defineEmits<{ pick: [id: string]; close: [] }>()

const query = ref('')
const sung = ref<Sung>('all')
const search = ref<HTMLInputElement | null>(null)
const list = ref<HTMLElement | null>(null)
const families = computed(() => wall(props.styles, query.value, sung.value))
const count = computed(() => families.value.reduce((n, [, styles]) => n + styles.length, 0))
const initials = (name: string): string => name.split(/\s+/).slice(0, 2).map((word) => word.charAt(0).toUpperCase()).join('')

function toFamily(name: string): void {
  list.value?.querySelector(`[data-family="${CSS.escape(name)}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
}
function surprise(): void {
  const pool = families.value.flatMap(([, styles]) => styles).filter((style) => style.id !== props.chosen)
  const style = pool[Math.floor(Math.random() * pool.length)]
  if (style) emit('pick', style.id)
}
function key(event: KeyboardEvent): void {
  if (event.key !== 'Escape') return
  event.stopPropagation()
  if (query.value) query.value = ''
  else emit('close')
}

/** The style whose sample plays: its cover then leads to the whole song. */
const heard = shallowRef('')
onBeforeUnmount(watchSample(() => (heard.value = props.styles.find((style) => sampleState(style.id) === 'playing')?.id ?? '')))
onBeforeUnmount(stopSample)

const before = document.activeElement as HTMLElement | null
onMounted(async () => {
  await nextTick()
  list.value?.querySelector('.on')?.scrollIntoView({ block: 'center' })
  search.value?.focus({ preventScroll: true })
})
onBeforeUnmount(() => before?.focus?.({ preventScroll: true }))
</script>

<template>
  <div class="plenio-styles" @mousedown.self="emit('close')" @keydown="key">
    <div class="box" role="dialog" aria-modal="true" aria-label="Choose a style">
      <header>
        <div class="title">
          <h2>Choose a style</h2>
          <p>It decides how your song sounds, more than any other setting. It fills the brief; you can change every field after.</p>
        </div>
        <a class="all" :href="hearUrl()" target="_blank" rel="noopener noreferrer" title="Opens Plenio’s demo page on GitHub: a whole song made from every style">All {{ STYLE_COUNT }} songs ↗</a>
        <button type="button" class="close" aria-label="Close" title="Close" @click="emit('close')">✕</button>
      </header>
      <div class="tools">
        <input ref="search" v-model="query" type="search" placeholder="Find a style: jazz, 90 BPM, choir …" aria-label="Find a style" />
        <div class="seg" role="radiogroup" aria-label="Sung or instrumental">
          <button v-for="[value, label] in ([['all', 'All'], ['sung', 'Sung'], ['instrumental', 'Instrumental']] as [Sung, string][])" :key="value" type="button" role="radio" :aria-checked="sung === value" :class="{ on: sung === value }" @click="sung = value">{{ label }}</button>
        </div>
        <button type="button" class="surprise" @click="surprise">Surprise me</button>
        <button type="button" class="none" :class="{ on: !chosen || chosen === 'none' }" @click="emit('pick', 'none')">{{ none ?? 'No style, I describe it myself' }}</button>
      </div>
      <div class="columns">
        <nav aria-label="Families">
          <button v-for="[name, styles] in families" :key="name" type="button" @click="toFamily(name)">{{ name }} <span>{{ styles.length }}</span></button>
        </nav>
        <div ref="list" class="list">
          <section v-for="[name, styles] in families" :key="name" :data-family="name">
            <h3>{{ name }}</h3>
            <div class="grid">
              <div v-for="style in styles" :key="style.id" class="tile" :class="{ on: style.id === chosen }">
                <button type="button" class="take" :aria-pressed="style.id === chosen" :title="[shortName(style), factsOf(style), style.genre].filter(Boolean).join('\n')" @click="emit('pick', style.id)">
                  <span class="art" :style="coverStyle(style.id, sheet) ?? undefined"><i v-if="!hasDemo(style.id)">{{ initials(style.name) }}</i></span>
                  <b>{{ shortName(style) }}</b>
                  <small>{{ factsOf({ ...style, group: '' }) }}</small>
                </button>
                <ListenButton v-if="hasDemo(style.id)" :id="style.id" :name="shortName(style)" />
                <a v-if="heard === style.id" class="whole" :href="hearUrl(style.id)" target="_blank" rel="noopener noreferrer" title="Opens Plenio’s demo page on GitHub with the whole song" @click="stopSample">Whole song ↗</a>
              </div>
            </div>
          </section>
          <p v-if="!count" class="empty">{{ styles.length ? 'No style fits. Try a word like “jazz”, or a tempo.' : 'The styles could not be read.' }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
