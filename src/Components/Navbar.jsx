import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaCartShopping } from "react-icons/fa6";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { ShopContext } from './ShopContext';
const Navbar = () => {
      // Scrool 
      const [isScrolled, setIsScrolled] = useState(false)
      useEffect(() => {
            const handleScroll = () => {
                  setIsScrolled(window.scrollY > 50)
            }
            window.addEventListener("scroll", handleScroll)
            return () => {
                  window.removeEventListener("scroll", handleScroll)
            }
      })
      // burger click
      const [isMenuOpen, setIsMenuOpen] = useState(false)
      // cart
      const {cart} = useContext (ShopContext)
      return (
            <section className={`${isScrolled ? "" : ' bg-transparent'} w-full fixed top-0 left-0 z-50 backdrop-blur-3xl shadow-lg  border-slate-800`}>
                  <nav className='flex container items-center justify-between h-14'>
                        {/* menu */}
                        <div className='py-14 hidden md:block'>
                              <div className='flex justify-between items-center gap-9'>
                                    <Link to={'/'} className="font-text">Home</Link>
                                    <Link to={'/product'} className="font-text">Products</Link>
                                    <Link to={'/contact'} className="font-text">Contact</Link>
                              </div>
                        </div>
                        {/* logo */}
                        <Link to="/">
                              <h3 className="font-title">CB <span className="text-orange-500">Shop</span></h3>
                        </Link>
                        {/* btn */}
                        <div className='flex items-center justify-between gap-4'>
                              {/* shopping */}
                              <Link to={'/cart'} className='relative py-4 px-4'>
                                    <FaCartShopping className='text-2xl w-9 h-9 rounded-full bg-orange-500 p-2 text-white hover:bg-orange-600 transition-colors duration-300' />
                                    <span className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">{cart.length}</span>
                              </Link >
                              {/* btn */}
                              <button className='btn'>Login</button>
                              {/* burger */}
                              <div className='hidden'>
                                    {
                                          isMenuOpen?
                                          <MdOutlineCloseFullscreen onClick={() => setIsMenuOpen(false)} className='text-2xl w-9 h-9 cursor-pointer' />
                                          :
                                          <GiHamburgerMenu onClick={() => setIsMenuOpen(true)} className='text-2xl w-9 h-9 cursor-pointer' />
                                    }
                              </div>
                        </div>
                  </nav>
            </section>
      )
}

export default Navbar