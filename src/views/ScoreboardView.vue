<script setup lang="ts">
import { computed, nextTick, ref, type ComponentPublicInstance } from 'vue'
import { useRouter } from 'vue-router'
import { loadPlayerNames } from '../storage/playerNames'
import { clearPlayerScores, loadPlayerScores, savePlayerScores } from '../storage/scoreboardState'

type PlayerColor = 'coral' | 'teal' | 'violet' | 'amber'
type Player = {
  id: string
  name: string
  color: PlayerColor
  scores: number[]
}

const router = useRouter()
// Die Farben werden zyklisch vergeben, falls mehr als vier Personen mitspielen.
const playerColors: PlayerColor[] = ['coral', 'teal', 'violet', 'amber']
const confettiColors = ['#ef5c70', '#22b7a7', '#925de0', '#f7ae24', '#f07b35', '#55a7e8']
const confettiPieces = Array.from({ length: 34 }, (_, index) => ({
  color: confettiColors[index % confettiColors.length],
  left: `${(index * 37) % 101}%`,
  delay: `${(index % 8) * 55}ms`,
  duration: `${1900 + (index % 5) * 130}ms`,
  rotation: `${(index * 79) % 720 - 360}deg`,
}))
const names = loadPlayerNames()
// Spieler und Punktelisten werden beim Öffnen mit dem gespeicherten Browserstand aufgebaut.
const savedScores = loadPlayerScores(names)
const players = ref<Player[]>(names.map((name, index) => ({
  id: `player-${index + 1}`,
  name,
  color: playerColors[index % playerColors.length],
  scores: savedScores[index],
})))
// Referenzen auf die einzelnen Scrollbereiche erlauben es, nach neuen Punkten
// nur die betroffene Spielerliste ans Ende zu bewegen.
const scoreLists = new Map<string, HTMLUListElement>()
const pageDescription = `CardGame Scoreboard. Mitspielende: ${players.value.map(({ name }) => name).join(', ')}.`
const scoreDialog = ref<HTMLDialogElement | null>(null)
const resetDialog = ref<HTMLDialogElement | null>(null)
const winnerDialog = ref<HTMLDialogElement | null>(null)
const activePlayerId = ref<string | null>(null)
// null bedeutet: neuen Punkt anlegen; andernfalls wird der entsprechende Eintrag bearbeitet.
const activeScoreIndex = ref<number | null>(null)
const scoreDraft = ref('')
const dialogError = ref('')
const resetError = ref('')
const activePlayer = computed(() => players.value.find(({ id }) => id === activePlayerId.value) ?? null)
const scoreDialogTitle = computed(() => {
  if (!activePlayer.value) return 'Punkte eintragen'
  return activeScoreIndex.value === null
    ? `Punkte für ${activePlayer.value.name}`
    : `Punkt von ${activePlayer.value.name} ändern`
})
const hasPositiveScore = computed(() => players.value.some((player) => total(player) > 0))
const leadingScore = computed(() => Math.max(...players.value.map(total)))
const winningPlayers = computed(() => {
  if (leadingScore.value <= 200) return []
  return players.value.filter((player) => total(player) === leadingScore.value)
})

function total(player: Player) {
  return player.scores.reduce((sum, score) => sum + score, 0)
}

function setScoreListRef(playerId: string, element: Element | ComponentPublicInstance | null) {
  if (element instanceof HTMLUListElement) {
    scoreLists.set(playerId, element)
  } else {
    scoreLists.delete(playerId)
  }
}

async function showWinnerCelebration() {
  if (winningPlayers.value.length === 0 || winnerDialog.value?.open) return
  await nextTick()
  winnerDialog.value?.showModal()
}

function closeWinnerCelebration() {
  winnerDialog.value?.close()
}

async function openScoreDialog(player: Player, scoreIndex: number | null = null) {
  // Beim Bearbeiten wird der vorhandene Wert vor dem Öffnen ins Formular gesetzt.
  activePlayerId.value = player.id
  activeScoreIndex.value = scoreIndex
  scoreDraft.value = scoreIndex === null ? '' : String(player.scores[scoreIndex])
  dialogError.value = ''
  await nextTick()
  scoreDialog.value?.showModal()
}

function closeScoreDialog() {
  if (scoreDialog.value?.open) {
    scoreDialog.value.close()
  } else {
    resetScoreDialogState()
  }
}

function resetScoreDialogState() {
  activePlayerId.value = null
  activeScoreIndex.value = null
  scoreDraft.value = ''
  dialogError.value = ''
}

async function saveScore() {
  // Nur ganze Zahlen sind als Punktewerte erlaubt.
  const player = activePlayer.value
  const score = Number(scoreDraft.value)
  const scoreIndex = activeScoreIndex.value

  if (!player || scoreDraft.value === '' || !Number.isFinite(score) || !Number.isInteger(score)) {
    dialogError.value = 'Bitte gib eine ganze Zahl ein.'
    return
  }

  const previousScore = scoreIndex === null ? undefined : player.scores[scoreIndex]
  if (scoreIndex === null) {
    player.scores.push(score)
  } else if (previousScore !== undefined) {
    player.scores[scoreIndex] = score
  } else {
    dialogError.value = 'Dieser Punkt konnte nicht gefunden werden.'
    return
  }

  const currentScores = players.value.map(({ scores }) => scores)
  // Bei Speicherfehlern wird auch der sichtbare Wert auf den vorherigen Stand zurückgesetzt.
  if (!savePlayerScores(names, currentScores)) {
    if (scoreIndex === null) {
      player.scores.pop()
    } else if (previousScore !== undefined) {
      player.scores[scoreIndex] = previousScore
    }
    dialogError.value = 'Der Punktestand konnte nicht im Browser gespeichert werden.'
    return
  }

  scoreDialog.value?.close()
  if (scoreIndex === null) {
    // Nach dem Rendern steht der neue Eintrag im DOM und kann sichtbar gemacht werden.
    await nextTick()
    const scoreList = scoreLists.get(player.id)
    if (scoreList) {
      scoreList.scrollTop = scoreList.scrollHeight
    }
  }
}

async function openResetDialog() {
  resetError.value = ''
  await nextTick()
  resetDialog.value?.showModal()
}

function closeResetDialog() {
  if (resetDialog.value?.open) {
    resetDialog.value.close()
  } else {
    resetError.value = ''
  }
}

function clearScoresForSamePlayers() {
  // Die Namen bleiben erhalten; nur die Punktelisten und Summen werden geleert.
  if (!clearPlayerScores()) {
    resetError.value = 'Der Punktestand konnte nicht im Browser gelöscht werden.'
    return
  }

  players.value.forEach((player) => {
    player.scores = []
  })
  resetDialog.value?.close()
}

function adjustPlayers() {
  // Die Landingpage liest die vorhandenen Namen und erlaubt dort deren Anpassung.
  closeResetDialog()
  void router.push({ name: 'setup' })
}
</script>

<template>
  <main class="page-shell" :aria-label="pageDescription">
    <h1
      class="scoreboard-title"
      :class="{ 'scoreboard-title--winner': winningPlayers.length > 0 }"
      tabindex="0"
      @mouseenter="showWinnerCelebration"
      @click="showWinnerCelebration"
      @keydown.enter.prevent="showWinnerCelebration"
      @keydown.space.prevent="showWinnerCelebration"
    >
      <!-- Hauptüberschrift des Scoreboards und Einstieg in die Gewinner-Feier. -->
      CardGame Scoreboard
    </h1>

    <div class="table-scroll" role="region" aria-label="Scoreboard" tabindex="0">
      <table class="scoreboard" :style="{ '--player-count': players.length }">
        <thead>
          <tr>
            <th
              v-for="player in players"
              :key="player.id"
              scope="col"
              class="player-heading"
              :class="`player-heading--${player.color}`"
            >
              <span v-if="hasPositiveScore && total(player) === leadingScore" class="crown" aria-label="Führt">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m3 8 4.3 3.2L12 4l4.7 7.2L21 8l-1.6 10H4.6L3 8Zm2.2 12h13.6" />
                </svg>
              </span>
              {{ player.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td v-for="player in players" :key="player.id">
              <div class="score-cell">
                <ul
                  :ref="(element) => setScoreListRef(player.id, element)"
                  class="score-list"
                  :aria-label="`Punkte von ${player.name}`"
                >
                  <li v-for="(score, index) in player.scores" :key="`${player.id}-${index}`">
                    <button
                      class="score-chip"
                      type="button"
                      :class="`score-chip--${player.color}`"
                      :aria-label="`${score} Punkte von ${player.name} ändern`"
                      title="Punktwert ändern"
                      @click="openScoreDialog(player, index)"
                    >
                      {{ score }}
                    </button>
                  </li>
                </ul>
                <button
                  class="add-score"
                  type="button"
                  :aria-label="`Punkt für ${player.name} hinzufügen`"
                  title="Punkt hinzufügen"
                  @click="openScoreDialog(player)"
                >
                  +
                </button>
              </div>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td
              v-for="player in players"
              :key="player.id"
              class="player-total"
              :class="`player-total--${player.color}`"
              :aria-label="`Gesamtpunktzahl ${player.name}: ${total(player)}`"
            >
              {{ total(player) }}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="actions">
      <button class="reset-button" type="button" @click="openResetDialog">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 10a8 8 0 1 1 .8 5.2M4 4v6h6" />
        </svg>
        Spiel zurücksetzen
      </button>
    </div>

    <dialog
      ref="scoreDialog"
      class="score-dialog"
      aria-labelledby="score-dialog-title"
      @close="resetScoreDialogState"
      @cancel.prevent="closeScoreDialog"
    >
      <form class="score-dialog-form" @submit.prevent="saveScore">
        <h2 id="score-dialog-title">{{ scoreDialogTitle }}</h2>
        <label for="score-value">Punktewert</label>
        <input
          id="score-value"
          v-model="scoreDraft"
          type="number"
          step="1"
          inputmode="numeric"
          placeholder="z. B. 10"
          required
          autofocus
        />
        <p v-if="dialogError" class="form-error" role="alert">{{ dialogError }}</p>
        <div class="score-dialog-actions">
          <button class="dialog-cancel-button" type="button" @click="closeScoreDialog">Abbrechen</button>
          <button class="dialog-save-button" type="submit">
            {{ activeScoreIndex === null ? 'Eintragen' : 'Änderung speichern' }}
          </button>
        </div>
      </form>
    </dialog>

    <dialog
      ref="resetDialog"
      class="score-dialog reset-dialog"
      aria-labelledby="reset-dialog-title"
      @close="resetError = ''"
      @cancel.prevent="closeResetDialog"
    >
      <div class="score-dialog-form">
        <h2 id="reset-dialog-title">Wie möchtest du weiterspielen?</h2>
        <div class="reset-choices">
          <button class="reset-choice" type="button" @click="clearScoresForSamePlayers">
            <strong>Mit denselben Personen weiterspielen</strong>
            <span>Nur die Punktelisten leeren und mit diesen Namen neu starten.</span>
          </button>
          <button class="reset-choice" type="button" @click="adjustPlayers">
            <strong>Mitspielende anpassen</strong>
            <span>Zur Namenliste wechseln. Namen und Punktestand bleiben bis zum Start eines neuen Spiels gespeichert.</span>
          </button>
        </div>
        <p v-if="resetError" class="form-error" role="alert">{{ resetError }}</p>
        <div class="score-dialog-actions">
          <button class="dialog-cancel-button" type="button" @click="closeResetDialog">Abbrechen</button>
        </div>
      </div>
    </dialog>

    <dialog
      ref="winnerDialog"
      class="score-dialog winner-dialog"
      aria-labelledby="winner-dialog-title"
      @cancel.prevent="closeWinnerCelebration"
    >
      <div class="confetti" aria-hidden="true">
        <span
          v-for="(piece, index) in confettiPieces"
          :key="index"
          class="confetti-piece"
          :style="{
            left: piece.left,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            '--confetti-rotation': piece.rotation,
          }"
        />
      </div>
      <div class="score-dialog-form winner-dialog-content">
        <h2 id="winner-dialog-title">Herzlichen Glückwunsch {{ winningPlayers.map(({ name }) => name).join(' und ') }}!</h2>
        <p v-if="winningPlayers.length === 1">
          Du hast allen Gemeinheiten getrotzt und dich zum/zur Sieger*in gekrönt!
        </p>
        <p v-else>
          Ihr habt allen Gemeinheiten getrotzt und euch zu Sieger*innen gekrönt!
        </p>
        <div class="score-dialog-actions">
          <button class="dialog-save-button" type="button" @click="closeWinnerCelebration">Weiter spielen</button>
        </div>
      </div>
    </dialog>
  </main>
</template>
