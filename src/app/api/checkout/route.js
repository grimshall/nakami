import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {

  try {

    const body = await req.json();

    const cartItems = body.cartItems;

    const session = await stripe.checkout.sessions.create({

      metadata: {
  userId: body.userId,

  shippingData: JSON.stringify(
    body.shippingData
  ),

  total: String(body.total),

  items: JSON.stringify(
    cartItems.map((item) => ({
      name: item.name,
      brand: item.brand,
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      image: item.image,
    }))
  ),
},

      payment_method_types: ["card"],

      mode: "payment",

      line_items: cartItems.map((item) => ({

        price_data: {

          currency: "myr",

          product_data: {

            name: item.name,

            images: [item.image],

          },

          unit_amount: Math.round(item.price * 100),

        },

        quantity: item.quantity || 1,

      })),

      success_url:
      `https://nakami-tawny.vercel.app/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url:
      `https://nakami-tawny.vercel.app/checkout`,

    });

    return Response.json({
      url: session.url,
    });

  } catch (error) {

    console.log(error);

    return Response.json(
      { error: "Stripe checkout failed" },
      { status: 500 }
    );
  }
}