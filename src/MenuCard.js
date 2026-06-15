import React from "react";
import "./Menudata.css";

function MenuCard({ menuData, addToCart, cartItems = [] }) {
    const cartItem = cartItems.find(item => item.id === menuData.id);
    const qty = cartItem ? cartItem.qty : 0;
    const{name, category, price, description} = menuData

    return (
        <div className="Cardbody">
            <img src={menuData.image} alt={name} />
            <div className="CardName">{name}</div>
            <div className="CardAuthor">{category}</div>
            <div className="CardPrice">{price}</div>
            <div className="CardDesc">{description}</div>

            {qty === 0 ? (
                <button className="AddToCartBtn" onClick={() => addToCart(menuData)}>
                    Add to Cart
                </button>
            ) : (
                <div className="QtyControl">
                    <button onClick={() => addToCart({ ...menuData, action: "decrease" })}>−</button>
                    <span>{qty} Added</span>
                    <button onClick={() => addToCart({ ...menuData, action: "increase" })}>+</button>
                </div>
            )}
        </div>
    );
}

export default MenuCard;