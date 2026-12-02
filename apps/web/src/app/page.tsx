"use client";

import { useEffect, useState } from "react";

type Health = { status: string; timestamp: string };

export default function Home() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`)
      .then((res) => res.json())
      .then(setHealth)
      .catch(() => setError("No se pudo conectar con la API"));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">TaskBoard</h1>
      {error && <p className="text-red-500">{error}</p>}
      {health && (
        <p className="text-green-600">
          API: {health.status} ({health.timestamp})
        </p>
      )}
      {!health && !error && <p>Conectando...</p>}
    </main>
  );
}
