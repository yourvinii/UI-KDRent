import properties from "../../data/properties";

import { MapPin } from "lucide-react";

import { MapContainer, TileLayer, Marker } from "leaflet";



import "leaflet/dist/leaflet.css";


import React from 'react'

const LocationSection = () => {
 const property = properties[0];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Heading */}

      <h2 className="text-3xl font-bold">
        Location
      </h2>

      {/* Address */}

      <div className="flex items-center gap-2 mt-5">

        <MapPin size={20} />

        <p>{property.address}</p>

      </div>

      {/* Map */}

      <div className="mt-8 rounded-xl overflow-hidden">

        <MapContainer
          center={[
            property.coordinates.lat,
            property.coordinates.lng,
          ]}
          zoom={15}
          scrollWheelZoom={false}
          className="h-[400px] w-full"
        >

          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker
            position={[
              property.coordinates.lat,
              property.coordinates.lng,
            ]}
          />

        </MapContainer>

      </div>

      {/* Nearby Places */}

      <div className="mt-10">

        <h3 className="text-2xl font-semibold mb-6">

          Nearby Places

        </h3>

        <div className="grid md:grid-cols-2 gap-5">

          {property.nearby.map((item, index) => (

            <div
              key={index}
              className="border rounded-xl p-5 flex justify-between"
            >

              <span>{item.place}</span>

              <span className="font-semibold">
                {item.distance}
              </span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default LocationSection