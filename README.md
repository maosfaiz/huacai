# huacai

华采蔬菜代办官网 —— 湖北天门市张港镇蔬菜产地代办、花菜及各类应季蔬菜大车装车批发。

零构建、纯静态多页面中文站，部署在 Cloudflare Workers (Static Assets)。

## 页面

| 文件 | 说明 |
| --- | --- |
| `index.html` | 首页：产地看板、主营品类、代办流程、常见问题预览 |
| `about.html` | 产地与实力：产区条件、服务能力、团队、做事规矩 |
| `products.html` | 应季品类与行情：行情表、品类详解、上市日历、包装与装车 |
| `service.html` | 代办流程与收费：7 步流程、三种计费方式、费用构成、结算售后 |
| `faq.html` | 客商常见问题：26 问，分 5 类 |
| `contact.html` | 联系代办与预约调车：联系方式、预约表单、来产地看货指引 |
| `404.html` | 找不到页面时的兜底页 |

配套：`assets/css/style.css`、`assets/js/main.js`、`assets/js/prices.js`、
`assets/img/veg/*.svg`（15 个手绘蔬菜图标）、`favicon.svg`、`robots.txt`、`sitemap.xml`、
`_headers`、`.assetsignore`、`wrangler.jsonc`。

## 日常怎么改

**改行情价** —— 只改 `assets/js/prices.js` 里的 `window.HUACAI_MARKET`：

- `updated` 改成当天日期
- `items[].price` 改价（数字，元/斤）
- `items[].trend` 填 `up` / `down` / `flat`，`delta` 填较上一报价日的变动
- 增删品类直接增删数组元素

首页的「今日产地行情」和 `products.html` 的行情表都读这一份数据。

> `products.html` 里保留了一份静态表格作为无 JS 时的兜底。改完 `prices.js` 后，
> 如果希望无 JS 也能看到新价格，需要同步改 `products.html` 里的 `<tbody>`；
> 正常浏览器下不用管，脚本会覆盖它。

**改电话 / 微信** —— 需要改三处：

1. 各 HTML 页面里可见的电话、微信号文本和 `tel:` 链接（6 个页面 + 404）
2. `assets/js/main.js` 顶部的 `SITE` 对象（预约表单和复制按钮用）
3. `index.html` / `contact.html` 里 JSON-LD 的 `telephone`

**改域名** —— 全文搜索 `huacai.example.com`，替换为正式域名。涉及各页 `<link rel="canonical">`、
`og:url`、JSON-LD，以及 `robots.txt` 和 `sitemap.xml`。

## 部署

```bash
npm i -g wrangler
wrangler login
wrangler deploy
```

首次部署后到 Cloudflare 控制台给 `huacai` 这个 Worker 绑定自定义域名。
`wrangler.jsonc` 的 `assets.directory` 指向仓库根目录，静态资源直接托管，无需构建步骤。

## 关于表单

`contact.html` 的预约表单是纯前端实现，不上传任何数据：

- 前端校验必填项和手机号格式
- 提交后在页面生成一段结构化预约信息
- 一键复制，粘贴到微信发给代办，或直接点「直接打电话」

后续如果想真正收单，可以把表单接到 Cloudflare Workers 的一个 POST 路由，
或换成第三方表单服务（Formspree、问卷星等），改动只在 `assets/js/main.js` 的
`initContactForm` 里。

## 注意事项

- 站内行情数据为**示例值**，上线前请按当季实际行情替换。
- 收费区间（代办费、包装费、装车费）为行业常见水平，实际以双方协商为准，请按自己情况调整。
- 电话、微信号、地址细节为占位值，上线前必须替换。
