import { ref } from 'vue'
import { defineStore } from 'pinia'
import defaultStatusMap from '@/schema/defaultStatusMap'

type MaterialKey = keyof typeof defaultStatusMap
type MaterialStatusMap = {
  [K in MaterialKey]: ReturnType<(typeof defaultStatusMap)[K]>
}

export const useMaterialStore = defineStore('material', () => {
  const currentMaterialCom = ref<MaterialKey>('single-select') // 当前选中的组件
  const coms = ref<MaterialStatusMap>(
    Object.fromEntries(
      Object.entries(defaultStatusMap).map(([key, createStatus]) => [key, createStatus()]),
    ) as MaterialStatusMap,
  )

  return { currentMaterialCom, coms }
})
