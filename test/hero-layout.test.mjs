import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8')
const styleSource = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')

test('hero uses framed cinematic header layout elements', () => {
  for (const token of [
    'hero-frame',
    'menu-toggle',
    'hero-side-rail',
    'hero-socials',
    'hero-metrics',
    'hero-info-card',
  ]) {
    assert.match(appSource, new RegExp(token))
    assert.match(styleSource, new RegExp(`\\.${token}`))
  }
})

test('hero uses the provided mp4 as the background video source', () => {
  assert.match(appSource, /\/assets\/hero-background\.mp4/)
  assert.match(appSource, /<source\s+src=\{heroVideoSrc\}/)
})

test('site uses red accent color and color-swap button hover states', () => {
  assert.match(styleSource, /--accent:\s*#ff2a21/i)
  assert.match(styleSource, /--accent-rgb:\s*255,\s*42,\s*33/i)
  assert.match(styleSource, /\.header-contact:hover[\s\S]*background:\s*var\(--accent\)/)
  assert.match(styleSource, /\.secondary-action:hover[\s\S]*background:\s*var\(--accent\)/)
  assert.match(styleSource, /\.primary-action:hover\s+\.play-icon[\s\S]*background:\s*var\(--accent\)/)
})

test('header becomes a frosted fixed nav after scrolling past the hero', () => {
  assert.match(appSource, /useState/)
  assert.match(appSource, /setIsHeaderFloating/)
  assert.match(appSource, /isFloating \? 'site-header is-floating' : 'site-header'/)
  assert.match(styleSource, /\.site-header\s*\{[\s\S]*position:\s*fixed/)
  assert.match(styleSource, /\.site-header\.is-floating[\s\S]*position:\s*fixed/)
  assert.match(styleSource, /\.site-header\.is-floating[\s\S]*backdrop-filter:\s*blur/)
  assert.match(styleSource, /\.site-header\.is-floating[\s\S]*border-radius:\s*999px/)
  assert.match(styleSource, /\.experience-section\s*\{[\s\S]*padding-top:\s*220px/)
})

test('header language switch localizes nav labels and sits before contact action', () => {
  assert.match(appSource, /copyByLanguage/)
  assert.match(appSource, /useState\(\s*getInitialLanguage\s*\)/)
  assert.match(appSource, /function LanguageSwitch/)
  assert.match(appSource, /className="language-switch"/)
  assert.match(appSource, /copy\.navItems\.map/)
  assert.match(appSource, /label:\s*'首页'/)
  assert.match(appSource, /label:\s*'HOME'/)
  assert.match(appSource, /<LanguageSwitch[\s\S]*<a className="header-contact"/)
  assert.match(styleSource, /\.language-switch\s*\{[\s\S]*border-radius:\s*999px/)
  assert.match(styleSource, /\.language-switch button\.is-active[\s\S]*background:\s*var\(--accent\)/)
})
