"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

type TextSize = "normal" | "large" | "small";

interface AccessibilityState {
  textSize: TextSize;
  highContrast: boolean;
  pauseAnimations: boolean;
  largeCursor: boolean;
  highSaturation: boolean;
  hoverToRead: boolean;
}

interface AccessibilityContextType extends AccessibilityState {
  setTextSize: (size: TextSize) => void;
  toggleHighContrast: () => void;
  togglePauseAnimations: () => void;
  toggleLargeCursor: () => void;
  toggleHighSaturation: () => void;
  toggleHoverToRead: () => void;
  resetAll: () => void;
}

const defaultState: AccessibilityState = {
  textSize: "normal",
  highContrast: false,
  pauseAnimations: false,
  largeCursor: false,
  highSaturation: false,
  hoverToRead: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccessibilityState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("pdm-accessibility");
      if (saved) {
        setState(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load accessibility settings", e);
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage when state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("pdm-accessibility", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  // Apply CSS classes to document.documentElement
  useEffect(() => {
    if (!isLoaded) return;
    
    const html = document.documentElement;
    
    // Text Size
    html.classList.remove("a11y-text-large", "a11y-text-small");
    if (state.textSize === "large") html.classList.add("a11y-text-large");
    if (state.textSize === "small") html.classList.add("a11y-text-small");

    // High Contrast
    if (state.highContrast) html.classList.add("a11y-high-contrast");
    else html.classList.remove("a11y-high-contrast");

    // Pause Animations
    if (state.pauseAnimations) html.classList.add("a11y-pause-animations");
    else html.classList.remove("a11y-pause-animations");

    // Large Cursor
    if (state.largeCursor) html.classList.add("a11y-large-cursor");
    else html.classList.remove("a11y-large-cursor");

    // High Saturation
    if (state.highSaturation) html.classList.add("a11y-high-saturation");
    else html.classList.remove("a11y-high-saturation");

  }, [state, isLoaded]);

  // Hover to Read Feature
  useEffect(() => {
    if (!isLoaded || !state.hoverToRead) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Define elements that make sense to be read
      const tagsToRead = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'A', 'BUTTON', 'LI', 'SPAN'];
      
      if (tagsToRead.includes(target.tagName) && target.textContent) {
        const text = target.textContent.trim();
        if (text && text.length > 0) {
          window.speechSynthesis.cancel(); // Stop prev speech
          const utterance = new SpeechSynthesisUtterance(text);
          window.speechSynthesis.speak(utterance);
        }
      }
    };

    const handleMouseLeave = () => {
      window.speechSynthesis.cancel();
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseLeave);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseLeave);
      window.speechSynthesis.cancel();
    };
  }, [state.hoverToRead, isLoaded]);

  const updateState = (updates: Partial<AccessibilityState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const contextValue: AccessibilityContextType = {
    ...state,
    setTextSize: (textSize) => updateState({ textSize }),
    toggleHighContrast: () => updateState({ highContrast: !state.highContrast }),
    togglePauseAnimations: () => updateState({ pauseAnimations: !state.pauseAnimations }),
    toggleLargeCursor: () => updateState({ largeCursor: !state.largeCursor }),
    toggleHighSaturation: () => updateState({ highSaturation: !state.highSaturation }),
    toggleHoverToRead: () => updateState({ hoverToRead: !state.hoverToRead }),
    resetAll: () => setState(defaultState),
  };

  return (
    <AccessibilityContext.Provider value={contextValue}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
}
