"use client";

import Image from "next/image";

export default function ErrorPage({ reset }) {
  return (
    <div className="position-relative vh-100 w-100">
      {/* Background Image */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ zIndex: 0 }}
      >
        <Image
          src="/img/errors/404.png"
          alt="error"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

    
    </div>
  );
}
