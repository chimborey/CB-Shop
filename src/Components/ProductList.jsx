import React, { useContext } from 'react'
import { ShopContext } from './ShopContext'
import { FaPlus } from "react-icons/fa";
import { Link } from 'react-router-dom';
const ProductList = () => {
      const { products, addToCart } = useContext(ShopContext)
      return (
            <section className='w-full py-14 mt-12 bg-slate-950'>
                  <main className='flex flex-col justify-between items-center gap-7 container'>
                        {/* product-left */}
                        <div className='flex flex-col justify-between items-center mb-7'>
                              <h3 className='font-title'>Our Products</h3>
                              <p className='font-desc indent-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto quisquam officia modi sint perferendis laudantium animi esse temporibus iste quis minima ad dolore beatae, id quae, quos numquam voluptas illum pariatur totam. Blanditiis, quidem! Placeat.</p>
                        </div>
                        {/* product-right */}
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-9 w-full'>
                              {
                                    products.map((product) => {
                                          const { id, image, title, price, desc } = product
                                          return (
                                                <div key={id} className='bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer'>
                                                      <Link to={`/product/${id}`} className='flex items-center justify-center'>
                                                            <img src={image} alt={title} className='md:w-[320px] h-[280px] object-cover hover:scale-110 transition-transform duration-300 bg-red-500' />
                                                      </Link>
                                                      <div className='p-4'>
                                                            <h3 className='text-lg font-semibold'>{title}</h3>
                                                            <p className='font-desc'>{desc.substring(0, 100)}...</p>

                                                            <div className='flex justify-between items-center mt-4'>
                                                                  <p className='text-gray-600 mt-4'>${price}</p>
                                                                  <FaPlus className='text-gray-600 mt-4 bg-red-500 px-2 py-2 rounded-full text-2xl w-7 h-7 cursor-pointer hover:text-gray-800 transition-colors duration-300 hover:bg-red-600' onClick={() => addToCart(product, id)} />
                                                            </div>
                                                      </div>
                                                </div>
                                          )
                                    })
                              }
                        </div>
                  </main>
            </section>
      )
}

export default ProductList