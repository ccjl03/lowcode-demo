<template>
  <Layout>
    <template #left>
      <RouterLink class="link-item mb-15" :to="{ name: 'select-group-single' }">单选题</RouterLink>
      <RouterLink class="link-item mb-15" :to="{ name: 'select-group-multiple' }"
        >多选题</RouterLink
      >
      <RouterLink class="link-item mb-15" :to="{ name: 'select-group-dropdown' }"
        >下拉选择</RouterLink
      >
      <RouterLink class="link-item mb-15" :to="{ name: 'select-group-image-single' }"
        >图片单选题</RouterLink
      >
      <RouterLink class="link-item mb-15" :to="{ name: 'select-group-image-multiple' }"
        >图片多选题</RouterLink
      >
    </template>
    <template #center>
      <RouterView />
    </template>
  </Layout>
</template>

<script setup lang="ts">
import Layout from './Layout.vue'
</script>

<style scoped></style>
