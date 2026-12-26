<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { clearPlayerScores } from '../storage/scoreboardState'
import { loadPlayerNames, savePlayerNames } from '../storage/playerNames'

type PlayerEntry = {
  id: number
  name: string
}

const router = useRouter()
// Ein Reset mit geänderten Mitspielenden landet hier mit den zuletzt gespeicherten Namen.
const savedNames = loadPlayerNames()
const initialNames = savedNames.length >= 2 ? savedNames : ['', '']
const players = ref<PlayerEntry[]>(initialNames.map((name, index) => ({ id: index + 1, name })))
let nextId = players.value.length + 1
const validNames = computed(() => players.value.map(({ name }) => name.trim()).filter(Boolean))
const canStart = computed(() => validNames.value.length >= 2)
const errorMessage = ref('')

function addPlayer() {
  // IDs bleiben stabil, auch wenn ein Feld entfernt und später ein neues ergänzt wird.
  players.value.push({ id: nextId, name: '' })
  nextId += 1
  errorMessage.value = ''
}

function removePlayer(id: number) {
  // Mindestens zwei Eingabefelder müssen für eine Runde vorhanden bleiben.
  if (players.value.length <= 2) return
  players.value = players.value.filter((player) => player.id !== id)
  errorMessage.value = ''
}

function startGame() {
  // Leere Eingaben werden entfernt; gestartet wird nur mit mindestens zwei Namen.
  const names = validNames.value
  if (names.length < 2) {
    errorMessage.value = 'Trage mindestens zwei Namen ein.'
    return
  }

  if (!savePlayerNames(names)) {
    errorMessage.value = 'Die Namen konnten in diesem Browser nicht gespeichert werden.'
    return
  }

  if (!clearPlayerScores()) {
    errorMessage.value = 'Der alte Spielstand konnte nicht zurückgesetzt werden.'
    return
  }

  router.push({ name: 'scoreboard' })
}
</script>

<template>
  <main class="page-shell setup-page">
    <h1>CardGame Scoreboard</h1>

    <div class="setup-content">
      <section class="setup-card" aria-labelledby="setup-title">
        <div class="setup-card-heading">
          <h2 id="setup-title">Wer spielt mit?</h2>
          <p>Tragt die Namen ein, dann kann es losgehen.</p>
        </div>

        <form class="setup-form" @submit.prevent="startGame">
          <div class="player-fields" aria-label="Mitspielende">
            <div v-for="(player, index) in players" :key="player.id" class="player-field">
              <label :for="`player-${player.id}`">Mitspieler {{ index + 1 }}</label>
              <div class="player-field-controls">
                <input
                  :id="`player-${player.id}`"
                  v-model="player.name"
                  type="text"
                  maxlength="28"
                  autocomplete="off"
                  :placeholder="`Name von Mitspieler ${index + 1}`"
                  @input="errorMessage = ''"
                />
                <button
                  class="remove-player-button"
                  type="button"
                  :disabled="players.length <= 2"
                  :aria-label="`Mitspieler ${index + 1} entfernen`"
                  title="Mitspieler entfernen"
                  @click="removePlayer(player.id)"
                >
                  ×
                </button>
              </div>
            </div>
          </div>

          <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>

          <button class="add-player-button" type="button" @click="addPlayer">
            <span aria-hidden="true">+</span>
            Mitspieler hinzufügen
          </button>

          <button class="start-game-button" type="submit" :disabled="!canStart">
            Scoreboard öffnen
          </button>
        </form>
      </section>
    </div>
  </main>
</template>
