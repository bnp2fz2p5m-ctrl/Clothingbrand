"use client";

import { useState } from "react";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function SignupForm({ tone = "light" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function handleSubmit(e) {
    e.preventDefault();
    if (!FORMSPREE_ID) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source: "loyth-coming-soon" }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className={`signup-msg ${tone}`} role="status">
        You&rsquo;re on the list. We&rsquo;ll email you before the first drop.
      </p>
    );
  }

  return (
    <form className={`signup ${tone}`} onSubmit={handleSubmit}>
      <label htmlFor={`email-${tone}`} className="visually-hidden">
        Email address
      </label>
      <input
        id={`email-${tone}`}
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Joining…" : "Get early access"}
      </button>
      {status === "error" && (
        <p className="signup-error" role="alert">
          {FORMSPREE_ID
            ? "Something went wrong. Please try again."
            : "Sign-ups open very soon. Please check back shortly."}
        </p>
      )}
    </form>
  );
}
