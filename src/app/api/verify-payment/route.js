import Stripe from "stripe";

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY
);

export async function GET(req) {

  try {

    const { searchParams } = new URL(req.url);

    const sessionId =
      searchParams.get("session_id");

    const session =
      await stripe.checkout.sessions.retrieve(
        sessionId,
        {
          expand: ["payment_intent"],
        }
      );

    return Response.json({
      success: true,

      sessionId: session.id,

      paymentIntent:
        session.payment_intent.id,

      receiptUrl:
        session.payment_intent.charges
          ?.data?.[0]?.receipt_url || "",

      amount:
        session.amount_total / 100,
    });

  } catch (error) {

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );

  }

}