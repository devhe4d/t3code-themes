export function command(theme) {
  const file = theme ? ' ' + theme.id + '.json' : ''
  return `(set -e; tmp=$(mktemp); trap 'rm -f "$tmp"' EXIT; curl -fsSL https://devhe4d.github.io/t3code-themes/t3code-themes.zip -o "$tmp"; mkdir -p "$HOME/.t3/userdata/themes"; unzip -n "$tmp"${file} -d "$HOME/.t3/userdata/themes")`
}

export async function install(folder, themes, progress) {
  if (folder.name === 'userdata') {
    folder = await folder.getDirectoryHandle('themes', { create: true })
  }
  if (folder.name !== 'themes') throw Error('Select the T3 Code themes or userdata folder.')
  let added = 0, skipped = 0
  for (const { id, raw } of themes) {
    const name = id + '.json'
    try {
      await folder.getFileHandle(name)
      skipped++
    } catch (error) {
      if (error.name !== 'NotFoundError') throw error
      const handle = await folder.getFileHandle(name, { create: true })
      const stream = await handle.createWritable()
      await stream.write(raw)
      await stream.close()
      if (await (await handle.getFile()).text() !== raw) throw Error('Could not verify ' + name)
      added++
    }
    progress(added, skipped)
  }
}
