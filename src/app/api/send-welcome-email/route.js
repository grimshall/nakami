import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {

  try {

    const body = await req.json();

    const { email, fullName } = body;

    const data = await resend.emails.send({
      from: "Nakami <onboarding@resend.dev>",
      to: [email],

      subject: "Welcome to Nakami",

      html: `
        <div style="
          font-family: Arial;
          padding: 40px;
          background: #f5f5f3;
          color: #111;
        ">

          <h1 style="
            font-size: 32px;
            margin-bottom: 20px;
          ">
            Welcome to Nakami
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
            Your Nakami account has been successfully created.
          </p>

          <p style="
            font-size: 16px;
            line-height: 1.7;
          ">
            We’re excited to have you join the community.
          </p>

          <p style="
            margin-top: 30px;
            font-size: 14px;
            color: #777;
          ">
            — Nakami
          </p>

        </div>
      `,
    });

    return Response.json(data);

  } catch (error) {

    return Response.json({
      error,
    });
  }
}