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

// OAuth 授权码换票后的登录态
export interface ILoginRes {
  token: string
  userId: string
  nickName: string
  avatar: string
  expireAt: number
}

// 当前登录用户资料（刷新验票时拉取，不含 token）
export interface IUserInfoRes {
  userId: string
  nickName: string
  avatar: string
}

// 用户搜索（按用户 ID 或邮箱精确查一个用户）
export interface ISearchImUserReq {
  keyword: string
  /** userId=按用户ID / email=按邮箱，默认 email */
  type?: "userId" | "email"
}
export interface ISearchImUserRes {
  userId: string
  nickName: string
  avatar: string
  email?: string
  abstract?: string
}

// API通用响应结构
export interface IApiResponse<T = any> {
  code: number
  msg: string
  result: T
}
