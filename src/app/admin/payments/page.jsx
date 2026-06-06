"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminPaymentPage() {

  const [payments, setPayments] = useState([]);

  useEffect(() => {

    async function fetchPayments() {

      const q = query(
        collection(db, "orders"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const paymentList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPayments(paymentList);

    }

    fetchPayments();

  }, []);

  return (

    <>

      <Navbar />

      <div className="flex min-h-screen bg-[#f8f8f8]">

        <AdminSidebar />

        <div className="flex-1 p-10">

          {/* HEADER */}
          <div className="mb-10">

            <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-3">

              Finance

            </p>

            <h1 className="text-5xl font-black uppercase">

              Payments

            </h1>

          </div>

          {/* TABLE */}
          <div className="bg-white border border-gray-200 rounded-[24px] overflow-hidden">

            <table className="w-full">

              <thead className="bg-[#fafafa] border-b border-gray-200">

                <tr>

                  <th className="text-left p-6">
                    Payment ID
                  </th>

                  <th className="text-left p-6">
                    Customer
                  </th>

                  <th className="text-left p-6">
                    Email
                  </th>

                  <th className="text-left p-6">
                    Amount
                  </th>

                  <th className="text-left p-6">
                    Status
                  </th>

                  <th className="text-left p-6">
                    Receipt
                  </th>

                  <th className="text-left p-6">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {payments.map((payment) => (

                  <tr
                    key={payment.id}
                    className="border-b border-gray-100"
                  >

                    <td className="p-6 text-sm text-gray-500">

                      {payment.paymentIntentId || "-"}

                    </td>

                    <td className="p-6 font-medium">

                      {payment.shippingData?.fullName}

                    </td>

                    <td className="p-6 text-gray-500">

                      {payment.shippingData?.email}

                    </td>

                    <td className="p-6 font-semibold">

                      RM {payment.total}

                    </td>

                    <td className="p-6">

                      <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">

                        Paid

                      </span>

                    </td>

                    <td className="p-6">

                      {payment.receiptUrl ? (

                        <a
                          href={`https://dashboard.stripe.com/test/payments/${payment.paymentIntentId}`}
                          target="_blank"
                          className="underline text-black"
                        >

                          View Receipt

                        </a>

                      ) : (

                        "-"

                      )}

                    </td>

                    <td className="p-6 text-gray-500">

                      {payment.createdAt
                        ? new Date(
                            payment.createdAt.seconds * 1000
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