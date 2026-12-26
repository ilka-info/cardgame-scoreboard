const SCOREBOARD_STATE_KEY = 'cardgame-scoreboard-state'
// Der alte Schlüssel wird nur für die Migration eines vorhandenen Spielstands benötigt.
const LEGACY_SCOREBOARD_STATE_KEY = 'flip7-scoreboard-state'

// Namen und Punktelisten werden gemeinsam gespeichert, damit Werte nicht bei anderen Namen erscheinen.
type StoredScoreboard = {
  names: string[]
  scores: number[][]
}

// Gibt leere Listen zurück, wenn kein gültiger Stand zu diesen Namen gespeichert ist.
export function loadPlayerScores(names: string[]): number[][] {
  try {
    const currentState = window.localStorage.getItem(SCOREBOARD_STATE_KEY)
    const legacyState = !currentState ? window.localStorage.getItem(LEGACY_SCOREBOARD_STATE_KEY) : null
    const stored: unknown = JSON.parse(currentState ?? legacyState ?? 'null')
    if (legacyState) {
      window.localStorage.setItem(SCOREBOARD_STATE_KEY, legacyState)
      window.localStorage.removeItem(LEGACY_SCOREBOARD_STATE_KEY)
    }
    if (!stored || typeof stored !== 'object' || !('names' in stored) || !('scores' in stored)) {
      return names.map(() => [])
    }

    const state = stored as StoredScoreboard
    const namesMatch =
      Array.isArray(state.names) &&
      state.names.length === names.length &&
      state.names.every((name, index) => name === names[index])

    if (!namesMatch || !Array.isArray(state.scores) || state.scores.length !== names.length) {
      return names.map(() => [])
    }

    return state.scores.map((scores) =>
      Array.isArray(scores) ? scores.filter((score): score is number => typeof score === 'number' && Number.isFinite(score)) : [],
    )
  } catch {
    return names.map(() => [])
  }
}

// Schreibt den aktuellen Punktestand kompakt als JSON in den Browser.
export function savePlayerScores(names: string[], scores: number[][]): boolean {
  try {
    window.localStorage.setItem(SCOREBOARD_STATE_KEY, JSON.stringify({ names, scores }))
    return true
  } catch {
    return false
  }
}

// Entfernt nur den Punktestand; die separat gespeicherten Spielernamen bleiben erhalten.
export function clearPlayerScores(): boolean {
  try {
    window.localStorage.removeItem(SCOREBOARD_STATE_KEY)
    return true
  } catch {
    return false
  }
}
