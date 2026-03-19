"use client";

import React, { useEffect, useState } from "react";

const ReviewsWidget = () => {


  useEffect(() => {
    const existingScript = document.getElementById("shapo-embed-js");
    if (existingScript) return;

    const script = document.createElement("script");
    script.id = "shapo-embed-js";
    script.src = "https://cdn.shapo.io/js/embed.js";
    script.type = "text/javascript";
    script.defer = true;

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      {/* ✅ HIDE SHAPO BRANDING */}
      <style>{`


        img[src*="cdn.shapo.io/assets/logo.png"] {
          display: none !important;
        }
      `}</style>

   <div className="2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
  <div className="text-center mb-12">
    <h2 className="text-3xl sm:text-6xl font-bold text-gray-900 mb-4">
      What Our Clients Say
    </h2>
    <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
      Check out our reviews on Google
    </p>
  </div>

  <div
    className="relative"
  
  >


    <div
      id="shapo-widget-5fdef4da25070ae647d5"
      className="w-full pointer-events-none"
      
    />
  </div>
</div>

    </>
  );
};

export default ReviewsWidget;
