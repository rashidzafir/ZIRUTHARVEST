"use client";

import { createClient, type User } from "@supabase/supabase-js";
import { useEffect, useState, type FormEvent } from "react";
import { Dialog } from "../dialog";
import { useStore } from "./store";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
let client: ReturnType<typeof createClient> | undefined;
function auth() {
  if (!client && url && key) client = createClient(url, key);
  return client;
}

export function Account({ close }: { close: () => void }) {
  const { open } = useStore();
  const [user, setUser] = useState<User | null>(null);
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const configured = Boolean(url && key);

  useEffect(() => {
    const authClient = auth();
    const subscription = authClient?.auth.onAuthStateChange((_event, session) =>
      setUser(session?.user ?? null),
    );
    return () => subscription?.data.subscription.unsubscribe();
  }, []);

  async function action(
    run: (authClient: NonNullable<ReturnType<typeof auth>>) => Promise<void>,
  ) {
    const authClient = auth();
    if (!authClient) return;
    setBusy(true);
    setMessage("");
    try {
      await run(authClient);
    } catch {
      setMessage("Sign-in could not be completed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entered = String(
      new FormData(event.currentTarget).get("phone"),
    ).replace(/[ ()-]/g, "");
    const normalized = /^\d{10}$/.test(entered) ? "+91" + entered : entered;
    if (!/^\+[1-9]\d{7,14}$/.test(normalized)) {
      setMessage("Enter a valid phone number with country code.");
      return;
    }
    void action(async (authClient) => {
      const { error } = await authClient.auth.signInWithOtp({
        phone: normalized,
      });
      if (error) throw error;
      setPhone(normalized);
      setMessage("A verification code was sent.");
    });
  }

  return (
    <Dialog
      id="account-dialog"
      title={user ? "Your account" : "Sign in to Zirut Harvest"}
      className="auth-dialog"
      onClose={close}
    >
      {!configured && (
        <p className="fine">
          Account sign-in is currently unavailable. You can place an order as a
          guest.
        </p>
      )}
      {configured && !user && (
        <>
          <p className="fine">
            Sign in with Google or verify your phone number.
          </p>
          <button
            className="btn ghost"
            type="button"
            disabled={busy}
            onClick={() =>
              action(async (authClient) => {
                const { error } = await authClient.auth.signInWithOAuth({
                  provider: "google",
                  options: { redirectTo: location.origin + "/" },
                });
                if (error) throw error;
              })
            }
          >
            Continue with Google
          </button>
          <div className="auth-divider">or sign in with phone</div>
          {!phone ? (
            <form onSubmit={sendCode}>
              <label className="field">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  maxLength={18}
                  required
                />
              </label>
              <p className="fine">
                We’ll send a verification code by SMS. Your phone number is used
                to verify sign-in through our authentication and SMS providers.
              </p>
              <button className="btn" type="submit" disabled={busy}>
                Send OTP
              </button>
            </form>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const token = String(
                  new FormData(event.currentTarget).get("otp"),
                );
                void action(async (authClient) => {
                  const { error } = await authClient.auth.verifyOtp({
                    phone,
                    token,
                    type: "sms",
                  });
                  if (error) throw error;
                  setPhone("");
                });
              }}
            >
              <label className="field">
                Verification code
                <input
                  name="otp"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                />
              </label>
              <button className="btn" type="submit" disabled={busy}>
                Verify &amp; sign in
              </button>
              <button
                className="detail-link"
                type="button"
                disabled={busy}
                onClick={() => {
                  setPhone("");
                  setMessage("");
                }}
              >
                Use a different number
              </button>
            </form>
          )}
        </>
      )}
      {user && (
        <>
          <p>
            Signed in as <strong>{user.email || user.phone}</strong>
          </p>
          <div className="cart-bottom">
            <button
              className="btn"
              type="button"
              onClick={() => open({ kind: "cart" })}
            >
              View your cart
            </button>
            <button
              className="detail-link"
              type="button"
              disabled={busy}
              onClick={() =>
                action(async (authClient) => {
                  const { error } = await authClient.auth.signOut();
                  if (error) throw error;
                })
              }
            >
              Sign out
            </button>
          </div>
        </>
      )}
      <p className="fine" role="status">
        {message}
      </p>
    </Dialog>
  );
}
