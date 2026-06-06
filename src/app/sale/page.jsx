"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import SearchOverlay from "@/components/SearchOverlay";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function SalePage() {

  const [products, setProducts] = useState([]);

  const [promotions, setPromotions] = useState([]);

  const [saleProducts, setSaleProducts] =
    useState([]);

  const [promoType, setPromoType] =
  useState("");

  const [promoCampaignName, setPromoCampaignName] =
  useState("FLASH SALE");
  
  const [timeLeft, setTimeLeft] =
  useState(null);

  const [activePromo, setActivePromo] =
  useState(null);

  const [sortType, setSortType] =
    useState("newest");

  const [showFilter, setShowFilter] =
  useState(false);

  const [selectedCategories, setSelectedCategories] =
  useState([]);

  useEffect(() => {

    fetchData();

  }, []);

  async function fetchData() {

    try {

      // FETCH PRODUCTS
      const productSnapshot = await getDocs(
        collection(db, "products")
      );

      const productList =
        productSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

      setProducts(productList);

      // FETCH PROMOTIONS
      const promoSnapshot = await getDocs(
        collection(db, "promotions")
      );

      const promoList =
        promoSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

      setPromotions(promoList);

     // FIND ACTIVE PROMOTION
const activePromo = promoList.find(
  (promo) => promo.active === true
);

setActivePromo(activePromo);

setPromoCampaignName(
  activePromo?.name || "FLASH SALE"
);

setPromoType(activePromo?.type || "");

      if (!activePromo) {

        setSaleProducts([]);

        return;
      }

      // FILTER SALE PRODUCTS
      const filtered =
        productList.filter((product) =>
          activePromo.products.includes(
            product.id
          )
        );

      setSaleProducts(filtered);

    } catch (error) {

      console.error(error);

    }

  }

let promoHeadline = "";
let promoSubtext = "";

if (promoType.includes("%")) {

  promoHeadline = `Up to ${promoType} Off`;

  promoSubtext =
    "Limited-time markdowns on selected pieces.";

} else if (
  promoType.toLowerCase().includes("free shipping")
) {

  promoHeadline = "Free Shipping";

  promoSubtext =
    "On selected products for a limited time.";

} else {

  promoHeadline = promoType;

  promoSubtext =
    "Exclusive offers available now.";

}

function toggleCategory(category) {

  if (
    selectedCategories.includes(category)
  ) {

    setSelectedCategories(
      selectedCategories.filter(
        (item) => item !== category
      )
    );

  } else {

    setSelectedCategories([
      ...selectedCategories,
      category,
    ]);

  }

}
  // SORT
  const filteredProducts =
  selectedCategories.length === 0
    ? saleProducts
    : saleProducts.filter((product) =>
        selectedCategories.includes(
        product.type?.toLowerCase()
        )
      );

const sortedProducts =
  [...filteredProducts].sort((a, b) => {

    if (sortType === "low") {
      return a.price - b.price;
    }

    if (sortType === "high") {
      return b.price - a.price;
    }

    return (
      b.createdAt?.seconds || 0
    ) - (
      a.createdAt?.seconds || 0
    );

  });

    useEffect(() => {

  if (!activePromo?.endDate) return;

  const interval = setInterval(() => {

    const now = new Date().getTime();

    const end =
      new Date(activePromo.endDate).getTime();

    const distance = end - now;

    if (distance <= 0) {

      clearInterval(interval);

      setTimeLeft(null);

      return;
    }

    const days =
      Math.floor(
        distance / (1000 * 60 * 60 * 24)
      );

    const hours =
      Math.floor(
        (distance %
          (1000 * 60 * 60 * 24)) /
          (1000 * 60 * 60)
      );

    const minutes =
      Math.floor(
        (distance %
          (1000 * 60 * 60)) /
          (1000 * 60)
      );

    const seconds =
      Math.floor(
        (distance % (1000 * 60)) / 1000
      );

    setTimeLeft({
      days,
      hours,
      minutes,
      seconds,
    });

  }, 1000);

  return () => clearInterval(interval);

}, [activePromo]);

  return (

    <main className="min-h-screen bg-white">

      <SearchOverlay />

      <Navbar />

      {/* HEADER */}
{activePromo ? (

  <>
  
    {/* HERO */}
    <section className="max-w-[1400px] mx-auto px-8 pt-20">

      <p className="text-3xl font-semibold text-red-500 uppercase tracking-wide">
        {promoCampaignName}
      </p>

      <h1 className="text-[90px] leading-[0.95] font-black tracking-tight mt-6">
        Flash Sale
        <br />
        {promoHeadline}
      </h1>

      <p className="mt-6 text-gray-500 text-lg">
        {promoSubtext}
      </p>

      {timeLeft && (

  <div className="mt-10 flex justify-center">
  <div className="bg-[#1d1f2b] rounded-3xl px-10 py-7 flex items-center gap-10 text-white shadow-lg">
    
    {/* DAYS */}
    <div className="text-center">
      <h2 className="text-5xl font-bold">
        {timeLeft.days}
      </h2>
      <p className="text-sm text-gray-300 mt-2">
        Days
      </p>
    </div>

    <div className="w-[1px] h-16 bg-gray-500" />

    {/* HOURS */}
    <div className="text-center">
      <h2 className="text-5xl font-bold">
        {timeLeft.hours}
      </h2>
      <p className="text-sm text-gray-300 mt-2">
        Hours
      </p>
    </div>

    <div className="w-[1px] h-16 bg-gray-500" />

    {/* MINUTES */}
    <div className="text-center">
      <h2 className="text-5xl font-bold">
        {timeLeft.minutes}
      </h2>
      <p className="text-sm text-gray-300 mt-2">
        Minutes
      </p>
    </div>

    <div className="w-[1px] h-16 bg-gray-500" />

    {/* SECONDS */}
    <div className="text-center">
      <h2 className="text-5xl font-bold">
        {timeLeft.seconds}
      </h2>
      <p className="text-sm text-gray-300 mt-2">
        Seconds
      </p>
    </div>

  </div>
</div>

)}

      <div className="flex justify-between items-center mt-14">

<div className="relative">

  <button
    onClick={() =>
      setShowFilter(!showFilter)
    }
    className="border border-gray-300 rounded-full px-6 py-3 text-sm"
  >
    Filter
  </button>

  {showFilter && (

    <div className="absolute top-14 left-0 bg-white border border-gray-200 rounded-2xl shadow-lg p-5 w-[220px] z-50">

      <div className="space-y-4 text-sm">

        {[
          "shirt",
          "pants",
          "jacket",
          "footwear",
          "accessories",
        ].map((category) => (

          <label
            key={category}
            className="flex items-center gap-3 capitalize cursor-pointer"
          >

            <input
              type="checkbox"
              checked={selectedCategories.includes(
                category
              )}
              onChange={() =>
                toggleCategory(category)
              }
            />

            {category}

          </label>

        ))}

      </div>

    </div>

  )}

</div>

        <p className="text-sm text-gray-500">
          {sortedProducts.length} products
        </p>

        <select
          value={sortType}
          onChange={(e) =>
            setSortType(e.target.value)
          }
          className="border border-gray-300 rounded-full px-6 h-[56px] outline-none"
        >
          <option value="newest">
            Newest
          </option>

          <option value="low">
            Price Low
          </option>

          <option value="high">
            Price High
          </option>

        </select>

      </div>

    </section>

    {/* PRODUCTS */}
    <section className="max-w-[1400px] mx-auto px-8 py-16">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {sortedProducts.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            promotions={promotions}
          />

        ))}

      </div>

    </section>

  </>

) : (

  <div className="text-center py-32">

    <h2 className="text-5xl font-bold">
      No Active Promotions
    </h2>

    <p className="text-gray-500 mt-4 text-lg">
      Promotions will appear here.
    </p>

  </div>

)}

    </main>

  );

}