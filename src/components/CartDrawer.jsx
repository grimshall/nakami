"use client";

import { useEffect, useState } from "react";

import { X } from "lucide-react";

import { useCart } from "@/context/CartContext";

import Link from "next/link";

import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function CartDrawer() {

  const [promotions, setPromotions] = useState([]);

  useEffect(() => {

  fetchPromotions();

}, []);

  const {
  cart,
  cartOpen,
  setCartOpen,
  increaseQuantity,
  decreaseQuantity,
} = useCart();

  async function fetchPromotions() {

  const snapshot = await getDocs(
    collection(db, "promotions")
  );

  const promoList = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setPromotions(promoList);

}

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={() => setCartOpen(false)}
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[90] transition duration-300 ${
          cartOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white z-[100] transition-transform duration-300 ${
          cartOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        <div className="h-full flex flex-col">

          {/* HEADER */}
          <div className="flex items-center justify-between px-6 h-[90px] border-b border-gray-200">

            <h2 className="text-4xl font-bold uppercase">
              Cart
            </h2>

            <button onClick={() => setCartOpen(false)}>
              <X size={30} strokeWidth={1.5} />
            </button>

          </div>

          {/* ITEMS */}
          <div className="flex-1 overflow-y-auto p-6">

            {cart.length === 0 ? (

              <p className="text-gray-500">
                Your cart is currently empty.
              </p>

            ) : (

<div className="space-y-6">

  {cart.map((item, index) => {

    const activePromotion = promotions.find(
      (promo) =>
        promo.active &&
        promo.products?.includes(item.id)
    );

    let discountedPrice = item.price;

    if (activePromotion?.type === "10% Discount") {

      discountedPrice =
        item.price * 0.9;

    }

    if (activePromotion?.type === "20% Discount") {

      discountedPrice =
        item.price * 0.8;

    }

    return (

              <div
                key={index}
                className="flex gap-4"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[100px] h-[130px] object-cover bg-[#f5f5f5]"
                />

                <div className="flex-1">

                  <h3 className="font-medium uppercase">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.brand}
                  </p>

                  <p className="text-sm text-gray-500">
                    Size: {item.size}
                  </p>

                  <p className="text-sm text-gray-500">
  Color: {item.selectedColor}
</p>

<div className="flex items-center gap-4 mt-4 border border-gray-300 rounded-full w-fit px-4 py-1">

  <button
    onClick={() => decreaseQuantity(index)}
    className="text-lg font-medium"
  >
    -
  </button>

  <span className="text-sm">
    {item.quantity}
  </span>

  <button
    onClick={() => increaseQuantity(index)}
    className="text-lg font-medium"
  >
    +
  </button>

</div>

                  <div className="mt-3">

                    {activePromotion?.active ? (

                      <div className="flex items-center gap-2">

                        <p className="text-red-500 font-semibold">
                          RM {(discountedPrice * item.quantity).toFixed(2)}
                        </p>

                        <p className="text-gray-400 line-through text-sm">
                          RM {(item.price * item.quantity).toFixed(2)}
                        </p>

                      </div>

                    ) : (

                      <p>
                        RM {(item.price * item.quantity).toFixed(2)}
                      </p>

                    )}

                  </div>

                </div>

              </div>

            );

          })}

        </div>

            )}

          </div>

          {/* FOOTER */}
          <div className="border-t border-gray-200 p-6">

            <Link href="/checkout">

              <button className="w-full bg-black text-white py-5 rounded-full tracking-[0.3em] uppercase">

                Checkout

              </button>

            </Link>

          </div>

        </div>

      </div>
    </>
  );
}