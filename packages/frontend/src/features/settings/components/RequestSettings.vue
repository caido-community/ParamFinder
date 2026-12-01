<script setup lang="ts">
import { MAX_TIMEOUT_MS } from "@paramfinder/engine";
import { storeToRefs } from "pinia";
import InputNumber from "primevue/inputnumber";
import type { SettingsChanges } from "shared";

import { useSettingsStore } from "@/features/settings/stores/store";
import { useActionResult } from "@/shared/composables/useActionResult";

const settingsStore = useSettingsStore();
const { showResult } = useActionResult();
const { data } = storeToRefs(settingsStore);

const updateSettings = async (updates: SettingsChanges) => {
  showResult(await settingsStore.update(updates), {
    errorPrefix: "Failed to update settings",
  });
};

const setField = <K extends keyof SettingsChanges>(
  field: K,
  value: SettingsChanges[K],
) => {
  return updateSettings({ [field]: value });
};

const maxTimeoutSeconds = Math.floor(MAX_TIMEOUT_MS / 1000);

const numberPt = {
  root: { class: "w-48" },
} as const;
</script>

<template>
  <div class="p-4 space-y-4">
    <div>
      <h3 class="text-body font-bold">Request Settings</h3>
      <p class="text-caption text-fg-muted">
        Tune request timing and learning behavior.
      </p>
    </div>

    <div v-if="data !== undefined" class="grid gap-x-8 gap-y-4 md:grid-cols-2">
      <div class="space-y-3">
        <div class="space-y-0">
          <label class="text-caption font-medium block"
            >Request delay (ms)</label
          >
          <p class="text-caption text-fg-muted mt-px">
            Pause between consecutive requests.
          </p>
        </div>
        <InputNumber
          :model-value="data.delay"
          :min="0"
          :pt="numberPt"
          @update:model-value="(value) => setField('delay', value ?? 0)"
        />
      </div>

      <div class="space-y-3">
        <div class="space-y-0">
          <label class="text-caption font-medium block">
            Request timeout (seconds)
          </label>
          <p class="text-caption text-fg-muted mt-px">
            Stop an individual request if it exceeds this duration.
          </p>
        </div>
        <InputNumber
          :model-value="data.requestTimeoutSeconds"
          :min="1"
          :max="maxTimeoutSeconds"
          :pt="numberPt"
          @update:model-value="
            (value) => setField('requestTimeoutSeconds', value ?? 1)
          "
        />
      </div>

      <div class="space-y-3">
        <div class="space-y-0">
          <label class="text-caption font-medium block">
            Scan timeout (seconds, optional)
          </label>
          <p class="text-caption text-fg-muted mt-px">
            Stop the complete learning and discovery run after this duration.
          </p>
        </div>
        <InputNumber
          :model-value="data.scanTimeoutSeconds"
          :min="1"
          :max="maxTimeoutSeconds"
          placeholder="No limit"
          :pt="numberPt"
          @update:model-value="
            (value) => setField('scanTimeoutSeconds', value ?? null)
          "
        />
      </div>

      <div class="space-y-3">
        <div class="space-y-0">
          <label class="text-caption font-medium block"
            >Learn requests count</label
          >
          <p class="text-caption text-fg-muted mt-px">
            How many baseline responses to gather before discovery. Minimum 3,
            recommended 6+.
          </p>
        </div>
        <InputNumber
          :model-value="data.learnRequestsCount"
          :min="3"
          :pt="numberPt"
          @update:model-value="
            (value) => setField('learnRequestsCount', value ?? 3)
          "
        />
      </div>
    </div>
  </div>
</template>
