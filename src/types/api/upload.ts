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

/** 代领 asset 上传能力票 */
export interface IGetUploadTokenRes {
  uploadToken: string
  expiresIn: number
}

/** 上传元数据（multipart fileInfo） */
export interface IUploadFileInfo {
  type: "image" | "video" | "audio" | "document" | "archive" | "other"
  imageFile?: { width: number; height: number }
  videoFile?: { width: number; height: number; duration: number }
  audioFile?: { duration: number }
}

export interface IUploadFileReq {
  file: File
  fileInfo: IUploadFileInfo
}

export interface IUploadFileRes {
  fileUrl: string
}
