<script setup lang="ts">
import Card from "primevue/card";
import Splitter from "primevue/splitter";
import SplitterPanel from "primevue/splitterpanel";
import { computed } from "vue";

import RequestsPanel from "./RequestsPanel/RequestsPanel.vue";
import SessionInfo from "./SessionInfo/SessionInfo.vue";
import SessionTabs from "./SessionTabs/SessionTabs.vue";

import { useSessionsStore } from "@/features/sessions/stores/sessions.store";
import EmptyMessage from "@/shared/components/EmptyMessage.vue";

defineOptions({ name: "Sessions" });

const sessionsStore = useSessionsStore();

const noProject = computed(() => sessionsStore.noProjectSelected);
const hasSessions = computed(() => sessionsStore.list.length > 0);
const hasActive = computed(() => sessionsStore.activeSession !== undefined);

const emptyCardPt = {
  body: { class: "flex-1 p-0 flex flex-col min-h-0" },
  content: { class: "flex-1 flex items-center justify-center" },
};
</script>

<template>
  <div class="h-full flex flex-col gap-1 min-h-0">
    <SessionTabs />

    <Card
      v-if="noProject"
      class="flex-1 min-h-0 flex flex-col"
      :pt="emptyCardPt"
    >
      <template #content>
        <div class="flex flex-col items-center gap-3 text-center px-6 py-12">
          <i class="fas fa-folder-open icon-message text-fg-muted" />
          <div>
            <h2 class="text-heading font-bold text-fg-strong">
              No project selected
            </h2>
            <p class="text-caption text-fg-muted mt-1">
              Open or create a project in Caido to use ParamFinder.
            </p>
          </div>
        </div>
      </template>
    </Card>

    <Card
      v-else-if="!hasSessions"
      class="flex-1 min-h-0 flex flex-col"
      :pt="emptyCardPt"
    >
      <template #content>
        <div class="flex flex-col items-center gap-3 text-center px-6 py-12">
          <i class="fas fa-search icon-message text-fg-muted" />
          <div>
            <h2 class="text-heading font-bold text-fg-strong">
              No ParamFinder sessions yet
            </h2>
            <p class="text-caption text-fg-muted mt-1">
              Right-click any HTTP request and run a
              <span class="text-fg-default font-medium">Param Finder</span>
              command, or open the command palette (Ctrl/Cmd+Shift+P).
            </p>
          </div>
        </div>
      </template>
    </Card>

    <Splitter
      v-else-if="hasActive"
      class="flex-1 min-h-0"
      :pt="{
        root: { class: 'min-h-0 overflow-hidden border-0 bg-transparent' },
      }"
    >
      <SplitterPanel
        :size="40"
        :min-size="20"
        :pt="{
          root: {
            class: 'min-h-0 overflow-hidden flex flex-col grow',
          },
        }"
      >
        <SessionInfo />
      </SplitterPanel>
      <SplitterPanel
        :size="60"
        :min-size="30"
        :pt="{
          root: {
            class: 'min-h-0 overflow-hidden flex flex-col grow',
          },
        }"
      >
        <RequestsPanel />
      </SplitterPanel>
    </Splitter>

    <Card v-else class="flex-1 min-h-0 flex flex-col" :pt="emptyCardPt">
      <template #content>
        <EmptyMessage :fill="false" icon="fas fa-arrow-up">
          Select a session above to view its details.
        </EmptyMessage>
      </template>
    </Card>
  </div>
</template>
