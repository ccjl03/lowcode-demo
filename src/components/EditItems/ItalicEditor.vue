<template>
  <ButtonGroup
    :title="`${configKey === 'titleItalic' ? '标题' : '描述'}斜体`"
    :status="`${status[currentStatus]}`"
  >
    <el-button-group>
      <el-button
        size="small"
        :type="currentStatus === 0 ? 'primary' : 'default'"
        @click="changeItalic(0)"
      >
        <font-awesome-icon icon="fa-italic" size="lg" />
      </el-button>
      <el-button
        size="small"
        :type="currentStatus === 1 ? 'primary' : 'default'"
        @click="changeItalic(1)"
      >
        <font-awesome-icon icon="fa-i" size="lg" />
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
const changeItalic = (italic: number) => {
  updateStatus(props.configKey, italic)
}
</script>

<style scoped></style>
