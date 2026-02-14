import { createContext, use, useEffect, useState } from "react";
import { productData } from "../data";
import { toast } from "react-toastify";



export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
      // products
      const [products, setProducts] = useState(productData);
      // cart
      const [cart, setCart] = useState([]);

      // add to cart
      const addToCart = (product) => {
            const newItem = { ...product, amount: 1 }
            const itemInCart = cart.find((item) => item.id === product.id);
            if (itemInCart) {
                  const newCart = cart.map((item) => {
                        if (item.id === product.id) {
                              return { ...item, amount: item.amount }
                        } else {
                              return item;
                        }
                  });
                  setCart(newCart);
            } else {
                  setCart([...cart, newItem]);
                  toast.success("added to cart", {
                        position: "top-right",
                        autoClose: 3000,
                  },);
            }
      }


      const [total, setTotal] = useState(0);
      // total price
      useEffect(() => {
            const total = cart.reduce((acc, curr) => {
                  const priceAsNumbar = parseFloat(curr.price);
                  if (!isNaN(priceAsNumbar)) {
                        return acc
                  }
                  return acc + priceAsNumbar * curr.amount;
            }, 0);
            setTotal(total);
      }, [cart]);

      const [quantiy, setQuantity] = useState(0);
      // quntity
      useEffect(() => {
            if (cart.length > 0) {
                  const totalQuantity = cart.reduce((acc, curr) => acc + curr.amount, 0);
                  setQuantity(totalQuantity);
            } else {
                  setQuantity(0);
            }
      }, [cart]);


      // clear cart
      const clearCart = () => {
            setCart([]);
            toast.info("cart cleared", {
                  position: "top-right",
                  autoClose: 3000,
            });
      }

      // remove item from cart
      const removeFromCart = (id) => {
            const newCart = cart.filter((item) => item.id !== id);
            setCart(newCart);
            toast.error("item removed from cart", {
                  position: "top-right",
                  autoClose: 3000,
            });
      }

      // increasequantity
      const increaseQuantity = (id) => {
            const newCart = cart.map((item) => {
                  if (item.id === id) {
                        return { ...item, amount: item.amount + 1 }
                  } else {
                        return item;
                  }
            });
            setCart(newCart);
      }
      // decrease quantity
      const decreaseQuantity = (id) => {
            const newCart = cart.map((item) => {
                  if (item.id === id) {
                        if (item.amount > 1) {
                              return { ...item, amount: item.amount - 1 }
                        } else {
                              return item;
                        }
                  } else {
                        return item;
                  }
            });
            setCart(newCart);
      }

      return (
            <ShopContext.Provider value={{ products, cart, setCart, setProducts, addToCart, quantiy, total, clearCart, removeFromCart, increaseQuantity, decreaseQuantity }}>
                  {children}
            </ShopContext.Provider>
      )
}
export default ShopContextProvider