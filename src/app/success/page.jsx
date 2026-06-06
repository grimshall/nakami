"use client";

import {
  useEffect,
  useState,
  useRef,
} from "react";

import Link from "next/link";

import { useSearchParams } from "next/navigation";

import { CheckCircle2 } from "lucide-react";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function SuccessPage() {
  

  const searchParams =
    useSearchParams();

  const sessionId =
    searchParams.get("session_id");

  const [loading, setLoading] =
    useState(true);

  const hasVerified =
    useRef(false);

  useEffect(() => {

    async function verifyPayment() {

      if (hasVerified.current)
  return;

  hasVerified.current = true;

      if (!sessionId) return;

      try {

        const response = await fetch(
          "/api/verify-session",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              sessionId,
            }),
          }
        );

        const data =
          await response.json();

        if (
          data.success &&
          data.paymentStatus === "paid"
        ) {

          const shippingData =
            JSON.parse(
              data.metadata.shippingData
            );


const orderRef = doc(
  db,
  "orders",
  sessionId
);

await setDoc(
  orderRef,
  {
    userId:
      data.metadata.userId,

    items: JSON.parse(
      data.metadata.items
    ),

    total:
      data.metadata.total,

    paymentStatus: "Paid",

    deliveryStatus:
      "Processing",

    shippingData,

    stripeSessionId:
      sessionId,

    paymentIntentId:
      data.paymentIntentId,

    receiptUrl:
      data.receiptUrl,

    createdAt:
      serverTimestamp(),
  }
);

await fetch(
  "/api/send-order-email",
  {

    method: "POST",

    headers: {
      "Content-Type":
        "application/json",
    },

    body: JSON.stringify({

      email:
        shippingData.email,

      fullName:
        shippingData.fullName,

      orderId:
      sessionId.slice(0, 8),

      total:
        data.metadata.total,

      receiptUrl:
        data.receiptUrl,

    }),

  }
);

        }

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    }

    verifyPayment();

  }, [sessionId]);

  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <p className="text-lg">
          Verifying payment...
        </p>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center px-6">

      <div className="bg-white w-full max-w-[700px] rounded-[32px] border border-gray-200 p-12 text-center">

        <div className="flex justify-center">

          <CheckCircle2
            size={90}
            className="text-green-500"
            strokeWidth={1.5}
          />

        </div>

        <h1 className="text-5xl font-black uppercase mt-8">

          Payment Successful

        </h1>

        <p className="text-gray-500 mt-6 text-lg leading-relaxed max-w-[500px] mx-auto">

          Thank you for shopping with Nakami.
          Your order has been successfully placed
          and is now being processed.

        </p>

        <div className="mt-10 bg-[#f5f5f5] rounded-2xl p-6">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">

            Order Status

          </p>

          <h2 className="text-2xl font-bold mt-3">

            Confirmed

          </h2>

        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">

          <Link href="/" className="flex-1">

            <button className="w-full bg-black text-white py-5 rounded-full uppercase tracking-[0.3em]">

              Continue Shopping

            </button>

          </Link>

          <Link
            href="/profile/orders"
            className="flex-1"
          >

            <button className="w-full border border-black py-5 rounded-full uppercase tracking-[0.3em]">

              View Orders

            </button>

          </Link>

        </div>

      </div>

    </div>

  );

}