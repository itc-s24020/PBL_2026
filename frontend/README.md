# TravelCraft Frontend

Next.js App Router で構成された frontend です。

## Setup

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev
```

`http://localhost:3000` を開くと、トップページで backend のヘルスチェック結果を確認できます。

## API 接続

`next.config.mjs` で `/api/*` を Spring Boot backend に rewrite しています。

- 開発時の既定: `http://localhost:8080`
- 変更する場合: `BACKEND_URL` を設定
- 本番 (`NODE_ENV=production`): `BACKEND_URL` 必須

## Firebase 環境変数

`.env.local` に以下を設定してください。

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

本番向けは `.env.production.example` をコピーして `BACKEND_URL` を必ず設定してください。

未設定のままでも画面は動作しますが、Firebase 機能は無効になります。

## Useful Commands

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm lint:fix
```

