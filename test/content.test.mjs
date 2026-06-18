import assert from 'node:assert/strict'
import test from 'node:test'

import { portfolioContent } from '../src/content.js'

test('portfolio content includes resume identity and required sections', () => {
  assert.equal(portfolioContent.person.name, '张昊天')
  assert.match(portfolioContent.person.title, /视觉设计师|AI设计师|品牌设计师/)
  assert.equal(portfolioContent.contact.phone, '17661312907')
  assert.equal(portfolioContent.contact.email, 'zhanghaotian176@gmail.com')
  assert.deepEqual(
    portfolioContent.sections.map((section) => section.id),
    ['hero', 'experience', 'projects', 'strengths', 'contact'],
  )
  assert.equal(portfolioContent.projects.length >= 4, true)
  assert.equal(portfolioContent.strengths.length >= 6, true)
})
