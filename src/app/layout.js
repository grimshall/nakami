import { Geist, Geist_Mono } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SearchProvider } from "@/context/SearchContext";
import SearchOverlay from "@/components/SearchOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nakami",
  description: "Nakami Clothing Store",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <body className="min-h-full flex flex-col bg-white text-black">
          <SearchProvider>
            <AuthProvider>

            <CartProvider>

        <CartDrawer />
          <SearchOverlay />

        {children}

            </CartProvider>

          </AuthProvider>
        </SearchProvider>
        

    </body>
    </html>
  );
}
