import React from "react";
import properties from "../../../data/properties";

const PropertyHeader = () => {
  const property = properties[0];
  return <>
  {/* Breadcrumb  */}

  <p>

    {property.country} / {property.state} / {property.city} /

  </p>

{/* Title  */}

<h1 className="text-4xl font-bold mt-4">
  {property.title}
</h1>

{/* Rating  */}

<div className="flex items-center gap-5 mt-4">
  <span>

    ⭐ {property.rating}
  </span>
  <span className="text-green-600">
    ✔ Verified Listing
  </span>

</div>
{/* Address  */}

<p className="mt-4 text-gray-500">
  {property.address}
</p>

  </>;
};

export default PropertyHeader;
