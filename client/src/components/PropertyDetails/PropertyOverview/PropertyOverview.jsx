import React from "react";
import PropertyHeader from "./PropertyHeader";
import PropertyStats from "./PropertyStats";
import ContactCard from "./ContactCard";

const PropertyOverview = () => {
  return (
    <section>
      <PropertyHeader />
      <PropertyStats />
      <ContactCard />
    </section>
  );
};

export default PropertyOverview;
