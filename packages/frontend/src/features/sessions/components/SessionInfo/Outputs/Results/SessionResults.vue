<script setup lang="ts">
import { useResults } from "./useResults";

import EmptyMessage from "@/shared/components/EmptyMessage.vue";

defineOptions({ name: "SessionResults" });

const {
  selectedFindingKey,
  findings,
  findingCount,
  canLoadMore,
  getFindingKey,
  copy,
  download,
  openFinding,
  loadMore,
} = useResults();
</script>

<template>
  <div class="flex flex-col gap-2 flex-1 min-h-0">
    <div class="flex items-center justify-between gap-3 shrink-0">
      <h4 class="text-caption font-medium text-fg-subtle">
        Results
        <span class="text-fg-muted">({{ findingCount }})</span>
      </h4>
      <div class="flex items-center gap-3 shrink-0">
        <button
          type="button"
          class="text-caption text-fg-muted transition-colors hover:text-fg-strong disabled:opacity-40 disabled:pointer-events-none"
          :disabled="findingCount === 0"
          @click="copy"
        >
          Copy
        </button>
        <button
          type="button"
          class="text-caption text-fg-muted transition-colors hover:text-fg-strong disabled:opacity-40 disabled:pointer-events-none"
          :disabled="findingCount === 0"
          @click="download"
        >
          Download
        </button>
      </div>
    </div>
    <div
      class="flex flex-col flex-1 min-h-0 rounded bg-surface-page px-1 py-2 overflow-auto font-mono text-caption text-fg-default border border-line-subtle select-text"
    >
      <EmptyMessage v-if="findings.length === 0" icon="fas fa-search">
        No parameters discovered yet.
      </EmptyMessage>
      <div v-else class="flex flex-col gap-1">
        <button
          v-for="finding in findings"
          :key="getFindingKey(finding)"
          type="button"
          class="w-full rounded px-2 py-1 text-left transition-colors hover:bg-surface-raised focus-visible:outline focus-visible:outline-1 focus-visible:outline-line-focus"
          :class="
            selectedFindingKey === getFindingKey(finding)
              ? 'bg-surface-selected text-fg-strong'
              : 'text-fg-default'
          "
          @click="openFinding(finding)"
        >
          <span class="whitespace-pre-wrap break-words">
            {{ finding.parameter.name }}
          </span>
        </button>
      </div>
      <button
        v-if="canLoadMore"
        type="button"
        class="w-full rounded px-2 py-1 text-center text-caption text-fg-secondary hover:text-fg-secondary-strong"
        @click="loadMore"
      >
        Load more findings
      </button>
    </div>
  </div>
</template>
