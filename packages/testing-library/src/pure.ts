import {
  type Queries,
  type queries as defaultQueries,
  getQueriesForElement,
  prettyDOM
} from '@testing-library/dom'
import {
  type Child,
  type Destroy,
  mount
} from 'nanoviews'

export * from '@testing-library/dom'

type App = () => Child

interface ContainerCacheEntry {
  container: HTMLElement
  unmount: Destroy
}

export interface RenderOptions<Q extends Queries = typeof defaultQueries> {
  container?: HTMLElement
  baseElement?: HTMLElement
  queries?: Q
}

const containerCache = new Set<ContainerCacheEntry>()
const unmountCache = new Set<Destroy>()

/**
 * Mount an app into the document.
 * @param app - App function to mount, such as a component instance or a called composed story
 * @param renderOptions - Options to customize the render
 * @returns An object with utilities to interact with the rendered app
 */
export function render<Q extends Queries = typeof defaultQueries>(app: App, renderOptions: RenderOptions<Q> = {}) {
  const { queries } = renderOptions
  const baseElement = renderOptions.baseElement || renderOptions.container || document.body
  const container = renderOptions.container || baseElement.appendChild(document.createElement('div'))
  let destroy: Destroy

  try {
    destroy = mount(app, container)
  } catch (error) {
    if (container.parentNode === document.body) {
      document.body.removeChild(container)
    }

    throw error
  }

  containerCache.add({
    container,
    unmount: destroy
  })
  unmountCache.add(destroy)

  return {
    container,
    baseElement,
    debug(el: HTMLElement = baseElement) {
      console.log(prettyDOM(el))
    },
    unmount() {
      if (unmountCache.has(destroy)) {
        destroy()
        unmountCache.delete(destroy)
      }
    },
    ...getQueriesForElement<Q>(baseElement, queries)
  }
}

function cleanupAtContainer(cached: ContainerCacheEntry) {
  const { container, unmount } = cached

  if (unmountCache.has(unmount)) {
    // Block can be destroyed in the test
    try {
      unmount()
    } finally {
      unmountCache.delete(unmount)
    }
  }

  if (container.parentNode === document.body) {
    document.body.removeChild(container)
  }

  containerCache.delete(cached)
}

/**
 * Unmounts trees that were mounted with render.
 */
export function cleanup() {
  for (const cached of containerCache) {
    cleanupAtContainer(cached)
  }
}
