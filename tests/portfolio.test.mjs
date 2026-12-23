import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import test from 'node:test'
import ts from 'typescript'

async function loadData(name) {
  const source = await readFile(new URL(`../src/data/${name}.ts`, import.meta.url), 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } })
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}

test('featured projects lead with professional analytics and web applications and isolate practice', async () => {
  const { projects, projectCategories, pinnedRepoSlugs } = await loadData('projects')
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length)
  assert.deepEqual(projects.filter(p => p.featured).map(p => p.id), ['manageengine-analytics', 'ultrafine-sales-orders', 'pdc-manager', 'onboarding-portal', 'accounts-suite', 'daily-volume-tracker'])
  for (const project of projects) {
    assert.ok(projectCategories.includes(project.category))
    if (project.featured) {
      assert.ok(project.problem && project.description && project.impact && project.context)
      assert.notEqual(project.category, 'Other Projects')
    }
  }
  assert.deepEqual(pinnedRepoSlugs, [
    'rdc-manageengine-analytics',
    'rdc-ultrafine-tally-so-integration',
    'rdc-pdc-project',
    'rdc_onboarding',
    'rdc-accounts-suite',
    'rdc-daily-volume-tracker',
    'rdc-erp-meeting-tracker',
    'rdc-so-ageing-data-push',
    'rdc-payment-reminder-v2',
    'rdc-stamper-v2',
    'rdc-website-chatbot',
    'rdc-digital-signatures',
  ])
  assert.match(projects.find(p => p.id === 'databricks-pyspark-practice').context, /practice \/ learning/)
})

test('skill groups contain unique named competencies without proficiency scores', async () => {
  const { skillCategories } = await loadData('skills')
  assert.equal(skillCategories.length, 6)
  for (const category of skillCategories) {
    assert.equal(new Set(category.skills).size, category.skills.length)
    assert.ok(category.skills.every(skill => typeof skill === 'string' && skill.length > 0))
    assert.doesNotMatch(category.skills.join(' '), /Power BI|AI-Assisted|Claude|Gemini|Codex|\d+%/)
  }
})

test('production HTML exposes shared SEO without JavaScript', async () => {
  const { seo } = await loadData('seo')
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  assert.ok(html.includes(seo.title.replaceAll('&', '&amp;')))
  assert.ok(html.includes(seo.description))
  assert.equal((html.match(/<title>/g) ?? []).length, 1)
  for (const field of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:title', 'twitter:description', 'twitter:image']) assert.ok(html.includes(field))
  assert.ok(html.includes(`${seo.siteUrl}${seo.imagePath}`))
  await readFile(new URL(`../dist/${seo.imagePath}`, import.meta.url))
  for (const file of ['sitemap.xml', 'robots.txt']) {
    assert.ok((await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8')).includes(seo.siteUrl))
  }
})

test('production resume is an unchanged PDF at the existing public path', async () => {
  const path = 'resume/Jarjish-Siddibapa-Resume.pdf'
  const source = await readFile(new URL(`../public/${path}`, import.meta.url))
  const built = await readFile(new URL(`../dist/${path}`, import.meta.url))
  assert.equal(built.subarray(0, 5).toString(), '%PDF-')
  assert.deepEqual(built, source)
})

test('production HTML ships a content security policy that allows no remote scripts', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1]
  assert.ok(csp, 'CSP meta tag missing')
  assert.match(csp, /script-src 'self' 'sha256-[^']+'/)
  assert.doesNotMatch(csp, /script-src[^;]*(https?:|unsafe-eval)/)
  assert.match(csp, /object-src 'none'/)
  assert.match(csp, /base-uri 'self'/)
})

test('production HTML shows the introduction before JavaScript runs', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const root = html.slice(html.indexOf('<div id="root">'), html.indexOf('<noscript>', html.indexOf('<div id="root">')))
  assert.equal((root.match(/<h1/g) ?? []).length, 1)
  assert.match(root, /Jarjish Siddibapa/)
  assert.ok(root.includes('href="/jarjish-portfolio-website/resume/Jarjish-Siddibapa-Resume.pdf"'))
  assert.ok(root.includes('href="#projects"'))
  assert.doesNotMatch(root, /opacity:0/)
})
