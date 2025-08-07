import React from "react";
import CardPreview from "./CardPreview";
import CardForm from "./CardForm";

function CardPage() {
  return (
    <div className="relative min-h-screen w-full flex">
      {/* Left Background */}
      <div className="w-1/2 bg-purple-950" />

      {/* Right Form Section */}
      <div className="w-1/2 bg-white flex items-center justify-center">
        <CardForm />
      </div>

      {/* Overlay the card */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 z-10">
        <CardPreview />
      </div>
    </div>
  );
}

export default CardPage;
