import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { collection } from "../utils/Data";
import "../Styles/CollectionSareeDetails.css";

import { FaShoppingCart } from "react-icons/fa";



export default function CollectionSareeDetails() {
  const { id } = useParams();
  const productId = Number(id);
const product = collection.find((item) => item.id === productId);
console.log("PRODUCT:", product);
console.log("REVIEWS:", product?.reviews);
if (!product) return <h2>Product Not Found</h2>;
console.log(product.reviews);   
  const [activeImg, setActiveImg] = useState(
    product.subImages?.length > 0 ? product.subImages[0] : product.img
  );

  const [liked, setLiked] = useState(false);
 const [currentIndex, setCurrentIndex] = useState(0);


  const similarProducts = collection
    .filter(
      (item) =>
        item.category.trim().toLowerCase() ===
          product.category.trim().toLowerCase() &&
        item.id !== product.id
    )
    .slice(0, 4);

  return (
    <div className="details-container">

      {/* 🔥 MAIN SECTION (Thumbnails + Main Image + Product Info) */}
      <div className="product-row">

        {/* Left: Thumbnails */}
        <div className="thumbs-column">
          {product.subImages?.map((img, index) => (
            <img
              key={index}
              src={img}
              className="thumb-img"
              onClick={() => setActiveImg(img)}
            />
          ))}
        </div>

        {/* Middle: Main Image */}
        <div className="main-image-box">
          <img src={activeImg} className="main-image" />
        </div>

        {/* Right: Product Info */}
        <div className="right-info">

          <h2 className="right-description-title">{product.description}</h2>

          <p className="long-description">
            {product.longDescription}
          </p>

          <p className="product-price">₹{product.priceValue}</p>

          <div className="offer-box">
            <h3>Available Offers</h3>
            <ul>
              <li>🔥 10% Instant Discount on UPI</li>
              <li>💳 5% Cashback with SBI Card</li>
              <li>🚚 Free Delivery above ₹999</li>
              <li>🛍 Buy 2 Get ₹150 Off</li>
            </ul>
          </div>

          <div className="buttons">
            <button className="buy">
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" height="20" 
    fill="white" 
    viewBox="0 0 24 24"
    className="bag-icon"
  >
    <path d="M6 7V6a6 6 0 1112 0v1h3v15H3V7h3zm2 0h8V6a4 4 0 10-8 0v1z"/>
  </svg>

  Buy Now
</button>


            <button className="add-cart-btn" onClick={() => console.log("Added to cart")}>
              <FaShoppingCart className="buy-icon" />
             Add to Cart
              </button>

            <button className="like" onClick={() => setLiked(!liked)}>
              {liked ? "♥ Liked" : "♥ Like"}
            </button>
          </div>

        </div>
      </div>
{/* ⭐⭐⭐ CUSTOMER REVIEWS — FIXED 3-CARD SLIDER ⭐⭐⭐ */}
<div className="review-wrapper-bg">

<div className="lux-review-section">

  <h2 className="lux-review-title">Customer Reviews</h2>

  {/* OUTSIDE LEFT ARROW */}
  <button
    className="lux-arrow-global left"
    onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
  >
    ‹
  </button>

  {/* MAIN REVIEW CONTAINER */}
  <div className="lux-review-container">
    <div
      className="lux-review-slider"
      style={{
        transform: `translateX(-${currentIndex * 33.33}%)`,
      }}
    >
      {product.reviews?.map((rev, index) => (
        <div className="lux-review-card" key={index}>
          
          <div className="lux-profile">{rev.name.charAt(0)}</div>

          <div className="lux-review-header">
            <span className="lux-review-name">{rev.name}</span>
            <span className="lux-stars">{"★".repeat(rev.rating)}</span>
          </div>

          <p className="lux-review-text">{rev.comment}</p>
          <span className="lux-review-date">{rev.date}</span>
        </div>
      ))}
    </div>
  </div>

  {/* OUTSIDE RIGHT ARROW */}
  <button
    className="lux-arrow-global right"
    onClick={() =>
      setCurrentIndex((prev) =>
        Math.min(prev + 1, product.reviews.length - 3)
      )
    }
  >
    ›
  </button>
</div>
</div>

      {/* ⭐⭐⭐ SIMILAR PRODUCTS — PREMIUM ROW ⭐⭐⭐ */}
{/* ⭐⭐⭐ YOU MAY ALSO LIKE — FULL WIDTH ROW ⭐⭐⭐ */}
<div className="similar-fullwidth">

  <h2 className="similar-heading">You May Also Like</h2>

  <div className="similar-full-grid">
    {similarProducts.map((item) => (
      <div
        className="similar-full-card"
        key={item.id}
        onClick={() => (window.location.href = `/collection/${item.id}`)}
      >
        <img src={item.img} alt={item.title} />
        <h3>{item.title}</h3>
        <p>₹{item.priceValue}</p>
      </div>
    ))}
  </div>

</div>


    </div>
  );
}
