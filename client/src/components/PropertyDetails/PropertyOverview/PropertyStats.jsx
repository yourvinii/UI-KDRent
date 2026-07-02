import React from "react";
import properties from "../../../data/properties";

const PropertyStats = () => {
  const property = properties[0];
  return (
    <div className=" grid grid-cols-4 gap-5 mt-10 ">
      <div className="border rounded-xl p-5 ">
        <p className="text-gray-500">Rent</p>
        <h3 className="text-xl font-semibold">&#8377; {property.price} / month</h3>
      </div>
      <div className="border rounded-xl p-5 ">
        <p className="text-gray-500">Bedrooms</p>
        <h3 className="text-xl font-semibold">{property.bedrooms}</h3>
      </div>
      <div className="border rounded-xl p-5 ">
        <p className="text-gray-500">Bathrooms</p>
        <h3 className="text-xl font-semibold">{property.bathrooms}</h3>
      </div>
      <div className="border rounded-xl p-5 ">
        <p className="text-gray-500">Area</p>
        <h3 className="text-xl font-semibold">{property.area} sqft</h3>
      </div>
    </div>
  );
};

export default PropertyStats;
