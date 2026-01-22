import makeup from "./assets/smoky.jpg";
import bridal from "./assets/bridal2.jpg";
import Matte from "./assets/mp.jpg";
import party from "./assets/party.jpg";
import natural from "./assets/natural.jpg";
import soft from "./assets/soft glame make.jpg";
import highlights from "./assets/higlights.jpg";

import styling from "./assets/hair styling.jpg";
import keratin from "./assets/keratin.jpg";
import cut from "./assets/hair cuts.jpg";
import color from "./assets/hair color.jpg";

import f1 from"./assets/brightening Facials.jpg";
import f2 from "./assets/cleanup facial.jpg";
import f3 from "./assets/glow facial.jpg";
import f4 from "./assets/golden facial.jpg";
import f5 from "./assets/Microdermabrasion.jpg";
import f6 from "./assets/HydraFacial.jpg";
import f7 from "./assets/anti.svg";


import md from "./assets/Menipedi.jpg";
import nailart from "./assets/Nail art.jpg";
import nail from "./assets/nail.jpg";



import { useState, useMemo } from "react";
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import "./App.css";

const menuItems = [
  "Home",
  "Services",
  "Makeup",
  "Hair",
  "Skincare & Facial",
  "Hand & Feet",
  "Contact",
];

const menuMap = {
  Home: "home",
  Services: "makeup",
  Makeup: "makeup",
  Hair: "hair",
  "Skincare & Facial": "skincare",
  "Hand & Feet": "hand-feet",
  Contact: "contact",
};

/* ================= NAVBAR ================= */

const Navbar = () => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false); // For mobile toggle

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setSearch("");
      setIsOpen(false); // Close menu after clicking
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">𝔏𝔲𝔰𝔱𝔯𝔢 𝔏𝔞𝔫𝔢</div>

      {/* Toggle Button */}
      <div className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      {/* Menu Links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        {filteredItems.map((item, index) => (
          <li
            key={index}
            onClick={() => scrollToSection(menuMap[item])}
            style={{ cursor: "pointer" }}
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Search Box */}
      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && filteredItems.length > 0) {
              scrollToSection(menuMap[filteredItems[0]]);
            }
          }}
        />
      </div>
    </nav>
  );
};

/* ================= HERO (HOME) ================= */

const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-overlay">
      <div className="hero-content">
        <h1>Enhance Your Natural Beauty</h1>
        <p>
          Experience luxury makeup, skincare, and beauty services crafted
          to bring out the best version of you.
        </p>
        <button>Book Appointment</button>
      </div>
    </div>
  </section>
);

/* ================= SERVICES ================= */

const Services = () => {
  const [cart, setCart] = useState([]);

// Add to cart function
const addToCart = (item) => {
  const exists = cart.find((c) => c.id === item.id);

  if (exists) {
    setCart(
      cart.map((c) =>
        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
      )
    );
  } else {
    setCart([...cart, { ...item, qty: 1 }]);
  }
};

// Remove item
const removeFromCart = (id) => {
  setCart(cart.filter((item) => item.id !== id));
};

// Increase / decrease quantity
const increaseQty = (id) => {
  setCart(
    cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
  );
};

const decreaseQty = (id) => {
  setCart(
    cart.map((item) =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    )
  );
};

// Total bill
const totalAmount = cart.reduce(
  (total, item) => total + item.price * item.qty,
  0
);
  return (
    <>


{/* =================================== */}

  {/* MAKEUP */}
      <section className="service-section pink " id="makeup">
        <h2>Makeup</h2>
        <div className="service-grid">
          <div className="service-card">
            <div className="img-box"> <img src={bridal} alt="Bridal Makeup" width={290} height={300}/></div>
            <h3>Bridal Makeup</h3>
            <p>Complete bridal look for your big day</p>
             <span class="price">$130.00</span>
            <button class="btn"  onClick={() => addToCart({ id: 1, name: "Bridal Makeup", price: 130.00 })}
        >Buy Now</button>
          </div>

 
          <div className="service-card">
            <div className="img-box"> <img src={Matte} alt="Bridal Makeup" width={290} height={300}/></div>
            <h3>Matte Makeup</h3>
            <p>Achieve a sophisticated, velvety finish with our signature matte makeup look</p>
             <span class="price">$130.00</span>
            <button class="btn" onClick={() => addToCart({ id: 2, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>
          
 
          <div className="service-card">
            <div className="img-box"><img src={makeup} alt=""  width={290} height={300}/></div>
            <h3>Smoky Eye</h3>
            <p>Get the Perfect Smokey Eye at [𝔏𝔲𝔰𝔱𝔯𝔢 𝔏𝔞𝔫𝔢]</p>
             <span class="price">$130.00</span>
            <button class="btn" onClick={() => addToCart({ id: 3, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>

           <div className="service-card">
            <div className="img-box"><img src={natural} alt=""  width={290} height={300}/></div>
            <h3>Natural Glow</h3>
            <p>Naturally Enhanced Reveal Your Radiance</p>
             <span class="price">$130.00</span>
            <button class="btn" onClick={() => addToCart({ id: 4, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>

          <div className="service-card">
            <div className="img-box"><img src={party} alt=""  width={290} height={300}/></div>
            <h3>Party Makeup</h3>
            <p>Beauty that speaks volumes.</p>
             <span class="price">$110.00</span>
            <button class="btn" onClick={() => addToCart({ id: 5, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>
          <div className="service-card">
            <div className="img-box"><img src={soft} alt=""  width={290} height={300}/></div>
            <h3>Soft Glam</h3>
            <p>Natural and elegant everyday makeup</p>
             <span class="price">$500.00</span>
            <button class="btn" onClick={() => addToCart({ id: 6, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>
        </div>
      </section>

 

      {/* ===================================== */}

            {/* HAIR */}
        <section className="service-section white" id="hair">
         <h2>Hair Styling</h2>
         <div className="service-grid">
           <div className="service-card">
             <div className="img-box"><img src={styling} alt=""  width={290} height={300}/></div>
             <h3>Hair Styling</h3>
             <p>Modern styles for every event</p>
              <span class="price">$49.8</span>
             <button class="btn" onClick={() => addToCart({ id: 7, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>
           <div className="service-card">
             <div className="img-box"><img src={color} alt=""  width={290} height={300}/></div>
             <h3>Hair Coloring</h3>
             <p>Premium color treatments</p>
              <span class="price">$180.00</span>
             <button class="btn" onClick={() => addToCart({ id: 8, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>

  <div className="service-card">
             <div className="img-box"><img src={cut} alt=""  width={290} height={300}/></div>
             <h3>Hair Cuts</h3>
             <p>Premium color treatments</p>
              <span class="price">$180.00</span>
             <button class="btn" onClick={() => addToCart({ id: 9, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>
            <div className="service-card">
             <div className="img-box"><img src={keratin} alt=""  width={290} height={300}/></div>
             <h3>Keratin Treatment</h3>
             <p>Premium color treatments</p>
              <span class="price">$180.00</span>
             <button class="btn" onClick={() => addToCart({ id: 10, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>

           <div className="service-card">
             <div className="img-box"><img src={highlights} alt=""  width={290} height={300}/></div>
             <h3>highlights</h3>
             <p>Multi-dimensional color that plays well with any light</p>
              <span class="price">$58.3</span>
             <button class="btn" onClick={() => addToCart({ id: 11, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>
         </div>
       </section>

{/* =============================== */}


 {/* SKINCARE */}
   <section className="service-section pink" id="skincare">
     <h2>Facial & Skincare</h2>
      <div className="service-grid">
         <div className="service-card">
            <div className="img-box"><img src={f3} alt=""  width={290} height={300}/></div>
          <h3>Glow Facial</h3>
          <p>Instant brightness & hydration</p>
         <span class="price">$80.00</span>
         <button class="btn" onClick={() => addToCart({ id: 12, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>

       <div className="service-card">
           <div className="img-box"><img src={f7} alt=""  width={290} height={300}/></div>
         <h3>Anti-Aging Facial</h3>
          <p>Firming & rejuvenation</p>
          <span class="price">$35.50</span>
            <button class="btn" onClick={() => addToCart({ id: 13, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
       </div>


          <div className="service-card">
           <div className="img-box"><img src={f6} alt=""  width={290} height={300}/></div>
           <h3>HydraFacial</h3>
            <p>Firming & rejuvenation</p>
            <span class="price">$35.50</span>
            <button class="btn" onClick={() => addToCart({ id: 14, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>

         <div className="service-card">
            <div className="img-box"><img src={f1} alt=""  width={290} height={300}/></div>
             <h3>Brightening Facials</h3>
             <p>Firming & rejuvenation</p>
            <span class="price">$35.50</span>
             <button class="btn" onClick={() => addToCart({ id: 14, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>

            <div className="service-card">
             <div className="img-box"><img src={f5} alt=""  width={290} height={300}/></div>
             <h3>Microdermabrasion</h3>
             <p>Firming & rejuvenation</p>
              <span class="price">$35.50</span>
             <button class="btn" onClick={() => addToCart({ id: 15, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>

            <div className="service-card">
             <div className="img-box"><img src={f4} alt=""  width={290} height={300}/></div>
             <h3>Gold Facial</h3>
             <p>Firming & rejuvenation</p>
              <span class="price">$35.50</span>
             <button class="btn" onClick={() => addToCart({ id: 16, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>

           <div className="service-card">
             <div className="img-box"><img src={f2} alt=""  width={290} height={300}/></div>
             <h3>Cleanup</h3>
             <p>Deep cleansing for fresh skin</p>    
                       <span class="price">$49.00</span>
             <button class="btn" onClick={() => addToCart({ id: 17, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           </div>
         </div>
       </section>

{/* ===================================== */}

      {/* HAND & FEET */}
      <section className="service-section white" id="hand-feet">
        <h2>Hand & Feet Caring</h2>
        <div className="service-grid">
          <div className="service-card">
            <div className="img-box"><img src={md} alt=""  width={290} height={280}/></div>
            <h3>Menicure & Pedicure</h3>
            <p>Smooth & gentle waxing</p>
             <span class="price">$28.9</span>
            <button class="btn" onClick={() => addToCart({ id: 18, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>
          <div className="service-card">
            <div className="img-box"><img src={nail} alt=""  width={290} height={280}/></div>
            <h3>Nail Cutting & Shapping</h3>
            <p>Clean & flawless finish</p>
             <span class="price">$100.50</span>
            <button class="btn" onClick={() => addToCart({ id: 19, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
          </div>
          <div className="service-card">
            <div className="img-box"><img src={nailart} alt=""  width={290} height={180}/></div>
            <h3>Nail art</h3>
            <p>Soft and precise care</p>
            <span class="price">$38.7</span>
            <button class="btn" onClick={() => addToCart({ id: 20, name: "Bridal Makeup", price: 130.00 })}>Buy Now</button>
           
          </div>
        </div>
      </section>
    </>
  );
};


// ==============contact==================


const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <h2>Contact Us</h2>
      <p>Book your appointment or ask any questions</p>

      <div className="contact-container">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="tel" placeholder="Phone Number" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Lustre Lane Parlour</h3>
          <p>📍 123 Beauty Street, Glam City</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@lustrelane.com</p>
          <p>🕒 Mon - Sun : 9:00 AM - 9:00 PM</p>
        </div>
      </div>
    </section>
  );
};

/* ================= FOOTER ================= */
const Footer = () => {
  return (
   <footer className="footer">
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, labore atque ad culpa uptate, ullam nemo fuga fugit blanditiis alias maiores? Provident neque doloribus possimus architecto atque dolore facilis, minima rerum earum laudantium dignissimos!</p>
      <h3>Lustre Lane Parlour</h3>
     <p>📍 123 Beauty Street, Glam City</p>
          <p>📞 +91 98765 43210</p>
      <p>✉️ info@lustrelane.com</p>
    <p>🕒 Mon - Sun : 9:00 AM - 9:00 PM</p>
    <p>© 2026 Lustre Lane Parlour. All Rights Reserved.</p>

    </footer>
  );
 };

/* ================= APP ================= */

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

