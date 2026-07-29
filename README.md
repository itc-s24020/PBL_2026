# TravelCraft App

Next.js (frontend) と Spring Boot (backend) を連携したアプリです。

## Prerequisites

- Node.js 20+
- Java 21

## 1. Backend 起動

```bash
cd backend
./gradlew bootRun
```

デフォルトでは `http://localhost:8080` で起動します。

### Firebase (任意)

Firebase を有効化する場合は、サービスアカウント鍵 JSON を用意して以下のどちらかを設定します。

- 推奨: `FIREBASE_SERVICE_ACCOUNT_PATH=/path/to/service-account.json`
- 代替: `GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json`

`firebase.project-id` は必要に応じて `FIREBASE_PROJECT_ID` で上書きできます。

## 2. Frontend 起動

```bash
cd frontend
pnpm install
pnpm dev
```

デフォルトでは `http://localhost:3000` で起動します。

## 3. 接続確認

`http://localhost:3000` を開くと、トップページで `/api/health` の結果が表示されます。

frontend の `next.config.mjs` は `/api/*` を backend に rewrite します。

## Environment Variables

### Frontend

`frontend/.env.local.example` を `frontend/.env.local` にコピーして利用します。
本番用は `frontend/.env.production.example` を基に設定してください。

- `NEXT_PUBLIC_FIREBASE_*`: Firebase Web SDK 用
- `BACKEND_URL`: backend のベース URL（開発時デフォルト `http://localhost:8080`）

本番では `BACKEND_URL` の設定が必須です。

例:

```bash
BACKEND_URL=https://api.example.com
```

### Backend

- `APP_CORS_ALLOWED_ORIGINS`: CORS 許可 Origin（カンマ区切り）
- `FIREBASE_SERVICE_ACCOUNT_PATH`: Firebase サービスアカウント鍵へのパス
- `FIREBASE_PROJECT_ID`: 明示したい場合の Firebase project id

`backend/.env.example` も初期設定のひな形として使えます。

例:

```bash
APP_CORS_ALLOWED_ORIGINS=https://app.example.com,https://admin.example.com
```

