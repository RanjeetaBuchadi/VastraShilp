import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Collections.css";
import { HandloomCollection } from "../utils/Data"; // ✅ import your data array

export default function HandloomCollectionComponent() {
  return (
    <section className="saree-category">
      <h2>Handloom Sarees Collection</h2>

      {/* <div className="back-button">
        <Link to="/collections">← Back to Collections</Link>
      </div> */}

      <div className="saree-grid">
        {HandloomCollection.map((collection, index) => (
          <React.Fragment key={index}>
            {collection.img.map((url, i) => (
              <div className="saree-card" key={i}>
                <img src={url} alt={`${collection.name} ${i + 1}`} />
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
