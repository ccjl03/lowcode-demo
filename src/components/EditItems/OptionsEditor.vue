<template>
  <div key="id">
    <div class="flex align-items-center mb-10">
      <div class="mr-10">选项</div>
      <el-button size="small" circle :icon="Plus" @click="addOptionHandle" />
    </div>
    <div v-for="(item, index) in status" :key="index" class="flex align-items-center">
      <el-input placeholder="选项" class="mt-5 mb-5" v-model="textArr[index]" />
      <el-button
        type="danger"
        class="ml-10"
        size="small"
        :icon="Minus"
        circle
        @click="removeOptionHandle(index)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { vueComType } from '@/types'
import { Plus, Minus } from '@element-plus/icons-vue'
import { ref, inject } from 'vue'
const props = defineProps<{
  currentStatus: number
  status: string[]
  isShow: boolean
  configKey: string
  editCom: vueComType
  id: string
}>()

const textArr = ref(props.status)
const updateStatus = inject('updateStatus') as (
  configKey: string,
  payload?: number | string | boolean | object,
) => void

const addOptionHandle = () => {
  updateStatus(props.configKey)
}

const removeOptionHandle = (index: number) => {
  updateStatus(props.configKey, index)
}
</script>

<style lang="scss" scoped></style>
