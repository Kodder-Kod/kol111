export async function POST(request) {
  const { phone, amount } = await request.json();

  // 1. get token
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");

  const tokenRes = await fetch(
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
    {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    }
  );

  const { access_token } = await tokenRes.json();

  // 2. prepare STK body
  const shortcode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;

  // -------- CLEAN TIMESTAMP (NO REGEX) --------
  const iso = new Date().toISOString();
  let timestamp = "";
  for (let i = 0; i < iso.length; i++) {
    const c = iso[i];
    if (c !== "-" && c !== ":" && c !== "." && c !== "T" && c !== "Z") {
      timestamp += c;
    }
  }
  timestamp = timestamp.slice(0, 14);
  // --------------------------------------------

  const password = Buffer.from(
    `${shortcode}${passkey}${timestamp}`
  ).toString("base64");

  const body = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: Number(amount),
    PartyA: phone,
    PartyB: shortcode,
    PhoneNumber: phone,
    CallBackURL: process.env.MPESA_CALLBACK_URL,
    AccountReference: "TestPayment",
    TransactionDesc: "Payment",
  };

  // 3. send STK
  const stkRes = await fetch(
    "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  const stkData = await stkRes.json();

  return Response.json(stkData);
}
