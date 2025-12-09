



// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchOrders } from "./store";
// import "bootstrap/dist/css/bootstrap.min.css";

// function Orders() {
//   const dispatch = useDispatch();
//   const { ordersList, loading } = useSelector((state) => state.ordersList);

//   useEffect(() => {
//     dispatch(fetchOrders());
//   }, [dispatch]);

//   return (
//     <div className="container my-4" style={{ maxWidth: "800px" }}>
//       <h2 className="mb-4 fw-bold text-center">Your Orders</h2>

//       {loading && <p className="text-center">Loading...</p>}

//       {!loading && ordersList.length === 0 && (
//         <p className="text-center text-muted">No orders found.</p>
//       )}

//       {ordersList.map((order) => (
//         <div
//           key={order._id}
//           className="card shadow-sm mb-4 border-0 rounded-4"
//         >
//           <div className="card-body">

//             {/* Order Header */}
//             <div className="mb-3">
//               <h5 className="fw-bold mb-1">Order #{order._id}</h5>
//               <small className="text-muted">
//                 {new Date(order.orderDate).toLocaleString()}
//               </small>
//             </div>

//             {/* Items */}
//             <div>
//               {order.items.map((item, i) => (
//                 <div
//                   key={i}
//                   className="d-flex align-items-center justify-content-between py-2 border-bottom"
//                 >
//                   {/* Item Image */}
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     style={{
//                       width: "60px",
//                       height: "60px",
//                       objectFit: "cover",
//                       borderRadius: "8px",
//                       marginRight: "15px",
//                     }}
//                   />

//                   {/* Item Details */}
//                   <div className="flex-grow-1 ms-2">
//                     <div className="fw-semibold">{item.name}</div>
//                     <small className="text-muted">Qty: {item.quantity}</small>
//                   </div>

//                   {/* Price & Subtotal */}
//                   <div className="text-end">
//                     <div>₹{item.price}</div>
//                     <small className="text-muted">
//                       Subtotal: ₹{(item.price * (item.quantity ?? 1)).toFixed(2)}
//                     </small>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Total */}
//             <div className="d-flex justify-content-between pt-3 mt-3 border-top">
//               <h5 className="fw-bold mb-0">Total</h5>
//               <h5 className="fw-bold mb-0 text-primary">
//                 ₹{order.totalAmount.toFixed(2)}
//               </h5>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Orders;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "./store";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Orders.css";

function Orders() {
  const dispatch = useDispatch();
  const { ordersList, loading } = useSelector((state) => state.ordersList);
  const [expandedOrders, setExpandedOrders] = useState({});

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const toggleExpand = (orderId) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  return (
    <div className="container my-4" style={{ maxWidth: "900px" }}>
      <h2 className="text-center mb-4 fw-bold">Your Orders</h2>

      {loading && <p className="text-center">Loading...</p>}
      {!loading && ordersList.length === 0 && (
        <p className="text-center text-muted">No orders found.</p>
      )}

      {ordersList.map((order) => (
        <div
          key={order._id}
          className="card shadow-sm mb-3 border-0 rounded-4"
        >
          <div
            className="card-header d-flex justify-content-between align-items-center cursor-pointer"
            onClick={() => toggleExpand(order._id)}
            style={{ cursor: "pointer" }}
          >
            <div>
              <h5 className="fw-bold mb-0">Order #{order._id}</h5>
              <small className="text-muted">
                {new Date(order.orderDate).toLocaleString()}
              </small>
            </div>
            <button className="btn btn-sm btn-outline-primary">
              {expandedOrders[order._id] ? "Collapse" : "Expand"}
            </button>
          </div>

          {expandedOrders[order._id] && (
            <div className="card-body">
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="d-flex align-items-center justify-content-between py-2 border-bottom"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                      <div>
                        <div className="fw-semibold">{item.name}</div>
                        <span className="badge bg-success">
                          Qty: {item.quantity}
                        </span>
                      </div>
                    </div>
                    <div className="text-end">
                      <div>₹{item.price}</div>
                      <small className="text-muted">
                        Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                      </small>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between pt-3 mt-3 border-top">
                <h5 className="fw-bold mb-0">Total</h5>
                <h5 className="fw-bold mb-0 text-primary">
                  ₹{order.totalAmount.toFixed(2)}
                </h5>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Orders;
