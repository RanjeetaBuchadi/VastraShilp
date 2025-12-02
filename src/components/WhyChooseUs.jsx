import React from "react";
import "../Styles/WhyChooseUs.css";
import { whyChooseData } from "../utils/Data";

export default function WhyChooseUs() {
  return (
    <>
      {/* Centered Heading */}
      <h2 className="why-choose-heading">Why Choose Vastra Shilp</h2>

      {/* Main Section */}
      <section className="why-choose-section">
        {/* Left Side */}
        <div className="why-left">
          <p>{whyChooseData.description}</p>

          <div className="why-images">
            {whyChooseData.images.map((img, index) => (
              <img key={index} src={img} alt={`fabric-${index}`} />
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="why-right">
          {whyChooseData.features.map((item) => (
            <div key={item.id} className="why-feature">
              <div className="why-number">{item.id}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
