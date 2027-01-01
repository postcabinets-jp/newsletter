import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cover from "../../docs/cover.png";

const repo = "https://github.com/postcabinets-jp/newsletter";

// On the public project page there is no database behind the app, so sign-in is hidden.
const isProjectPage = process.env.VERCEL_PROJECT_PRODUCTION_URL === "newsletter-delta-wheat.vercel.app";

const features = [
  {
    "en": [
      "Subscribers",
      "Add and update subscribers"
    ],
    "ja": [
      "購読者",
      "購読者を追加・更新"
    ]
  },
  {
    "en": [
      "CSV import",
      "Import subscriber records"
    ],
    "ja": [
      "CSV取込",
      "購読者を取り込む"
    ]
  },
  {
    "en": [
      "CSV export",
      "Export subscriber records"
    ],
    "ja": [
      "CSV出力",
      "購読者を書き出す"
    ]
  },
  {
    "en": [
      "Campaign drafts",
      "Create a campaign"
    ],
    "ja": [
      "原稿",
      "配信原稿を作成"
    ]
  },
  {
    "en": [
      "Publication settings",
      "Edit publication details"
    ],
    "ja": [
      "配信設定",
      "発行情報を編集"
    ]
  }
];

export const metadata: Metadata = {
  title: "Newsletter | POSTCABINETS",
  description: "Manage subscribers and draft newsletter campaigns. 購読者と配信原稿を管理するニュースレターアプリです。",
};

export default function Home() {
  return (
    <div lang="en" className="min-h-screen bg-white text-neutral-950">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="text-base font-bold">Newsletter</span>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <a href={repo} className="hover:underline">GitHub</a>
          {!isProjectPage && <Link href="/login" className="hover:underline">Sign in / ログイン</Link>}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20">
        <section className="py-10 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Manage subscribers and draft newsletter campaigns.</h1>
          <p lang="ja" className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-800">購読者と配信原稿を管理するニュースレターアプリです。</p>
          <p className="mt-5 text-sm text-neutral-700">Open-source, self-hosted alternative to Beehiiv / Kit</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <a href={`${repo}#run-it-locally`} className="rounded-lg bg-neutral-950 px-5 py-3 text-white hover:bg-neutral-800">
              Run your own copy / 自分の環境で動かす
            </a>
            {!isProjectPage && (
              <Link href="/register" className="rounded-lg border border-neutral-400 px-5 py-3 hover:bg-neutral-100">
                Create an account / アカウント作成
              </Link>
            )}
          </div>
          <Image src={cover} alt="" priority sizes="(min-width: 1024px) 984px, 100vw" className="mt-12 h-auto w-full rounded-2xl" />
        </section>

        <section>
          <h2 className="text-2xl font-bold">What it does / できること</h2>
          <List items={features} />
        </section>

        <p className="mt-14 border-t border-neutral-300 pt-6 text-sm leading-relaxed text-neutral-800">
          Early stage: this app has not had a security review, so don&apos;t store real customer data in it yet.
          The <a href={`${repo}#readme`} className="font-semibold underline">README</a> lists what isn&apos;t built yet.
          <br />
          <span lang="ja">開発の初期段階です。セキュリティの専門的な確認は受けていないので、実際の顧客データはまだ入れないでください。まだできないことはREADMEに書いています。</span>
        </p>
      </main>

      <footer className="border-t border-neutral-300">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 py-6 text-sm">
          <a href="https://post-cabinets.com" className="font-semibold hover:underline">POSTCABINETS</a>
          <a href={`${repo}/blob/main/LICENSE`} className="hover:underline">MIT License</a>
        </div>
      </footer>
    </div>
  );
}

function List({ items }: { items: typeof features }) {
  return (
    <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.en[0]} className="border-t border-neutral-300 pt-4">
          <h3 className="font-semibold">
            {item.en[0]} <span lang="ja" className="font-medium text-neutral-700">/ {item.ja[0]}</span>
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-800">{item.en[1]}</p>
          <p lang="ja" className="text-sm leading-relaxed text-neutral-800">{item.ja[1]}</p>
        </li>
      ))}
    </ul>
  );
}
