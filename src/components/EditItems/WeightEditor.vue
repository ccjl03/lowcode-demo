<template>
  <ButtonGroup
    :title="`${configKey === 'titleWeight' ? '标题' : '描述'}加粗`"
    :status="`${status[currentStatus]}`"
  >
    <el-button-group>
      <el-button
        size="small"
        :type="currentStatus === 0 ? 'primary' : 'default'"
        @click="changeWeight(0)"
      >
        <font-awesome-icon icon="fa-bold" size="lg" />
      </el-button>
      <el-button
        size="small"
        :type="currentStatus === 1 ? 'primary' : 'default'"
        @click="changeWeight(1)"
      >
        <font-awesome-icon icon="fa-bold" size="sm" />
      </el-button>
    </el-button-group>
  </ButtonGroup>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import ButtonGroup from './ButtonGroup.vue'
import type { vueComType } from '@/types'
const props = defineProps<{
  currentStatus: number
  status: string[]
  isShow: boolean
  configKey: string
  editCom: vueComType
}>()
const updateStatus = inject('updateStatus') as (
  configKey: string,
  payload?: number | string | boolean | object,
) => void
const changeWeight = (weight: number) => {
  updateStatus(props.configKey, weight)
}
</script>

<style scoped></style>
