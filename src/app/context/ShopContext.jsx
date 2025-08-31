// src/context/ShopContext.jsx
"use client"

import { createContext, useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"
import axios from "axios"
import p_img1 from "../assets/p_img1.png"
import p_img2 from "../assets/p_img2.png"
import p_img3 from "../assets/p_img3.png"
import p_img4 from "../assets/p_img4.png"
import p_img5 from "../assets/p_img5.png"
import p_img6 from "../assets/p_img6.png"
import p_img7 from "../assets/p_img7.png"
import p_img8 from "../assets/p_img8.png"
import p_img9 from "../assets/p_img9.png"
import p_img10 from "../assets/p_img10.png"
import p_img11 from "../assets/p_img11.png"
import p_img12 from "../assets/p_img12.png"
import p_img13 from "../assets/p_img13.png"
import p_img14 from "../assets/p_img14.png"
import p_img15 from "../assets/p_img15.png"
import p_img16 from "../assets/p_img16.png"
import p_img17 from "../assets/p_img17.png"
import p_img18 from "../assets/p_img18.png"

export const ShopContext = createContext()

export default function ShopContextProvider({ children }) {
  const currency = "$"
  const delivery_fee = 10
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"
  const [search, setSearch] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [cartItems, setCartItems] = useState({})
  const [products, setProducts] = useState([])
  const [token, setToken] = useState("")
  const router = useRouter()

  const navigate = (path) => router.push(path)

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("Select Product Size")
      return
    }
    const cartData = structuredClone(cartItems)
    if (cartData[itemId]) {
      if (cartData[itemId][size]) cartData[itemId][size] += 1
      else cartData[itemId][size] = 1
    } else {
      cartData[itemId] = {}
      cartData[itemId][size] = 1
    }
    setCartItems(cartData)
    if (token) {
      try {
        await axios.post(`${backendUrl}/api/cart/add`, { itemId, size }, { headers: { token } })
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
  }

  const getCartCount = () => {
    let totalCount = 0
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) totalCount += cartItems[items][item]
        } catch {}
      }
    }
    return totalCount
  }

  const updateQuantity = async (itemId, size, quantity) => {
    const cartData = structuredClone(cartItems)
    cartData[itemId][size] = quantity
    setCartItems(cartData)
    if (token) {
      try {
        await axios.post(`${backendUrl}/api/cart/update`, { itemId, size, quantity }, { headers: { token } })
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
  }

  const getCartAmount = () => {
    let totalAmount = 0
    for (const items in cartItems) {
      const itemInfo = products.find((product) => product._id === items)
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += (itemInfo?.price || 0) * cartItems[items][item]
          }
        } catch {}
      }
    }
    return totalAmount
  }

  const getProductsData = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`)
      if (response.data.success) setProducts(response.data.products.reverse())
      else toast.error(response.data.message)
    } catch (error) {
      console.log(error)
      // If backend is not available, use mock data with real product images
      const mockProducts = [
        {
          _id: "1",
          name: "Classic White T-Shirt",
          price: 29.99,
          category: "Men",
          subCategory: "Topwear",
          image: [p_img1.src, p_img2.src, p_img3.src],
          description: "A comfortable and stylish white t-shirt made from 100% cotton.",
          sizes: ["S", "M", "L", "XL"]
        },
        {
          _id: "2", 
          name: "Denim Jeans",
          price: 59.99,
          category: "Men",
          subCategory: "Bottomwear",
          image: [p_img4.src, p_img5.src, p_img6.src],
          description: "Classic blue denim jeans with a modern fit.",
          sizes: ["30", "32", "34", "36"]
        },
        {
          _id: "3",
          name: "Summer Dress",
          price: 49.99,
          category: "Women", 
          subCategory: "Topwear",
          image: [p_img7.src, p_img8.src, p_img9.src],
          description: "A beautiful summer dress perfect for any occasion.",
          sizes: ["XS", "S", "M", "L"]
        },
        {
          _id: "4",
          name: "Casual Hoodie",
          price: 39.99,
          category: "Men",
          subCategory: "Topwear",
          image: [p_img10.src, p_img11.src, p_img12.src],
          description: "A warm and comfortable hoodie perfect for casual wear.",
          sizes: ["S", "M", "L", "XL"]
        },
        {
          _id: "5",
          name: "Formal Shirt",
          price: 44.99,
          category: "Men",
          subCategory: "Topwear",
          image: [p_img13.src, p_img14.src, p_img15.src],
          description: "A professional formal shirt suitable for office wear.",
          sizes: ["S", "M", "L", "XL"]
        },
        {
          _id: "6",
          name: "Winter Jacket",
          price: 89.99,
          category: "Men",
          subCategory: "Winterwear",
          image: [p_img16.src, p_img17.src, p_img18.src],
          description: "A warm winter jacket to keep you cozy in cold weather.",
          sizes: ["S", "M", "L", "XL"]
        }
      ]
      setProducts(mockProducts)
    }
  }

  const getUserCart = async (tk) => {
    try {
      const response = await axios.post(`${backendUrl}/api/cart/get`, {}, { headers: { token: tk } })
      if (response.data.success) setCartItems(response.data.cartData)
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    getProductsData()
  }, [])

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("token") : null
    if (!token && stored) {
      setToken(stored)
      getUserCart(stored)
    } else if (token) {
      getUserCart(token)
    }
  }, [token])

  const value = {
    products, currency, delivery_fee,
    search, setSearch, showSearch, setShowSearch,
    cartItems, addToCart, setCartItems,
    getCartCount, updateQuantity,
    getCartAmount, navigate, backendUrl,
    setToken, token
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}