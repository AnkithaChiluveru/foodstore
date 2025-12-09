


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
