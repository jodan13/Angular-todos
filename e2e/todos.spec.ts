import { test, expect } from '@playwright/test'
import { resolve, sep } from 'node:path'

test('production build loads, filters, toggles, adds and removes todos offline', async ({ page }) => {
  const root = resolve('dist/my-dream-app')
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', e => { if (e.type() === 'error') errors.push(e.text()) })
  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (url.href === 'https://jsonplaceholder.typicode.com/todos?_limit=3') {
      return route.fulfill({headers: {'access-control-allow-origin':'*'}, json: [
        {id:1,title:'Alpha',completed:false}, {id:2,title:'Beta',completed:true}
      ]})
    }
    if (url.origin !== 'http://127.0.0.1:4200') return route.abort()
    const file = resolve(root, url.pathname.slice(1) || 'index.html')
    if (!file.startsWith(root + sep)) return route.abort()
    return route.fulfill({path:file})
  })
  await page.goto('http://127.0.0.1:4200/')
  await expect(page.locator('h1')).toHaveText('Angular todo application')
  const todos = page.locator('li')
  await expect(todos).toHaveCount(2)
  await todos.first().locator('input').check()
  await expect(todos.first().locator('span')).toHaveClass('done')
  const filter = page.getByPlaceholder('Filter todo by title...')
  await filter.fill('ALP')
  await expect(todos).toHaveCount(1)
  await expect(todos.first()).toContainText('Alpha')
  await filter.clear()
  const entry = page.getByPlaceholder('Add todo title...')
  await entry.fill('Gamma')
  await entry.press('Enter')
  await expect(todos.last()).toContainText('Gamma')
  await entry.fill('Delta')
  await page.getByRole('button',{name:'Add todo'}).click()
  await expect(todos).toHaveCount(4)
  for (let i=4;i>0;i--) await todos.first().locator('.rm').click()
  await expect(page.getByText('No todos now!')).toBeVisible()
  expect(errors).toEqual([])
})
