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

import type { ILoginRes, IUserInfoRes, ISearchImUserReq, ISearchImUserRes } from "@/types/auth"
import config from "@/config/env"
import { ajax } from "@/utils/request"

// OAuth 授权码登录（code 由服务端换 token，oauthSecret 不下发前端）
export function oauthLoginApi(data: { code: string }) {
  return ajax<ILoginRes>({
    method: "POST",
    url: `${config.baseAPI}/beaver-open/api/open/login_public/v1/auth_oauth_login`,
    data: { oauthId: config.openOAuthId, code: data.code }
  })
}

// 取当前登录用户资料：刷新时调一次，网关验票（失效票由响应拦截器 401 统一处理），并拉取最新昵称/头像
export function getUserInfoApi() {
  return ajax<IUserInfoRes>({
    method: "GET",
    url: `${config.baseAPI}/beaver-open/api/open/auth/v1/userInfo`
  })
}

/** 按用户 ID / 邮箱精确查一个用户（MemberPicker） */
export function searchImUserApi(params: ISearchImUserReq) {
  return ajax<ISearchImUserRes>({
    method: "GET",
    url: `${config.baseAPI}/beaver-open/api/open/auth/v1/user_search`,
    params
  })
}
