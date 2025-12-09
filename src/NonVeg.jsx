import React, { useEffect, useState } from "react";
import "./NonVeg.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./store";
import { fetchNonvegProducts } from "./store";
import { toast } from "react-toastify";
function NonVeg() {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);

  const { nonvegItems, loading, error } = useSelector(
    (state) => state.nonveg
  );

  useEffect(() => {
    dispatch(fetchNonvegProducts());
  }, [dispatch]);

  // ---------- PAGINATION ----------
  const itemsPerPage = 6;
  const totalPages = Math.ceil(nonvegItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = nonvegItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // ---------- LOADING UI ----------
  if (loading) return <h2>Loading non-veg items...</h2>;

  // ---------- ERROR UI ----------
  //if (error) return <h2>Error: {error}</h2>;

  return (
    <>
    <h1 style={{
  textAlign: "center",
  marginTop: "20px",
  marginBottom: "20px",
  
  fontWeight: "600"
}}>Bite, Savor, Repeat</h1>
      <div className="nonveg-container">
        {currentItems.map((item) => (
          <div key={item._id} className="nonveg-item">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <h4>₹{item.price}</h4>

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

      {/* ---------- PAGINATION BUTTONS ---------- */}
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
              className={`page-number-btn ${
                currentPage === pageNum ? "active" : ""
              }`}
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

export default NonVeg;
