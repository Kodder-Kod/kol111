export async function POST(request) {
  const data = await request.json();

  console.log("MPESA CALLBACK:", data);

  return Response.json({ message: "Callback received successfully" });
}
