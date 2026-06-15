<template>
  <ButtonGroup :title="`${configKey === 'titleColor' ? '标题' : '描述'}颜色`" :status="`${status}`">
    <el-button-group>
      <el-color-picker v-model="currentColor" @change="changeColor" />
    </el-button-group>
  </ButtonGroup>
</template>

<script setup lang="ts">
import { inject, ref } from 'vue'
import ButtonGroup from './ButtonGroup.vue'
import type { vueComType } from '@/types'
const props = defineProps<{
  status: string
  isShow: boolean
  configKey: string
  editCom: vueComType
}>()
const currentColor = ref(props.status)
const updateStatus = inject('updateStatus') as (
  configKey: string,
  payload?: number | string | boolean | object,
) => void
const changeColor = (color: string) => {
  updateStatus(props.configKey, color)
}
</script>

<style scoped></style>
