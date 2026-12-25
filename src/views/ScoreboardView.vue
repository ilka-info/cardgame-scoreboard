<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { loadPlayerNames } from '../storage/playerNames'
import { loadPlayerScores, savePlayerScores } from '../storage/scoreboardState'

type PlayerColor = 'coral' | 'teal' | 'violet' | 'amber'
type Player = {
  id: string
  name: string
  color: PlayerColor
  scores: number[]
}

const playerColors: PlayerColor[] = ['coral', 'teal', 'violet', 'amber']
const names = loadPlayerNames()
const savedScores = loadPlayerScores(names)
const players = ref<Player[]>(names.map((name, index) => ({
  id: `player-${index + 1}`,
  name,
  color: playerColors[index % playerColors.length],
  scores: savedScores[index],
})))
const pageDescription = `Flip7 Scoreboard. Mitspielende: ${players.value.map(({ name }) => name).join(', ')}.`
const scoreDialog = ref<HTMLDialogElement | null>(null)
const activePlayerId = ref<string | null>(null)
const scoreDraft = ref('')
const dialogError = ref('')
const activePlayer = computed(() => players.value.find(({ id }) => id === activePlayerId.value) ?? null)
const hasPositiveScore = computed(() => players.value.some((player) => total(player) > 0))
const leadingScore = computed(() => Math.max(...players.value.map(total)))

function total(player: Player) {
  return player.scores.reduce((sum, score) => sum + score, 0)
}

async function openAddScore(player: Player) {
  activePlayerId.value = player.id
  scoreDraft.value = ''
  dialogError.value = ''
  await nextTick()
  scoreDialog.value?.showModal()
}

function closeScoreDialog() {
  if (scoreDialog.value?.open) {
    scoreDialog.value.close()
  } else {
    activePlayerId.value = null
  }
}

function resetDialogState() {
  activePlayerId.value = null
  scoreDraft.value = ''
  dialogError.value = ''
}

function addScore() {
  const player = activePlayer.value
  const score = Number(scoreDraft.value)

  if (!player || scoreDraft.value === '' || !Number.isFinite(score) || !Number.isInteger(score)) {
    dialogError.value = 'Bitte gib eine ganze Zahl ein.'
    return
  }

  player.scores.push(score)
  const currentScores = players.value.map(({ scores }) => scores)
  if (!savePlayerScores(names, currentScores)) {
    player.scores.pop()
    dialogError.value = 'Der Punktestand konnte nicht im Browser gespeichert werden.'
    return
  }

  scoreDialog.value?.close()
}
</script>

<template>
  <main class="page-shell" :aria-label="pageDescription">
    <h1>Flip7 Scoreboard</h1>

    <div class="table-scroll" role="region" aria-label="Scoreboard" tabindex="0">
      <table class="scoreboard">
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
                <ul class="score-list" :aria-label="`Punkte von ${player.name}`">
                  <li
                    v-for="(score, index) in player.scores"
                    :key="`${player.id}-${index}`"
                    class="score-chip"
                    :class="`score-chip--${player.color}`"
                  >
                    {{ score }}
                  </li>
                </ul>
                <button
                  class="add-score"
                  type="button"
                  :aria-label="`Punkt für ${player.name} hinzufügen`"
                  title="Punkt hinzufügen"
                  @click="openAddScore(player)"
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
      <button class="reset-button" type="button" disabled title="Kommt in einem späteren Schritt">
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
      @close="resetDialogState"
      @cancel.prevent="closeScoreDialog"
    >
      <form class="score-dialog-form" @submit.prevent="addScore">
        <h2 id="score-dialog-title">Punkte für {{ activePlayer?.name }}</h2>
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
          <button class="dialog-save-button" type="submit">Eintragen</button>
        </div>
      </form>
    </dialog>
  </main>
</template>
