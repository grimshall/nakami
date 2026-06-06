"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  orderBy,
  query,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminOrdersPage() {

  const [orders, setOrders] = useState([]);
  const [trackingInputs, setTrackingInputs] = useState({});

  useEffect(() => {

    async function fetchOrders() {

      const q = query(
        collection(db, "orders"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      localStorage.setItem(
        "lastSeenOrderCount",
        snapshot.size
        );

      const orderList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(orderList);

    }

    fetchOrders();

  }, []);

  const deliveryOptions = [
  "Processing",
  "Packed",
  "Shipped",
  "Out For Delivery",
  "Delivered",
];

async function updateDelivery(orderId, field, value) {

  try {

    await updateDoc(doc(db, "orders", orderId), {
      [field]: value,
    });

    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, [field]: value }
          : order
      )
    );

  } catch (error) {

    console.log(error);

  }

}

function handleTrackingInput(orderId, field, value) {

  setTrackingInputs((prev) => ({
    ...prev,
    [orderId]: {
      ...prev[orderId],
      [field]: value,
    },
  }));

}

  return (

    <>
    
      <Navbar />

      <div className="flex min-h-screen bg-[#f8f8f8]">

        <AdminSidebar />

        <div className="flex-1 p-10">

          {/* TOP */}
          <div className="mb-10">

            <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-3">

              Management

            </p>

            <h1 className="text-5xl font-black uppercase">

              Orders

            </h1>

          </div>

          {/* TABLE */}
          <div className="bg-white border border-gray-200 rounded-[24px] overflow-hidden">

            <table className="w-full">

              <thead className="border-b border-gray-200 bg-[#fafafa]">

                <tr>

                  <th className="text-left p-6">
                    Order ID
                  </th>

                  <th className="text-left p-6">
                    Customer
                  </th>

                  <th className="text-left p-6">
                    Email
                  </th>

                  <th className="text-left p-6">
                    Payment
                  </th>

                  <th className="text-left p-6">
                    Delivery
                  </th>

                  <th className="text-left p-6">
                    Items
                  </th>

                  <th className="text-left p-6">
                    Total
                  </th>

                  <th className="text-left p-6">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {orders.map((order) => (

                  <tr
                    key={order.id}
                    className="border-b border-gray-100"
                  >

                    <td className="p-6 font-medium">

                        NK-{order.id.slice(-6).toUpperCase()}

                    </td>

                    <td className="p-6">

                      {order.shippingData?.fullName || "Unknown"}

                    </td>

                    <td className="p-6 text-gray-500">

                      {order.shippingData?.email || "No Email"}

                    </td>

                    <td className="p-6">

                      <span className="text-green-600 font-medium">

                        {order.paymentStatus}

                      </span>

                    </td>

                  <td className="p-6">

                    <div className="flex flex-col gap-3">

                      <select
                        value={order.deliveryStatus || "Processing"}
                        onChange={(e) =>
                          updateDelivery(
                            order.id,
                            "deliveryStatus",
                            e.target.value
                          )
                        }
                        className="border border-gray-300 rounded-lg px-3 py-2 outline-none"
                      >

                        {deliveryOptions.map((status) => (

                          <option
                            key={status}
                            value={status}
                          >

                            {status}

                          </option>

                        ))}

                      </select>

                      {(order.deliveryStatus === "Shipped" ||
                        order.deliveryStatus === "Out For Delivery") && (

                        <div className="flex flex-col gap-2">

                          <input
                            type="text"
                            placeholder="Courier"
                            value={
                              trackingInputs[order.id]?.courier ??
                              order.courier ??
                              ""
                            }
                            onChange={(e) =>
                              handleTrackingInput(
                                order.id,
                                "courier",
                                e.target.value
                              )
                            }
                            className="border border-gray-300 rounded-lg px-3 py-2 outline-none"
                          />

                            <input
                              type="text"
                              placeholder="Tracking Number"
                              value={
                                trackingInputs[order.id]?.trackingNumber ??
                                order.trackingNumber ??
                                ""
                              }
                              onChange={(e) =>
                                handleTrackingInput(
                                  order.id,
                                  "trackingNumber",
                                  e.target.value
                                )
                              }
                              className="border border-gray-300 rounded-lg px-3 py-2 outline-none"
                            />

                            <button
                              onClick={async () => {

                                const trackingData =
                                  trackingInputs[order.id];

                                if (!trackingData) return;

                                await updateDoc(
                                  doc(db, "orders", order.id),
                                  {
                                    courier:
                                      trackingData.courier || "",

                                    trackingNumber:
                                      trackingData.trackingNumber || "",
                                  }
                                );

                                setOrders((prev) =>
                                  prev.map((o) =>
                                    o.id === order.id
                                      ? {
                                          ...o,
                                          courier:
                                            trackingData.courier || "",

                                          trackingNumber:
                                            trackingData.trackingNumber || "",
                                        }
                                      : o
                                  )
                                );

                              }}
                              className="bg-black text-white rounded-lg px-4 py-2 text-sm"
                            >

                              Save Tracking

                            </button>

                        </div>

                      )}

                    </div>

                  </td>

                    <td className="p-6">

                      {order.items?.length || 0}

                    </td>

                    <td className="p-6 font-semibold">

                      RM {order.total}

                    </td>

                    <td className="p-6 text-gray-500">

                      {order.createdAt
                        ? new Date(
                            order.createdAt.seconds * 1000
                          ).toLocaleDateString()
                        : "-"}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </>
  );
}