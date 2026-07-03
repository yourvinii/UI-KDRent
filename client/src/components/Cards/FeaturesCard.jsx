import React from "react";

const FeaturesCard = ({ icon, feature }) => {
  return (
    <div className=" bg-white shadow-2xl  rounded-2xl text-center p-5">
      <div className="text-4xl mb-2">{icon}</div>
      <p className="text-gray-700 text-sm italic">{feature}</p>
    </div>
  );
};

export default FeaturesCard;
