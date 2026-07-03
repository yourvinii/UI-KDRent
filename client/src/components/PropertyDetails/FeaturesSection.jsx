import React from "react";
import FeaturesCard from "../Cards/FeaturesCard";

const propertyFeatures = [
  {
    id: 1,
    icon: "🛜",
    feature: "Free Wi-Fi",
  },
  {
    id: 2,
    icon: "🚗",
    feature: "Free Parking",
  },
  {
    id: 3,
    icon: "🏊",
    feature: "Swimming Pool",
  },
  {
    id: 4,
    icon: "🏋️‍♂️",
    feature: "Fitness Center",
  },
  {
    id: 5,
    icon: "🛡️",
    feature: "24/7 Security",
  },
  {
    id: 6,
    icon: "❄️",
    feature: "Air Conditioning",
  },
  {
    id: 7,
    icon: "🐾",
    feature: "Pet Friendly",
  },
  {
    id: 8,
    icon: "🍜",
    feature: "Restaurant",
  },
];

const FeaturesSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="font-bold text-3xl mb-5">Property Features</h2>
      <div className="grid grid-cols-4 grid-rows-2 gap-5">
        {propertyFeatures.map((f) => (
          <FeaturesCard icon={f.icon} feature={f.feature} />
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
