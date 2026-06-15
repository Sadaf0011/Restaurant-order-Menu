import React from "react";
import "./Navbar.css";
import logo from "./logo.png"

function Navbar({ selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, cartCount, setShowCart }) {
    const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks", "Beverages","Hoko"];

    return (
        <nav className="Navbar">
            <div className="NavBrand">
            <img src={logo} alt="Logo" className="NavLogo" />
        </div>
            <div className="NavLinks"> {/*for the loop below: */}
                {categories.map((cat) => (     
                    <button
                        key={cat}
                        className={`NavBtn ${selectedCategory === cat ? "active" : ""}`}   
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="NavRight">
                <div className="NavSearch">
                    <input
                        type="text"
                        placeholder=" ⌕ Search dish or category..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button className="CartIcon" onClick={() => setShowCart(true)}>
                    Go to your Cart
                    {cartCount > 0 && <span className="CartBadge">{cartCount}</span>}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
