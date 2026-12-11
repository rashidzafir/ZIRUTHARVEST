import { LoginForm } from "@/components/forms";

export default function Login() {
  return (
    <main className="login-shell">
      <section className="card login-card">
        <p className="brand">Zirut Harvest</p>
        <h1>Admin sign-in</h1>
        <LoginForm />
      </section>
    </main>
  );
}
