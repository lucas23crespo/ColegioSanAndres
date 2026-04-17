"use client";

// Re-export Slider for client-only use (avoids SSR issues with slick)
export { default as Slider } from "react-slick";
export type { Settings } from "react-slick";
