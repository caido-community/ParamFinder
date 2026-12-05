<script setup lang="ts">
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import Dialog from "primevue/dialog";
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import SelectButton from "primevue/selectbutton";
import { computed, ref, watch } from "vue";

import JsonPathTree from "./JsonPathTree/JsonPathTree.vue";
import { useAdvancedScanForm } from "./useAdvancedScanForm";

import { useScanDialogStore } from "@/features/scan/stores/scanDialog";
import { attackTypeOptions } from "@/shared/constants/attackTypes";

defineOptions({ name: "AdvancedScanDialog" });

const store = useScanDialogStore();
const {
  attackType,
  customValue,
  jsonBodyPath,
  cacheBusterParameter,
  maxParametersAmount,
  bodyState,
  treeOpen,
  jsonPathError,
  canSubmit,
  reset,
  submitValue,
  selectTreePath,
} = useAdvancedScanForm();

const customValueInput = ref<{ $el: HTMLInputElement } | undefined>(undefined);

const visible = computed({
  get: () => store.request !== undefined,
  set: (value) => {
    if (!value) {
      store.cancel();
    }
  },
});

watch(
  () => store.request,
  async (next) => {
    if (next === undefined) {
      return;
    }

    await reset(next);
    customValueInput.value?.$el.focus();
  },
);

const submit = () => {
  if (!canSubmit.value) {
    return;
  }
  store.submit(submitValue());
};
</script>

<template>
  <Dialog
    v-model:visible="visible"
    modal
    header="Advanced Scan"
    class="w-125 max-w-11/12"
  >
    <div class="flex flex-col gap-3">
      <SelectButton
        v-model="attackType"
        :options="attackTypeOptions"
        option-label="label"
        option-value="value"
        :allow-empty="false"
        size="small"
        :pt="{
          root: {
            class:
              'flex w-full gap-1 p-1 rounded border border-line-subtle bg-surface-page [&>*]:flex-1 [&>*]:justify-center',
          },
        }"
      >
        <template #option="{ option }">
          <i :class="option.icon" class="text-caption" />
          <span>{{ option.label }}</span>
        </template>
      </SelectButton>

      <div class="flex flex-col gap-1">
        <div class="grid grid-cols-[1fr_140px] gap-2.5">
          <label
            class="flex flex-col gap-1 text-caption font-medium text-fg-default"
          >
            Custom value
            <InputText
              ref="customValueInput"
              v-model="customValue"
              placeholder="Random if empty"
              class="w-full text-caption"
              autocomplete="off"
              @keyup.enter="submit"
            />
          </label>
          <label
            class="flex flex-col gap-1 text-caption font-medium text-fg-default"
          >
            Params / request
            <InputNumber
              v-model="maxParametersAmount"
              :min="1"
              fluid
              input-class="text-caption"
              placeholder="Auto"
            />
          </label>
        </div>
        <p class="text-caption text-fg-muted">
          A random suffix keeps every value unique. Leave params empty to
          auto-detect.
        </p>
      </div>

      <div
        v-if="attackType === 'body' && bodyState.kind === 'valid'"
        class="flex flex-col gap-1.5"
      >
        <label class="text-caption font-medium text-fg-default">
          JSON body path
        </label>
        <div class="relative">
          <InputText
            v-model="jsonBodyPath"
            class="w-full text-caption pr-9"
            placeholder="e.g. $.data.user"
            autocomplete="off"
            @keyup.enter="submit"
          />
          <button
            v-tooltip.left="'Pick a path from the JSON body'"
            type="button"
            class="absolute right-0 top-0 bottom-0 w-9 flex items-center justify-center text-fg-muted hover:text-fg-strong hover:bg-surface-hover border-l border-line-subtle/60 rounded-r-md transition-colors"
            :class="{ 'text-fg-secondary': treeOpen }"
            @click="treeOpen = !treeOpen"
          >
            <i class="fas fa-folder-tree text-caption" />
          </button>
        </div>

        <p v-if="jsonPathError" class="text-caption text-fg-danger">
          {{ jsonPathError }}
        </p>

        <div
          v-if="treeOpen"
          class="border border-line-subtle/60 rounded bg-surface-page/40 overflow-hidden"
        >
          <div
            class="flex items-center justify-between px-2.5 py-1.5 border-b border-line-subtle/60 bg-surface-raised/40"
          >
            <span class="text-caption font-bold uppercase text-fg-muted">
              Select JSON path
            </span>
            <button
              type="button"
              class="w-5 h-5 flex items-center justify-center rounded text-fg-muted hover:text-fg-strong hover:bg-surface-hover"
              @click="treeOpen = false"
            >
              <i class="fas fa-xmark text-caption" />
            </button>
          </div>
          <div class="font-mono text-caption p-2 overflow-y-auto max-h-60">
            <JsonPathTree
              name="$"
              :value="bodyState.value"
              path="$"
              :is-array-item="false"
              :level="0"
              @select="selectTreePath"
            />
          </div>
        </div>
      </div>

      <label
        v-if="attackType === 'headers'"
        class="flex items-center gap-2 cursor-pointer"
      >
        <Checkbox v-model="cacheBusterParameter" binary />
        <span class="text-caption text-fg-default"
          >Add cache-buster parameter</span
        >
      </label>
    </div>

    <template #footer>
      <div class="flex items-center justify-end gap-2 w-full">
        <Button
          label="Cancel"
          severity="contrast"
          outlined
          size="small"
          @click="store.cancel()"
        />
        <Button
          label="Run scan"
          icon="fas fa-play"
          size="small"
          :disabled="!canSubmit"
          @click="submit"
        />
      </div>
    </template>
  </Dialog>
</template>
