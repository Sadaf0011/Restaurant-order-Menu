import React, { useState } from "react";
import "./Footer.css";

function Footer() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill in all required fields!");
            return;
        }
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
        }, 4000);
    };

    return (
        <footer className="Footer">

            {/* Top Section */}
            <div className="FooterTop">

                {/* Brand */}
                <div className="FooterBrand">
                    <h2>🍽️ FoodieMenu</h2>
                    <p>Delivering happiness to your doorstep, one meal at a time. Fresh, tasty, and always on time!</p>
                    <div className="SocialLinks">
                    <span>📘 Facebook</span>
                    <span>📸 Instagram</span>
                    <span>🐦 Twitter</span>
                    <span>▶️ YouTube</span>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="FooterLinks">
                    <h3>Quick Links</h3>
                    <ul>
                        <li>🏠 Home</li>
                        <li>🍕 Menu</li>
                        <li>🛒 Cart</li>
                        <li>📦 Track Order</li>
                        <li>⭐ Reviews</li>
                        <li>ℹ️ About Us</li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="FooterContact">
                    <h3>Contact Us</h3>
                    <div className="ContactItem">
                        <span>📍</span>
                        <p>123, Food Street, Connaught Place, New Delhi - 110001</p>
                    </div>
                    <div className="ContactItem">
                        <span>📞</span>
                        <p>+91 98765 43210</p>
                    </div>
                    <div className="ContactItem">
                        <span>📧</span>
                        <p>support@foodiemenu.com</p>
                    </div>
                    <div className="ContactItem">
                        <span>🕐</span>
                        <p>Mon - Sun: 9:00 AM – 11:00 PM</p>
                    </div>
                </div>

                {/* Complaint / Query Form */}
                <div className="FooterForm">
                    <h3>📝 Query / Complaint</h3>

                    {submitted ? (
                        <div className="FormSuccess">
                            <div>✅</div>
                            <p>Thank you! We'll get back to you within 24 hours.</p>
                        </div>
                    ) : (
                        <div className="FormFields">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name *"
                                value={formData.name}
                                onChange={handleChange}
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email *"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            <select
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                            >
                                <option value="">Select Subject</option>
                                <option value="complaint">🚨 Complaint</option>
                                <option value="query">❓ General Query</option>
                                <option value="order">📦 Order Issue</option>
                                <option value="payment">💳 Payment Issue</option>
                                <option value="feedback">⭐ Feedback</option>
                            </select>
                            <textarea
                                name="message"
                                placeholder="Your message... *"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                            />
                            <button onClick={handleSubmit}>
                                Send Message 🚀
                            </button>
                        </div>
                    )}
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="FooterBottom">
                <p>© 2026 FoodieMenu. All rights reserved. Made  in India</p>
                <div className="FooterBottomLinks">
                    <span>Privacy Policy</span>
                    <span>Terms of Service</span>
                    <span>Refund Policy</span>
                </div>
            </div>

        </footer>
    );
}

export default Footer;