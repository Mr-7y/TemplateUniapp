// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
// #endif

import App from './App'
import message from '@/utils/request/message'
import { API_URL } from '@/utils/request/env'
import api from '@/utils/request/index'
import uView from '@/uni_modules/uview-ui'
import basics from './pages/basics/home.vue'
import components from './pages/component/home.vue'
import plugin from './pages/plugin/home.vue'
import cuCustom from './common/colorui/components/cu-custom.vue'

// 注册插件和组件
Vue.use(uView)
Vue.component('basics', basics)
Vue.component('components', components)
Vue.component('plugin', plugin)
Vue.component('cu-custom', cuCustom)

Vue.config.productionTip = false

// 挂载全局方法
Vue.prototype.$api = api
Vue.prototype.$API_URL = API_URL
Vue.prototype.$message = message

// #ifndef VUE3
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif
// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif