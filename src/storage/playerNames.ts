const PLAYER_NAMES_KEY = 'flip7-player-names'

export function savePlayerNames(names: string[]): boolean {
  const cleanedNames = names.map((name) => name.trim()).filter(Boolean)

  try {
    window.localStorage.setItem(PLAYER_NAMES_KEY, JSON.stringify(cleanedNames))
    return true
  } catch {
    return false
  }
}

export function loadPlayerNames(): string[] {
  try {
    const storedNames: unknown = JSON.parse(window.localStorage.getItem(PLAYER_NAMES_KEY) ?? 'null')
    if (!Array.isArray(storedNames)) return []

    return storedNames
      .filter((name): name is string => typeof name === 'string')
      .map((name) => name.trim())
      .filter(Boolean)
  } catch {
    return []
  }
}
