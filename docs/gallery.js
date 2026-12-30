import { command, install } from './install.js'
const $ = selector => document.querySelector(selector)
const repo = 'https://github.com/devhe4d/t3code-themes'
const url = id => 'themes/' + id + '.json'
let themes, current, selection, folder
let mode = 'dark'
const swatches = ['canvas','sidebarRowSelected','text','messageAction','updateForeground','warningForeground','errorForeground']
const palette = theme => mode === 'dark' ? theme.colors : theme.variants.light

async function load(path) {
  const response = await fetch(path)
  if (!response.ok) throw Error('Cannot load ' + path + ' (' + response.status + ')')
  return response.text()
}

function list() {
  const filter = $('#search').value.toLowerCase().trim()
  const nav = $('#list')
  nav.replaceChildren()
  for (const group of ['Dotfyle top 10','More from Neovim','Originals']) {
    const matches = themes.filter(t => t.group === group &&
      [t.name,t.id,t.source,...t.modes].join(' ').toLowerCase().includes(filter))
    if (!matches.length) continue
    const heading = document.createElement('h3')
    heading.textContent = group
    nav.append(heading)
    for (const t of matches) {
      const row = document.createElement('button')
      row.className = 'theme'
      row.setAttribute('aria-pressed', t === current)
      row.textContent = t.name
      const strip = document.createElement('span')
      strip.className = 'strip'
      for (const key of swatches.slice(1)) {
        const sample = document.createElement('i')
        sample.style.background = palette(t)[key]
        strip.append(sample)
      }
      row.append(strip)
      row.onclick = () => {
        current = t
        history.replaceState(null, '', '#' + t.id)
        show()
        if (matchMedia('(max-width:760px)').matches) $('.detail').scrollIntoView()
        else nav.querySelector('[aria-pressed=true]').focus({preventScroll:true})
      }
      nav.append(row)
    }
  }
  if (!nav.childElementCount) nav.textContent = 'No matching theme. Try a different name.'
}

function show() {
  list()
  const c = palette(current)
  $('.detail').hidden = false
  $('h1').textContent = current.name
  $('#source').hidden = !current.source
  $('#source').href = 'https://github.com/' + current.source + '/tree/' + current.revision
  $('#source').textContent = current.source + ' ↗'
  $('#flavor').textContent = current.source ? current.modes[Number(mode==='light')] : 'Original by devhe4d'
  $('#json').href = url(current.id)
  $('#config').href = repo + '/blob/main/docs/' + url(current.id)
  for (const m of ['light','dark']) $('#'+m).setAttribute('aria-pressed',mode===m)
  $('#chips').innerHTML = swatches.map(key =>
    `<span class="chip" title="${key}"><i style="background:${c[key]}"></i>${c[key]}</span>`).join('')
  $('iframe').srcdoc = `<!doctype html><html class="${mode}" lang="en"><style>
    *{box-sizing:border-box}body{min-height:100vh;margin:0;background:${c.canvas};color:${c.text};font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;display:flex}
    aside{background:${c.sidebar};color:${c.sidebarForeground};width:26%;padding:20px 10px;border-right:1px solid ${c.sidebarBorder}}
    aside div{padding:9px;border-radius:8px;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .selected{background:${c.sidebarRowSelected}}small{display:block;color:${c.sidebarMutedForeground};font-size:11px}
    .dots{display:flex;gap:6px;padding:2px 9px 22px}.dots i{width:10px;height:10px;background:${c.sidebarMutedForeground};border-radius:50%;opacity:.55}
    main{flex:1;min-width:0}header{font-weight:600;background:${c.toolbar};color:${c.toolbarForeground};border-bottom:1px solid ${c.toolbarBorder};padding:13px 20px}
    article{padding:22px 6% 20px}.prompt{margin:0 0 20px auto;background:${c.messageSurface};color:${c.messageForeground};width:fit-content;padding:9px 14px;border-radius:14px}
    pre{background:${c.codeBackground};color:${c.codeForeground};border:1px solid ${c.border};font:13px/1.6 ui-monospace,Menlo,monospace;padding:12px 14px;border-radius:10px;margin:12px 0;white-space:pre-wrap}
    em{color:${c.accent};font-style:normal}b{color:${c.warningForeground};font-weight:500}.ok{font-size:12px;color:${c.updateForeground}}
    footer{margin-top:27px;background:${c.surface};border:1px solid ${c.input};border-radius:16px;padding:12px 15px;color:${c.placeholder}}
    footer div{display:flex;align-items:center;margin-top:18px;font-size:12px;gap:14px}strong{margin-left:auto;background:${c.messageAction};color:${c.messageActionForeground};border-radius:50%;width:26px;text-align:center;font:18px/26px sans-serif}
    @media(max-width:660px){aside{display:none}}@media(max-width:520px){body{font-size:13px}article{padding:17px 4%}pre{font-size:12px}footer{margin-top:14px}footer div{margin-top:10px}}
    ${current.css || ''}
  </style><aside data-slot="sidebar-inner"><div class="dots"><i></i><i></i><i></i></div>
  <div>＋ New thread</div><div><small>Recent</small></div>
  <section data-thread-item><div aria-current="page" class="selected">Cache previews<small>Studio · now</small></div></section>
  <div>Export as PDF<small>Studio · 8m</small></div><div>Fix keyboard nav<small>Notes · 1h</small></div></aside>
  <main data-workspace-area="conversation"><header data-chat-header>Cache previews</header>
  <article><div data-user-message-bubble class="prompt">Keep previews for five minutes.</div>
  Previews now expire after five minutes.
  <pre><em>const</em> ttl = <b>5 * 60</b>
cache.set(key, image, ttl)</pre>
  <div class="ok">✓ &nbsp;8 tests passed</div>
  <footer data-slot="composer-host">Ask a follow-up…<div>＋ &nbsp; Codex ⌄ <strong>↑</strong></div></footer>
  </article></main></html>`
}
function openInstall(one) {
  selection = one ? [one] : themes
  $('#title').textContent = one ? 'Install ' + one.name : 'Install all ' + themes.length + ' themes'
  $('.download').href = one ? url(one.id) : 't3code-themes.zip'
  $('.download').textContent = one ? 'Download ' + one.name + ' JSON ↓' : 'Download ZIP ↓'
  $('#how').textContent = (one ? '' : 'Unzip the download. ') +
    'In Settings → Appearance, open Add a theme and drop ' + (one ? 'the JSON file or paste the copied JSON.' : 'all the JSON files together.')
  $('#paste').hidden = !one
  $('#paste').textContent = 'Copy JSON'
  $('#cmd').textContent = command(one)
  $('#copy').textContent = 'Copy command'
  $('#direct').hidden = !window.showDirectoryPicker
  $('#choose').textContent = folder ? 'Install in selected folder' : 'Choose T3 folder and install'
  $('#result').textContent = ''
  $('details').open = false
  $('dialog').showModal()
}
$('#choose').onclick = async () => {
  const button = $('#choose'), status = $('#result')
  button.disabled = true
  const batch = selection
  try {
    const dir = folder || await window.showDirectoryPicker({mode:'readwrite',id:'t3themes'})
    await install(dir, batch, (added,skipped) => {
      status.textContent = added+' installed · '+skipped+' already present. '
    })
    folder = dir
    status.textContent += 'Choose a theme in Settings → Appearance.'
  } catch (e) {
    folder = undefined
    status.textContent += e.name === 'AbortError' ? 'Selection canceled.' : e.message + ' Try importing below.'
  } finally { button.disabled = false }
}
$('#paste').onclick = async () => {
  try {
    await navigator.clipboard.writeText(selection[0].raw)
    $('#paste').textContent = 'Copied'
  } catch { $('#paste').textContent = 'Clipboard unavailable' }
}
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#cmd').textContent)
    $('#copy').textContent = 'Copied'
  } catch { $('#copy').textContent = 'Select and copy the command above' }
}
try {
  const catalog = JSON.parse(await load('catalog.json'))
  themes = await Promise.all(catalog.map(async (meta,i) => {
    const raw = await load(url(meta.id))
    const data = JSON.parse(raw)
    if (data.id !== meta.id || !/^[a-z0-9-]+$/.test(data.id)) throw Error('Invalid theme ID')
    return {modes:[],...meta,...data,raw,group:i<10?'Dotfyle top 10':meta.source?'More from Neovim':'Originals'}
  }))
  current = themes.find(t=>t.id===location.hash.slice(1)) || themes[0]
  $('#search').oninput = list
  for (const m of ['light','dark']) $('#'+m).onclick = () => {mode=m; show()}
  $('#one').onclick = () => openInstall(current)
  $('#all').disabled = false
  $('#all').onclick = () => openInstall()
  show()
} catch (error) {
  $('#list').textContent = error.message + '. Reload or download from GitHub.'
  throw error
}
