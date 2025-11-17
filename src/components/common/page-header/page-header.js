"use client";
import React from "react";
import Particle from "../../home/particle";
import "./page-header.scss"; 

export function PageHeader({ title, backgroundImage }) {
  return (
    <div
      className="page-header text-white d-flex align-items-center justify-content-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "50vh",
        position: "relative",
      }}
    >
      {/* Particle.js efekt alanı */}
      <div className="particle-wrapper">
        <Particle />
      </div>

      {/* Koyu arkaplan katmanı */}
      <div className="overlay" />

      {/* Başlık */}
      <h1 className="position-relative z-1">{title}</h1>
    </div>
  );
}
