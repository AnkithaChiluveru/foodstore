import React, { useState, useEffect } from "react";
import "./Drinks.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchDrinks,addToCart } from "./store"; 
import { toast } from "react-toastify";

function Drinks() {
  const dispatch = useDispatch();

  const { drinks, loading, error } = useSelector((state) => state.drinks);

  const [currentPage, setCurrentPage] = useState(1);
  const drinksPerPage = 6;

  // 🔥 FETCH DRINKS ON COMPONENT LOAD
  useEffect(() => {
    dispatch(fetchDrinks());
  }, [dispatch]);

  // LOADING UI
  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Drinks...</h2>;
  }

  // ERROR UI
  // if (error) {
  //   return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
  // }

  // PAGINATION LOGIC
  const totalPages = Math.ceil(drinks.length / drinksPerPage);
  const indexOfLast = currentPage * drinksPerPage;
  const indexOfFirst = indexOfLast - drinksPerPage;
  const currentDrinks = drinks.slice(indexOfFirst, indexOfLast);

  return (
    <>
    <h1 style={{
  textAlign: "center",
  marginTop: "20px",
  marginBottom: "20px",
  
  fontWeight: "600"
}}>
  Your daily dose of cool
</h1>
    
      <div className="drinks-container">
        {currentDrinks.map((item) => (
          <div className="drink-card" key={item.id}>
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

      {/* PAGINATION */}
      <div className="pagination-container">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          ◀ Previous
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const pageNumber = index + 1;
          return (
            <button
              key={index}
              className={`page-number-btn ${
                currentPage === pageNumber ? "active" : ""
              }`}
              onClick={() => setCurrentPage(pageNumber)}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next ▶
        </button>
      </div>
    </>
  );
}

export default Drinks;
