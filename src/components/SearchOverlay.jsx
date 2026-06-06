"use client";

import { X, Search } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import { useEffect, useState, } from "react";

import Link from "next/link";

export default function SearchOverlay() {

  const [products, setProducts] =
  useState([]);

  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
  } = useSearch();
  
  useEffect(() => {

  async function fetchProducts() {

    const snapshot = await getDocs(
      collection(db, "products")
    );

    const productList =
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

    setProducts(productList);

  }

  fetchProducts();

}, []);

  if (!isSearchOpen) return null;

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm">

      <div className="bg-white w-full border-b border-gray-200 px-8 py-6">

        <div className="max-w-[1200px] mx-auto flex items-center gap-4">

          <div className="flex-1 flex items-center border border-black rounded-full px-6 py-4">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-lg"
            />

            <Search size={22} />
          </div>

          <button onClick={() => setIsSearchOpen(false)}>
            <X size={30} />
          </button>
        </div>

        {/* SEARCH RESULTS */}
        <div className="max-w-[1200px] mx-auto mt-10">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            {filteredProducts
              .slice(0, 4)
              .map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                onClick={() => setIsSearchOpen(false)}
              >
                <div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[300px] object-cover"
                  />

                  <h3 className="mt-3 font-medium">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {product.brand}
                  </p>
                </div>
              </Link>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}