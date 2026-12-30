# M1NG Toolbox

[简体中文](README.zh-CN.md) · [Download ZIP](https://github.com/minghao13151/M1NG/archive/refs/heads/main.zip) · [Report a bug](https://github.com/minghao13151/M1NG/issues)

Twelve browser tools for small, everyday tasks. Extract the pages you need from a PDF, resize a screenshot or clean up a CSV without sending the input to a server.

**Quick start** — Download the ZIP, extract the whole folder and open `index.html` in a recent browser. No build, account or API key required. Switch between English and Chinese, search by tool name, or select a category.

![M1NG Toolbox home screen](preview.png)

| Category | Tools |
| --- | --- |
| Images | Resize and export JPEG, PNG or WebP · Generate QR codes as PNG |
| Documents | Merge PDFs · Extract PDF pages · Convert CSV and JSON |
| Developer | Format or minify JSON · UTF-8 Base64 · URL component encoding · Unix seconds |
| Text | Deduplicate lines · Compare sets of lines · Count Unicode code points, lines and bytes |

## Examples and limits

- **PDF** — Check the displayed file order before merging. Enter `3,1-2` to put page 3 first. Use unencrypted documents. Forms, bookmarks and signatures may be lost. Keep the originals.
- **CSV** — Paste `001,Blue` to get `[["001","Blue"]]`. Each row needs the same number of fields. All cells are strings. Review untrusted formulas before opening a CSV in a spreadsheet.
- **Time** — Enter seconds or an ISO date with a zone such as `2026-01-01T00:00:00Z`.
- **JSON** uses JavaScript numbers. Quote long numeric IDs to preserve precision.

Files are processed in memory. Large inputs may exceed browser limits. Only language and theme preferences are saved by the app. Dependencies are bundled for offline use.

## Development

Edit the HTML, CSS and JavaScript directly. Run `node --test tests/core.test.js` with Node.js 22+. For static hosting, serve the project folder as-is. See [contributing](CONTRIBUTING.md).

## License

[MIT](LICENSE). Bundled libraries — [pdf-lib 1.17.1](https://github.com/Hopding/pdf-lib) ([license](vendor/pdf-lib-LICENSE.md)) and [qrcode-generator 1.4.4](https://github.com/kazuhikoarase/qrcode-generator) ([license](vendor/qrcode-LICENSE.txt)).
