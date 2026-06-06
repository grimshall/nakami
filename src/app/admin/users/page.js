"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";

export default function UsersPage() {

  const [users, setUsers] = useState([]);

  async function fetchUsers() {

    const snapshot = await getDocs(
      collection(db, "users")
    );

    const usersList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setUsers(usersList);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f7f7f7] flex">

        <AdminSidebar />

        <section className="flex-1 p-8">

        <div className="bg-white rounded-3xl border border-gray-200 p-8">

          <div className="flex items-center justify-between mb-8">

            <div>

              <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-2">
                Management
              </p>

              <h1 className="text-4xl font-black">
                USERS
              </h1>

            </div>

            <p className="text-gray-500">
              {users.length} users
            </p>

          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200">

            <table className="w-full">

              <thead className="bg-gray-50 border-b border-gray-200">

                <tr>

                <th className="text-left px-6 py-4">
                User ID
                </th>

                  <th className="text-left px-6 py-4">
                    Full Name
                  </th>

                  <th className="text-left px-6 py-4">
                    Email
                  </th>

                  <th className="text-left px-6 py-4">
                    Phone
                  </th>

                  <th className="text-left px-6 py-4">
                    Role
                  </th>

                </tr>

              </thead>

              <tbody>

                {users.map((user) => (

                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >

                    <td className="px-6 py-5 text-gray-500">
                    {user.id.slice(0, 8)}...
                    </td>

                    <td className="px-6 py-5 font-medium">
                      {user.fullName}
                    </td>

                    <td className="px-6 py-5">
                      {user.email}
                    </td>

                    <td className="px-6 py-5">
                      {user.phoneNumber}
                    </td>

                    <td className="px-6 py-5">

                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        user.role === "admin"
                          ? "bg-black text-white"
                          : "bg-gray-100"
                      }`}>

                        {user.role}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

          </section>

      </main>
    </>
  );
}