"use client";

import { useState } from "react";

import Link from "next/link";

import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "@/lib/firebase";

import { useRouter } from "next/navigation";


export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function handleLogin(e) {

    e.preventDefault();

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.push("/");

    } catch (error) {

      alert(error.message);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f5f3]">

      <form
        onSubmit={handleLogin}
        className="w-full max-w-[450px]"
      >

        <h1 className="text-5xl font-bold mb-12">
          LOGIN
        </h1>

        <div className="space-y-8">

          <input
            type="email"
            placeholder="EMAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-full px-6 py-4 bg-transparent"
          />

          <input
            type="password"
            placeholder="PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-full px-6 py-4 bg-transparent"
          />

          <button
            className="w-full bg-black text-white rounded-full py-5 tracking-[4px]"
          >
            Log In
          </button>

          <p className="text-center mt-6 text-sm">
            Don&apos;t have an account?{" "}

            <Link
                href="/signup"
                className="text-blue-600 hover:underline"
            >
                Sign up
            </Link>
            </p>

        </div>

      </form>

    </main>
  );
}