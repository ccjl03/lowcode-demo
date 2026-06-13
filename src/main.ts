import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 引入样式
import './assets/css/main.scss'

// 引入 ElementPlus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 中文化的支持
import zhCn from 'element-plus/es/locale/lang/zh-cn'

import Header from '@/components/Header.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)
// 引入 ElementPlus
app.use(ElementPlus, {
  locale: zhCn,
})

app.component('Header', Header)

app.mount('#app')
