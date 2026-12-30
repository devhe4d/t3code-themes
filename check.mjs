import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
const read = file => JSON.parse(readFileSync(file, 'utf8'))
const catalog = read('docs/catalog.json')
const files = catalog.map(({id}) => id + '.json')
assert.deepEqual(files.slice().sort(), readdirSync('docs/themes').sort())
const roles = 'canvas chrome toolbar toolbarForeground toolbarBorder toolbarControl toolbarControlForeground toolbarControlHover surface surfaceRaised surfaceOverlay text textMuted border input focus accent accentForeground secondary secondaryForeground muted mutedForeground placeholder secondaryLabel iconMuted error errorForeground errorSurface warning warningForeground warningSurface update updateForeground updateSurface accentSurface accentSurfaceForeground messageSurface messageForeground messageAction messageActionForeground messageActionHover codeBackground codeForeground searchMatchBackground searchMatchForeground searchMatchActiveBackground searchMatchActiveForeground sidebar sidebarForeground sidebarMutedForeground sidebarControlSurface sidebarRowHover sidebarRowActive sidebarRowSelected sidebarBorder terminalBackground terminalForeground terminalCursor terminalSelection terminalScrollbar terminalScrollbarHover'.split(' ').sort()
const pairs = [
  'canvas text', 'canvas textMuted', 'surface placeholder', 'surface text',
  'surfaceOverlay text', 'sidebar sidebarForeground', 'sidebar sidebarMutedForeground',
  'sidebarRowSelected sidebarForeground', 'sidebarRowSelected sidebarMutedForeground',
  'sidebarRowHover sidebarMutedForeground', 'accent accentForeground', 'canvas accent',
  'messageSurface messageForeground', 'messageAction messageActionForeground',
  'messageActionHover messageActionForeground', 'codeBackground codeForeground',
  'terminalBackground terminalForeground', 'terminalSelection terminalForeground',
  'searchMatchBackground searchMatchForeground', 'searchMatchActiveBackground searchMatchActiveForeground',
  'secondary secondaryForeground', 'muted mutedForeground', 'toolbar toolbarForeground',
  'toolbarControl toolbarControlForeground', 'errorSurface errorForeground',
  'updateSurface updateForeground', 'warningSurface warningForeground', 'accentSurface accentSurfaceForeground'
]
function luminance(hex) {
  return hex.slice(1).match(/../g).reduce((sum, channel, i) => {
    const n = parseInt(channel,16)/255
    return sum + [0.2126,0.7152,0.0722][i] * (n <= .04045 ? n/12.92 : ((n+.055)/1.055)**2.4)
  },.05)
}
for (const {id, source, revision} of catalog) {
  assert.match(id,/^[a-z0-9-]+$/)
  if (source) {
    assert.match(revision,/^[a-f0-9]{40}$/)
    readFileSync('licenses/'+id+'.txt')
  }
  const t = read('docs/themes/'+id+'.json')
  assert.equal(t.id,id)
  assert.equal(t.version,1)
  assert.equal(t.appearance,'dark')
  assert.notEqual(t.colors.canvas,t.variants.light.canvas)
  assert.doesNotMatch(t.css ?? '', /@import|url\(|https?:|\/Users\//i)
  for (const c of [t.colors,t.variants.light]) {
    assert.deepEqual(Object.keys(c).sort(),roles)
    for (const hex of Object.values(c)) {
      assert.match(hex,/^#[0-9a-f]{6}$/i)
      if (id==='apple-glass') assert.match(hex,/^#([0-9a-f]{2})\1\1$/i)
    }
    for (const pair of pairs) {
      const [a,b]=pair.split(' ').map(k=>luminance(c[k]))
      assert.ok(Math.max(a/b,b/a)>=4.5,[id,c.canvas,pair,a/b].join(' '))
    }
  }
}
console.log(files.length+' themes, '+files.length*2+' variants, '+files.length*2*pairs.length+' contrast checks passed.')
if (process.argv.includes('--pack')) {
  execFileSync('zip',['-X','-q','-FS','../t3code-themes.zip',...files],{cwd:'docs/themes'})
}
const archive = 'docs/t3code-themes.zip'
assert.deepEqual(execFileSync('unzip',['-Z1',archive],{encoding:'utf8'}).trim().split('\n').sort(), files.sort())
for (const file of files) assert.deepEqual(execFileSync('unzip',['-p',archive,file]),readFileSync('docs/themes/'+file))
