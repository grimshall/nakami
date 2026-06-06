"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "@/context/AuthContext";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function CheckoutPage() {

    const { user } = useAuth();
    const { cart = [] } = useCart();
    const subtotal = cart.reduce(
  (total, item) => total + Number(item.price),
        0
        );

        const shipping = cart.length > 0 ? 25 : 0;

        const total = subtotal + shipping;

        const [shippingData, setShippingData] = useState({
        fullName: "",
        email: "",
        phone: "",
        country: "",
        city: "",
        state: "",
        postalCode: "",
        address1: "",
        address2: "",
      });

      const [isProcessing, setIsProcessing] =
      useState(false);

    const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    );

async function handleCheckout() {

  if (isProcessing) return;

  setIsProcessing(true);

  if (cart.length === 0) {

    alert("Your cart is empty");

    setIsProcessing(false);

    return;

  }

  try {

    const stripe = await stripePromise;

    const response = await fetch(
      "/api/checkout",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartItems: cart,
          shippingData,
          userId: user.uid,
          total,
        }),
      }
    );

    const data = await response.json();

    if (data.url) {

      window.location.href = data.url;

    } else {

      setIsProcessing(false);

    }

  } catch (error) {

    console.log(error);

    setIsProcessing(false);

  }

}


async function handleUseDefaultAddress() {

  if (!user) return;

  const q = query(
    collection(db, "addresses"),
    where("userId", "==", user.uid),
    where("isDefault", "==", true)
  );

  const snapshot = await getDocs(q);

  if (!snapshot.empty) {

    const address =
      snapshot.docs[0].data();

    setShippingData({
      fullName: address.fullName || "",
      email: user.email || "",
      phone: address.phone || "",
      country: address.country || "",
      city: address.city || "",
      state: address.state || "",
      postalCode: address.postalCode || "",
      address1: address.address1 || "",
      address2: address.address2 || "",
    });

  }

}

  return (

    <>
    
      <Navbar />

      <main className="min-h-screen bg-[#f7f7f7] px-10 py-10">

        <div className="max-w-7xl mx-auto grid grid-cols-[1fr_420px] gap-10">

          {/* LEFT SIDE */}
          <section className="bg-white rounded-3xl border border-gray-200 p-10">

            <h1 className="text-4xl font-black mb-10">
              CHECKOUT
            </h1>

            {/* SHIPPING */}
            <div className="mb-10">

              <div className="flex items-center justify-between mb-6">

              <h2 className="text-lg font-semibold">
                Shipping Information
              </h2>

              <button
                type="button"
                onClick={handleUseDefaultAddress}
                className="text-sm underline"
              >
                Use my default address
              </button>

            </div>

              <div className="grid grid-cols-2 gap-4 mb-6">

                <button className="border rounded-2xl py-4 font-medium bg-black text-white">
                  Delivery
                </button>

                <button className="border rounded-2xl py-4 font-medium">
                  Pick Up
                </button>

              </div>

              <div className="flex flex-col gap-5">

                <input
                  type="text"
                  placeholder="Full Name"
                   value={shippingData.fullName}

                  onChange={(e) =>
                    setShippingData({
                      ...shippingData,
                      fullName: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                  value={shippingData.email}

                  onChange={(e) =>
                    setShippingData({
                      ...shippingData,
                      email: e.target.value,
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"

                  value={shippingData.phone}
                  onChange={(e) =>
                    setShippingData({
                      ...shippingData,
                      phone: e.target.value,
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Address Line 1"
                  value={shippingData.address1}
                  onChange={(e) =>
                    setShippingData({
                      ...shippingData,
                      address1: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  placeholder="Address Line 2"
                  value={shippingData.address2}
                  onChange={(e) =>
                    setShippingData({
                      ...shippingData,
                      address2: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  placeholder="Country"
                  className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                  value={shippingData.country}
                  onChange={(e) =>
                    setShippingData({
                      ...shippingData,
                      country: e.target.value,
                    })
                  }
                />

                <div className="grid grid-cols-3 gap-4">

                  <input
                    type="text"
                    placeholder="City"
                    className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                    value={shippingData.city}
                    onChange={(e) =>
                      setShippingData({
                        ...shippingData,
                        city: e.target.value,
                      })
                    }
                  />

                  <input
                    type="text"
                    placeholder="State"
                    className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                    value={shippingData.state}
                    onChange={(e) =>
                      setShippingData({
                        ...shippingData,
                        state: e.target.value,
                      })
                    }
                  />

                  <input
                    type="text"
                    placeholder="ZIP Code"
                    className="border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                    value={shippingData.postalCode}
                    onChange={(e) =>
                      setShippingData({
                        ...shippingData,
                        postalCode: e.target.value,
                      })
                    }
                  />

                </div>

              </div>

            </div>

          </section>

          {/* RIGHT SIDE */}
          <aside className="bg-white rounded-3xl border border-gray-200 p-8 h-fit sticky top-10">

            <h2 className="text-2xl font-black mb-8">
              REVIEW CART
            </h2>

            {/* PRODUCT */}
            <div className="flex flex-col gap-6 border-b border-gray-200 pb-6 mb-6">

                {cart.map((item, index) => (

                <div
                    key={index}
                    className="flex gap-4 items-start"
                >

                    <img
                    src={item.image}
                    alt={item.name}
                    className="w-[90px] h-[110px] object-cover rounded-xl bg-gray-100"
                    />

                    <div className="flex-1">

                    <h2 className="font-semibold text-[18px]">
                        {item.name}
                    </h2>

                    <p className="text-gray-500 text-sm">
                        {item.brand}
                    </p>

                    <p className="text-gray-500 text-sm">
                        Size: {item.size}
                    </p>

                    <p className="mt-2 font-semibold">
                        RM {item.price}
                    </p>

                    </div>

                </div>

                ))}

                    

            </div>

            {/* TOTAL */}
            <div className="space-y-4 border-b border-gray-200 pb-6 mb-6">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>RM {subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>RM {shipping}</span>
              </div>

            </div>

            <div className="flex justify-between text-xl font-black mb-8">

              <span>Total</span>

              <span>RM {total}</span>

            </div>

          <button
            type="button"
            onClick={handleCheckout}
            disabled={isProcessing}
            className="w-full bg-black text-white py-5 rounded-2xl font-semibold tracking-[0.2em] hover:bg-gray-800 transition disabled:opacity-50"
          >
            {isProcessing
              ? "PROCESSING..."
              : "PLACE ORDER"}
          </button>

          </aside>

        </div>

      </main>

    </>

  );
}