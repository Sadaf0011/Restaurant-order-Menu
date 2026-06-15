import React from "react";
import "./FloatingCart.css";

function FloatingCart({ cartItems, totalItems, setShowCart }) {
    const totalPrice = cartItems.reduce((total, item) => {
        const price = parseInt(item.price.replace("₹", ""));
        return total + price * item.qty;
    }, 0);

    return (
        <div className="FloatingCart" onClick={() => setShowCart(true)}>
            <div className="FloatingLeft">
                <span className="FloatingBadge">{totalItems}</span>
                <span className="FloatingText">items added</span>
            </div>
            <div className="FloatingMiddle">
                🛒 View Cart
            </div>
            <div className="FloatingRight">
                ₹{totalPrice} →
            </div>
        </div>
    );
}

export default FloatingCart;