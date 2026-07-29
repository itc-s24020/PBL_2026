"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [health, setHealth] = useState({
    loading: true,
    ok: false,
    payload: null,
    message: "",
  });

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await fetch("/api/health", { cache: "no-store" });
        if (!response.ok) {
          if (active) {
            setHealth({
              loading: false,
              ok: false,
              payload: null,
              message: `HTTP ${response.status}`,
            });
          }
          return;
        }

        const payload = await response.json();
        if (active) {
          setHealth({ loading: false, ok: true, payload, message: "" });
        }
      } catch (error) {
        if (active) {
          setHealth({
            loading: false,
            ok: false,
            payload: null,
            message: error instanceof Error ? error.message : "Unknown error",
          });
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>TravelCraft Setup Check</h1>
      {health.loading ? (
        <p>Backend connection: checking...</p>
      ) : health.ok ? (
        <div>
          <p>Backend connection: OK</p>
          <pre>{JSON.stringify(health.payload, null, 2)}</pre>
        </div>
      ) : (
        <div>
          <p>Backend connection: NG</p>
          <p>{health.message}</p>
        </div>
      )}
    </main>
  );
}
