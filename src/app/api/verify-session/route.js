import Stripe from "stripe";

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY
);

export async function POST(req) {

  try {

    const body = await req.json();

    const sessionId = body.sessionId;

    const session =
      await stripe.checkout.sessions.retrieve(
        sessionId,
        {
          expand: [
            "payment_intent",
          ],
        }
      );

    console.log(session.payment_intent);

    return Response.json({
      success: true,

      paymentStatus:
        session.payment_status,

      metadata:
        session.metadata,

      paymentIntentId:
        session.payment_intent.id,

      receiptUrl:
        session.payment_intent?.latest_charge
          || "",
    });

  } catch (error) {

    console.log(error);

    return Response.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );

  }

}   