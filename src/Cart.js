import React, { useState } from "react";
import "./Cart.css";

function Cart({ cartItems, setCartItems, setShowCart }) {
    const [voucher, setVoucher] = useState("");
    const [discount, setDiscount] = useState(0);
    const [voucherMsg, setVoucherMsg] = useState("");
    const [showPayment, setShowPayment] = useState(false);
    const [paymentDone, setPaymentDone] = useState(false);

    const vouchers = {
        "SAVE10": 10,
        "SAVE20": 20,
        "FOODIE50": 50,
    };

    const increaseQty = (id) => {
        setCartItems(cartItems.map(item =>
            item.id === id ? { ...item, qty: item.qty + 1 } : item
        ));
    };

    const decreaseQty = (id) => {
        setCartItems(cartItems
            .map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item)
            .filter(item => item.qty > 0)
        );
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const applyVoucher = () => {
        if (vouchers[voucher.toUpperCase()]) {
            setDiscount(vouchers[voucher.toUpperCase()]);
            setVoucherMsg(`✅ Voucher applied! ${vouchers[voucher.toUpperCase()]}% off`);
        } else {
            setDiscount(0);
            setVoucherMsg("❌ Invalid voucher code");
        }
    };

    const subtotal = cartItems.reduce((total, item) => {
        const price = parseInt(item.price.replace("₹", ""));
        return total + price * item.qty;
    }, 0);

    const tax = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal > 500 ? 0 : 40;
    const discountAmt = Math.round(subtotal * discount / 100);
    const total = subtotal + tax + deliveryFee - discountAmt;

    const handlePayment = (method) => {
        setPaymentDone(true);
        setTimeout(() => {
            setCartItems([]);
            setShowCart(false);
        }, 3000);
    };

    return (
        <div className="CartOverlay">
            <div className="CartBox">

                {/* Header */}
                <div className="CartHeader">
                    <h2> Your Cart </h2>
                    <button className="CloseBtn" onClick={() => setShowCart(false)}>✕</button>
                </div>

                {paymentDone ? (
                    <div className="PaymentSuccess">
                        <div className="SuccessIcon">✅</div>
                        <h2>Order Placed!</h2>
                        <p>Your food is being prepared 🍽️</p>
                        <p>Estimated delivery: 30-40 mins</p>
                    </div>
                ) : cartItems.length === 0 ? (
                    <p className="EmptyCart">Your cart is empty! 😕</p>
                ) : (
                    <>
                        {/* Cart Items */}
                        <div className="CartItems">
                            {cartItems.map((item) => (
                                <div className="CartItem" key={item.id}>
                                    <img src={item.image} alt={item.name} />
                                    <div className="CartItemInfo">
                                        <h4>{item.name}</h4>
                                        <p>₹{parseInt(item.price.replace("₹", "")) * item.qty}</p>
                                    </div>
                                    <div className="CartQty">
                                        <button onClick={() => decreaseQty(item.id)}>−</button>
                                        <span>{item.qty}</span>
                                        <button onClick={() => increaseQty(item.id)}>+</button>
                                    </div>
                                    <button className="RemoveBtn" onClick={() => removeItem(item.id)}>🗑️</button>
                                </div>
                            ))}
                        </div>

                        {/* Voucher */}
                        <div className="VoucherSection">
                            <h4>🎟️ Apply Voucher</h4>
                            <div className="VoucherInput">
                                <input
                                    type="text"
                                    placeholder="Enter voucher code"
                                    value={voucher}
                                    onChange={(e) => setVoucher(e.target.value)}
                                />
                                <button onClick={applyVoucher}>Apply</button>
                            </div>
                            {voucherMsg && <p className="VoucherMsg">{voucherMsg}</p>}
                            <p className="VoucherHint">Try: SAVE10, SAVE20, FOODIE50</p>
                        </div>

                        {/* Bill Details */}
                        <div className="BillDetails">
                            <h4>Bill Details</h4>
                            <div className="BillRow"><span>Subtotal</span><span>₹{subtotal}</span></div>
                            <div className="BillRow"><span>GST (5%)</span><span>₹{tax}</span></div>
                            <div className="BillRow"><span>Delivery Fee</span><span>{deliveryFee === 0 ? "FREE 🎉" : `₹${deliveryFee}`}</span></div>
                            {discount > 0 && <div className="BillRow discount"><span>Discount ({discount}%)</span><span>−₹{discountAmt}</span></div>}
                            <div className="BillRow total"><span>Total</span><span>₹{total}</span></div>
                            {deliveryFee > 0 && <p className="FreeDeliveryHint">Add ₹{500 - subtotal} more for FREE delivery!</p>}
                        </div>

                        {/* Payment Section */}
                        {!showPayment ? (
                            <button className="PayBtn" onClick={() => setShowPayment(true)}>
                                Proceed to Payment →
                            </button>
                        ) : (
                            <div className="PaymentSection">
                                <h4>Choose Payment Method</h4>
                                <button className="PayMethod" onClick={() => handlePayment("upi")}>📱 UPI / GPay / PhonePe</button>
                                <button className="PayMethod" onClick={() => handlePayment("card")}>💳 Credit / Debit Card</button>
                                <button className="PayMethod" onClick={() => handlePayment("cod")}>💵 Cash on Delivery</button>
                                <button className="PayMethod" onClick={() => handlePayment("netbanking")}>🏦 Net Banking</button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default Cart;