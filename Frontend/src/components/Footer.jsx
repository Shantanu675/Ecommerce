// import React from "react";

// const Footer = () => {
//   return (
//     <>
//       <footer>
//         <div className="footer footer-expand-lg" style={{backgroundColor : "#c0bbde", width: "87vw"}}>
//           <div className="container-fluid">

//             <div className="footer-brand">
//                 <h4 style={{margin: 10}}>Shantanu Store</h4>
//                 <p style={{fontSize: 15}}>Your one-stop shop for electronics, fashion, and more.</p>
//             </div>
//             <span style={{ display: "flex", justifyContent: "center"}}>
//                 <div className="col-md-4 mb-3">
//                     <h5>Quick Links</h5>
//                     <ul className="list-unstyled">
//                     <li><a href="/" className="text-blue text-decoration-none">Home</a></li>
//                     <li><a href="/cart" className="text-blue text-decoration-none">Cart</a></li>
//                     <li><a href="/add_product" className="text-blue text-decoration-none">Add Product</a></li>
//                     </ul>
//                 </div>

//                 <div className="col-md-4 mb-3">
//                     <h5>Contact Us</h5>
//                     <u style={{color: "#535bf2", fontWeight: "bold"}}>Email: support@shantanustore.com</u>
//                     <p style={{fontWeight: "bold"}}>Phone: +91-9876543210</p>
//                     <style>
//                       {`
//                         .text-dark-blue {
//                           color: #0d47a1;
//                         }

//                         .text-light-blue {
//                           color: #1da1f2;
//                         }

//                         .text-dark-pink {
//                           color: #c13584;
//                         }

//                         .icon-size {
//                           font-size: 24px; /* Optional: increase icon size */
//                         }
//                       `}
//                     </style>

//                     <div className="d-flex justify-content-center gap-3">
//                     <a href="https://facebook.com" className="text-dark-blue"><i className="bi bi-facebook" ></i></a>
//                     <a href="https://twitter.com" className="text-light-blue"><i className="bi bi-twitter" ></i></a>
//                     <a href="https://instagram.com" className="text-dark-pink"><i className="bi bi-instagram" ></i></a>
//                     </div>
//                 </div>
//             </span>

//           </div>

//           <hr className="border-light" />
//             <p className="text-center mb-0">
//             © {new Date().getFullYear()} Shantanu Store. All rights reserved.
//         </p>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Footer;

import React from "react";

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: "#c0bbde",
      width: "100vw",
      position: "relative",
      left: "50%",
      right: "50%",
      marginLeft: "-50vw",
      marginRight: "-50vw",
      marginTop: "20px",
      bottom: 0
    }}>
      <div className="container-fluid py-4">
        <div className="text-center mb-4">
          <h4 style={{ margin: 0, marginBottom: 8 }}>Shantanu Store</h4>
          <p style={{ fontSize: 15, margin: 0 }}>Your one-stop shop for electronics, fashion, and more.</p>
        </div>
        
        <div className="row justify-content-center" style={{ maxWidth: 800, margin: "0 auto" }}>
          <div className="col-md-6 mb-3 text-center">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" style={{ color: "#535bf2", textDecoration: "none" }}>Home</a></li>
              <li><a href="/cart" style={{ color: "#535bf2", textDecoration: "none" }}>Cart</a></li>
              <li><a href="/add_product" style={{ color: "#535bf2", textDecoration: "none" }}>Add Product</a></li>
            </ul>
          </div>
          
          <div className="col-md-6 mb-3 text-center">
            <h5>Contact Us</h5>
            <a href="mailto:support@shantanustore.com" style={{ color: "#535bf2", fontWeight: "bold", textDecoration: "underline", display: "block", marginBottom: 8 }}>
              Email: support@shantanustore.com
            </a>
            <p style={{ fontWeight: "bold", marginBottom: 12 }}>Phone: +91-9876543210</p>
            
            <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
              <a href="https://facebook.com" style={{ color: "#0d47a1", fontSize: 24 }}>
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" style={{ color: "#1da1f2", fontSize: 24 }}>
                <i className="bi bi-twitter"></i>
              </a>
              <a href="https://instagram.com" style={{ color: "#c13584", fontSize: 24 }}>
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        
        <hr style={{ borderColor: "rgba(0,0,0,0.1)", margin: "20px 0" }} />
        
        <p className="text-center mb-0">
          © {new Date().getFullYear()} Shantanu Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;