<template>
  <div
    :class="{
      'text-center': computedPosition,
    }"
  >
    <Header v-bind="headerProps" />
    <div class="radio-group">
      <el-radio-group>
        <el-radio v-for="(item, index) in computedOptions" :value="item" :key="index">{{
          item
        }}</el-radio>
      </el-radio-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from './Header.vue'
import { computed } from 'vue'
import type { OptionsStatus } from '@/types/index'
import {
  getTextStatus,
  getStringStatus,
  getCurrentStatus,
  getStringStatusByCurrentStatus,
} from '@/utils'
const props = defineProps<{
  serialNum: number
  status: OptionsStatus
}>()
const headerProps = computed(() => ({
  serialNum: props.serialNum,
  title: getTextStatus(props.status.title),
  desc: getTextStatus(props.status.desc),
  titleSize: getStringStatusByCurrentStatus(props.status.titleSize),
  descSize: getStringStatusByCurrentStatus(props.status.descSize),
  titleWeight: getCurrentStatus(props.status.titleWeight),
  descWeight: getCurrentStatus(props.status.descWeight),
  titleItalic: getCurrentStatus(props.status.titleItalic),
  descItalic: getCurrentStatus(props.status.descItalic),
  titleColor: getTextStatus(props.status.titleColor),
  descColor: getTextStatus(props.status.descColor),
}))

const computedOptions = computed(() => getStringStatus(props.status.options))
const computedPosition = computed(() => getCurrentStatus(props.status.position))
</script>

<style lang="scss" scoped></style>
