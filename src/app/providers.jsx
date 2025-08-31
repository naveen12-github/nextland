// src/app/providers.jsx
"use client"

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import ShopContextProvider from "./context/ShopContext"
import Navbar from "./components/Navbar"
import SearchBar from "./components/SearchBar"
import Footer from "./components/Footer"

export default function Providers({ children }) {
  return (
    <>
      <ToastContainer />
      <ShopContextProvider>
        <Navbar />
        <SearchBar />
        {children}
        <Footer />
      </ShopContextProvider>
    </>
  )
}