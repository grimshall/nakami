"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  const [cartOpen, setCartOpen] = useState(false);

  // LOAD CART
  useEffect(() => {

    const savedCart = localStorage.getItem("nakami-cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

  }, []);

  // SAVE CART
  useEffect(() => {

    localStorage.setItem(
      "nakami-cart",
      JSON.stringify(cart)
    );

  }, [cart]);

  // ADD TO CART
  function addToCart(product) {

    setCart((prev) => {

      const existingItem = prev.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize &&
          item.selectedColor === product.selectedColor
      );

      // IF PRODUCT ALREADY EXISTS
      if (existingItem) {

        return prev.map((item) =>

          item.id === product.id &&
          item.selectedSize === product.selectedSize &&
          item.selectedColor === product.selectedColor

            ? {
                ...item,
                quantity: item.quantity + 1,
              }

            : item
        );
      }

      // NEW PRODUCT
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  }

  // INCREASE QUANTITY
  function increaseQuantity(index) {

    setCart((prev) =>
      prev.map((item, i) =>

        i === index
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  }

  // DECREASE QUANTITY
  function decreaseQuantity(index) {

    setCart((prev) => {

      const updatedCart = prev
        .map((item, i) =>

          i === index
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0);

      return updatedCart;
    });
  }

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        cartOpen,
        setCartOpen,
        increaseQuantity,
        decreaseQuantity,
      }}
    >

      {children}

    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}