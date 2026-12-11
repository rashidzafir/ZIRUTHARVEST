"use client";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <main className="login-shell">
      <section className="card login-card">
        <h1>Admin is temporarily unavailable</h1>
        <p>Check the database connection and try again.</p>
        <button type="button" onClick={reset}>
          Retry
        </button>
      </section>
    </main>
  );
}
