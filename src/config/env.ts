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

/**
 * 环境配置
 * baseAPI 仅网关 origin（不含 team / surface / group / action 等任何路径段），
 * 各业务接口的完整路径写在自己的 url 里。
 */
export const config = {
  env: import.meta.env.VITE_API_ENV,
  baseAPI: import.meta.env.VITE_API_BASE.replace(/\/+$/, ""),
  oauthBaseUrl: import.meta.env.VITE_OAUTH_BASE_URL,
  oauthRedirectUri: import.meta.env.VITE_OAUTH_REDIRECT_URI,
  openOAuthId: import.meta.env.VITE_OPEN_OAUTH_ID,
}

console.info('🚀 当前环境:', config.env)
console.info('🌐 API地址:', config.baseAPI)
console.info('🔐 OAuth:', config.oauthBaseUrl, '→', config.oauthRedirectUri)

export default config
