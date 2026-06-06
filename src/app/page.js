"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import SearchOverlay from "@/components/SearchOverlay";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function Home() {

  const [products, setProducts] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [sortType, setSortType] = useState("newest");

  const [showFilter, setShowFilter] =
  useState(false);

  const [selectedCategories, setSelectedCategories] =
  useState([]);

  const categories = [
  "Shirt",
  "Pants",
  "Jacket",
  "Footwear",
  "Accessories",
  ];
  

  useEffect(() => {
    fetchProducts();
    fetchPromotions();
  }, []);

  async function fetchProducts() {
  try {

    const querySnapshot = await getDocs(
      collection(db, "products")
    );

    const productsArray = [];

    querySnapshot.forEach((doc) => {
      productsArray.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    setProducts(productsArray);

  } catch (error) {
    console.error(error);
  }
}

async function fetchPromotions() {

  const snapshot = await getDocs(
    collection(db, "promotions")
  );

  const promoList = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setPromotions(promoList);

}

const sortedProducts = [...products].sort((a, b) => {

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

const filteredProducts =
  sortedProducts.filter((product) => {

    if (selectedCategories.length === 0) {
      return true;
    }

    return selectedCategories.includes(
      product.type
    );

});

return (
  
    <main className="min-h-screen bg-white">
      <SearchOverlay />
      <Navbar />

      {/* PAGE HEADER */}
      <section className="max-w-[1400px] mx-auto px-8 pt-20">

        <h1 className="text-5xl font-bold tracking-tight">
          NEW ARRIVALS
        </h1>

        <div className="flex justify-between items-center mt-10">

          <div className="relative">

  <button
    onClick={() =>
      setShowFilter(!showFilter)
    }
    className="
      border border-gray-300
      rounded-full
      px-6 py-3
      text-sm
      bg-white
    "
  >
    Filter
  </button>

  {showFilter && (

    <div
      className="
        absolute
        top-16
        left-0
        bg-white
        border
        border-gray-200
        rounded-2xl
        shadow-xl
        p-5
        w-[220px]
        z-50
      "
    >

      <div className="flex flex-col gap-4">

        {categories.map((category) => (

          <label
            key={category}
            className="
              flex
              items-center
              gap-3
              text-sm
              cursor-pointer
            "
          >

            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => {

                if (
                  selectedCategories.includes(category)
                ) {

                  setSelectedCategories(
                    selectedCategories.filter(
                      (item) =>
                        item !== category
                    )
                  );

                } else {

                  setSelectedCategories([
                    ...selectedCategories,
                    category,
                  ]);

                }

              }}
            />

            {category}

          </label>

        ))}

      </div>

    </div>

  )}

</div>

          <p className="text-sm text-gray-500">
            {products.length} products
          </p>

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="border border-gray-300 rounded-full px-6 h-[56px] outline-none"
          >
            <option value="newest">Newest</option>
            <option value="low">Price Low</option>
            <option value="high">Price High</option>
          </select>

        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="max-w-[1400px] mx-auto px-8 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              promotions={promotions}
            />
          ))}

        </div>

      </section>
    </main>
  );
}