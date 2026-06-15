import React, { useState } from "react";
import "./Menudata.css";
import Menu from "./MenuApi.js";
import MenuCard from "./MenuCard.js";
import Navbar from "./Navbar.js";
import Cart from "./Cart.js";
import FloatingCart from "./FloatingCart.js";
import Footer from "./Footer.js";


function Restaurant() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [cartItems, setCartItems] = useState([]);
    const [showCart, setShowCart] = useState(false);

    const addToCart = (menuData) => {
        const exists = cartItems.find(item => item.id === menuData.id);

        if (menuData.action === "decrease") {
            if (exists.qty === 1) {
                setCartItems(cartItems.filter(item => item.id !== menuData.id));
            } else {
                setCartItems(cartItems.map(item =>
                    item.id === menuData.id ? { ...item, qty: item.qty - 1 } : item
                ));
            }
        } else if (exists) {
            setCartItems(cartItems.map(item =>
                item.id === menuData.id ? { ...item, qty: item.qty + 1 } : item
            ));
        } else {
            setCartItems([...cartItems, { ...menuData, qty: 1 }]);
        }
    };

    const filteredMenu = Menu.filter((item) => {
        const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

    return (
        <>
            <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                cartCount={totalItems}
                setShowCart={setShowCart}
            />

            <div className="CardContainer">
                {filteredMenu.length > 0 ? (
                    filteredMenu.map((currElem) => (
                        <MenuCard
                            key={currElem.id}
                            menuData={currElem}
                            addToCart={addToCart}
                            cartItems={cartItems}
                        />
                    ))
                ) : (
                    <p style={{ fontSize: "20px", color: "#999", marginTop: "50px" }}>
                        😕 No items found!
                    </p>
                )}
            </div>

            {totalItems > 0 && (
                <FloatingCart
                    cartItems={cartItems}
                    totalItems={totalItems}
                    setShowCart={setShowCart}
                />
            )}

            {showCart && (
                <Cart
                    cartItems={cartItems}
                    setCartItems={setCartItems}
                    setShowCart={setShowCart}
                />
            )}
            <Footer />   
       
        </>
    );
}

export default Restaurant;