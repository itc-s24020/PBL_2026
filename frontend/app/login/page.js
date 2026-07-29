"use client";

import { useState } from "react";
import Link from "next/link";
import { loginUser } from "../../lib/api";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const result = await loginUser(form);
      setMessage(`ログイン成功: ${result.userName}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "ログインに失敗しました");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>ログイン</h1>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 360 }}>
        <input
          type="email"
          placeholder="メールアドレス"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="パスワード"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "送信中..." : "ログイン"}
        </button>
      </form>
      <p>{message}</p>
      <p>
        アカウントをお持ちでない場合は <Link href="/register">ユーザー登録</Link>
      </p>
    </main>
  );
}

