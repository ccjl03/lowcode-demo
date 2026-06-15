import { ref } from 'vue'
import { defineStore } from 'pinia'
import defaultStatusMap from '@/schema/defaultStatusMap'
import type { TextProps, OptionsProps } from '@/types'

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
  function setTextStatus(textProp: TextProps, text: string) {
    textProp.status = text
  }
  function addOptions(optionsProp: OptionsProps) {
    if (Array.isArray(optionsProp.status) && typeof optionsProp.status[0] === 'string') {
      optionsProp.status.push('新选项')
    }
  }
  function removeOptions(optionsProp: OptionsProps, index: number) {
    if (optionsProp.status.length === 2) {
      return false
    }
    optionsProp.status.splice(index, 1)
    return true
  }
  function setPosition(optionProps: OptionsProps, index: number) {
    optionProps.currentStatus = index
  }
  function setSize(optionProps: OptionsProps, index: number) {
    optionProps.currentStatus = index
  }
  function setWeight(optionProps: OptionsProps, index: number) {
    optionProps.currentStatus = index
  }
  function setItalic(optionProps: OptionsProps, index: number) {
    optionProps.currentStatus = index
  }
  function setColor(optionProps: TextProps, color: string) {
    optionProps.status = color
  }

  return {
    currentMaterialCom,
    coms,
    setTextStatus,
    addOptions,
    removeOptions,
    setPosition,
    setSize,
    setWeight,
    setItalic,
    setColor,
  }
})
