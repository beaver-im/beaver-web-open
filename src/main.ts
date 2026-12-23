/**
 * Copyright (c) 2024-2026 Beaver IM Team
 * SPDX-License-Identifier: Apache-2.0
 * Project: beaver-open
 * https://github.com/beaver-im/beaver-web-open
 *
 * 中文：
 * 本文件为海狸 IM（Beaver IM）开源项目源代码。
 * 版权所有 © 2024-2026 Beaver IM Team，基于 Apache-2.0 协议授权。
 * 禁止删除、篡改或替换本文件头部版权与许可声明。
 * 使用与商业授权说明：https://beaver-im.github.io/beaver-docs/community/license.html
 *
 * English:
 * This file is part of the Beaver IM open-source project.
 * Copyright (c) 2024-2026 Beaver IM Team. Licensed under the Apache License, Version 2.0.
 * Do not remove, alter, or replace this copyright and license header.
 * Usage & commercial licensing: https://beaver-im.github.io/beaver-docs/community/license.html
 */

import { createPinia } from "pinia"
import { createApp } from "vue"
import App from "./App.vue"
import { useUserStore } from "@/pinia/user/user"
import { redirectToLogin } from "@/utils/request"

import router from "./router"
// 顺序不可调换：先加载 EP 编译后的 CSS，再用 --el-* 变量覆盖它，最后加载全局样式
import "element-plus/dist/index.css"
import "./styles/designSystem.css"
import "./styles/elementOverrides.css"
import "./styles/global.css"

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// 挂载前先验票：token 失效时网关 401 → 请求拦截器清登录态跳登录页，
// 避免页面组件先发业务请求导致竞态。OAuth 回调的 code 由 App.vue 处理，这里不重复请求。
const userStore = useUserStore(pinia)
const wasLoggedIn = userStore.isLoggedIn
if (wasLoggedIn) {
  // 网络异常会以 rejected Promise 抛出：启动编排层兜住，保证 app.mount 一定执行；
  // 业务失败（code != 0）已在 store 内清登录态并跳登录页。
  await userStore.refreshUserInfo().catch(() => {
    userStore.logout()
    redirectToLogin()
  })
}

// 原本已登录、验票后被清掉说明正在跳登录，不再挂载避免闪屏；
// 原本未登录（登录页）必须正常挂载。
if (!wasLoggedIn || userStore.isLoggedIn) app.mount("#app")
