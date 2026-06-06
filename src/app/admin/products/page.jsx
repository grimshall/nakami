"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import AdminSidebar from "@/components/AdminSidebar";

import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function AdminProductsPage() {

  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [sizes, setSizes] = useState([]);

  const [productType, setProductType] =
  useState("");

const [selectedColor, setSelectedColor] = useState("Black");
const [customColor, setCustomColor] = useState("");
const [customColorInput, setCustomColorInput] = useState("");
const [showCustomInput, setShowCustomInput] = useState(false);

const [editingProduct, setEditingProduct] = useState(null);
const [isEditing, setIsEditing] = useState(false);

  const [imageFiles, setImageFiles] = useState([null]);
  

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

  useEffect(() => {
    fetchProducts();
  }, []);

async function handleSubmit(e) {
  e.preventDefault();

 if (
  !name ||
  !brand ||
  !productType ||
  !price ||
    (!isEditing && !imageFiles[0])
  ) {
    alert("Please fill all fields");
    return;
  }

 if (isEditing) {

  const uploadedImages = [];

  for (const image of imageFiles) {

    // skip empty slots
    if (!image) continue;

    // keep existing image URLs
    if (typeof image === "string") {

      uploadedImages.push(image);

      continue;
    }

    // upload new image files
    const formData = new FormData();

    formData.append("file", image);

    formData.append(
      "upload_preset",
      "nakami_upload"
    );

    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dw0jmmxym/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    uploadedImages.push(data.secure_url);

  }

  await updateDoc(
    doc(db, "products", editingProduct.id),
    {
      name,
      brand,
      type: productType,
      price: Number(price),
      sizes,
      color: selectedColor,
      description,
      images: uploadedImages,
      image: uploadedImages[0],
    }
  );

  setEditingProduct(null);

  setIsEditing(false);

  setName("");
  setBrand("");
  setProductType("");
  setPrice("");
  setSizes([]);
  setDescription("");
  setImageFiles([null]);
  setCustomSizes([]);
  setSelectedColor("Black");

  fetchProducts();

  return;
}

    try {

const uploadedImages = [];

for (const image of imageFiles) {

  if (!image) continue;

  /* EXISTING IMAGE URL */
  if (typeof image === "string") {

    uploadedImages.push(image);

    continue;

  }

  const formData = new FormData();

  formData.append("file", image);

  formData.append(
    "upload_preset",
    "nakami_upload"
  );

  const response = await fetch(
    "https://api.cloudinary.com/v1_1/dw0jmmxym/image/upload",
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();

  uploadedImages.push(data.secure_url);

}

      await addDoc(collection(db, "products"), {
        name,
        brand,
        type: productType,
        price: Number(price),
        images: uploadedImages,
        image: uploadedImages[0],
        sizes,
        color: selectedColor,
        description,
        createdAt: new Date(),
      });

      setName("");
      setBrand("");
      setPrice("");
      setImageFiles([null]);
      setProductType("");
      setSizes([]);
      setDescription("");
      setCustomSizes([]);
      setSelectedColor("Black");

      fetchProducts();

      alert("Product added");

    } catch (error) {
      console.log(error);
      alert("Error adding product");
    }
  }

function handleEdit(product) {

  if (editingProduct?.id === product.id) {

    setEditingProduct(null);
    setIsEditing(false);

    setName("");
    setBrand("");
    setProductType("");
    setPrice("");
    setSizes([]);
    setDescription("");
    setImageFiles([null]);

    setCustomSizes([]);
    setCustomSizeInput("");
    setShowCustomSizeInput(false);

    setCustomColor("");
    setCustomColorInput("");
    setShowCustomInput(false);

    setSelectedColor("Black");

    return;
  }

      setEditingProduct(product);
      setIsEditing(true);

      setName(product.name || "");
      setBrand(product.brand || "");
      setProductType(product.type || "");
      setPrice(product.price || "");
      setSizes(product.sizes || []);

      setSelectedColor(product.color || "Black");
      if (
        product.color &&
        product.color !== "Black" &&
        product.color !== "White"
      ) {
        setCustomColor(product.color);
      }

      setDescription(product.description || "");

      /* RESTORE IMAGES */
      if (product.images?.length > 0) {

        setImageFiles(product.images);

      } else if (product.image) {

        setImageFiles([product.image]);

      }

      }

async function handleDelete(productId) {

  const confirmed = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmed) return;

  try {

    await deleteDoc(doc(db, "products", productId));

    fetchProducts();

  } catch (error) {

    console.error(error);

  }

}

const [customSizes, setCustomSizes] =
  useState([]);

const [customSizeInput, setCustomSizeInput] =
  useState("");

const [showCustomSizeInput, setShowCustomSizeInput] =
  useState(false);

const availableSizes =
  productType === "Footwear"
    ? [
        "39",
        "40",
        "41",
        "42",
        "43",
        "44",
        ...customSizes,
      ]

    : productType === "Pants"
    ? [
        '28"',
        '30"',
        '32"',
        '34"',
        ...customSizes,
      ]

    : [
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
      ];

return (

  <>
  
    <Navbar />

    <main className="min-h-screen bg-[#f7f7f7] flex">

      <AdminSidebar />

      <section className="flex-1 p-8">

      <div className="grid grid-cols-[1.2fr_420px] gap-8">

        {/* LEFT SIDE */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8">

          <div className="flex items-center justify-between mb-8">

            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-2">
                Inventory
              </p>

              <h1 className="text-4xl font-black">
                PRODUCTS
              </h1>
            </div>

            <div className="text-gray-500">
              {products.length} products
            </div>

          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200">

            <table className="w-full">

              <thead className="bg-gray-50 border-b border-gray-200">

                <tr>
                  <th className="text-left px-6 py-4">
                    Product
                  </th>

                  <th className="text-left px-6 py-4">
                    Brand
                  </th>

                  <th className="text-left px-6 py-4">
                    Price
                  </th>
                </tr>

              </thead>

              <tbody>

                {products.map((product) => (

                  <tr
                    key={product.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />

                        <div>
                          <h2 className="font-semibold">
                            {product.name}
                          </h2>
                        </div>

                      </div>

                    </td>

                    <td className="px-6 py-5">
                      {product.brand}
                    </td>

                    <td className="px-6 py-6">

                      <div className="grid grid-cols-[120px_110px_60px] items-center">

                        <p className="font-semibold">
                          RM {product.price}
                        </p>

                        <div className="flex justify-center">

                          <button
                            onClick={() => handleEdit(product)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                              editingProduct?.id === product.id
                                ? "bg-red-500 text-white"
                                : "bg-black text-white hover:bg-gray-800"
                            }`}
                          >
                            {editingProduct?.id === product.id
                              ? "Cancel"
                              : "Edit"}
                          </button>

                        </div>

                        <div className="flex justify-center">

                          <button
                            onClick={() => handleDelete(product.id)}
                            className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition"
                          >
                            -
                          </button>

                        </div>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 h-fit sticky top-8">

        <p className="text-sm tracking-[0.3em] uppercase text-gray-400">
          {isEditing ? "Edit" : "Create"}
        </p>

        <h1 className="text-5xl font-black uppercase leading-none">
          {isEditing
            ? "Current Product"
            : "New Product"}
        </h1>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 mt-8"
          >

            <div>

            <label className="block mb-2 text-sm font-medium uppercase tracking-wide">
                Product Image
            </label>

            <div className="flex flex-col gap-4">

                {imageFiles.map((file, index) => (

                    <div
            key={index}      
            className="flex flex-col gap-3"
          >

             {typeof file === "string" && (

        <img
          src={file}
          alt="Preview"
          className="w-full h-[180px] object-cover rounded-2xl border border-gray-200"
        />

      )}

          
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {

                    const updatedFiles = [...imageFiles];

                    updatedFiles[index] = e.target.files[0] || updatedFiles[index];

                    setImageFiles(updatedFiles);

                    }}
                    className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
                />
    </div>
                ))}
                

                {imageFiles.length < 6 && (

                <button
                    type="button"
                    onClick={() =>
                    setImageFiles([...imageFiles, null])
                    }
                    className="border border-gray-200 bg-gray-100 hover:bg-gray-200 transition rounded-2xl py-4 text-sm uppercase tracking-[0.2em] text-gray-600"
                >
                    Add More Image
                </button>

                )}

            </div>

            </div>

            <div>

              <label className="block mb-2 text-sm font-medium uppercase tracking-wide">
                Product Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

            </div>


            <div>

              <label className="block mb-2 text-sm font-medium uppercase tracking-wide">
                Brand
              </label>

              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

            </div>


            {/* PRODUCT TYPE */}
<div>

  <label className="block mb-2 text-sm font-medium uppercase tracking-wide">
    Product Type
  </label>

  <select
    value={productType}
    onChange={(e) => {

  setProductType(e.target.value);

  setSizes([]);

  setCustomSizes([]);

  setShowCustomSizeInput(false);

  setCustomSizeInput("");

}}
    className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none bg-white"
  >

    <option value="">
      Select Product Type
    </option>

    <option value="Shirt">
      Shirt
    </option>

    <option value="Pants">
      Pants
    </option>

    <option value="Hoodie">
      Hoodie
    </option>

    <option value="Jacket">
      Jacket
    </option>

    <option value="Accessories">
      Accessories
    </option>

    <option value="Footwear">
      Footwear
    </option>

  </select>

</div>

            <div>

              <label className="block mb-2 text-sm font-medium uppercase tracking-wide">
                Price
              </label>

              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

                                <div className="mb-6">

                <p className="text-sm tracking-[0.25em] uppercase mb-4">
                    Sizes Available
                </p>

                <div className="grid grid-cols-3 gap-3">

                {availableSizes.map((size, index) => (

                    <label
                        key={`${size}-${index}`}
                        className="flex items-center gap-2 border rounded-xl px-4 py-3 cursor-pointer"
                    >

                        <input
                        type="checkbox"
                        checked={sizes.includes(size)}
                        onChange={(e) => {

                            if (e.target.checked) {

                            setSizes((prev) => [...prev, size]);

                            } else {

                            setSizes(
                                sizes.filter((s) => s !== size)
                            );

                            }

                        }}
                        />

                        <span>{size}</span>

                    </label>

                    ))}

                </div>

                </div>

                {/* CUSTOM SHOE SIZE */}
{(productType === "Footwear" ||
  productType === "Pants") && (

  <div className="mt-4">

    {!showCustomSizeInput ? (

      <button
        type="button"
        onClick={() =>
          setShowCustomSizeInput(true)
        }
        className="w-12 h-12 rounded-xl border border-dashed border-gray-400 flex items-center justify-center text-xl"
      >
        +
      </button>

    ) : (

      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Size"
          value={customSizeInput}
          onChange={(e) =>
            setCustomSizeInput(e.target.value)
          }
          className="border border-gray-300 rounded-xl px-4 py-3 outline-none w-[120px]"
        />

       <button
  type="button"
  onClick={() => {

    let formattedSize =
      customSizeInput.trim();

    // AUTO ADD " FOR PANTS
    if (
      productType === "Pants" &&
      !formattedSize.endsWith('"')
    ) {
      formattedSize = `${formattedSize}"`;
    }

   if (formattedSize !== "") {

  // CHECK DUPLICATE SIZE
  if (
  availableSizes.some(
    (size) =>
      size.toLowerCase() ===
      formattedSize.toLowerCase()
  )
)
 {

    alert("Size already added");

    return;
  }

  setCustomSizes((prev) => [
    ...prev,
    formattedSize,
  ]);

  setShowCustomSizeInput(false);

  setCustomSizeInput("");

}

  }}
  className="bg-black text-white px-5 rounded-xl"
>
  Add
</button>

      </div>

    )}

  </div>

)}

{/* COLORS */}
<div className="mt-8">

  <p className="text-[13px] tracking-[0.25em] uppercase mb-4">
    Colours
  </p>

  <div className="flex gap-3 flex-wrap">

    {/* BLACK */}
    <button
      type="button"
      onClick={() => setSelectedColor("Black")}
      className={`px-5 py-2 rounded-full border transition ${
        selectedColor === "Black"
          ? "bg-black text-white border-black"
          : "bg-white border-gray-300"
      }`}
    >
      Black
    </button>

    {/* WHITE */}
    <button
      type="button"
      onClick={() => setSelectedColor("White")}
      className={`px-5 py-2 rounded-full border transition ${
        selectedColor === "White"
          ? "bg-black text-white border-black"
          : "bg-white border-gray-300"
      }`}
    >
      White
    </button>

    {/* CUSTOM COLOR */}
    {customColor ? (

      <div className="flex items-center gap-2">

        <button
          type="button"
          onClick={() => setSelectedColor(customColor)}
          className={`px-5 py-2 rounded-full border transition ${
            selectedColor === customColor
              ? "bg-black text-white border-black"
              : "bg-white border-gray-300"
          }`}
        >
          {customColor}
        </button>

        <button
          type="button"
          onClick={() => {

            setCustomColor("");

            setCustomColorInput("");

            setSelectedColor("Black");

          }}
          className="text-red-500 text-sm"
        >
          ✕
        </button>

      </div>

    ) : (

      <button
        type="button"
        onClick={() => setShowCustomInput(true)}
        className="px-5 py-2 rounded-full border border-dashed border-gray-400"
      >
        +
      </button>

    )}

  </div>

  {/* CUSTOM INPUT */}
  {showCustomInput && !customColor && (

    <div className="mt-4 flex gap-3">

      <input
        type="text"
        placeholder="Enter custom colour"
        value={customColorInput}
        onChange={(e) => setCustomColorInput(e.target.value)}
        className="border border-gray-300 rounded-full px-5 py-2 outline-none"
      />

      <button
        type="button"
        onClick={() => {

          if (customColorInput.trim() !== "") {

            setCustomColor(customColorInput);

            setSelectedColor(customColorInput);

            setShowCustomInput(false);

            setCustomColorInput("");

          }

        }}


        className="bg-black text-white px-5 rounded-full"
      >
        Add
      </button>

    </div>

  )}

</div>

    {/* PRODUCT DESCRIPTION */}
      <div className="mt-8">

        <p className="text-[13px] tracking-[0.25em] uppercase mb-4">
          Product Description
        </p>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter product description..."
          className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none resize-none h-[140px]"
        />

      </div>


            <button
              type="submit"
              className="mt-4 bg-black text-white py-5 rounded-2xl font-semibold tracking-[0.2em]"
            >
              {isEditing
              ? "UPDATE PRODUCT"
              : "CREATE PRODUCT"}
            </button>

          </form>

        </div>

      </div>
        </section>            
    </main>

    </>
  );
}