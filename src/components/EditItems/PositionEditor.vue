<template>
  <ButtonGroup title="居中设置" :status="status[currentStatus]">
    <el-button-group>
      <el-button :type="currentStatus === 0 ? 'primary' : 'default'" @click="changePosition(0)">
        <font-awesome-icon icon="align-left" />
      </el-button>
      <el-button :type="currentStatus === 1 ? 'primary' : 'default'" @click="changePosition(1)">
        <font-awesome-icon icon="align-center" />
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
const changePosition = (pos: number) => {
  updateStatus(props.configKey, pos)
}
</script>

<style scoped></style>
