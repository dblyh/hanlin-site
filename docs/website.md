# 网站结构与修改方法

2026 年 12 月起的版本，按新标志「一字成家」重做。纯静态网站：HTML + CSS + 原生 JavaScript，
不需要构建，不用第三方 JS 库。内容的日常更新见 [content-management.md](content-management.md)。

## 文件

| 路径 | 内容 |
| --- | --- |
| `index.html` | 首页（理念・事业内容・物件・信息发布・公司信息・联系） |
| `company/index.html` | 公司信息页（锚点 `#profile` `#history` `#news` 与旧版相同） |
| `residents/` | 岩本マンション入居者页（密码页）及通知 |
| `404.html` | 找不到页面时显示 |
| `site/assets/css/hanlin.css` | 全站样式（入居者页另有 `residents/residents.css`） |
| `site/assets/js/boot.js` | 首屏前决定语言、加载中文字体 |
| `site/assets/js/i18n.js` | 日／繁／简三语切换和全部译文 |
| `site/assets/js/content.js` | 读取 `content/*.json` 并渲染 |
| `site/assets/js/app.js` | 菜单、滚动、标志讲解、图片查看器等交互 |
| `site/assets/js/content-data.js` | 入居者页读取 JSON 用 |
| `site/assets/img/brand/` | 图标、分享图（OG）、介绍视频 |

## 修改页面文字和翻译

- 日文原文写在 HTML 里，元素上标有 `data-i18n="key"`（纯文字）、`data-i18n-html="key"`（含标签）
  或 `data-i18n-attr="属性:key"`。
- 繁体／简体在 `site/assets/js/i18n.js` 的 `PAGE` 表里，同名 key，格式 `[繁體, 简体]`。
- 脚本生成的文字（招募状态、营业时间状态、邮件模板等）在同一文件的 `JS` 表里，格式 `[日本語, 繁體, 简体]`。
- 改了日文请同步改中文。语言由网址 `?lang=zh-Hant` / `?lang=zh-Hans` 指定，访客的选择会被记住。
- `content/*.json` 里的物件、消息、沿革是正式信息，中文页面也按日文原文显示；只有岩本マンション的补充说明有繁简版本。

## 设计规则

- 颜色只用品牌四色：藍 `#1F3557`・朱 `#D2412B`・生成 `#F4EFE6`・墨 `#1C1D21`；字体 Noto Serif JP / Noto Sans JP。
- 图形只用 0°／45°／90° 的线条，与标志几何一致。标志横版最小宽度 140px，不拉伸、不改色、不加效果。
- 系统开启“减少动态效果”时，所有动画直接显示完成状态。

## 本地预览

`node tools/preview.cjs` 后打开 <http://127.0.0.1:4173/>。直接双击 HTML 不会加载 JSON 内容。
