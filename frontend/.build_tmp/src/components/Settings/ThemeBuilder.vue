<template>
  <div class="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-ink-gray-8 mb-1">Theme name</label>
        <input
          v-model="form.label"
          type="text"
          placeholder="e.g. Corporate Blue"
          class="w-full border border-outline-gray-2 rounded-md px-3 py-2 text-sm bg-surface-gray-2 text-ink-gray-8 focus:outline-none focus:ring-2 focus:ring-outline-gray-3"
        />
      </div>
      <div class="flex items-end gap-6 pb-2">
        <label class="flex items-center gap-2 text-sm cursor-pointer text-ink-gray-7">
          <input type="checkbox" v-model="form.is_published" class="rounded" />
          Published
        </label>
        <label class="flex items-center gap-2 text-sm cursor-pointer text-ink-gray-7">
          <input type="checkbox" v-model="form.is_default" class="rounded" />
          Org default
        </label>
      </div>
    </div>

    <div class="flex flex-wrap gap-1 border-b border-outline-gray-1 pb-2">
      <button
        v-for="group in THEME_FIELD_GROUPS"
        :key="group.id"
        type="button"
        class="px-3 py-1.5 text-xs rounded-md transition-colors"
        :class="
          activeGroup === group.id
            ? 'bg-surface-gray-3 text-ink-gray-9 font-medium'
            : 'text-ink-gray-6 hover:bg-surface-gray-2'
        "
        @click="activeGroup = group.id"
      >
        {{ group.label }}
      </button>
    </div>

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
      <div v-for="(label, key) in activeFields" :key="key">
        <label class="block text-xs text-ink-gray-6 mb-1">{{ label }}</label>
        <div v-if="key === 'font_family'" class="mt-1">
          <input
            v-model="form[key]"
            type="text"
            placeholder="e.g. Inter"
            class="w-full text-sm border border-outline-gray-2 rounded-md px-2 py-1.5 bg-surface-gray-2 text-ink-gray-8"
          />
        </div>
        <div v-else class="flex items-center gap-2">
          <input
            type="color"
            v-model="form[key]"
            class="h-8 w-10 rounded border border-outline-gray-2 cursor-pointer p-0.5 bg-surface-white"
          />
          <input
            type="text"
            v-model="form[key]"
            maxlength="7"
            class="w-20 text-xs font-mono border border-outline-gray-2 rounded px-2 py-1.5 uppercase bg-surface-gray-2 text-ink-gray-8"
          />
        </div>
      </div>
    </div>

    <!-- Live preview -->
    <div class="rounded-lg border border-outline-gray-2 overflow-hidden text-xs h-36 flex">
      <div
        class="w-24 flex flex-col gap-1 p-2 shrink-0 border-r transition-all duration-300"
        :style="{
          background: form.sidebar_bg || '#f9fafb',
          borderColor: form.sidebar_border || '#e5e7eb',
        }"
      >
        <span class="font-semibold text-[10px]" :style="{ color: form.sidebar_text || '#4b5563' }">CRM</span>
        <span
          class="text-[10px] px-1 py-0.5 rounded"
          :style="{
            background: form.sidebar_active_bg || '#fff',
            color: form.sidebar_link_text || '#1f2937',
          }"
        >Leads</span>
        <span class="text-[10px] px-1" :style="{ color: form.sidebar_link_text || '#1f2937' }">Deals</span>
        <span
          class="text-[10px] px-1 py-0.5 rounded opacity-80"
          :style="{
            background: form.sidebar_hover_bg || '#f3f4f6',
            color: form.sidebar_link_text || '#1f2937',
          }"
        >Contacts</span>
      </div>
      <div class="flex flex-col flex-1">
        <div
          class="h-7 flex items-center px-3 border-b shrink-0"
          :style="{
            background: form.topbar_bg || '#fff',
            borderColor: form.navbar_border || '#e5e7eb',
          }"
        >
          <span class="text-[10px]" :style="{ color: form.text_secondary || '#4b5563' }">Search...</span>
        </div>
        <div class="flex-1 p-3" :style="{ background: form.content_bg || '#fff' }">
          <p class="text-[10px] mb-1" :style="{ color: form.label_text || '#374151' }">Field label</p>
          <div class="flex items-center gap-2">
            <input
              readonly
              value="Sample input"
              class="text-[10px] px-2 py-1 rounded w-24 focus:outline-none"
              :style="{
                background: form.input_bg || '#f9fafb',
                border: `1px solid ${form.input_border || '#e5e7eb'}`,
                color: form.input_text || '#1f2937',
              }"
            />
            <button
              class="text-[10px] px-2 py-1 rounded text-white"
              :style="{ background: form.primary_color || '#3b82f6' }"
            >
              Save
            </button>
          </div>
          <div
            class="mt-2 p-2 rounded border text-[10px]"
            :style="{
              background: form.card_bg || '#fff',
              borderColor: form.border_color || '#e5e7eb',
              color: form.text_primary || '#111827',
            }"
          >
            Card content
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-end gap-3 pt-2 border-t border-outline-gray-1 sticky bottom-0 bg-surface-white">
      <button
        class="px-4 py-2 text-sm border border-outline-gray-2 rounded-md hover:bg-surface-gray-2 text-ink-gray-8"
        @click="$emit('cancel')"
      >
        Cancel
      </button>
      <button
        class="px-4 py-2 text-sm text-white rounded-md hover:opacity-90 disabled:opacity-50"
        :style="{ background: form.primary_color || '#3b82f6' }"
        :disabled="!form.label || saving"
        @click="save"
      >
        {{ saving ? 'Saving...' : 'Save theme' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref, computed } from 'vue'
import { toast } from 'frappe-ui'
import { saveTheme } from '../../utils/theme'
import { THEME_FIELD_GROUPS, THEME_DEFAULTS } from '../../utils/themeConfig'

const props = defineProps({ initial: { type: Object, default: null } })
const emit = defineEmits(['saved', 'cancel'])

const saving = ref(false)
const activeGroup = ref('sidebar')

const activeFields = computed(
  () => THEME_FIELD_GROUPS.find((g) => g.id === activeGroup.value)?.fields ?? {},
)

const form = reactive({ ...THEME_DEFAULTS })

watch(
  () => props.initial,
  (val) => {
    Object.assign(form, { ...THEME_DEFAULTS, ...(val || {}) })
  },
  { immediate: true },
)

async function save() {
  saving.value = true
  try {
    await saveTheme({ ...form })
    toast.success('Theme saved')
    emit('saved')
  } catch (error) {
    toast.error(error.message || 'Failed to save theme')
  } finally {
    saving.value = false
  }
}
</script>
