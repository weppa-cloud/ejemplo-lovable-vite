import { useState } from "react";

const apiUrl = import.meta.env.VITE_API_URL;

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-3xl font-bold">Reservas Demo</h1>
      <p className="text-slate-600">App de ejemplo, sin datos reales.</p>
      <button
        type="button"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        onClick={() => setCount(count + 1)}
      >
        Reservar ({count})
      </button>
      <p data-testid="api-url" className="text-sm text-slate-500">
        Backend: {apiUrl || "falta VITE_API_URL"}
      </p>
    </main>
  );
}
