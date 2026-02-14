import React, { useContext } from 'react'
import { ShopContext } from '../Components/ShopContext'
import { productData } from '../data'
import { useParams } from 'react-router-dom'
import { FaPlus } from "react-icons/fa";
const ProductDetail = () => {
      // add id cart
      const { id } = useParams()
      const product = productData.find((item) => item.id === parseInt(id))
      // add to cart
      const { addToCart } = useContext(ShopContext)
      return (
            <section className='w-full py-14 mt-14 bg-black'>
                  <main className='grid grid-cols-1 md:grid-cols-2 gap-12 container'>
                        {/* productdetail*/}
                        <img src={product.image} alt={product.title} className='md:w-[820px] rounded-lg h-[420px] object-cover' />

                        <div className='flex flex-col justify-start items-start gap-4'>
                              <h2 className='font-title mt-4'>{product.title}</h2>
                              <p className='font-desc mt-4'>{product.desc}</p>
                              
                              <div className='flex w-full justify-between items-center mt-4'>
                                    <p className='text-gray-600 mt-4'>${product.price}</p>
                                    <FaPlus className='text-gray-600 mt-4 bg-red-500 px-2 py-2 rounded-full text-2xl w-7 h-7 cursor-pointer hover:text-gray-800 transition-colors duration-300 hover:bg-red-600' onClick={() => addToCart(product, id)} />
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default ProductDetail