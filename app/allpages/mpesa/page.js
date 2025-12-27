"use client";

export default function Pay() {
  const payNow = async () => {
    const res = await fetch("/api/mpesa/stkpush", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone: "254712345678",
        amount: 1,
      }),
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <button
      onClick={payNow}
      style={{ padding: 10, background: "green", color: "#fff" }}
    >
      Pay with M-Pesa
    </button>
  );
}
