<template>
  <Layout>
    <Router-link class="link-item mb-15" to="./select-group/single">单选题</Router-link>
    <Router-link class="link-item mb-15" to="./select-group/multiple">多选题</Router-link>
    <Router-link class="link-item mb-15" to="./select-group/dropdown">下拉选择</Router-link>
    <Router-link class="link-item mb-15" to="./select-group/image-single">图片单选题</Router-link>
    <Router-link class="link-item mb-15" to="./select-group/image-multiple">图片多选题</Router-link>
  </Layout>
</template>

<script setup lang="ts">
import Layout from './Layout.vue'
</script>

<style scoped></style>
