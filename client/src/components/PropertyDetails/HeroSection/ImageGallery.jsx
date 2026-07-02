import React from "react";
import properties from "../../../data/properties";

const ImageGallery = () => {
  const property = properties[0];
  return (
    <section className="max-w-7xl mx-auto  h-100">
      <div className="grid grid-cols-2 h-full  gap-2">
        {/* left  */}
        <div>
          <img
            src={property.images[0]}
            alt=""
            className=" w-full rounded-2xl h-102 object-cover "
          />
        </div>
        {/* right    */}
        <div className=" grid grid-cols-2 grid-rows-2 gap-2">
          {
          property.images.slice(1).map((image, index) => (

            <img
              key={index}
              src={image}
              alt=""
              className="w-full rounded-2xl h-50 object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
