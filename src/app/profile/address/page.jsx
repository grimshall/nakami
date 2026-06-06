"use client";

import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

export default function AddressPage() {
  
const { user } = useAuth();
    
const [showModal, setShowModal] = useState(false);

const [selectedAddress, setSelectedAddress] = useState(null);

const [addresses, setAddresses] = useState([]);

const [formData, setFormData] = useState({
  fullName: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
});



const [deleteModalOpen, setDeleteModalOpen] =
  useState(false);

const [selectedAddressId, setSelectedAddressId] =
  useState(null);

const [selectedDefaultId, setSelectedDefaultId] =
  useState(null);

useEffect(() => {

  if (user) {
    fetchAddresses();
  }

}, [user]);

async function fetchAddresses() {

  if (!user) return;

  const q = query(
    collection(db, "addresses"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);

  const addressList = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setAddresses(addressList);

}


async function handleSaveAddress() {

  // EDIT EXISTING ADDRESS
  if (selectedAddress) {

    const addressRef = doc(
      db,
      "addresses",
      selectedAddress.id
    );

    await updateDoc(addressRef, formData);

  }

  // CREATE NEW ADDRESS
  else {

    await addDoc(collection(db, "addresses"), {
      ...formData,
      userId: user.uid,
      isDefault: addresses.length === 0,
    });

  }

  // CLOSE + REFRESH
  setShowModal(false);

  fetchAddresses();

  setSelectedAddress(null);

  setFormData({
    fullName: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

}

async function handleDeleteAddress(id) {

  await deleteDoc(
    doc(db, "addresses", id)
  );

  fetchAddresses();

}

async function confirmDeleteAddress() {

  await deleteDoc(
    doc(db, "addresses", selectedAddressId)
  );

  setDeleteModalOpen(false);

  setSelectedAddressId(null);

  fetchAddresses();

}

async function handleSetDefaultAddress() {

  if (!selectedDefaultId) return;

  // REMOVE OLD DEFAULT
  for (const address of addresses) {

    const addressRef = doc(
      db,
      "addresses",
      address.id
    );

    await updateDoc(addressRef, {
      isDefault: false,
    });

  }

  // SET NEW DEFAULT
  await updateDoc(
    doc(db, "addresses", selectedDefaultId),
    {
      isDefault: true,
    }
  );

  setSelectedDefaultId(null);

  fetchAddresses();

}

const defaultAddress =
  addresses.find((a) => a.isDefault);

const otherAddresses =
  addresses.filter((a) => !a.isDefault);

  return (

    <>

      <Navbar />

      <div className="min-h-screen bg-[#f8f8f8] pt-[140px] pb-20">

        <div className="max-w-[1200px] mx-auto px-10">

        {/* HEADER */}
        <div className="flex items-center justify-between">

          <h1 className="text-5xl font-black uppercase">

            Addresses

          </h1>

          <button
            onClick={() => setShowModal(true)}
            className="border border-gray-300 px-8 py-4 rounded-full uppercase tracking-[0.3em] text-sm"
            >

            Add Address

            </button>

        </div>

{/* ADDRESS LIST */}
<div className="mt-16">

  {addresses.length === 0 ? (

    <div className="mt-20">

      <p className="text-gray-500 text-lg">

        You have not created any address.

      </p>

    </div>

  ) : (

    <div className="space-y-16">

      <div className="space-y-16">

  {/* DEFAULT ADDRESS */}
  {defaultAddress && (

    <div className="border-b border-gray-200 pb-14">

      <p className="text-lg">
        {defaultAddress.country}
      </p>

      <div className="flex gap-4 mt-6">

        <button
          onClick={() => {

            setSelectedAddress(defaultAddress);

            setFormData({
              fullName: defaultAddress.fullName || "",
              phone: defaultAddress.phone || "",
              address1: defaultAddress.address1 || "",
              address2: defaultAddress.address2 || "",
              city: defaultAddress.city || "",
              state: defaultAddress.state || "",
              postalCode: defaultAddress.postalCode || "",
              country: defaultAddress.country || "",
            });

            setShowModal(true);

          }}
          className="bg-black text-white px-8 py-4 rounded-full uppercase tracking-[0.25em] text-sm"
        >

          Edit

        </button>

        <button
          onClick={() => {

            setSelectedAddressId(defaultAddress.id);

            setDeleteModalOpen(true);

          }}
          className="border border-gray-300 px-8 py-4 rounded-full uppercase tracking-[0.25em] text-sm"
        >

          Delete

        </button>

      </div>

      <div className="mt-10">

        <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">

          Default

        </p>

        <div className="text-lg leading-relaxed">

          <p>{defaultAddress.fullName}</p>
          <p>{defaultAddress.address1}</p>
          <p>{defaultAddress.address2}</p>
          <p>{defaultAddress.city}</p>
          <p>{defaultAddress.state}</p>
          <p>{defaultAddress.postalCode}</p>
          <p>{defaultAddress.country}</p>

        </div>

      </div>

    </div>

  )}

  {/* OTHER ADDRESSES */}
  {otherAddresses.map((address) => (

    <div
      key={address.id}
      className="border-b border-gray-200 pb-14 flex justify-between items-start"
    >

      <div>

        <p className="text-lg">
          {address.country}
        </p>

        <div className="flex gap-4 mt-6">

          <button
            onClick={() => {

              setSelectedAddress(address);

              setFormData({
                fullName: address.fullName || "",
                phone: address.phone || "",
                address1: address.address1 || "",
                address2: address.address2 || "",
                city: address.city || "",
                state: address.state || "",
                postalCode: address.postalCode || "",
                country: address.country || "",
              });

              setShowModal(true);

            }}
            className="bg-black text-white px-8 py-4 rounded-full uppercase tracking-[0.25em] text-sm"
          >

            Edit

          </button>

          <button
            onClick={() => {

              setSelectedAddressId(address.id);

              setDeleteModalOpen(true);

            }}
            className="border border-gray-300 px-8 py-4 rounded-full uppercase tracking-[0.25em] text-sm"
          >

            Delete

          </button>

        </div>

        <div className="mt-10 text-lg leading-relaxed">

          <p>{address.fullName}</p>
          <p>{address.address1}</p>
          <p>{address.address2}</p>
          <p>{address.city}</p>
          <p>{address.state}</p>
          <p>{address.postalCode}</p>
          <p>{address.country}</p>

        </div>

      </div>

      {/* CHECKBOX */}
      <input
        type="checkbox"
        checked={selectedDefaultId === address.id}
        onChange={() =>
          setSelectedDefaultId(address.id)
        }
        className="w-6 h-6 mt-4"
      />

    </div>

  ))}

  {/* SELECT DEFAULT BUTTON */}
  {selectedDefaultId && (

    <button
      onClick={handleSetDefaultAddress}
      className="bg-black text-white px-8 py-5 rounded-full uppercase tracking-[0.3em]"
    >

      Select as Default Address

    </button>

  )}

</div>

    </div>

  )}

</div>

      </div>

    </div>
        
          {/* MODAL */}
{showModal && (

  <div className="fixed inset-0 z-[200] flex items-center justify-center">

    {/* BLUR BACKGROUND */}
    <div
      onClick={() => setShowModal(false)}
      className="absolute inset-0 bg-black/20 backdrop-blur-sm"
    />

    {/* MODAL BOX */}
    <div className="relative bg-white w-full max-w-[700px] rounded-[32px] p-10 z-10">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">

        <h2 className="text-4xl font-black uppercase">

          Edit Address

        </h2>

        <button
          onClick={() => setShowModal(false)}
          className="text-3xl"
        >

          ×

        </button>

      </div>

           {/* FORM */}
<div className="space-y-5">

        {/* FULL NAME */}
        <input
            type="text"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={(e) =>
            setFormData({
                ...formData,
                fullName: e.target.value,
            })
            }
            className="w-full border border-gray-300 rounded-2xl px-6 py-5 outline-none"
        />

        {/* PHONE */}
        <input
            type="text"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) =>
            setFormData({
                ...formData,
                phone: e.target.value,
            })
            }
            className="w-full border border-gray-300 rounded-2xl px-6 py-5 outline-none"
        />

        {/* ADDRESS 1 */}
        <input
            type="text"
            placeholder="Address Line 1"
            value={formData.address1}
            onChange={(e) =>
            setFormData({
                ...formData,
                address1: e.target.value,
            })
            }
            className="w-full border border-gray-300 rounded-2xl px-6 py-5 outline-none"
        />

        {/* ADDRESS 2 */}
        <input
            type="text"
            placeholder="Address Line 2"
            value={formData.address2}
            onChange={(e) =>
            setFormData({
                ...formData,
                address2: e.target.value,
            })
            }
            className="w-full border border-gray-300 rounded-2xl px-6 py-5 outline-none"
        />

        {/* CITY + STATE */}
        <div className="grid grid-cols-2 gap-5">

            <input
            type="text"
            placeholder="City"
            value={formData.city}
            onChange={(e) =>
                setFormData({
                ...formData,
                city: e.target.value,
                })
            }
            className="border border-gray-300 rounded-2xl px-6 py-5 outline-none"
            />

            <input
            type="text"
            placeholder="State"
            value={formData.state}
            onChange={(e) =>
                setFormData({
                ...formData,
                state: e.target.value,
                })
            }
            className="border border-gray-300 rounded-2xl px-6 py-5 outline-none"
            />

        </div>

  {/* POSTAL + COUNTRY */}
  <div className="grid grid-cols-2 gap-5">

    <input
      type="text"
      placeholder="Postal Code"
      value={formData.postalCode}
      onChange={(e) =>
        setFormData({
          ...formData,
          postalCode: e.target.value,
        })
      }
      className="border border-gray-300 rounded-2xl px-6 py-5 outline-none"
    />

    <input
      type="text"
      placeholder="Country"
      value={formData.country}
      onChange={(e) =>
        setFormData({
          ...formData,
          country: e.target.value,
        })
      }
      className="border border-gray-300 rounded-2xl px-6 py-5 outline-none"
    />

  </div>

</div>

            {/* SAVE BUTTON */}
                <button
                onClick={handleSaveAddress}
                className="w-full bg-black text-white py-5 rounded-full uppercase tracking-[0.3em] mt-10"
                >

                Save Address

                </button>

            </div>

        </div>

        )}

        {/* DELETE MODAL */}
{deleteModalOpen && (

  <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/20 backdrop-blur-sm">

    <div className="bg-white w-full max-w-[480px] rounded-[32px] p-10">

      <p className="text-gray-700 text-xl text-center leading-relaxed">

        Are you sure you want to delete this address?

        </p>

      <div className="flex gap-4 mt-8">

        {/* YES BUTTON */}
        <button
          onClick={confirmDeleteAddress}
          className="flex-1 bg-black text-white py-5 rounded-full uppercase tracking-[0.3em]"
        >

          Yes

        </button>

        {/* NO BUTTON */}
        <button
          onClick={() =>
            setDeleteModalOpen(false)
          }
          className="flex-1 bg-red-500 text-white py-5 rounded-full uppercase tracking-[0.3em]"
        >

          No

        </button>

      </div>

    </div>

  </div>

)}

    </>

  );
}