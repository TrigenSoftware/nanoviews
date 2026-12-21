import {
  describe,
  it,
  expect
} from 'vitest'
import { render } from '@nanoviews/testing-library'
import {
  div,
  main,
  component$
} from 'nanoviews'
import {
  type PageModule,
  loadPage,
  virtualNavigation
} from '@nano_kit/router'
import type { PageComponent } from './types.js'
import {
  Outlet,
  router,
  pageView
} from './core.js'
import {
  failed,
  layout,
  loadable,
  notFound,
  page
} from './type-overrides.js'

const HomePage = component$(() => div()('Home Page'))
const NotFoundPage = component$(() => div()('Not Found'))
const FailedPage = component$(() => div()('Failed Page'))
const MainLayout = component$(() => main()(Outlet()))

describe('router', () => {
  describe('type-overrides', () => {
    describe('layout', () => {
      it('should render the not found page in a layout of its own', () => {
        const [$location, navigation] = virtualNavigation('/home', {
          home: '/home'
        })
        const $page = router($location, [
          page('home', HomePage),
          layout(MainLayout, [
            notFound(NotFoundPage)
          ])
        ])
        const { container } = render(() => pageView($page))

        expect(container.innerHTML).toBe('<div><div>Home Page</div></div>')

        navigation.push('/unknown')

        expect(container.innerHTML).toBe('<div><main><div>Not Found</div></main></div>')
      })
    })

    describe('failed', () => {
      it('should render the failed page in place of a page in a layout that fails to load', async () => {
        const [$location, navigation] = virtualNavigation('/home', {
          home: '/home',
          about: '/about'
        })
        const error = new Error('Failed to fetch dynamically imported module')
        const {
          promise: about,
          reject: rejectAbout
        } = Promise.withResolvers<PageModule<PageComponent>>()
        const pages = [
          layout(MainLayout, [
            page('home', HomePage),
            page('about', loadable(() => about))
          ]),
          failed(FailedPage)
        ]
        const $page = router($location, pages)
        const { container } = render(() => pageView($page))
        // The load is awaited here, so its rejection is handled
        const loading = loadPage(pages, 'about')

        navigation.push('/about')
        rejectAbout(error)

        await expect(loading).rejects.toBe(error)

        expect(container.innerHTML).toBe('<div><div>Failed Page</div></div>')
      })

      it('should take the failed page at the top level only', () => {
        // @ts-expect-error the failed page goes at the top level only
        layout(MainLayout, [failed(FailedPage)])
      })
    })
  })
})
