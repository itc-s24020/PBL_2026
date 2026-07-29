"use client";

import { useState } from "react";
import Link from "next/link";
import { registerUser } from "../../lib/api";

export default function RegisterPage() {
  const [form, setForm] = useState({ userName: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const result = await registerUser(form);
      setMessage(`登録成功: ${result.userName}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "登録に失敗しました");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>ユーザー登録</h1>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 360 }}>
        <input
          type="text"
          placeholder="氏名"
          value={form.userName}
          onChange={(e) => setForm({ ...form, userName: e.target.value })}
          required
        />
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
          {loading ? "送信中..." : "登録"}
        </button>
      </form>
      <p>{message}</p>
      <p>
        すでにアカウントがある場合は <Link href="/login">ログイン</Link>
      </p>
    </main>
  );
}

