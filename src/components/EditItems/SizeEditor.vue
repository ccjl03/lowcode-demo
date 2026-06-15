<template>
  <ButtonGroup
    :title="`${configKey === 'titleSize' ? '标题' : '描述'}尺寸`"
    :status="`${status[currentStatus]}px`"
  >
    <el-button-group>
      <el-button
        size="small"
        :type="currentStatus === 0 ? 'primary' : 'default'"
        @click="changeSize(0)"
      >
        <font-awesome-icon icon="font" size="lg" />
      </el-button>
      <el-button
        size="small"
        :type="currentStatus === 1 ? 'primary' : 'default'"
        @click="changeSize(1)"
      >
        <font-awesome-icon icon="font" size="sm" />
      </el-button>
      <el-button
        size="small"
        :type="currentStatus === 2 ? 'primary' : 'default'"
        @click="changeSize(2)"
      >
        <font-awesome-icon icon="font" size="xs" />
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
const changeSize = (size: number) => {
  updateStatus(props.configKey, size)
}
</script>

<style scoped></style>
