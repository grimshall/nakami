"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import Navbar from "@/components/Navbar";

import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

import { useCart } from "@/context/CartContext";


export default function ProductDetails() {

  const params = useParams();

  const [product, setProduct] = useState(null);

  const [promotions, setPromotions] = useState([]);

  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState("");

  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {

    fetchProduct();
    fetchPromotions();
  }, []);

  async function fetchProduct() {

    try {

      const docRef = doc(db, "products", params.id);

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {

      const productData = {
        id: docSnap.id,
        ...docSnap.data(),
      };

      setProduct(productData);

      setSelectedImage(
        productData.images?.[0] || productData.image
      );

      }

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

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

    const activePromotion = promotions.find(
    (promo) =>
      promo.active &&
      promo.products?.includes(product?.id)
  );

  let discountedPrice = product?.price;

  if (activePromotion?.type === "10% Discount") {

    discountedPrice =
      product.price * 0.9;

  }

  if (activePromotion?.type === "20% Discount") {

    discountedPrice =
      product.price * 0.8;

  }


  return (
    <main className="bg-white text-black min-h-screen">

      <Navbar />

      <section className="max-w-[1600px] mx-auto px-6 lg:px-10 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT IMAGES */}
          <div className="flex gap-5">

           {/* THUMBNAILS */}
              <div className="hidden lg:flex flex-col gap-4">

                {product.images?.map((img, index) => (

                  <button
                    key={index}
                    onClick={() => setSelectedImage(img)}
                    className={`w-[90px] h-[120px] border p-1 transition ${
                      selectedImage === img
                        ? "border-black"
                        : "border-gray-200"
                    }`}
                  >

                    <img
                      src={img}
                      alt={`thumbnail-${index}`}
                      className="w-full h-full object-cover"
                    />

                  </button>

                ))}

              </div>

            {/* MAIN IMAGE */}
            <div className="flex-1 bg-[#f5f5f5]">

              <img
                src={selectedImage || product.image}
                alt={product.name}
                className="w-full object-cover"
              />

            </div>

          </div>

          {/* RIGHT INFO */}
          <div className="max-w-[550px]">

            <p className="uppercase tracking-[0.3em] text-[12px] text-gray-500 mb-4">
              {product.brand}
            </p>

            <h1 className="text-4xl font-bold uppercase leading-tight">
              {product.name}
            </h1>

            <div className="mt-5 flex items-center gap-4">

              <div className="flex items-center gap-4 mt-4">

                {activePromotion?.active ? (

                  <>

                    <p className="text-5xl text-red-500 font-semibold">
                      RM {discountedPrice.toFixed(0)}
                    </p>

                    <p className="text-2xl text-gray-400 line-through">
                      RM {product.price}
                    </p>

                  </>

                ) : (

                  <p className="text-5xl font-semibold">
                    RM {product.price}
                  </p>

                )}

              </div>

                {activePromotion?.active && (

                <div className="mt-4 inline-block bg-red-500 text-white text-sm px-4 py-2 rounded-full">

                  {activePromotion.type}

                </div>

              )}


              <p className="text-red-500 text-sm">
                New Arrival
              </p>

            </div>

            {/* SIZE */}
            <div className="mt-10">

              <p className="uppercase text-[12px] tracking-[0.25em] mb-4">
                Size
              </p>

              <div className="flex gap-3 flex-wrap">

                {product.sizes?.map((size) => (

                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-[72px] h-[72px] rounded-full border transition

                      ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : "border-gray-300 hover:border-black"
                      }
                    `}
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>

            {/* COLOR */}
            <div className="mt-10">

              <p className="uppercase text-[12px] tracking-[0.25em] mb-4">
                Color
              </p>

              <button className="border border-black rounded-full px-6 py-3">
                {product.color}
              </button>

            </div>

            {/* SHIPPING */}
            <div className="mt-10 space-y-3 text-[15px]">

              <p>
                Free shipping nationwide over RM500
              </p>

              <p className="text-green-600">
                In stock, ready to ship
              </p>

            </div>

            {/* ADD TO CART */}
            <button
              onClick={() => {

                if (!selectedSize) {
                  alert("Please select a size");
                  return;
                }

                addToCart({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.price,
                size: selectedSize,

                image:
                  product.images?.[0] ||
                  product.image ||
                  "",

                images:
                  product.images || [],
              });

              }}
              className="mt-10 w-full bg-black text-white h-[70px] rounded-full text-sm uppercase tracking-[0.3em] hover:opacity-90 transition"
            >
              Add To Cart
            </button>

            {/* DESCRIPTION */}
            <div className="mt-14 border-t border-gray-200 pt-10">

              <p className="leading-8 text-[15px] text-gray-700 whitespace-pre-line">
                {product.description}
              </p>

            </div>

          </div>

        </div>

      </section>
    </main>
  );
}