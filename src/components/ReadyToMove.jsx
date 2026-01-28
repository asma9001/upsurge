import React from "react";
import Button from "./Button";

const ReadyToMove = () => {
  return (
    <section className="w-full  px-6 py-17 md:px-17">
      <div
        className="
          max-w-6xl mx-auto
          rounded-2xl
          bg-[#0F172A]
          shadow-2xl
          px-6 py-12
          text-center
        "
      >
        {/* Heading */}
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
          Ready to make a move?
        </h2>

        {/* Description */}
        <p className="text-[#CBD5E1] max-w-2xl mx-auto text-sm md:text-base leading-relaxed mb-8">
          Whether you're buying or selling, having a trusted expert by your
          side makes all the difference. Let's discuss your real estate goals
          today.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button text="Call Helen Now"
        className="
  !bg-[#5856D6]
  !text-white
  !px-6 !py-2
  !rounded-lg
  !text-sm !font-medium
  !transition
"

          >
            
          </Button>

          <button
            className="
              border border-[#475569]
              text-white
              px-6 py-3
              rounded-lg
              text-sm font-medium
              hover:bg-white/5
              transition
            "
          >
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReadyToMove;
