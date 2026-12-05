<script setup lang="ts">
import ProgressBar from "primevue/progressbar";

defineOptions({ name: "SessionProgressBar" });

const { progress } = defineProps<{ progress: number }>();
</script>

<template>
  <ProgressBar
    :value="progress"
    :show-value="false"
    :pt="{
      root: {
        class:
          'h-1.5 rounded-full overflow-hidden relative bg-fill-neutral-subtle',
      },
      value: {
        class:
          'absolute top-0 left-0 h-full bg-fill-secondary rounded-full transition-all duration-300 ease-out',
      },
    }"
  />
</template>
