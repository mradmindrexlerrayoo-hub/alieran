"use client";

import { useState } from "react";

export default function Activate() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function activate() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/mpesa/stkpush", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Payment could not be started.");
      } else {
        setMessage(
          "Check your M-Pesa phone and enter your PIN to complete payment."
        );
      }
    } catch {
      setMessage("Unable to connect to the payment service.");
    }

    setLoading(false);
  }

  return (
    <main className="auth">
      <div className="authBox">
        <h1>Activate your account</h1>

        <p>
          Pay the one-time activation fee of:
        </p>

        <div className="activationPrice">
          KES 45
        </div>

        <label>M-Pesa phone number</label>

        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="07XXXXXXXX"
        />

        <button
          className="button full"
          onClick={activate}
          disabled={loading}
        >
          {loading ? "Sending..." : "Pay KES 45 with M-Pesa"}
        </button>

        {message && (
          <div className="notice">
            {message}
          </div>
        )}

        <p className="muted">
          Your account will only become active after the payment
          is successfully verified.
        </p>
      </div>
    </main>
  );
}
