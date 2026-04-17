"use client";

import Header from "@/components/Header";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>{children}</main>
    </div>
  );
}
