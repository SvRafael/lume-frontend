<script setup>
import { ref, onMounted } from 'vue'
import { Cookie } from 'lucide-vue-next'

const STORAGE_KEY = 'lume_cookie_consent'
const visible = ref(false)

onMounted(() => {
  const consent = localStorage.getItem(STORAGE_KEY)
  if (!consent) {
    visible.value = true
  }
})

const saveConsent = (status) => {
  localStorage.setItem(STORAGE_KEY, status)
  visible.value = false
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-4 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-4 opacity-0"
  >
    <div
      v-if="visible"
      role="dialog"
      aria-label="Aviso de cookies"
      class="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:p-5"
    >
      <div
        class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div class="flex items-start gap-3">
          <div
            class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"
          >
            <Cookie class="h-4 w-4" aria-hidden="true" />
          </div>
          <p class="text-xs leading-relaxed text-slate-600 sm:text-sm">
            Utilizamos cookies essenciais e de desempenho para melhorar sua experiência no
            <strong class="text-slate-900">Lume</strong>. Ao continuar, você concorda com a nossa
            <RouterLink
              to="/politica-de-cookies"
              class="font-semibold text-emerald-600 underline-offset-2 hover:underline"
            >
              Política de Cookies </RouterLink
            >.
          </p>
        </div>

        <div class="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          <button
            type="button"
            @click="saveConsent('essential')"
            class="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:flex-none sm:text-sm"
          >
            Apenas essenciais
          </button>
          <button
            type="button"
            @click="saveConsent('accepted')"
            class="flex-1 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:flex-none sm:text-sm"
          >
            Aceitar todos
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
