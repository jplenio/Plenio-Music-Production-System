<script setup lang="ts">
/**
 * *Make a song*, short first (phase 6.5): the style, what the song should be about, *Generate* (quick.ts). The
 * song has the chosen style's values; *More options* below opens the full form. The words and the style stay when a
 * song is ordered, for the next one.
 */
import { computed, ref, watch } from 'vue'

import Icon from '../components/Icon.vue'
import StylePick from './StylePick.vue'
import type { MakeClient } from './client'
import type { FormData, MakeJob, StyleTemplate } from './form'
import { quickMissing, quickRequest, styleGroups, templateOf } from './quick'

const props = defineProps<{ client: MakeClient; form: FormData; may: boolean; why?: string }>()
const emit = defineEmits<{ made: [job: MakeJob] }>()
/** The style chosen here (``none``: none yet): the full form goes on with it. */
const chosen = defineModel<string>('chosen', { default: 'none' })

const about = defineModel<string>('about', { default: '' })
const group = ref(props.form.templates.find((t) => t.id === chosen.value)?.group ?? '')
const template = ref<StyleTemplate | null>(props.form.templates.find((t) => t.id === chosen.value) ?? null)
watch(template, (t) => (chosen.value = t?.id ?? 'none'))
const sending = ref(false)
const error = ref('')
const ordered = ref(false)
watch([about, template], () => (ordered.value = false))
const groups = computed(() => styleGroups(props.form.templates))
const lacking = computed(() => quickMissing(about.value, template.value))
const limit = computed(() => props.form.limits.description || 1000)

function choose(name: string): void {
  if (group.value === name) {
    group.value = ''
    template.value = null
    return
  }
  group.value = name
  template.value = templateOf(name, props.form.templates, template.value?.id ?? '')
}

/** A style taken from the wall (``none``: without one). */
function take(id: string): void {
  template.value = props.form.templates.find((t) => t.id === id) ?? null
  group.value = template.value?.group ?? ''
}

function another(): void {
  template.value = templateOf(group.value, props.form.templates, template.value?.id ?? '')
}

async function generate(): Promise<void> {
  if (lacking.value || sending.value || !props.may) return
  sending.value = true
  error.value = ''
  try {
    const job = await props.client.create(quickRequest(about.value, template.value, props.form))
    ordered.value = true
    emit('made', job)
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <form class="quick" @submit.prevent="generate">
    <StylePick :templates="form.templates" :chosen="template?.id ?? 'none'" :sheet="client.styles" @pick="take">
      <button v-if="template" type="button" :title="`Another ${template.group} style`" @click="another">Another {{ template.group }}</button>
    </StylePick>
    <div class="chips" role="radiogroup" aria-label="Style">
      <button v-for="name in groups" :key="name" type="button" role="radio" class="chip" :class="{ on: group === name }" :aria-checked="group === name" @click="choose(name)">{{ name }}</button>
    </div>
    <label class="about">
      <span>What should the song be about?</span>
      <textarea v-model="about" rows="3" :maxlength="limit" placeholder="a night drive through a rainy city, missing someone" @keydown.ctrl.enter="generate" />
    </label>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="!may && why" class="hint">{{ why }}</p>
    <p v-if="ordered && !error" class="hint" role="status">Ordered. Your words and the style stay: press again for another song of them, or change them.</p>
    <button class="primary" type="submit" :disabled="!!lacking || sending || !may" :title="lacking ? `First ${lacking}` : ''">
      <Icon name="wand" :size="16" /> {{ sending ? 'Ordering …' : 'Generate' }}
    </button>
  </form>
</template>

<style scoped>
.quick {
  display: grid;
  gap: 12px;
}
.about {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
.about textarea {
  width: 100%;
  resize: vertical;
  padding: 12px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  background: rgba(10, 8, 18, 0.55);
  color: #fff;
  font: 400 15px/1.5 var(--font);
}
.about textarea:focus {
  outline: none;
  border-color: var(--accent);
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.chip.on {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 18%, transparent);
}
.hint {
  margin: 0;
  color: var(--muted);
  font-size: 0.9rem;
}
.error {
  margin: 0;
  color: #ff8a7a;
}
.primary {
  justify-self: start;
}
</style>
