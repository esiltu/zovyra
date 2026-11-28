const files = import.meta.glob('/node_modules/country-flag-icons/3x2/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

const flags = new Map<string, string>()
for (const [path, url] of Object.entries(files)) {
  const code = path.split('/').pop()!.replace('.svg', '')
  flags.set(code, url)
}

export const flagUrl = (cca2: string) => flags.get(cca2.toUpperCase())
