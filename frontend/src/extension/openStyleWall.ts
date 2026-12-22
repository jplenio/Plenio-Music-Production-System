/** Mount the wall of styles over ComfyUI's page (loaded only when it is opened). */
import { createApp } from 'vue'

import type { StyleInfo } from '../shared/styleChoice'
import StyleWall from '../shared/StyleWall.vue'
import css from '../shared/styleWall.css?inline'

export function openStyleWall(props: { styles: StyleInfo[]; chosen: string; sheet: string }, pick: (id: string) => void): () => void {
  if (!document.getElementById('plenio-style-wall')) {
    const style = document.createElement('style')
    style.id = 'plenio-style-wall'
    style.textContent = css
    document.head.append(style)
  }
  const host = document.createElement('div')
  document.body.append(host)
  const close = (): void => {
    app.unmount()
    host.remove()
  }
  const app = createApp(StyleWall, {
    ...props,
    onClose: close,
    onPick: (id: string) => {
      close()
      pick(id)
    }
  })
  app.mount(host)
  return close
}
