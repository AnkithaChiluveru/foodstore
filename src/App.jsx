// import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
// import Home from "./Home";
// import Veg from "./Veg";
// import NonVeg from "./NonVeg";
// import MilkProducts from "./MilkProducts";
// import Drinks from "./Drinks";
// import Snacks from "./Snacks";
// import Cart from "./Cart";
// import About from "./About";
// import ContactUs from "./ContactUs";
// import Orders from "./Orders";
// import RegistrationForm from "./RegistrationForm";
// import Login from "./Login";

// import "./App.css";
// import { useSelector } from "react-redux";

// // ICONS
// import { 
//   FaHome, 
//   FaLeaf, 
//   FaDrumstickBite, 
//   FaIceCream, 
//   FaGlassWhiskey, 
//   FaCookieBite, 
//   FaShoppingCart, 
//   FaInfoCircle, 
//   FaEnvelope,
//   FaUserPlus,
//   FaSignInAlt
// } from "react-icons/fa";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function App() {
//   let cartItems = useSelector((state) => state.cart);
//   let count = cartItems.reduce((total, item) => total + item.quantity, 0);
  

//   return (
//     <>
//       <ToastContainer />

//       <BrowserRouter>
//         {/* NAVIGATION BAR */}
//         <nav className="navbar">
//           <Link className="nav-link" to="/home">
//             <FaHome /> <span>Home</span>
//           </Link>

//           <Link className="nav-link" to="/veg">
//             <FaLeaf /> <span>Veg</span>
//           </Link>

//           <Link className="nav-link" to="/nonveg">
//             <FaDrumstickBite /> <span>Non-Veg</span>
//           </Link>

//           <Link className="nav-link" to="/milkproducts">
//             <FaIceCream /> <span>Milk</span>
//           </Link>

//           <Link className="nav-link" to="/drinks">
//             <FaGlassWhiskey /> <span>Drinks</span>
//           </Link>

//           <Link className="nav-link" to="/snacks">
//             <FaCookieBite /> <span>Snacks</span>
//           </Link>

//           <Link className="nav-link cart-link" to="/cart">
//             <FaShoppingCart />
//             <span>Cart</span>
//             {count > 0 && <span className="cart-badge">{count}</span>}
//           </Link>

//           <Link className="nav-link" to="/orders">
//             <span>Orders</span>
//           </Link>

//           {/* <Link className="nav-link" to="/about">
//             <FaInfoCircle /> <span>About</span>
//           </Link> */}

//           <Link className="nav-link" to="/contactus">
//             <FaEnvelope /> <span>Contact</span>
//           </Link>

//           <Link className="nav-link" to="/register">
//             <FaUserPlus /> <span>Register</span>
//           </Link>

//           <Link className="nav-link" to="/login">
//             <FaSignInAlt /> <span>Login</span>
//           </Link>
//         </nav>

//         {/* PAGE CONTENT */}
//         <div className="page-content">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/home" element={<Home />} />
//             <Route path="/veg" element={<Veg />} />
//             <Route path="/nonveg" element={<NonVeg />} />
//             <Route path="/milkproducts" element={<MilkProducts />} />
//             <Route path="/drinks" element={<Drinks />} />
//             <Route path="/snacks" element={<Snacks />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/orders" element={<Orders />} />
//             {/* <Route path="/about" element={<About />} /> */}
//             <Route path="/contactus" element={<ContactUs />} />
//             <Route path="/register" element={<RegistrationForm />} />
//             <Route path="/login" element={<Login />} />
//           </Routes>
//         </div>
//       </BrowserRouter>
//     </>
//   );
// }

// export default App;


import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import MilkProducts from "./MilkProducts";
import Drinks from "./Drinks";
import Snacks from "./Snacks";
import Cart from "./Cart";
import About from "./About";
import ContactUs from "./ContactUs";
import Orders from "./Orders";
import RegistrationForm from "./RegistrationForm";
import Login from "./Login";

import "./App.css";
import { useSelector } from "react-redux";

// ICONS
import {
  FaHome,
  FaLeaf,
  FaDrumstickBite,
  FaIceCream,
  FaGlassWhiskey,
  FaCookieBite,
  FaShoppingCart,
  FaEnvelope,
  FaUserPlus,
  FaSignInAlt
} from "react-icons/fa";

import Logout from "./Logout"; // ⬅ ADD LOGOUT COMPONENT

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  // CART COUNT
  let cartItems = useSelector((state) => state.cart);
  let count = cartItems.reduce((total, item) => total + item.quantity, 0);

  // LOGIN STATUS
  const isLoggedIn = useSelector((state) => state.login.isLoggedIn);

  return (
    <>
      <ToastContainer />

      <BrowserRouter>

        {/* NAVIGATION BAR */}
        <nav className="navbar">
          <Link className="nav-link" to="/home">
            <FaHome /> <span>Home</span>
          </Link>

          <Link className="nav-link" to="/veg">
            <FaLeaf /> <span>Veg</span>
          </Link>

          <Link className="nav-link" to="/nonveg">
            <FaDrumstickBite /> <span>Non-Veg</span>
          </Link>

          <Link className="nav-link" to="/milkproducts">
            <FaIceCream /> <span>Milk</span>
          </Link>

          <Link className="nav-link" to="/drinks">
            <FaGlassWhiskey /> <span>Drinks</span>
          </Link>

          <Link className="nav-link" to="/snacks">
            <FaCookieBite /> <span>Snacks</span>
          </Link>

          <Link className="nav-link cart-link" to="/cart">
            <FaShoppingCart />
            <span>Cart</span>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>

          <Link className="nav-link" to="/orders">
            <span>Orders</span>
          </Link>

          <Link className="nav-link" to="/contactus">
            <FaEnvelope /> <span>Contact</span>
          </Link>

          {/* SHOW LOGIN + REGISTER ONLY WHEN NOT LOGGED IN */}
          {!isLoggedIn && (
            <>
              <Link className="nav-link" to="/register">
                <FaUserPlus /> <span>Register</span>
              </Link>

              <Link className="nav-link" to="/login">
                <FaSignInAlt /> <span>Login</span>
              </Link>
            </>
          )}

          {/* SHOW LOGOUT WHEN LOGGED IN */}
          {isLoggedIn && <Logout />}
        </nav>

        {/* PAGE CONTENT */}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/milkproducts" element={<MilkProducts />} />
            <Route path="/drinks" element={<Drinks />} />
            <Route path="/snacks" element={<Snacks />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>

      </BrowserRouter>
    </>
  );
}

export default App;


