"use client";

import { useEffect, useState } from "react";
import { Search, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useSearch } from "@/context/SearchContext";
import { useCart } from "@/context/CartContext";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";


export default function Navbar() {
      const { user, logout } = useAuth();
      const { setIsSearchOpen } = useSearch();
      const { setCartOpen } = useCart();

      const [hasActivePromo, setHasActivePromo] =
        useState(false);

useEffect(() => {

  checkPromo();

}, []);

async function checkPromo() {

  try {

    const snapshot = await getDocs(
      collection(db, "promotions")
    );

    const promoList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const activePromo = promoList.find(
      (promo) => promo.active === true
    );

    setHasActivePromo(!!activePromo);

  } catch (error) {

    console.error(error);

  }

}
  return (
    <nav className="w-full border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-8 py-5 flex items-center justify-between">

        {/* LEFT MENU */}
        <div className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide uppercase">
          <a href="#">Latest</a>
          <a href="#">Clothing</a>
          <a href="#">Footwear</a>
          <a href="#">Accessories</a>
          <a href="#">Brands</a>

            {hasActivePromo && (

            <Link
                href="/sale"
                className="text-red-500"
            >
                SALE
            </Link>

            )}

        </div>

        {/* LOGO */}
            <Link
            href="/"
            className="text-3xl font-black tracking-tight"
            >
            NAKAMI
            </Link>

  
            {/* RIGHT ICONS */}
            <div className="flex items-center gap-5">

            {/* USER DROPDOWN */}
            <div className="relative group">

                <User size={20} strokeWidth={1.5} />

                <div className="absolute right-0 top-8 bg-white border shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[180px] z-50">

                {!user ? (
                    <div className="flex flex-col">

                    <Link
                        href="/login"
                        className="px-5 py-3 hover:bg-gray-100"
                    >
                        Login
                    </Link>

                    <Link
                        href="/signup"
                        className="px-5 py-3 hover:bg-gray-100"
                    >
                        Create Account
                    </Link>

                    </div>
                ) : (

                    <div>

                        {/* VIEW ORDERS */}
                        <Link
                            href="/profile/orders"
                            className="block px-5 py-3 hover:bg-gray-100"
                        >
                            View Orders
                        </Link>

                        {user && (
                        <Link
                            href="/profile/address"
                            className="block px-5 py-3 hover:bg-gray-100"
                        >
                            Address
                        </Link>
                        )}

                        {/* ADMIN PANEL */}
                        {user?.role === "admin" && (
                            <Link
                            href="/admin"
                            className="block px-5 py-3 hover:bg-gray-100"
                            >
                            Admin Panel
                            </Link>
                        )}

                        {/* LOGOUT */}
                        <button
                            onClick={logout}
                            className="px-5 py-3 hover:bg-gray-100 text-left w-full"
                        >
                            Logout
                        </button>

                        </div>

                )}

                </div>

            </div>

            <Search
                size={20}
                strokeWidth={1.5}
                className="cursor-pointer"
                onClick={() => setIsSearchOpen(true)}
                />

                <div
                className="relative cursor-pointer"
                onClick={() => setCartOpen(true)}
                >
                <ShoppingBag size={20} strokeWidth={1.5} />

                <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full" />
                </div>

            </div>
      </div>
    </nav>
  );
}