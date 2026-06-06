"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  collection,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";

import {
  Package,
  CreditCard,
  Users,
  ShoppingBag,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DashboardPage() {

  const [orders, setOrders] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [revenue, setRevenue] =
    useState(0);

  useEffect(() => {

    async function fetchData() {

      /* ORDERS */
      const ordersSnapshot =
        await getDocs(
          query(
            collection(db, "orders"),
            orderBy("createdAt", "desc")
          )
        );

      const orderList =
        ordersSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

      setOrders(orderList);

      /* REVENUE */
      const totalRevenue =
        orderList.reduce(
          (total, order) =>
            total + Number(order.total || 0),
          0
        );

      setRevenue(totalRevenue);

      /* PRODUCTS */
      const productsSnapshot =
        await getDocs(
          collection(db, "products")
        );

      setProducts(productsSnapshot.docs);

      /* USERS */
      const usersSnapshot =
        await getDocs(
          collection(db, "users")
        );

      setUsers(usersSnapshot.docs);

    }

    fetchData();

  }, []);

  /* CHART DATA */
const chartData = orders
  .slice(0, 7)
  .reverse()
  .map((order) => ({
    name: order.createdAt
      ? new Date(
          order.createdAt.seconds * 1000
        ).toLocaleDateString("en-MY", {
          month: "short",
          day: "numeric",
        })
      : "N/A",

    revenue: Number(order.total),
  }));

  return (

    <>
    
      <Navbar />

      <div className="flex min-h-screen bg-[#f8f8f8]">

        <AdminSidebar />

        <main className="flex-1 p-10">

          {/* HEADER */}
          <div className="mb-10">

            <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-3">
              Overview
            </p>

            <h1 className="text-5xl font-black uppercase">
              Dashboard
            </h1>

          </div>

          {/* KPI CARDS */}
          <div className="grid grid-cols-4 gap-6 mb-10">

            {/* Revenue */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  Revenue
                </h2>

                <CreditCard size={22} />

              </div>

              <h1 className="text-4xl font-black">
                RM {revenue}
              </h1>

            </div>

            {/* Orders */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  Orders
                </h2>

                <ShoppingBag size={22} />

              </div>

              <h1 className="text-4xl font-black">
                {orders.length}
              </h1>

            </div>

            {/* Products */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  Products
                </h2>

                <Package size={22} />

              </div>

              <h1 className="text-4xl font-black">
                {products.length}
              </h1>

            </div>

            {/* Users */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  Users
                </h2>

                <Users size={22} />

              </div>

              <h1 className="text-4xl font-black">
                {users.length}
              </h1>

            </div>

          </div>

          {/* REVENUE CHART */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 mb-10">

            <div className="mb-8">

              <p className="uppercase tracking-[0.2em] text-sm text-gray-500 mb-2">
                Analytics
              </p>

              <h2 className="text-3xl font-black">
                Revenue Overview
              </h2>

            </div>

            <div className="w-full h-[350px]">

              <ResponsiveContainer width="100%" height="100%">

                <LineChart data={chartData}>

                  <XAxis dataKey="name" />

                  <YAxis
                    tickFormatter={(value) => `RM ${value}`}
                    />

                  <Tooltip
                    formatter={(value) => [`RM ${value}`, "Revenue"]}/>

                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#111"
                    strokeWidth={3}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* BOTTOM GRID */}
          <div className="grid grid-cols-[1.4fr_0.8fr] gap-8">

            {/* RECENT ORDERS */}
            <div className="bg-white border border-gray-200 rounded-3xl p-8">

              <div className="flex items-center justify-between mb-8">

                <div>

                  <p className="uppercase tracking-[0.2em] text-sm text-gray-500 mb-2">
                    Orders
                  </p>

                  <h2 className="text-3xl font-black">
                    Recent Orders
                  </h2>

                </div>

                <Link
                  href="/admin/orders"
                  className="underline"
                >
                  View All
                </Link>

              </div>

              <div className="space-y-5">

                {orders.slice(0, 5).map((order) => (

                  <div
                    key={order.id}
                    className="border border-gray-200 rounded-2xl p-5 flex items-center justify-between"
                  >

                    <div>

                      <h3 className="font-bold">
                        NK-{order.id.slice(-6).toUpperCase()}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {order.shippingData?.fullName}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="font-semibold">
                        RM {order.total}
                      </p>

                      <p className="text-sm text-gray-500">
                        {order.paymentStatus}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* QUICK NAV */}
            <div className="bg-white border border-gray-200 rounded-3xl p-8">

              <p className="uppercase tracking-[0.2em] text-sm text-gray-500 mb-2">
                Navigation
              </p>

              <h2 className="text-3xl font-black mb-8">
                Quick Access
              </h2>

              <div className="flex flex-col gap-4">

                <Link
                  href="/admin/orders"
                  className="border border-gray-200 rounded-2xl p-5 hover:bg-gray-50 transition"
                >
                  Orders Management
                </Link>

                <Link
                  href="/admin/payments"
                  className="border border-gray-200 rounded-2xl p-5 hover:bg-gray-50 transition"
                >
                  Payments Overview
                </Link>

                <Link
                  href="/admin/products"
                  className="border border-gray-200 rounded-2xl p-5 hover:bg-gray-50 transition"
                >
                  Product Inventory
                </Link>

                <Link
                  href="/admin"
                  className="border border-gray-200 rounded-2xl p-5 hover:bg-gray-50 transition"
                >
                  Promotions & Offers
                </Link>

              </div>

            </div>

          </div>

        </main>

      </div>

    </>

  );

}