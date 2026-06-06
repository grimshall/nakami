"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingBag,
  CreditCard,
  Gift,
} from "lucide-react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function AdminSidebar() {

  const [hasNewOrders, setHasNewOrders] =
  useState(false);

  useEffect(() => {

  async function checkOrders() {

    const snapshot = await getDocs(
      collection(db, "orders")
    );

    const orderCount = snapshot.size;

    const lastSeenOrderCount =
      localStorage.getItem("lastSeenOrderCount") || 0;

    if (orderCount > lastSeenOrderCount) {

      setHasNewOrders(true);

    } else {

      setHasNewOrders(false);

    }

  }

  checkOrders();

}, []);

  const pathname = usePathname();

  return (

    <aside className="w-[260px] bg-white border-r border-gray-200 px-6 py-8 min-h-screen">



      <nav className="flex flex-col gap-3">

        {/* DASHBOARD */}
        <Link
          href="/admin/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            pathname === "/admin/dashboard "
              ? "bg-yellow-100"
              : "hover:bg-gray-100"
          }`}
        >
          <LayoutDashboard size={18} />
          <span className="font-medium">
            Dashboard
          </span>
        </Link>

        {/* USER */}
        <Link
          href="/admin/users"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            pathname === "/admin/users"
              ? "bg-yellow-100"
              : "hover:bg-gray-100"
          }`}
        >
          <Users size={18} />
          <span className="font-medium">
            User
          </span>
        </Link>

        {/* PRODUCT */}
        <Link
          href="/admin/products"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            pathname === "/admin/products"
              ? "bg-yellow-100"
              : "hover:bg-gray-100"
          }`}
        >
          <Package size={18} />
          <span className="font-medium">
            Product
          </span>
        </Link>

        {/* ORDER */}
        <Link
          href="/admin/orders"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            pathname === "/admin/orders"
              ? "bg-yellow-100"
              : "hover:bg-gray-100"
          }`}
        >
          <div className="relative">

            <ShoppingBag size={18} />

            {hasNewOrders && (

              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>

            )}

          </div>
          <span className="font-medium">
            Order
          </span>
        </Link>

        {/* PAYMENT */}
        <Link
          href="/admin/payments"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            pathname === "/admin/payments"
              ? "bg-yellow-100"
              : "hover:bg-gray-100"
          }`}
        >
          <CreditCard size={18} />
          <span className="font-medium">
            Payment
          </span>
        </Link>

        {/* OFFERS */}
        <Link
          href="/admin"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            pathname === "/admin"
              ? "bg-yellow-100"
              : "hover:bg-gray-100"
          }`}
        >
          <Gift size={18} />
          <span className="font-medium">
            Offers
          </span>
        </Link>

      </nav>

    </aside>

  );
}