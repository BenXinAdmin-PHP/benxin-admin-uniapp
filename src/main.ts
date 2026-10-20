/*
 * +----------------------------------------------------------------------
 * | @project   BenXinAdmin
 * | @mission   应用入口（注册 Pinia）
 * | @author    仗键天涯(daxing)
 * | @email     3442535897@qq.com
 * | @date      2026-06-08
 * +----------------------------------------------------------------------
 */

import { createSSRApp } from 'vue'
import App from './App.vue'
import { pinia } from './stores'

// #ifdef H5
// 微信 OAuth 回调落到无 hash 的应用入口，挂载前切回登录页处理 query 中的一次性 code。
const oauthQuery = new URLSearchParams(window.location.search)
if (oauthQuery.get('bx_oauth_callback') === '1' && oauthQuery.has('code')) {
  window.location.hash = '#/pages/login/login'
}
// #endif

export function createApp() {
  const app = createSSRApp(App)
  app.use(pinia)
  return {
    app,
  }
}
