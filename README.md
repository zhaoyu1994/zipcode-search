
## 動作環境

- Docker Desktop
- Docker Compose
- Node.js: v22.24.0（Dockerコンテナ内）
- npm: 10.9.9（Dockerコンテナ内）

## セットアップ

### 1. リポジトリをクローン

```bash
git clone https://github.com/zhaoyu1994/zipcode-search.git
cd zipcode-search
```

### 2. Dockerコンテナをビルド・起動

Docker Desktopを起動した状態で、プロジェクトルートから以下を実行します。

```bash
docker compose up -d --build
```

### 3. アプリケーションにアクセス

ブラウザで以下のURLにアクセスします。

http://localhost:5173

### 4. コンテナの状態確認

```bash
docker compose ps
```

### 5. コンテナの停止

```bash
docker compose down
```

## 開発用コマンド

以下のコマンドはDockerコンテナ内で実行します。

| コマンド | 説明 |
| --- | --- |
| `docker compose exec frontend npm run lint` | ESLintによるコードチェック |
| `docker compose exec frontend npm run build` | 本番用ビルド |
| `docker compose exec frontend npm run format` | Prettierによるコード整形 |
| `docker compose exec frontend npm run format:check` | フォーマットチェック |

## 技術選定

| 技術 | 用途・選定理由 |
| --- | --- |
| React | コンポーネント単位でUIを構築でき、再利用性と保守性を高められるため |
| TypeScript | 型定義によってデータ構造を明確にし、開発時のエラーを防止できるため |
| Vite | 高速な開発サーバーとビルド環境を利用できるため |
| SCSS | 変数やネストなどを活用し、スタイルを効率的に管理できるため |
| Docker Compose | Node.jsの実行環境をコンテナ化し、開発環境の差異を減らせるため |
| ZipCloud API | 郵便番号から住所情報を取得するため |
| localStorage | 検索履歴をブラウザに保存し、再アクセス後も履歴を保持するため |

## 主な機能

### 郵便番号検索
- 7桁の郵便番号を入力して住所を検索
- ZipCloud APIと連携して住所情報を取得
- 都道府県、市区町村、町域、フリガナを表示
- 入力値のバリデーション
- API通信中のローディング表示
- エラー発生時のエラーメッセージ表示

### 検索履歴
- 検索成功時に検索履歴を自動保存
- 最新の検索履歴を先頭に表示
- 検索した郵便番号、住所、検索日時を表示
- 個別の検索履歴を削除
- 検索履歴を一括削除
- localStorageによる検索履歴の永続化

### UI / UX
- PC・スマートフォンに対応したレスポンシブデザイン
- 検索履歴のカルーセル表示
- ボタン操作によるページ切り替え
- ドラッグ操作によるページ切り替え
- ローディング・エラー状態に応じたUI表示

## 設計方針

- コンポーネントを機能ごとに分割し、再利用性と保守性を意識した構成にする
- API通信処理をService層に分離し、UIとデータ取得処理の責務を明確にする
- TypeScriptの型定義を活用し、APIレスポンスや検索履歴のデータ構造を管理する
- ReactのState管理を利用し、検索結果や検索履歴などの状態を管理する
- SCSSの変数を利用し、色や余白などのデザインルールを一元管理する