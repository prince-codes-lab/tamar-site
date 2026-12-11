import { expect, test, vi } from 'vitest'
import { createEscHandler } from '@/lib/quickExit'

const key = (k: string) => ({ key: k }) as KeyboardEvent

test('two Escapes within 1s exit once', () => {
  let t = 0
  const onExit = vi.fn()
  const h = createEscHandler(onExit, 1000, () => t)
  h(key('Escape'))
  t = 500
  h(key('Escape'))
  expect(onExit).toHaveBeenCalledTimes(1)
})

test('two Escapes 1.5s apart do not exit', () => {
  let t = 0
  const onExit = vi.fn()
  const h = createEscHandler(onExit, 1000, () => t)
  h(key('Escape'))
  t = 1500
  h(key('Escape'))
  expect(onExit).not.toHaveBeenCalled()
})

test('another key in between resets the count', () => {
  let t = 0
  const onExit = vi.fn()
  const h = createEscHandler(onExit, 1000, () => t)
  h(key('Escape'))
  t = 100
  h(key('a'))
  t = 200
  h(key('Escape'))
  expect(onExit).not.toHaveBeenCalled()
})

test('a third quick Escape after exiting does not fire twice', () => {
  let t = 0
  const onExit = vi.fn()
  const h = createEscHandler(onExit, 1000, () => t)
  h(key('Escape'))
  t = 100
  h(key('Escape'))
  t = 200
  h(key('Escape'))
  expect(onExit).toHaveBeenCalledTimes(1)
})
