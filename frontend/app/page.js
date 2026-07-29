import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>TravelCraft</h1>
      <p>旅行計画を管理するアプリです。</p>
      <nav style={{ display: "flex", gap: 12 }}>
        <Link href="/login">ログイン</Link>
        <Link href="/register">ユーザー登録</Link>
      </nav>
    </main>
  );
}
