import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { BestSelling } from "../utils/Data";
import "../Styles/SareeDetails.css";
import { FaShoppingCart } from "react-icons/fa";

export default function SareeDetail() {
  const { id } = useParams();
  const product = BestSelling.find((s) => s.id === parseInt(id));

  const [selectedImage, setSelectedImage] = useState(
    product?.subImages?.[0] || product?.img
  );
  const [liked, setLiked] = useState(false);

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-detail">
      
      {/* ---------- TOP SECTION ---------- */}
      <div className="product-main">

        {/* Left Thumbnails */}
        <div className="thumbnails">
          {product.subImages?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Sub ${index + 1}`}
              className={`thumb ${selectedImage === img ? "active" : ""}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        {/* Center Main Image */}
        <div className="main-image-container">
          <img 
            src={selectedImage} 
            alt={product.description} 
            className="main-image" 
          />
        </div>

        {/* Right Info */}
        <div className="right">
          <h2>{product.description}</h2>

          <p className="product-detail-desc">
            {product.detailedDescription}
          </p>

          <div className="price">
            <span className="discounted">{product.discountedPrice}</span>
            <span className="original">{product.originalPrice}</span>
          </div>
          <div className="offer-box">
            <h3>Available Offers</h3>
            <ul>
              <li>🔥 10% Instant Discount on UPI</li>
              <li>💳 5% Cashback with SBI Card</li>
              <li>🚚 Free Delivery above ₹999</li>
              <li>🛍 Buy 2 Get ₹150 Off</li>
            </ul>
          </div>

          {/* ---------- BUTTONS SECTION ---------- */}
          <div className="buttons">

            {/* BUY NOW BUTTON */}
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

            {/* ADD TO CART BUTTON */}
            <button className="add-cart-btn">
              <FaShoppingCart className="cart-icon" />
              Add to Cart
            </button>

            {/* LIKE BUTTON */}
            <button className="like" onClick={() => setLiked(!liked)}>
              {liked ? "♥ Liked" : "♥ Like"}
            </button>

          </div>

        </div>

      </div>

      {/* ---------- DETAILED DESCRIPTION ---------- */}
      <div className="detailed-section">
        <div className="detail-left">
          <img
            src={product.subImages?.[0]}
            alt="Main Saree"
            className="detail-img"
          />
        </div>

        <div className="detail-right">
          <div className="paragraph-section">
            <h2>{product.details.title}</h2>
            <p>{product.details.paragraph1}</p>
            <p>{product.details.paragraph2}</p>
          </div>
        </div>
      </div>

      {/* ---------- PRODUCT SPECIFICATIONS ---------- */}
      {product.details.specifications && (
        <div className="product-specifications">
          <h2>Product Details</h2>
          <table>
            <tbody>
              {Object.entries(product.details.specifications).map(
                ([key, value]) => (
                  <tr key={key}>
                    <td className="spec-key">
                      {key.replace(/([A-Z])/g, " $1")}
                    </td>
                    <td className="spec-value">{value}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ---------- BOTTOM GALLERY ---------- */}
      <div className="bottom-gallery">
        <h2 className="section-title">{product.details.extraTitle}</h2>

        <div className="gallery-grid">
          {product.extraImages?.map((img, index) => (
            <div key={index} className="gallery-item">
              <img
                src={img}
                alt={`Extra ${index + 1}`}
                className="bottom-img"
              />
            </div>
          ))}
        </div>

        <p className="gallery-description">
          {product.details.extraDescription}
        </p>
      </div>

    </div>
  );
}
