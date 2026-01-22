// import React, { useContext, useState, useEffect } from "react";
// import AppContext from "../Context/Context";
// import axios from "axios";
// import CheckoutPopup from "./CheckoutPopup.jsx";
// import { Button } from 'react-bootstrap';

// const Cart = () => {
//   const { cart, removeFromCart , clearCart } = useContext(AppContext);
//   const [cartItems, setCartItems] = useState([]);
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [cartImage, setCartImage] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     const fetchImagesAndUpdateCart = async () => {
//       try {
//         const response = await axios.get("http://localhost:8080/api/products");
//         const backendProducts = response.data;
    
//         const updatedCartItems = await Promise.all(
//           cart.map(async (item) => {
//             const backendProduct = backendProducts.find((p) => p.id === item.id);
//             if (!backendProduct) return item;
    
//             try {
//               const imageRes = await axios.get(
//                 `http://localhost:8080/api/product/${item.id}/image`,
//                 { responseType: "blob" }
//               );
    
//               const imageFile = new File([imageRes.data], `${item.id}.jpg`, {
//                 type: imageRes.data.type,
//               });
//               const imageUrl = URL.createObjectURL(imageRes.data);
    
//               // include stockQuantity from backend
//               return {
//                 ...item,
//                 imageUrl,
//                 imageFile,
//                 stockQuantity: backendProduct.stockQuantity,
//               };
//             } catch (error) {
//               console.error("Error fetching image:", error);
//               return {
//                 ...item,
//                 imageUrl: "placeholder-image-url",
//                 imageFile: null,
//                 stockQuantity: backendProduct.stockQuantity,
//               };
//             }
//           })
//         );
    
//         setCartItems(updatedCartItems);
//       } catch (error) {
//         console.error("Error fetching product data:", error);
//       }
//     };
    

//     if (cart.length) {
//       fetchImagesAndUpdateCart();
//     }
//   }, [cart]);

//   useEffect(() => {
//     const total = cartItems.reduce(
//       (acc, item) => acc + item.price * item.quantity,
//       0
//     );
//     setTotalPrice(total);
//   }, [cartItems]);

//   const converUrlToFile = async (blobData, fileName) => {
//     const file = new File([blobData], fileName, { type: blobData.type });
//     return file;
//   }

//   const handleIncreaseQuantity = (itemId) => {
//     const newCartItems = cartItems.map((item) => {
//       if (item.id === itemId) {
//         if (item.quantity < item.quantity) {
//           return { ...item, quantity: item.quantity + 1 };
//         } else {
//           alert("Cannot add more than available stock");
//         }
//       }
//       return item;
//     });
//     setCartItems(newCartItems);
//   };
  

//   const handleDecreaseQuantity = (itemId) => {
//     const newCartItems = cartItems.map((item) =>
//       item.id === itemId
//         ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
//         : item
//     );
//     setCartItems(newCartItems);
//   };

//   const handleRemoveFromCart = (itemId) => {
//     removeFromCart(itemId);
//     const newCartItems = cartItems.filter((item) => item.id !== itemId);
//     setCartItems(newCartItems);
//   };

//   const handleCheckout = async () => {
//     try {
//       for (const item of cartItems) {
//         const { imageUrl, imageFile, quantity, ...rest } = item;
//         // const updatedStockQuantity = item.stockQuantity - item.quantity;
//         const updatedStockQuantity = Math.max(item.stockQuantity - item.quantity, 0);

//         const updatedProductData = { ...rest, stockQuantity: updatedStockQuantity };
  
//         const cartProduct = new FormData();
//         if (imageFile) {
//           cartProduct.append("imageFile", imageFile);
//         }
//         cartProduct.append(
//           "product",
//           new Blob([JSON.stringify(updatedProductData)], { type: "application/json" })
//         );
  
//         await axios.put(`http://localhost:8080/api/product/${item.id}`, cartProduct, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }
  
//       clearCart();
//       setCartItems([]);
//       setShowModal(false);
//     } catch (error) {
//       console.log("error during checkout", error);
//     }
//   };
  

//   return (
//     <div className="cart-container">
//       <div className="shopping-cart">
//         <div className="title" style={{ color:"gold", fontSize:"50px"}}>
//           Shopping Bag
//           <br />
//           <br />
//         </div>
//         {cartItems.length === 0 ? (
//           <div className="empty" style={{ textAlign: "left", padding: "2rem" }}>
//             <h4>Your cart is empty</h4>
//           </div>
//         ) : (
//           <>
//             {cartItems.map((item) => (
//               <li key={item.id} className="cart-item">
//                 <div
//                   className="item"
//                   style={{ display: "flex", alignItems: "center", alignContent: "center", margin: 150 }}
//                   key={item.id}
//                 >
//                   {/* <div className="buttons">
//                     <div className="buttons-liked">
//                       <i className="bi bi-heart" style={{color: "red"}}></i>
//                     </div>
//                   </div> */}
//                   <div>
//                     <img
//                       src={item.imageUrl}
//                       alt={item.name}
//                       className="cart-item-image"
//                       style={{
//                         height: "150px",
//                         width: "200px",
//                         objectFit: "cover",
//                         borderTopLeftRadius: 50,
//                         borderBottomRightRadius: 50,
//                         borderColor: "black",
//                       }}
//                     />
//                   </div>
//                   <div className="description">
//                     <span style={{color: "blue", fontFamily: "cursive", fontSize: 40, padding: 20}}>{item.name}</span>
//                     <span style={{color: "black", fontFamily: "initial", fontSize: 20, padding: 20}}>{item.brand}</span>
//                   </div>
                  
//                   <div className="quantity">
//                   <button
//                     className="btn btn-outline-success quantity-btn plus-btn"
//                     type="button"
//                     onClick={() => handleIncreaseQuantity(item.id)}
//                     title="Increase quantity"
//                   >
//                     <i className="bi bi-plus-square-fill fs-5"></i>
//                   </button>

//                     <input
//                       type="button"
//                       name="name"
//                       value={item.quantity}
//                       style={{backgroundColor: "yellow" , margin: 2, borderRadius: 50, color : "brown"}}
//                       // readOnly
//                     />
//                     <button
//                       className="btn btn-outline-danger quantity-btn minus-btn"
//                       type="button"
//                       name="button"
//                       onClick={() => handleDecreaseQuantity(item.id)}
//                       title="Decrease quantity"
//                       aria-label="Decrease quantity"
//                     >
//                       <i className="bi bi-dash-square-fill fs-5"></i>
//                     </button>
//                   </div>
                  
//                   <div className="total-price " style={{ textAlign: "center" , color: "lime", margin: 20, fontSize: 20}}>
//                     <u>${item.price * item.quantity}</u>
//                   </div>
//                   <button
//                     className="remove-btn"
//                     style={{backgroundColor: "khaki", color: "red", borderRadius: 30, padding: 10, margin: 10}}
//                     onClick={() => handleRemoveFromCart(item.id)}
//                   >
//                     <b className="bi bi-trash3-fill">Remove</b>
//                   </button>
//                 </div>
//               </li>
//             ))}
//             <div className="total">Total: ${totalPrice}</div>
//             <Button
//               className="btn btn-primary"
//               style={{ width: "100%" }}
//               onClick={() => setShowModal(true)}
//             >
//               Checkout
//             </Button>
//           </>
//         )}
//       </div>
//       <CheckoutPopup
//         show={showModal}
//         handleClose={() => setShowModal(false)}
//         cartItems={cartItems}
//         totalPrice={totalPrice}
//         handleCheckout={handleCheckout}
//       />
//     </div>
//   );
// };

// export default Cart;


import React, { useContext, useState, useEffect } from "react";
import AppContext from "../Context/Context";
import axios from "axios";
import CheckoutPopup from "./CheckoutPopup.jsx";
import { Button } from "react-bootstrap";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // ✅ Fetch full product details from backend for all cart items
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/products");
        const backendProducts = response.data;

        const updatedCart = await Promise.all(
          cart.map(async (item) => {
            const backendProduct = backendProducts.find((p) => p.id === item.id);
            if (!backendProduct) return item;

            let imageUrl = "placeholder-image-url";
            let imageFile = null;

            try {
              const imgRes = await axios.get(
                `http://localhost:8080/api/product/${item.id}/image`,
                { responseType: "blob" }
              );
              imageFile = new File([imgRes.data], `${item.id}.jpg`, {
                type: imgRes.data.type,
              });
              imageUrl = URL.createObjectURL(imgRes.data);
            } catch (e) {
              console.warn("Image not found for product:", item.id);
            }

            return {
              ...item,
              name: backendProduct.name,
              brand: backendProduct.brand,
              price: backendProduct.price,
              stockQuantity: backendProduct.stockQuantity,
              imageUrl,
              imageFile,
            };
          })
        );

        setCartItems(updatedCart);
      } catch (err) {
        console.error("Error fetching product details:", err);
      }
    };

    if (cart.length > 0) fetchProductDetails();
    else setCartItems([]);
  }, [cart]);

  // ✅ Recalculate total whenever cart changes
  useEffect(() => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cartItems]);

  // ✅ Increase Quantity — cannot exceed stock
  const handleIncreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (item.quantity < item.stockQuantity) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            alert("Cannot exceed available stock!");
          }
        }
        return item;
      })
    );
  };

  // ✅ Decrease Quantity — cannot go below 1
  const handleDecreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // ✅ Remove Item
  const handleRemoveFromCart = (id) => {
    removeFromCart(id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Checkout — update stock quantity properly
  const handleCheckout = async () => {
    try {
      for (const item of cartItems) {
        const updatedStock = Math.max(item.stockQuantity - item.quantity, 0);

        const updatedProduct = {
          ...item,
          stockQuantity: updatedStock,
        };

        const formData = new FormData();
        if (item.imageFile) {
          formData.append("imageFile", item.imageFile);
        }
        formData.append(
          "product",
          new Blob([JSON.stringify(updatedProduct)], {
            type: "application/json",
          })
        );

        await axios.put(
          `http://localhost:8080/api/product/${item.id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        console.log(`✅ Updated stock for ${item.name}: ${updatedStock}`);
      }

      alert("✅ Purchase successful!");
      clearCart();
      setCartItems([]);
      setShowModal(false);
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("❌ Checkout failed. Please try again.");
    }
  };

  return (
    <div className="cart-container">
      <div className="shopping-cart">
        <div className="title" style={{ color: "gold", fontSize: "40px" }}>
          Shopping Bag
        </div>
        <br />

        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <h4>Your cart is empty</h4>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="cart-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "40px 0",
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={{
                    width: "180px",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    marginRight: "20px",
                  }}
                />
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ color: "blue" }}>{item.name}</h4>
                  <p style={{ margin: 0 }}>Brand: {item.brand}</p>
                  <p style={{ margin: 0 }}>Available: {item.stockQuantity}</p>
                  <p style={{ margin: 0 }}>
                    Price: <b>${item.price}</b>
                  </p>
                </div>

                <div className="quantity" style={{ marginRight: "20px" }}>
                  <Button
                    variant="outline-success"
                    onClick={() => handleIncreaseQuantity(item.id)}
                  >
                    +
                  </Button>
                  <input
                    type="text"
                    value={item.quantity}
                    readOnly
                    style={{
                      width: "40px",
                      textAlign: "center",
                      margin: "0 8px",
                    }}
                  />
                  <Button
                    variant="outline-danger"
                    onClick={() => handleDecreaseQuantity(item.id)}
                  >
                    -
                  </Button>
                </div>

                <div style={{ width: "100px", textAlign: "center" }}>
                  ${item.price * item.quantity}
                </div>

                <Button
                  variant="warning"
                  onClick={() => handleRemoveFromCart(item.id)}
                >
                  Remove
                </Button>
              </div>
            ))}

            <div style={{ textAlign: "right", marginTop: "30px" }}>
              <h4>Total: ${totalPrice}</h4>
            </div>

            <Button
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "10px" }}
              onClick={() => setShowModal(true)}
            >
              Checkout
            </Button>
          </>
        )}
      </div>

      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cartItems}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </div>
  );
};

export default Cart;

