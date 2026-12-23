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
 *
 * 工具箱 / MCP / 知识源卡片的图标底色。所有头像与图标位一律用图片，不用首字母或数字兜底。
 * 移植自 cloud-console 的视觉约定，保持跨模块一致。
 */

const ICON_TINTS = ["#e8f3ff", "#e8faf0", "#fff7e8", "#f3e8ff", "#ffe8f0", "#e8fffb"]

export function iconTint(seed: string): string {
  let n = 0
  for (let i = 0; i < seed.length; i++) {
    n += seed.charCodeAt(i)
  }
  return ICON_TINTS[n % ICON_TINTS.length]
}

/** 把 http(s) 端点收敛成 host 展示，出错时原样返回。 */
export function shortUrl(url: string): string {
  if (!url) return "—"
  try {
    const u = new URL(url)
    return u.host + u.pathname.replace(/\/$/, "")
  } catch {
    return url
  }
}
