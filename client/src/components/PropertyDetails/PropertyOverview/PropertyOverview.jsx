import React from "react";
import PropertyHeader from "./PropertyHeader";
import PropertyStats from "./PropertyStats";
import ContactCard from "./ContactCard";

const PropertyOverview = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-3 gap-10">
        {/* left side  */}
        <div className=" col-span-2 ">
          <PropertyHeader />
          <PropertyStats />
        </div>
        {/* right side  */}
        <ContactCard />
      </div>
    </section>
  );
};

export default PropertyOverview;
