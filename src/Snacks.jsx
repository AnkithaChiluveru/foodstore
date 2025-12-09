// import React, { useState } from "react";
// import "./Snacks.css";
// import { useDispatch } from "react-redux";
// import { addToCart } from "./store";

// function Snacks() {
//   const [currentPage, setCurrentPage] = useState(1);
//   const snacksPerPage = 6;
//   const totalPages = Math.ceil(20 / snacksPerPage);

//   // const snacks = [
//   //   { id: "snack-1", name: "Samosa", image: "/samosa.jpg", desc: "Crispy fried snack stuffed with spicy potatoes.", price: 20 },
//   //   { id: "snack-2", name: "Kachori", image: "/kachori.jpg", desc: "Fried stuffed snack popular in North India.", price: 25 },
//   //   { id: "snack-3", name: "Pakoda", image: "/pakoda.jpg", desc: "Deep fried fritters made with gram flour.", price: 30 },
//   //   { id: "snack-4", name: "Vada Pav", image: "/vada-pav.webp", desc: "Mumbai-style potato vada served in pav.", price: 40 },
//   //   { id: "snack-5", name: "Bhel Puri", image: "/bhel-puri.jpg", desc: "Tangy puffed rice mixed with chutneys.", price: 35 },
//   //   { id: "snack-6", name: "Pani Puri", image: "/panipuri.jpg", desc: "Crispy puris filled with spicy pani.", price: 30 },
//   //   { id: "snack-7", name: "Masala Fries", image: "/french-fries.jpg", desc: "Crispy and spicy French fries.", price: 60 },
//   //   { id: "snack-8", name: "Popcorn", image: "/butter-popcorn.webp", desc: "Light and buttery corn snack.", price: 50 },
//   //   { id: "snack-9", name: "Noodles", image: "/noodles.jpg", desc: "Indo-Chinese style veg noodles.", price: 80 },
//   //   { id: "snack-10", name: "Aloo Tikki", image: "/aloo-tikki.jpg", desc: "Crispy potato patties with masala.", price: 25 },
//   //   { id: "snack-11", name: "Bread Pakoda", image: "/bread-pakoda.jpg", desc: "Stuffed bread dipped in besan batter and fried.", price: 30 },
//   //   { id: "snack-12", name: "Pav Bhaji", image: "/pav-bhaji.webp", desc: "Spicy mashed bhaji served with pav.", price: 80 },
//   //   { id: "snack-13", name: "Dabeli", image: "/dabeli.jpg", desc: "Gujarati spicy stuffed bun snack.", price: 35 },
//   //   { id: "snack-14", name: "Chips", image: "/chips.png", desc: "Crispy salted potato chips.", price: 20 },
//   //   { id: "snack-15", name: "Onion Rings", image: "/onion-rings.jpg", desc: "Crispy fried onion rings.", price: 70 },
//   //   { id: "snack-16", name: "Momos", image: "/veg-momos.webp", desc: "Steamed dumplings filled with veggies.", price: 60 },
//   //   { id: "snack-17", name: "Cutlet", image: "/veg-cutlet.jpg", desc: "Crispy vegetable cutlet snack.", price: 30 },
//   //   { id: "snack-18", name: "Corn Chat", image: "/corn-chat.jpg", desc: "Spicy boiled corn mixed with masala.", price: 40 },
//   //   { id: "snack-19", name: "Murukku", image: "/muruku.webp", desc: "South Indian crunchy snack.", price: 25 },
//   //   { id: "snack-20", name: "Nachos", image: "/nachos.jpg", desc: "Crispy nacho chips with cheese.", price: 90 }
//   // ];

//   const dispatch = useDispatch();

//   // Pagination Logic
//   const indexOfLast = currentPage * snacksPerPage;
//   const indexOfFirst = indexOfLast - snacksPerPage;
//   const currentSnacks = snacks.slice(indexOfFirst, indexOfLast);

//   return (
//     <>
//       <div className="snacks-container">
//         {currentSnacks.map((item) => (
//           <div className="snack-card" id={item.id} key={item.id}>
//             <img src={item.image} alt={item.name} />

//             <h3>{item.name}</h3>
//             <p>{item.desc}</p>
//             <h4>₹ {item.price}</h4>

//             <button onClick={() => dispatch(addToCart(item))}>
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Pagination */}
//       <div className="pagination-container">
//         <button
//           disabled={currentPage === 1}
//           onClick={() => setCurrentPage(currentPage - 1)}
//           className="page-btn"
//         >
//           ◀ Previous
//         </button>

//         {[...Array(totalPages)].map((_, index) => {
//           const pageNum = index + 1;
//           return (
//             <button
//               key={pageNum}
//               onClick={() => setCurrentPage(pageNum)}
//               className={`page-number-btn ${currentPage === pageNum ? "active" : ""}`}
//             >
//               {pageNum}
//             </button>
//           );
//         })}

//         <button
//           disabled={currentPage === totalPages}
//           onClick={() => setCurrentPage(currentPage + 1)}
//           className="page-btn"
//         >
//           Next ▶
//         </button>
//       </div>
//     </>
//   );
// }

// export default Snacks;


import React, { useEffect, useState } from "react";
import "./Snacks.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart ,fetchSnacks} from "./store";
import { toast } from "react-toastify";

function Snacks() {
  const dispatch = useDispatch();

  const { snacks, loading } = useSelector((state) => state.snacks);

  const [currentPage, setCurrentPage] = useState(1);
 

  // Load snacks from API
  useEffect(() => {
    dispatch(fetchSnacks());
  }, [dispatch]);

  const snacksPerPage = 6;
const totalPages = Math.ceil(snacks.length / snacksPerPage);

const startIndex = (currentPage - 1) * snacksPerPage;
const currentSnacks = snacks.slice(startIndex, startIndex + snacksPerPage);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading snacks...</h2>;
  }

  return (
    <>
    <h1  style={{
  textAlign: "center",
  marginTop: "20px",
  marginBottom: "20px",
  
  fontWeight: "600"
}}>Your cravings, our snacks </h1>
      <div className="snacks-container">
        {currentSnacks.map((item) => (
          <div className="snack-card" id={item.id} key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <h4>₹ {item.price}</h4>

            <button onClick={() => {dispatch(addToCart(item))
                       toast.success(`Product ${item.name} added successfully `,
                       {position:"top-center",
                       closeOnClick:true,
                       autoClose:2500}
                        );}
            }>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination-container">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="page-btn"
        >
          ◀ Previous
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const pageNum = index + 1;
          return (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`page-number-btn ${currentPage === pageNum ? "active" : ""}`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="page-btn"
        >
          Next ▶
        </button>
      </div>
    </>
  );
}

export default Snacks;
