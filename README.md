# Live Copilot Web

Live Copilot 是一个面向珠宝直播场景的移动端提词页面：
- 选择材质后自动调用 MiniMax 生成 4 类口播内容（历史、人文、搭配、送礼）
- 支持一键“重新生成”获得新版本内容
- 支持用户在页面填写并保存自己的 MiniMax API Key（浏览器本地持久化）

## 技术栈
- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- MiniMax（通过 OpenAI 兼容 SDK 调用）

## 本地启动
```bash
npm install
npm run dev
```
打开 `http://localhost:3000`

## 环境变量
项目根目录创建 `.env`：

```env
MINIMAX_API_KEY=your_minimax_api_key
MINIMAX_BASE_URL=https://api.minimaxi.com/v1
MINIMAX_MODEL=MiniMax-M2.5
```

说明：
- 如果页面里保存了用户 API Key，会优先使用用户 Key
- 如果页面未保存 Key，则回退使用服务器 `.env` 里的 `MINIMAX_API_KEY`

## 页面功能
1. 材质选择：切换材质后自动触发生成
2. 重新生成：同材质生成新的文案版本
3. API 设置：
   - 点击页面右上角 `API 设置`
   - 输入并保存 MiniMax API Key
   - Key 存储在浏览器 localStorage，不需要每次重填

## API
### `POST /api/script`
请求体：
```json
{
  "materialName": "蓝水翡翠",
  "vibe": "professional",
  "regenerateNonce": "optional"
}
```

可选请求头：
- `x-minimax-api-key`: 用户侧自定义 MiniMax Key

## 部署（推荐 Vercel）
1. 推送代码到 GitHub
2. 在 Vercel 导入仓库
3. 在 Vercel 项目环境变量中设置：
   - `MINIMAX_API_KEY`
   - `MINIMAX_BASE_URL`
   - `MINIMAX_MODEL`
4. 部署完成后即可公网访问

## 提交前检查
```bash
npm run lint
npm run build
```
