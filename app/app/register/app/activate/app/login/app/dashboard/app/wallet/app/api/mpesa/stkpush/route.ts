import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = body.phone;

    if (!phone) {
      return NextResponse.json(
        {
          message: "M-Pesa phone number is required."
        },
        { status: 400 }
      );
    }

    /*
      IMPORTANT:

      This is where the real Safaricom Daraja STK Push
      integration goes.

      The production flow should:

      1. Authenticate the user.
      2. Validate the M-Pesa number.
      3. Create a pending payment record.
      4. Send an STK Push for exactly KES 45.
      5. Store the CheckoutRequestID.
      6. Wait for the M-Pesa callback.
      7. Verify the callback.
      8. Activate the account ONLY after successful payment.
    */

    return NextResponse.json({
      success: true,
      message: "M-Pesa payment request created.",
      amount: 45,
      currency: "KES"
    });

  } catch {
    return NextResponse.json(
      {
        message: "Payment request failed."
      },
      { status: 500 }
    );
  }
}
