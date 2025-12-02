import React from "react";
import "../Styles/Collections.css";
import { SilkCollection } from "../utils/Data"; // ✅ Import from your data.js file

export default function SilkCollectionComponent() {
  return (
    <section className="saree-category">
      <h2>Silk Sarees Collection</h2>

      {SilkCollection.map((collection, index) => (
        <div key={index} className="saree-grid">
          {collection.img.map((url, i) => (
            <div className="saree-card" key={i}>
              <img src={url} alt={`${collection.name} ${i + 1}`} />
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
