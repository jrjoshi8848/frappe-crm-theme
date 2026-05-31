<template>
  <div class="p-6 max-w-4xl">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-lg font-semibold text-gray-900">Themes</h2>
        <p class="text-sm text-gray-500 mt-0.5">
          Create and manage colour themes. Publish them so users can pick one.
        </p>
      </div>
      <button
        class="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
        @click="openBuilder(null)"
      >
        + New theme
      </button>
    </div>

    <!-- Empty state -->
    <div v-if="!themes.length" class="text-center py-16 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
      <p class="text-sm">No themes yet. Create your first one.</p>
    </div>

    <!-- Theme cards -->
    <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="theme in themes"
        :key="theme.name"
        class="border rounded-lg p-4 hover:border-gray-400 transition-colors"
        :class="theme.is_default ? 'border-blue-400 bg-blue-50' : 'border-gray-200 bg-white'"
      >
        <!-- Swatches -->
        <div class="flex gap-1.5 mb-3">
          <span
            v-for="(color, key) in swatchColors(theme)"
            :key="key"
            :title="key"
            class="w-5 h-5 rounded-full border border-gray-200"
            :style="{ background: color }"
          />
        </div>

        <p class="font-medium text-gray-900 text-sm">{{ theme.label }}</p>
        <p class="text-xs text-gray-400 mt-0.5 mb-3">
          <span
            class="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium mr-1"
            :class="theme.is_published
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-500'"
          >
            {{ theme.is_published ? 'Published' : 'Draft' }}
          </span>
          <span v-if="theme.is_default" class="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium bg-blue-100 text-blue-700">
            Default
          </span>
        </p>

        <div class="flex gap-3 text-xs">
          <button class="text-blue-600 hover:underline" @click="openBuilder(theme)">Edit</button>
          <button
            class="text-gray-500 hover:underline"
            :disabled="theme.is_default"
            @click="makeDefault(theme.name)"
          >
            Set default
          </button>
          <button class="text-red-500 hover:underline" @click="remove(theme.name)">Delete</button>
        </div>
      </div>
    </div>

    <!-- Builder modal -->
    <div
      v-if="builderOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      @click.self="builderOpen = false"
    >
      <div class="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 p-6">
        <h3 class="text-base font-semibold text-gray-900 mb-4">
          {{ editingTheme ? 'Edit theme' : 'New theme' }}
        </h3>
        <ThemeBuilder
          :initial="editingTheme"
          @saved="onSaved"
          @cancel="builderOpen = false"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { toast } from 'frappe-ui'
import ThemeBuilder from './ThemeBuilder.vue'
import { getAllThemes, deleteTheme, setDefaultTheme } from '../../utils/theme'

const themes = ref([])
const builderOpen = ref(false)
const editingTheme = ref(null)

function swatchColors(theme) {
  return {
    primary:  theme.primary_color || '#5e72e4',
    sidebar:  theme.sidebar_bg    || '#1e293b',
    topbar:   theme.topbar_bg     || '#ffffff',
  }
}

async function load() {
  try {
    themes.value = await getAllThemes()
  } catch (error) {
    toast.error(error.message || 'Failed to load themes')
  }
}

onMounted(load)

function openBuilder(theme) {
  editingTheme.value = theme ? { ...theme } : null
  builderOpen.value = true
}

async function makeDefault(name) {
  try {
    await setDefaultTheme(name)
    await load()
    toast.success('Default theme updated')
  } catch (error) {
    toast.error(error.message || 'Failed to set default theme')
  }
}

async function remove(name) {
  if (!confirm(`Delete theme "${name}"?`)) return
  try {
    await deleteTheme(name)
    await load()
    toast.success('Theme deleted')
  } catch (error) {
    toast.error(error.message || 'Failed to delete theme')
  }
}

function onSaved() {
  builderOpen.value = false
  load()
}
</script>
