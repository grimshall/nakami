"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import { addDoc, collection, getDocs, updateDoc, doc, } from "firebase/firestore";
import { db } from "@/lib/firebase";
import AdminSidebar from "@/components/AdminSidebar";



import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingBag,
  CreditCard,
  Gift,
  Search,
  Bell,
  Calendar,
} from "lucide-react";

export default function AdminPage() {

  const [searchQuery, setSearchQuery] =
  useState("");

  const [selectedProducts, setSelectedProducts] = useState([]);

  const [products, setProducts] = useState([]);

  const filteredProducts =
  products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const [promotionType, setPromotionType] = useState("Free Delivery");

  const [promotionName, setPromotionName] = useState("");

  const [promotionDescription, setPromotionDescription] = useState("");

  const [startDate, setStartDate] =
  useState("");

  const [endDate, setEndDate] =
  useState("");

  const [promotionActive, setPromotionActive] = useState(false);

  const pathname = usePathname();
  
  useEffect(() => {

  fetchProducts();
  checkPromotionStatus();

}, []);


  function toggleProduct(id) {

  if (selectedProducts.includes(id)) {

    setSelectedProducts(
      selectedProducts.filter((p) => p !== id)
    );

  } else {

    setSelectedProducts([
      ...selectedProducts,
      id,
    ]);

  }

}

async function savePromotion() {

  if (selectedProducts.length === 0) {

    alert("Please select the product below");

    return;
  }

  try {
      const oldPromotions = await getDocs(
    collection(db, "promotions")
  );

  oldPromotions.forEach(async (promoDoc) => {

    await updateDoc(
      doc(db, "promotions", promoDoc.id),
      {
        active: false,
      }
    );

  });


    await addDoc(collection(db, "promotions"), {
      name: promotionName,
      type: promotionType,
      products: selectedProducts,
      description: promotionDescription,
      active: true,
      startDate,
      endDate,
      createdAt: new Date(),
    });

    alert("Promotion Submitted!");

    setPromotionActive(true);

  } catch (error) {

    console.error(error);
    alert("Failed to save promotion");

  }

}

async function stopPromotion() {

  try {

    const querySnapshot = await getDocs(
      collection(db, "promotions")
    );

    querySnapshot.forEach(async (promoDoc) => {

      await updateDoc(
        doc(db, "promotions", promoDoc.id),
        {
          active: false,
        }
      );

    });

    alert("Promotion Stopped!");

    setPromotionActive(false);

    // CLEAR FORM
  setPromotionName("");

  setPromotionType("Free Delivery");

  setPromotionDescription("");

  setSelectedProducts([]);

  } catch (error) {

    console.error(error);

  }

}

async function fetchProducts() {

  const snapshot = await getDocs(
    collection(db, "products")
  );

  const productList = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setProducts(productList);

}

async function checkPromotionStatus() {

  const snapshot = await getDocs(
    collection(db, "promotions")
  );

  const activePromoDoc = snapshot.docs.find(
    (doc) => doc.data().active === true
  );

  if (activePromoDoc) {

    const promoData = activePromoDoc.data();

    setPromotionActive(true);

    // RESTORE FORM VALUES
    setPromotionName(
      promoData.name || ""
    );

    setPromotionType(
      promoData.type || "Free Delivery"
    );

    setSelectedProducts(
      promoData.products || []
    );

    setPromotionDescription(
      promoData.description || ""
    );

  } else {

    setPromotionActive(false);

  }

}

  return (

  <>
    <Navbar />

    <main className="min-h-screen bg-[#f7f7f7] flex">
    <AdminSidebar />


      {/* CONTENT */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* TOPBAR */}
        <div className="bg-white border border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm">

          <div className="flex items-center gap-4 flex-1">

            <input
              type="text"
              placeholder="Offers"
              className="w-full outline-none text-lg"
            />

          </div>

          <div className="flex items-center gap-5 ml-8">
            <Search size={20} className="cursor-pointer" />
            <Bell size={20} className="cursor-pointer" />

            <button className="bg-black text-white px-5 py-2 rounded-xl text-sm font-semibold tracking-wide">
              ADMIN
            </button>
          </div>

        </div>

        {/* TABS */}
        <div className="mt-6 bg-white border border-gray-200 rounded-2xl px-6 py-4 flex items-center justify-center gap-16">

          <button className="font-semibold border-b-2 border-blue-600 pb-2 px-4">
            Promotions
          </button>

          <button className="font-semibold text-gray-400 pb-2 px-4">
            Coupons
          </button>

          <button className="font-semibold text-gray-400 pb-2 px-4">
            Banners
          </button>

        </div>

        {/* MAIN CARD */}
        <div className="mt-6 bg-white border border-gray-200 rounded-3xl p-10 shadow-sm">

          {/* HEADER */}
          <div className="flex items-center justify-between mb-10">

            <h2 className="text-2xl font-bold">
              Create New Promotion
            </h2>

            <button
            onClick={savePromotion}
            className="bg-black text-white px-6 py-3 rounded-2xl font-semibold"
          >
            Submit Promo
          </button>

          {promotionActive && (

              <button
                onClick={stopPromotion}
                className="bg-red-500 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-red-600 transition"
              >
                Stop Promotion
              </button>

            )}

          </div>

        <div
          className={`transition-all duration-300 ${
            promotionActive
              ? "opacity-50 pointer-events-none"
              : "opacity-100"
          }`}
        >

          {/* FORM GRID */}
          <div className="grid grid-cols-2 gap-12">

            {/* LEFT */}
            <div>

              <div className="mb-8">
                <label className="block text-sm font-semibold mb-3">
                  Promotion Name
                </label>

                <input
                  type="text"
                  placeholder="Special Delivery Week"
                  value={promotionName}
                  onChange={(e) =>
                    setPromotionName(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">
                  Promotion Image
                </label>

                <div className="w-full h-[220px] rounded-2xl overflow-hidden relative bg-yellow-300 flex items-center justify-center">

                  <img
                    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop"
                    alt="promo"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-black/10" />

                  <div className="relative z-10 text-white text-left w-full px-8">
                    <h3 className="text-3xl font-black">
                      Special Delivery
                    </h3>

                    <p className="mt-3 text-sm">
                      Happening Now
                    </p>
                  </div>

                </div>
              </div>

            </div>

            {/* RIGHT */}
            <div>

              <div className="mb-8">
                <label className="block text-sm font-semibold mb-3">
                  Discount Type
                </label>

              <select
                value={promotionType}
                onChange={(e) =>
                  setPromotionType(e.target.value)
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none bg-white"
              >
                <option>Free Delivery</option>
                <option>10% Discount</option>
                <option>20% Discount</option>
              </select>

              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">

                <input
                  type="datetime-local"
                  value={startDate}
                  min={new Date().toISOString().slice(0, 16)}
                  onChange={(e) =>
                    setStartDate(e.target.value)
                  }
                  disabled={promotionActive}
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none disabled:bg-gray-100"
                />

                  <input
                    type="datetime-local"
                    value={endDate}
                    min={startDate || new Date().toISOString().slice(0, 16)}
                    onChange={(e) =>
                      setEndDate(e.target.value)
                    }
                    disabled={promotionActive}
                    className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none disabled:bg-gray-100"
                  />

              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">
                  Description of Promo
                </label>

                <textarea
                  rows={6}
                  placeholder="Type some notes"
                  value={promotionDescription}
                  onChange={(e) =>
                    setPromotionDescription(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-2xl px-4 py-4 outline-none resize-none"
                />
              </div>

            </div>

          </div>

          {/* TABLE */}
          <div className="mt-14">

            <h3 className="text-2xl font-bold mb-2">
              Product Selection
            </h3>

            <p className="text-gray-500 mb-6">
              Select products to include in this promotion.
            </p>

    <div className="bg-[#f8f8f8] rounded-xl px-4 py-3 mb-6 border border-gray-200">

      <input
        type="text"
        placeholder="Search products"
        value={searchQuery}
        onChange={(e) =>
          setSearchQuery(e.target.value)
        }
        className="bg-transparent outline-none w-full"
      />

    </div>

            <div className="border border-gray-200 rounded-2xl overflow-hidden">

              <table className="w-full">

                <thead className="bg-[#fafafa] border-b border-gray-200">
                  <tr>
                    <th className="text-left px-6 py-4 font-semibold">Product Name</th>
                    <th className="text-left px-6 py-4 font-semibold">SKU</th>
                    <th className="text-left px-6 py-4 font-semibold">Price</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      onClick={() => toggleProduct(product.id)}
                      className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                        selectedProducts.includes(product.id)
                          ? "bg-yellow-50"
                          : ""
                      }`}
                    >

                      <td className="px-6 py-4 flex items-center gap-4">

                        <input
                          type="checkbox"
                          checked={selectedProducts.includes(product.id)}
                          readOnly
                        />

                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={product.image}
                            alt="product"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <span className="font-medium">
                          {product.name}
                        </span>

                      </td>

                      <td className="px-6 py-4 text-gray-500">
                        #45R04
                      </td>

                      <td className="px-6 py-4 font-semibold">
                        RM {product.price}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>
      </section>

    </main>

    </>
  );
}
