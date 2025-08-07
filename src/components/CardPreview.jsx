import React from "react";
import cardFront from "../assets/card-front.png";
import cardBack from "../assets/card-back.png";

function CardPreview() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="space-y-6 relative">
        {/* Front of the Card */}
        <div className="relative w-80 h-48">
          <img
            src={cardFront}
            alt="Card Front"
            className="w-full h-full object-cover rounded-xl shadow-lg"
          />
          <div className="absolute top-[4.5rem] left-6 text-white text-lg tracking-widest drop-shadow-md">
            0000 0000 0000 0000
          </div>
          <div className="absolute bottom-4 left-6 text-white text-sm uppercase drop-shadow-md">
            Jane Appleseed
          </div>
          <div className="absolute bottom-4 right-6 text-white text-sm drop-shadow-md">
            00/00
          </div>
        </div>

        {/* Back of the Card */}
        <div className="relative w-80 h-48">
          <img
            src={cardBack}
            alt="Card Back"
            className="w-full h-full object-cover rounded-xl shadow-md"
          />
          <div className="absolute top-[4.5rem] right-8 text-sm text-white drop-shadow-md">
            000
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardPreview;
