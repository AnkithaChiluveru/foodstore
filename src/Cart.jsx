import { useDispatch, useSelector } from "react-redux";
import {
  cartDecrement,
  cartIncrement,
  removeFromCart,
  placeOrder,
  fetchVegProducts,
  fetchNonvegProducts,
  fetchDrinks,
} from "./store";
import JSConfetti from "js-confetti";
import { toast } from "react-toastify";
import "./Cart.css";
import { useEffect, useMemo, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import ApplyCoupon from "./ApplyCoupon";
import SendOrderEmail from "./SendOrderEmail";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart);
  const { discount, applied, message } = useSelector((state) => state.coupon);

  const [discPercentage, setDiscPercentage] = useState(0);
  const [customerEmail, setCustomerEmail] = useState("");
  const [showQR, setShowQR] = useState(false);

  // Fetch products once
  useEffect(() => {
    dispatch(fetchVegProducts());
    dispatch(fetchNonvegProducts());
    dispatch(fetchDrinks());
  }, [dispatch]);

  // ALL CALCULATIONS
  const { totalAmount, discountAmount, priceAfterDiscount, gst, netAmount } = useMemo(() => {
    const totalAmount = cartItems.reduce((total, item) => {
      const qty = Number(item.quantity || 1);
      const price = Number(item.price || 0);
      return total + price * qty;
    }, 0);

    const discountAmount = totalAmount * (discPercentage / 100);
    const priceAfterDiscount = totalAmount - discountAmount;

    const gst = priceAfterDiscount * 0.18;
    const couponAmount = priceAfterDiscount * ((discount || 0) / 100);

    const netAmount = priceAfterDiscount + gst - couponAmount;

    return { totalAmount, discountAmount, priceAfterDiscount, gst, netAmount };
  }, [cartItems, discPercentage, discount]);

  // UPI QR
  const upiId = "ankithanetha061@oksbi";
  const payerName = "Ankitha";
  const upiLink = `upi://pay?pa=${upiId}&pn=${payerName}&am=${netAmount}&cu=INR`;

  // CHECKOUT
  // const handleCheckout = () => {
  //   if (cartItems.length === 0) {
  //     Swal.fire("Cart is empty!", "Please add items to checkout.", "warning");
  //     return;
  //   }

  //   const orderData = {
  //     items: cartItems.map((item) => ({
  //       ...item,
  //       price: Number(item.price),
  //       quantity: Number(item.quantity),
  //       subtotal: Number(item.price) * Number(item.quantity),
  //     })),
  //     totalAmount,
  //     discountAmount,
  //     gst,
  //     netAmount,
  //     orderDate: new Date(),
  //   };

  //   Swal.fire({
  //     icon: "success",
  //     title: "Order Placed!",
  //     text: "Your order has been successfully placed.",
  //     showConfirmButton: false,
  //     timer: 1500,
  //   }).then(() => {
  //     dispatch(placeOrder(orderData));
  //     navigate("/orders");
  //   });
  // };

  const handleCheckout = () => {
  if (cartItems.length === 0) {
    Swal.fire("Cart is empty!", "Please add items to checkout.", "warning");
    return;
  }

  const orderData = {
    items: cartItems.map((item) => ({
      ...item,
      price: Number(item.price),
      quantity: Number(item.quantity),
      subtotal: Number(item.price) * Number(item.quantity),
    })),
    totalAmount,
    discountAmount,
    gst,
    netAmount,
    orderDate: new Date(),
  };

  // Dispatch order first
  dispatch(placeOrder(orderData));

  // Show SweetAlert with confetti effect
  Swal.fire({
    title: "🎉 Order Placed Successfully!",
    html: "Redirecting to Orders page in <b></b> seconds...",
    icon: "success",
    showConfirmButton: true,
    timer: 5000,
    didOpen: () => {
      const b = Swal.getHtmlContainer().querySelector("b");
      let timerInterval = setInterval(() => {
        const remaining = Math.ceil(Swal.getTimerLeft() / 1000);
        b.textContent = remaining;
      }, 1000);

      // Confetti effect
      const jsConfetti = new JSConfetti();
      jsConfetti.addConfetti();

      Swal.getPopup().addEventListener("mouseenter", () => {
        clearInterval(timerInterval);
      });

      Swal.getPopup().addEventListener("mouseleave", () => {
        timerInterval = setInterval(() => {
          const remaining = Math.ceil(Swal.getTimerLeft() / 1000);
          b.textContent = remaining;
        }, 1000);
      });
    },
    willClose: () => {
      navigate("/orders");
    },
  });
};

  // CART ITEMS LIST
  const cartListItems = cartItems.map((item) => (
    <li key={item.id} className="cart-item">
      <img src={item.image} alt={item.name} className="cart-img" />
      <div className="cart-details">
        <strong>{item.name}</strong>
        <p>Price: ₹{item.price}</p>
        <p>Subtotal: ₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}</p>

        <div className="qty-controls">
          <button onClick={() => dispatch(cartIncrement(item))}>+</button>
          <span>{item.quantity}</span>
          <button onClick={() => dispatch(cartDecrement(item))}>-</button>
        </div>

        <button
  className="remove-btn"
  onClick={() => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you really want to remove ${item.name} from cart?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(removeFromCart(item));

       
      }
    });
  }}
>
  Remove
</button>

      </div>
    </li>
  ));

  return (
    <>
      {cartItems.length === 0 ? (
        <h2>There are no items in the cart</h2>
      ) : (
        <div>
          <h2>Cart Items</h2>
          <ol className="cart-list">{cartListItems}</ol>

          <ApplyCoupon className="btn" />

          <div className="discount-buttons">
            <button onClick={() => setDiscPercentage(10)} className="btn">
              Apply 10% Discount
            </button>
            <button onClick={() => setDiscPercentage(20)} className="btn">
              Apply 20% Discount
            </button>
            <button onClick={() => setDiscPercentage(30)} className="btn">
              Apply 30% Discount
            </button>
          </div>

          <h2>Total amount: ₹{totalAmount.toFixed(2)}</h2>
          {discPercentage !== 0 && (
            <h3>
              {discPercentage}% discount applied — Amount: ₹{discountAmount.toFixed(2)} | After Discount: ₹
              {priceAfterDiscount.toFixed(2)}
            </h3>
          )}

          <h3>GST (18%): ₹{gst.toFixed(2)}</h3>

          {applied ? (
            <h3>Coupon discount: ₹{(priceAfterDiscount * (discount / 100)).toFixed(2)}</h3>
          ) : (
            <h3>{message}</h3>
          )}

          <h2>Net amount to pay: ₹{netAmount.toFixed(2)}</h2>

          <input
            type="email"
            placeholder="Enter your email"
            className="email-input"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
          />

          <SendOrderEmail
            cartItems={cartItems}
            netAmount={netAmount}
            gst={gst}
            totalAmount={totalAmount}
            customerEmail={customerEmail}
            discountAmount={discountAmount}
          />

          <button className="pay-btn" onClick={() => setShowQR(true)}>
            Scan & Pay
          </button>

          {showQR && (
            <div>
              <h4>Scan the QR code to pay</h4>
              <h4>Total Amount: ₹{netAmount.toFixed(2)}</h4>
              <QRCodeCanvas value={upiLink} size={250} />
            </div>
          )}

          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      )}
    </>
  );
}

export default Cart;





