# M1NG Toolbox 开源工具箱

[English](README.md) · [下载压缩包](https://github.com/minghao13151/M1NG/archive/refs/heads/main.zip) · [反馈问题](https://github.com/minghao13151/M1NG/issues)

**下载后完整解压，双击 `index.html` 即可使用。** 无需安装、登录或配置 API 密钥。可离线运行，支持中英文、深色模式和手机布局。

![首页预览](preview.png)

| 分类 | 功能 |
| --- | --- |
| 图片 | 调整宽度、压缩与转换 JPG、PNG、WebP，生成二维码 PNG |
| 文档 | PDF 合并、按页提取、CSV 与 JSON 互转 |
| 开发 | JSON 校验和排版、Base64、URL 参数编解码、Unix 秒级时间戳转换 |
| 文本 | 逐行去重、比较两段文本中各自独有的行、统计字符和字节数 |

## 使用示例

- 合并 PDF 前请检查界面显示的文件顺序。提取页码填 `3,1-2` 可将第三页放在最前。仅支持未加密文件，表单、书签、签名可能丢失，请保留原件。
- CSV 输入 `001,蓝色` 得到 `[["001","蓝色"]]`。每行列数应一致，单元格用字符串表示。用表格软件打开外部 CSV 前请检查公式。
- 时间转换可输入秒数，或带时区的日期，如 `2026-01-01T00:00:00Z`。
- JSON 使用 JavaScript 数值，较长的数字编号请用双引号包裹以免损失精度。

文件和文本仅在浏览器内存中处理，大文件可能超出内存限制。工具箱仅在本地保存语言和主题偏好。

## 开发

直接修改 HTML、CSS 和 JavaScript。使用 Node.js 22 或更高版本运行 `node --test tests/core.test.js`。可将整个目录部署到静态网站服务器。

采用 [MIT 许可](LICENSE)。第三方库和许可见[英文说明](README.md#license)。
