"use client";
export function PrintButton() {
  return <button className="button no-print" onClick={() => window.print()}>Print / save as PDF <span aria-hidden="true">↗</span></button>;
}
