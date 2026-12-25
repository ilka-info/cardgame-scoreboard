<script setup lang="ts">
type Player = {
  id: string
  name: string
  color: 'coral' | 'teal' | 'violet' | 'amber'
  scores: number[]
}

const players: Player[] = [
  { id: 'lena', name: 'Lena', color: 'coral', scores: [10, 5, 4, 0] },
  { id: 'mia', name: 'Mia', color: 'teal', scores: [8, 9] },
  { id: 'tom', name: 'Tom', color: 'violet', scores: [7, 3, 6] },
  { id: 'ben', name: 'Ben', color: 'amber', scores: [9, 2, 1, 4, 2] },
]

function total(player: Player) {
  return player.scores.reduce((sum, score) => sum + score, 0)
}

const leadingScore = Math.max(...players.map(total))
</script>

<template>
  <main class="page-shell">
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
              <span v-if="total(player) === leadingScore" class="crown" aria-label="Führt">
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
                  disabled
                  :aria-label="`Punkt für ${player.name} hinzufügen (kommt im nächsten Schritt)`"
                  title="Kommt im nächsten Schritt"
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
  </main>
</template>
