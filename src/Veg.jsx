import React, { useState, useEffect } from "react";
import "./Veg.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchVegProducts, addToCart } from "./store";
import { toast } from "react-toastify";

function Veg() {
  const dispatch = useDispatch();
  const { vegItems, loading, error } = useSelector((state) => state.veg);
  
  // ---------- LOADING UI ----------
  if (loading) return <h2>Loading non-veg items...</h2>;

  // ---------- ERROR UI ----------
  if (error) return <h2>Error: {error}</h2>;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    dispatch(fetchVegProducts());
  }, []);

  // Pagination logic
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = vegItems.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(vegItems.length / itemsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div>
      <h1  style={{
  textAlign: "center",
  marginTop: "20px",
  marginBottom: "20px",
  
  fontWeight: "600"
}}>Healthy bites, happy vibes</h1>

      <div className="veg-container">
        {currentItems.map((item) => (
          <div key={item.id} className="veg-item">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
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

      {/* Pagination Controls */}
      <div className="pagination">
        <button 
          onClick={() => goToPage(currentPage - 1)} 
          disabled={currentPage === 1}
        >
           ◀ Previous
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const pageNum = index + 1;
          return (
            <button
              key={pageNum}
              className={currentPage === pageNum ? "active-page" : ""}
              onClick={() => goToPage(pageNum)}
            >
              {pageNum}
            </button>
          );
        })}

        <button 
          onClick={() => goToPage(currentPage + 1)} 
          disabled={currentPage === totalPages}
          className="page-btn"
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default Veg;




