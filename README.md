<p align="center"><img src="docs/cover.png" alt="Newsletter: Manage subscribers and draft newsletter campaigns." width="100%"></p>

# Newsletter

**Manage subscribers and draft newsletter campaigns.** Open-source, self-hosted alternative to Beehiiv / Kit.

購読者と配信原稿を管理するニュースレターアプリです。Beehiiv・Kitの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/newsletter/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/newsletter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Subscribers** — add and update subscribers
- **CSV import** — import subscriber records
- **CSV export** — export subscriber records
- **Campaign drafts** — create a campaign
- **Publication settings** — edit publication details

### Not built yet

- **Email delivery** — campaigns are marked as sent, but no email goes out
- **Scheduled sending** — the date is saved, but nothing sends the campaign
- **A/B testing** — not implemented

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/newsletter.git
   cd newsletter
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/0001_initial_schema.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

   # optional / 任意
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Fnewsletter&env=NEXT_PUBLIC_SUPABASE_ANON_KEY,NEXT_PUBLIC_SUPABASE_URL&project-name=newsletter)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Recharts 3 · TipTap 3 · React Flow 11 · Zod 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **購読者**: 購読者を追加・更新
- **CSV取込**: 購読者を取り込む
- **CSV出力**: 購読者を書き出す
- **原稿**: 配信原稿を作成
- **配信設定**: 発行情報を編集

### まだできないこと

- **メールの配信**: 送信済みと表示されますが、実際には送られません
- **予約配信**: 日時は保存されますが、配信されません
- **A/Bテスト**: 未実装です

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/newsletter.git
   cd newsletter
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/0001_initial_schema.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
