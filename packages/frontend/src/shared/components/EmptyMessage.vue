<script setup lang="ts">
const {
  fill = true,
  compact = false,
  icon = undefined,
} = defineProps<{
  fill?: boolean;
  compact?: boolean;
  icon?: string;
}>();
</script>

<template>
  <div
    :class="[
      'flex flex-col items-center justify-center gap-3 text-caption text-fg-muted text-center',
      compact ? 'py-6' : fill ? 'flex-1 min-h-0' : 'h-full',
    ]"
  >
    <i
      v-if="icon !== undefined"
      :class="[icon, compact ? 'text-title' : 'text-3xl', 'text-fg-muted']"
    />
    <slot />
  </div>
</template>
