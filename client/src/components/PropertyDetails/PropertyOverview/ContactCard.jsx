import React from "react";

const ContactCard = () => {
  return (
    <div className="border rounded-2xl p-6  h-fit  sticky top-6 ">
      <h2 className=" text-2xl font-semibold">Contact Agent</h2>
      <p className="text-gray-500 mt-3">Have questions?</p>
      <input
        type="text"
        placeholder="Your Name"
        className="border w-full rounded-lg p-3 mt-6"
      />
      <input
        type="text"
        placeholder="Email"
        className="border w-full rounded-lg p-3 mt-4 "
      />
      <textarea
        rows={"4"}
        placeholder="Message"
        className="border w-full rounded-lg p-3 mt-4"
        id=""
      />
      <button className=" bg-black text-white px-4 py-3 rounded-lg w-full mt-5">
        Send Message
      </button>
    </div>
  );
};

export default ContactCard;
