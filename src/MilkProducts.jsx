import React, { useEffect, useState } from "react";
import "./MilkProducts.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchMilkProducts } from "./store";
import { toast } from "react-toastify";
function MilkProducts() {
  const dispatch = useDispatch();

  // FIXED: Correct selector + correct key names
  const { milkProducts, loading, error } = useSelector(
    (state) => state.milkProducts
  );

  const [currentPage, setCurrentPage] = useState(1);

  // Fetch milk products from backend
  useEffect(() => {
    dispatch(fetchMilkProducts());
  }, [dispatch]);

  // Pagination logic
  const itemsPerPage = 6;
  const totalPages = Math.ceil(milkProducts.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = milkProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <h1 style={{
  textAlign: "center",
  marginTop: "20px",
  marginBottom: "20px",
  
  fontWeight: "600"
}}>Dairy dreams come true </h1>
      {/* {error && <h2 className="error-text">Error: {error}</h2>} */}

      <div className="milk-container">
        {currentItems.map((item) => (
          <div className="milk-item" key={item._id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <h4>₹{item.price}</h4>

            <button onClick={() =>{ dispatch(addToCart(item))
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

      {milkProducts.length > 0 && (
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
      )}
    </>
  );
}

export default MilkProducts;
