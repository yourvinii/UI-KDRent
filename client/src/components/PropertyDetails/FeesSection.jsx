import React from "react";

const FeesSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold">Fees and Policies</h2>
      <p className="text-gray-800 mt-2">
        The fees below are based on community-supplied data and may exclude
        additional fees and utilities.
      </p>
      <div className=" flex  gap-5 mt-5  mb-5 border-b border-gray-400 py-2">
        <span className="font-medium">Required Fees</span>
        <span>Pets</span>
        <span>Parking</span>
      </div>
      <span className="font-semibold ">One-Time Move-in Fees</span>
      <div className="w-xl mt-2 border-b border-t flex justify-between py-2 border-gray-400">
        <p>Application Fee</p>
        <p className="font-semibold">&#8377;25000</p>
      </div>
    </section>
  );
};

export default FeesSection;
