<template>
  <div class="px-3 py-2">
    <p class="text-xs font-medium text-ink-gray-5 uppercase tracking-wider mb-2">
      {{ __('Color theme') }}
    </p>
    <div v-if="loading" class="text-xs text-ink-gray-5 py-1">
      {{ __('Loading themes...') }}
    </div>
    <div v-else-if="!themes.length" class="text-xs text-ink-gray-5 py-1">
      {{ __('No themes available') }}
    </div>
    <div v-else class="flex flex-wrap gap-2">
      <button
        v-for="t in themes"
        :key="t.name"
        :title="t.label"
        class="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none"
        :class="
          t.name === active
            ? 'border-ink-gray-8 scale-110'
            : 'border-transparent'
        "
        :style="{ background: t.primary_color || '#5e72e4' }"
        @click="pick(t)"
      />
    </div>
    <p v-if="activeLabel" class="text-xs text-ink-gray-5 mt-1.5">
      {{ activeLabel }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getPublishedThemes, setUserTheme, applyTheme } from '@/utils/theme'

const themes = ref([])
const active = ref(null)
const loading = ref(true)

const activeLabel = computed(
  () => themes.value.find((t) => t.name === active.value)?.label ?? '',
)

onMounted(async () => {
  try {
    themes.value = await getPublishedThemes()
    const cached = localStorage.getItem('crmtheme_active')
    if (cached) {
      try {
        active.value = JSON.parse(cached).name
      } catch {}
    }
  } finally {
    loading.value = false
  }
})

async function pick(theme) {
  active.value = theme.name
  applyTheme(theme)
  await setUserTheme(theme.name)
}
</script>
