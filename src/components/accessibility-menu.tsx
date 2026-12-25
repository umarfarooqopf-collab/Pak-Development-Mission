"use client";

import React, { useState } from "react";
import { useAccessibility } from "./accessibility-provider";

const AccessibilityIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="m4.9 4.9 14.2 14.2"></path>
    <circle cx="12" cy="7" r="1.5"></circle>
    <path d="M12 10.5v6"></path>
    <path d="M15.5 13.5v-3c0-1.1-.9-2-2-2h-3c-1.1 0-2 .9-2 2v3"></path>
    <path d="m8.5 16.5 1.5-2"></path>
    <path d="m15.5 16.5-1.5-2"></path>
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>
);

export function AccessibilityMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const a11y = useAccessibility();

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-[60] flex flex-col items-end">
      {/* Menu Drawer/Popover */}
      <div
        className={`w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 origin-bottom-right mb-4 ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none absolute bottom-16 right-0"
        }`}
        style={{ maxHeight: "80vh", overflowY: "auto" }}
      >
        <div className="bg-pdm-blue text-white p-4 flex justify-between items-center sticky top-0 z-10">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <span className="bg-white/20 p-1 rounded-full border border-white/40"><AccessibilityIcon /></span>
            Accessibility
          </h3>
          <button 
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 p-1.5 rounded-full transition-colors focus:ring-2 focus:ring-white focus:outline-none"
            aria-label="Close accessibility menu"
          >
            <CloseIcon />
          </button>
        </div>
        
        <div className="p-5 flex flex-col gap-5 text-gray-800">
          
          {/* Text Size */}
          <div>
            <span className="block text-sm font-semibold mb-2">Text Size</span>
            <div className="flex gap-2">
              <button 
                onClick={() => a11y.setTextSize("small")}
                className={`flex-1 py-1.5 rounded border transition-colors ${a11y.textSize === "small" ? "bg-pdm-blue text-white border-pdm-blue" : "bg-gray-50 border-gray-200 hover:bg-gray-100"}`}
              >
                A-
              </button>
              <button 
                onClick={() => a11y.setTextSize("normal")}
                className={`flex-1 py-1.5 rounded border transition-colors ${a11y.textSize === "normal" ? "bg-pdm-blue text-white border-pdm-blue" : "bg-gray-50 border-gray-200 hover:bg-gray-100"}`}
              >
                A
              </button>
              <button 
                onClick={() => a11y.setTextSize("large")}
                className={`flex-1 py-1.5 rounded border transition-colors text-lg ${a11y.textSize === "large" ? "bg-pdm-blue text-white border-pdm-blue" : "bg-gray-50 border-gray-200 hover:bg-gray-100"}`}
              >
                A+
              </button>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Feature Toggles */}
          <div className="flex flex-col gap-4">
            <Toggle 
              label="High Contrast" 
              checked={a11y.highContrast} 
              onChange={a11y.toggleHighContrast} 
            />
            <Toggle 
              label="High Saturation" 
              checked={a11y.highSaturation} 
              onChange={a11y.toggleHighSaturation} 
            />
            <Toggle 
              label="Pause Animations" 
              checked={a11y.pauseAnimations} 
              onChange={a11y.togglePauseAnimations} 
            />
            <Toggle 
              label="Large Cursor" 
              checked={a11y.largeCursor} 
              onChange={a11y.toggleLargeCursor} 
            />
            <Toggle 
              label="Hover to Read" 
              checked={a11y.hoverToRead} 
              onChange={a11y.toggleHoverToRead} 
              description="Reads element content aloud on hover"
            />
          </div>

          <hr className="border-gray-100" />

          <button 
            onClick={a11y.resetAll}
            className="w-full py-2.5 rounded-lg border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 transition-colors font-medium text-sm"
          >
            Reset All Settings
          </button>

        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-pdm-blue text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-700 transition-all focus:outline-none focus:ring-4 focus:ring-pdm-blue/50 flex items-center justify-center"
        aria-label="Open accessibility menu"
        aria-expanded={isOpen}
      >
        <span className="sr-only">Accessibility settings</span>
        {isOpen ? <CloseIcon /> : <AccessibilityIcon />}
      </button>
    </div>
  );
}

// Internal Toggle Component
function Toggle({ label, checked, onChange, description }: { label: string, checked: boolean, onChange: () => void, description?: string }) {
  return (
    <label className="flex items-start cursor-pointer group">
      <div className="relative">
        <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
        <div className={`block w-10 h-6 rounded-full transition-colors ${checked ? "bg-pdm-green" : "bg-gray-300"}`}></div>
        <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${checked ? "transform translate-x-4" : ""}`}></div>
      </div>
      <div className="ml-3 flex flex-col">
        <span className={`text-sm font-medium transition-colors ${checked ? "text-gray-900" : "text-gray-700 group-hover:text-gray-900"}`}>{label}</span>
        {description && <span className="text-xs text-gray-500 mt-0.5">{description}</span>}
      </div>
    </label>
  );
}
