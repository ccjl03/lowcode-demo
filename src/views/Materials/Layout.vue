<template>
  <div class="layout-container flex">
    <!-- 选择具体的业务组件 -->
    <div class="left flex wrap space-between">
      <slot name="left">
        <slot />
      </slot>
    </div>
    <!-- 显示对应的业务组件 -->
    <div class="center">
      <RouterView v-slot="{ Component }">
        <component
          :is="Component"
          :status="materialStore.coms[materialStore.currentMaterialCom].status"
          :serialNum="1"
        />
      </RouterView>
    </div>
    <!-- 编辑面板 -->
    <div class="right">
      <slot name="right">
        <EditPanel :status="currentCom.status" />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMaterialStore } from '@/stores/useMaterial'
import EditPanel from '@/components/EditItems/EditPanel.vue'
import { computed, provide } from 'vue'
import { ElMessage } from 'element-plus'

const materialStore = useMaterialStore()
const currentCom = computed(() => materialStore.coms[materialStore.currentMaterialCom])
const updateStatus = (configKey: string, payload?: number | string | boolean | object) => {
  // 拿到新的状态数据之后，就应该去修改仓库里面的数据
  switch (configKey) {
    case 'title':
    case 'desc': {
      if (typeof payload !== 'string') {
        console.error('Invalid payload type for "title or desc". Expected string.')
        return
      }
      materialStore.setTextStatus(currentCom.value.status[configKey], payload as string)
      return
    }
    case 'options': {
      if (!payload && typeof payload !== 'number') {
        // 说明是新增
        materialStore.addOptions(currentCom.value.status[configKey as 'options'])
      } else {
        // 说明是删除
        const res = materialStore.removeOptions(
          currentCom.value.status[configKey as 'options'],
          payload as number,
        )
        if (!res) {
          ElMessage.error('至少保留两个选项')
        } else {
          ElMessage.success('删除成功')
        }
      }
      return
    }
    case 'position': {
      materialStore.setPosition(currentCom.value.status[configKey as 'position'], payload as number)
      return
    }
    case 'titleSize':
    case 'descSize': {
      materialStore.setSize(
        currentCom.value.status[configKey as 'titleSize' | 'descSize'],
        payload as number,
      )
      return
    }
    case 'titleWeight':
    case 'descWeight': {
      materialStore.setWeight(
        currentCom.value.status[configKey as 'titleWeight' | 'descWeight'],
        payload as number,
      )
      return
    }
    case 'titleItalic':
    case 'descItalic': {
      materialStore.setItalic(
        currentCom.value.status[configKey as 'titleItalic' | 'descItalic'],
        payload as number,
      )
      return
    }
    case 'titleColor':
    case 'descColor': {
      materialStore.setColor(
        currentCom.value.status[configKey as 'titleColor' | 'descColor'],
        payload as string,
      )
      return
    }
    default:
      return
  }
}
provide('updateStatus', updateStatus)
</script>

<style scoped lang="scss">
.layout-container {
  width: 100%;
  // Header组件高度50px，h1高度50px，上下margin 20px，最后20px是额外多减去一部分，避免贴底
  height: calc(100vh - 100px - 40px - 20px);
  align-items: flex-start;
  border: 1px solid var(--border-color);
  border-top-right-radius: var(--border-radius-lg);
  border-bottom-left-radius: var(--border-radius-lg);
  border-bottom-right-radius: var(--border-radius-lg);
}
.left {
  width: 180px;
  text-align: center;
  align-items: flex-start;
  padding: 20px;
}
.center {
  width: 550px;
  // 多减去的60px是上下的padding，，最后20px是额外多减去一部分，避免贴底
  height: calc(100vh - 100px - 40px - 60px - 20px);
  overflow-y: scroll;
  padding: 30px;
  border-left: 1px solid var(--border-color);
}
.right {
  width: 350px;
  height: calc(100vh - 100px - 40px - 20px);
  overflow-y: scroll;
  border-left: 1px solid var(--border-color);
}
</style>
