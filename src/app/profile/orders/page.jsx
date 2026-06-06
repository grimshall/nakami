"use client";

import Link from "next/link";
import React from "react";
import Navbar from "@/components/Navbar";
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";

import { db, auth } from "@/lib/firebase";

import { signOut } from "firebase/auth";

import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";

export default function OrdersPage() {

  const [orders, setOrders] = useState([]);

  const [expandedOrder, setExpandedOrder] =
  useState(null);

  const { user } = useAuth();

  async function handleLogout() {

  try {

    await signOut(auth);

    window.location.href = "/login";

  } catch (error) {

    console.log(error);

  }

}

  const [addresses, setAddresses] =
  useState([]);

  useEffect(() => {

async function fetchOrders() {

  if (!user) return;

  const q = query(
  collection(db, "orders"),
  where("userId", "==", user.uid),
  orderBy("createdAt", "desc")
);

  const snapshot = await getDocs(q);

  const orderList = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setOrders(orderList);

}


  async function fetchAddresses() {

    if (!user) return;

    const q = query(
  collection(db, "addresses"),
  where("userId", "==", user.uid)
);

const snapshot = await getDocs(q);

    const userAddresses = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setAddresses(userAddresses);

  }

  fetchAddresses();

  fetchOrders();

}, [user]);

  const defaultAddress =
  addresses.find(
    (address) => address.isDefault
  );


  return (


  <>
  
    <Navbar />

    <div className="min-h-screen bg-[#f8f8f8] px-10 py-16">

      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-14">

        <h1 className="text-6xl font-black uppercase">
          My Account
        </h1>

        <button 
         onClick={handleLogout}
        className="border border-gray-300 px-8 py-4 rounded-full uppercase tracking-[0.25em] text-sm">

          Log Out

        </button>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-14">

        {/* LEFT SIDE */}
        <div>

          <h2 className="text-4xl font-black uppercase mb-8">

            Order History

          </h2>

          <div className="overflow-hidden rounded-[24px] border border-gray-200 bg-white">

            <table className="w-full">

              <thead className="border-b border-gray-200 bg-[#fafafa]">

                <tr>

                  <th className="text-left p-6">
                    Order
                  </th>

                  <th className="text-left p-6">
                    Date
                  </th>

                  <th className="text-left p-6">
                    Payment Status
                  </th>

                  <th className="text-left p-6">
                    Delivery Status
                  </th>

                  <th className="text-left p-6">
                    Total
                  </th>

                </tr>

              </thead>

<tbody>

  {orders.length === 0 ? (

    <tr>

      <td
        colSpan="5"
        className="text-center py-16 text-gray-500"
      >

        You have not ordered anything yet.

      </td>

    </tr>

  ) : (

        orders.map((order) => (
          <React.Fragment key={order.id}>

          <tr
            key={order.id}
            className="border-b border-gray-100 cursor-pointer hover:bg-gray-50"
            onClick={() =>
              setExpandedOrder(
                expandedOrder === order.id
                  ? null
                  : order.id
              )
            }
          >

          <td className="p-6 font-medium">
              NK-{order.id.slice(-6).toUpperCase()}
          </td>

          <td className="p-6 text-gray-500">

            {new Date(
              order.createdAt.seconds * 1000
            ).toLocaleDateString()}

          </td>

          <td className="p-6">

            <span className="text-green-600 font-medium">

              {order.paymentStatus}

            </span>

          </td>

        <td className="p-6">

    <div className="flex flex-col gap-2">

      <span className="font-medium">

        {order.deliveryStatus}

      </span>

      {order.courier && (

        <span className="text-sm text-gray-500">

          Courier: {order.courier}

        </span>

      )}

            {order.trackingNumber && (

              <span className="text-sm text-gray-500">

                Tracking:
                {" "}
                {order.trackingNumber}

              </span>

            )}

            {order.trackingNumber && (

              <a
                href={`https://www.jtexpress.my/tracking?trackingNo=${order.trackingNumber}`}
                target="_blank"
                className="text-sm underline mt-1"
              >

                Track Parcel

              </a>

            )}

          </div>

        </td>

          <td className="p-6 font-semibold">

            RM {order.total}

          </td>

        </tr>

        {expandedOrder === order.id && (

    <tr className="bg-gray-50 border-t-0">

      <td
        colSpan="5"
        className="p-8 bg-gray-50"
      >

        <h3 className="font-bold mb-6 uppercase text-sm tracking-[0.2em] text-gray-500">
          Order Items
        </h3>

        <div className="space-y-6">

          {order.items?.map((item, index) => (

            <div
              key={index}
              className="flex items-center gap-6 border border-gray-200 rounded-2xl p-4 bg-white"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
              />

              <div className="flex-1">

                <h3 className="font-bold text-lg">

                  {item.name}

                </h3>

                <p className="text-gray-500">

                  {item.brand}

                </p>

                <div className="flex gap-6 mt-2 text-sm text-gray-600">

                  <span>
                    Size: {item.size}
                  </span>

                  <span>
                    Qty: {item.quantity}
                  </span>

                </div>

              </div>

              <div className="font-bold text-lg">

                RM {item.price}

              </div>

            </div>

          ))}

        </div>

      </td>

    </tr>

  )}
 </React.Fragment>
    ))

  )}

</tbody>

            </table>

          </div>

        </div>

{/* RIGHT SIDE */}
<div>

  <h2 className="text-4xl font-black uppercase mb-8">

    Account Details

  </h2>

  <div className="bg-white border border-gray-200 rounded-[24px] p-8">

      {defaultAddress ? (

        <>

          <div className="mt-10 text-lg leading-relaxed text-gray-700 space-y-1">

            <p>
              {defaultAddress.fullName}
            </p>

            <p>
              {defaultAddress.address1}
            </p>

            {defaultAddress.address2 && (

              <p>
                {defaultAddress.address2}
              </p>

            )}

            <p>
              {defaultAddress.city}
            </p>

            <p>
              {defaultAddress.state}
            </p>

            <p>
              {defaultAddress.postalCode}
            </p>

            <p>
              {defaultAddress.country}
            </p>

          </div>

        </>

      ) : (

        <p className="text-gray-400 mt-6">

          No address added yet.

        </p>

      )}
      </div>

      </div>

      </div>

    </div>
  </>
  );
}