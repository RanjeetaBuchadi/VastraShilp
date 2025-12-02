import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Collections.css";
import { PartyWearCollection } from "../utils/Data"; // ✅ import from your data.js file

export default function PartyWearCollectionComponent() {
  return (
    <section className="saree-category">
      <h2>Party Wear Sarees Collection</h2>

      <div className="saree-grid">
        {/* Loop through the data */}
        {PartyWearCollection.map((collection, index) => (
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
