import React from "react";

const HighlightsSection = () => {
  const propertyHighlights = [
  {
    id: 1,
    highlight: "High-Speed Internet",
  },
  {
    id: 2,
    highlight: "Dishwasher",
  },
  {
    id: 3,
    highlight: "Smoke-Free",
  },
  {
    id: 4,
    highlight: "Air Conditioning",
  },
  {
    id: 5,
    highlight: "Free Parking",
  },
  {
    id: 6,
    highlight: "Pet Friendly",
  },
  {
    id: 7,
    highlight: "Swimming Pool",
  },
  {
    id: 8,
    highlight: "Fitness Center",
  },
  {
    id: 9,
    highlight: "In-Unit Laundry",
  },
  {
    id: 10,
    highlight: "Private Balcony",
  },
  {
    id: 11,
    highlight: "24/7 Security",
  },
];
  return <section className="max-w-3xl ml-28 px-6 py-15">

    <h2 className="font-bold text-2xl mb-5">Highlights</h2>
    <div className="grid grid-cols-3 text-gray-700 leading-10 ml-7">
{
  propertyHighlights.map((h)=>(
    <li>{h.highlight}</li>
  ))
}
    </div>
  </section>;
};

export default HighlightsSection;
