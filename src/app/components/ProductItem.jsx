// src/components/ProductItem.jsx
"use client"

import { useContext } from 'react'
import Link from 'next/link'
import { ShopContext } from '../context/ShopContext'

export default function ProductItem({ id, image, name, price }) {
  const { currency } = useContext(ShopContext)

  return (
    <Link onClick={() => scrollTo(0, 0)} className='text-gray-700 cursor-pointer' href={`/product/${id}`}>
      <div className=' overflow-hidden'>
        <img className='hover:scale-110 transition ease-in-out' src={Array.isArray(image) ? image[0] : image} alt="" />
      </div>
      <p className='pt-3 pb-1 text-sm'>{name}</p>
      <p className=' text-sm font-medium'>{currency}{price}</p>
    </Link>
  )
}