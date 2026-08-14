import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();

  console.log("M-Pesa callback:", data);

  /*
    Production implementation:

    Verify:
    - ResultCode
    - Amount = KES 45
    - Phone number
    - Transaction ID
    - CheckoutRequestID
    - Pending payment record

    Then:

    payment.status = "COMPLETED"
    user.accountStatus = "ACTIVE"

    Make this operation idempotent so that
    duplicate callbacks cannot activate an account twice.
  */

  return NextResponse.json({
    ResultCode: 0,
    ResultDesc: "Accepted"
  });
}
