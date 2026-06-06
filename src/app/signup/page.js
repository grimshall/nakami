"use client";

import { useState } from "react";

import Link from "next/link";

import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import {
  doc,
  setDoc
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";

import { useRouter } from "next/navigation";


export default function SignupPage() {

  const router = useRouter();

  const [fullName, setFullName] = useState("");

  const [phoneNumber, setPhoneNumber] = useState("");

  const [email, setEmail] = useState("");

  const [role, setRole] = useState("user");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleSignup(e) {

    e.preventDefault();

    if (password !== confirmPassword) {

      alert("Passwords do not match");

      return;
    }

    try {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      await setDoc(
        doc(db, "users", user.uid),
        {
          fullName,
          phoneNumber,
          email,
          role,
          createdAt: new Date(),

        }
      );
      await fetch("/api/send-welcome-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                fullName,
            }),
            });

            
      router.push("/");

    } catch (error) {

      alert(error.message);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f5f3] px-6">

      <form
        onSubmit={handleSignup}
        className="w-full max-w-[400px]"
      >

        <h1 className="text-5xl font-bold mb-14">
          CREATE ACCOUNT
        </h1>

        <div className="space-y-7">

          <div>
            <p className="text-xs tracking-[4px] uppercase mb-3">
              Full Name
            </p>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border rounded-full px-6 py-4 bg-transparent"
              required
            />
          </div>

          <div>
            <p className="text-xs tracking-[4px] uppercase mb-3">
              Email
            </p>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-full px-6 py-4 bg-transparent"
              required
            />
          </div>

          <div>
            <p className="text-xs tracking-[4px] uppercase mb-3">
              Phone Number
            </p>

            <input
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full border rounded-full px-6 py-4 bg-transparent"
              required
            />
          </div>

                  <div className="mt-6">
            <label className="block mb-3 text-[13px] tracking-[4px] uppercase">
              Account Type
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-black rounded-full px-6 py-4 outline-none bg-white"
            >
              <option value="user">Regular User</option>
              <option value="admin">Admin</option>
            </select>
          </div>


          <div>
            <p className="text-xs tracking-[4px] uppercase mb-3">
              Password
            </p>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-full px-6 py-4 bg-transparent"
              required
            />
          </div>

          <div>
            <p className="text-xs tracking-[4px] uppercase mb-3">
              Confirm Password
            </p>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded-full px-6 py-4 bg-transparent"
              required
            />
          </div>

          <button
            className="w-full bg-black text-white rounded-full py-5 tracking-[5px] mt-6"
          >
            CREATE
          </button>

          <p className="text-center mt-6 text-sm">
            Already have an account?{" "}

            <Link
                href="/login"
                className="text-blue-600 hover:underline"
            >
                Log in
            </Link>
            </p>

        </div>

      </form>

    </main>
  );
}