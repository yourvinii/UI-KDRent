import React from "react";
import properties from "../../data/properties";

const AboutSection = () => {
  const property = properties[0];
  return (
    <section className=" max-w-3xl mx-35 py-12">
      {/* Heading  */}
      <h2 className="font-bold text-3xl">
        About This Property
      </h2>

      {/* Description  */}

      <p className="mt-6 text-gray-600 leading-8"  >{property.description}</p>

      {/* Button  */}

      <button className="mt-8 border border-black rounded-lg px-6 py-3  hover:bg-black  hover:text-white duration-300 transition">
        Read More
      </button>


    </section>
  );
};

export default AboutSection;
