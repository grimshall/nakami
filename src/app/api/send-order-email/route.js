import { Resend } from "resend";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(req) {

  try {

    const body = await req.json();

    const {
      email,
      fullName,
      orderId,
      total,
      receiptUrl,
    } = body;

    const data = await resend.emails.send({

      from: "Nakami <onboarding@resend.dev>",

      to: [email],

      subject: `Nakami Order Confirmation — ${orderId}`,

      html: `
        <div style="
          font-family: Arial;
          padding: 40px;
          background: #f5f5f5;
          color: #111;
        ">

          <h1 style="
            font-size: 32px;
            margin-bottom: 20px;
          ">
            Thank You For Your Order
          </h1>

          <p style="
            font-size: 16px;
            line-height: 1.7;
          ">
            Hi ${fullName},
          </p>

          <p style="
            font-size: 16px;
            line-height: 1.7;
          ">
            Your payment has been successfully confirmed.
          </p>

          <div style="
            background: white;
            padding: 24px;
            border-radius: 16px;
            margin-top: 30px;
          ">

            <p>
              <strong>Order ID:</strong>
              ${orderId}
            </p>

            <p>
              <strong>Total:</strong>
              RM ${total}
            </p>

          </div>

          <a
            href="${receiptUrl}"
            style="
              display: inline-block;
              margin-top: 30px;
              padding: 14px 24px;
              background: black;
              color: white;
              text-decoration: none;
              border-radius: 999px;
            "
          >
            View Receipt
          </a>

          <p style="
            margin-top: 40px;
            color: #777;
            font-size: 14px;
          ">
            — Nakami
          </p>

        </div>
      `,
    });

    return Response.json({
      success: true,
      data,
    });

  } catch (error) {

    console.log(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}