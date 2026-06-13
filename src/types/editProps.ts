import type { vueComType } from '@/types/common'

export interface BaseProps {
  id: string
  isShow: boolean
  name: string
  editCom: vueComType
}

export interface TextProps extends BaseProps {
  status: string
}

export interface OptionsProps extends BaseProps {
  status: string[]
  currentStatus: number
}

export interface BaseStatus {
  title: TextProps
  desc: TextProps
  // options: OptionsProps
  position: OptionsProps
  titleSize: OptionsProps
  descSize: OptionsProps
  titleWeight: OptionsProps
  descWeight: OptionsProps
  titleItalic: OptionsProps
  descItalic: OptionsProps
  titleColor: TextProps
  descColor: TextProps
}

export interface OptionsStatus extends BaseStatus {
  options: OptionsProps
}
