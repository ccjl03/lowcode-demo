<template>
  <div class="editPanelContainer">
    <div v-for="(item, key) in status" :key="key">
      <component :is="item.editCom" :configKey="key" v-bind="item" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OptionsStatus } from '@/types'

defineProps({
  status: {
    type: Object as () => OptionsStatus,
    default: () => ({}),
  },
})
</script>

<style scoped lang="scss">
.editPanelContainer {
  padding: 30px;
  background-color: var(--bg-color);
}
</style>
