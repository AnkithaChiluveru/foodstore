import { useState } from "react";
import { useDispatch } from "react-redux";
import { applyCoupon } from "./store";
import "./ApplyCoupon.css";

function ApplyCoupon() {
    const [input, setInput] = useState("");
    const dispatch = useDispatch();

    const handleApply = () => {
        dispatch(applyCoupon(input));
    };

    return (
        <div className="coupon-container">
            <input
                type="text"
                className="coupon-input"
                placeholder="Enter coupon"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button className="coupon-btn" onClick={handleApply}>
                Apply Coupon
            </button>
        </div>
    );
}

export default ApplyCoupon;
