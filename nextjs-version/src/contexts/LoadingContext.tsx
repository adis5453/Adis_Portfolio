"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

interface LoadingContextType {
  splineReady: boolean;
  setSplineReady: (ready: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType>({
  splineReady: false,
  setSplineReady: () => {},
});

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [splineReady, setSplineReadyState] = useState(false);

  const setSplineReady = useCallback((ready: boolean) => {
    setSplineReadyState(ready);
  }, []);

  return (
    <LoadingContext.Provider value={{ splineReady, setSplineReady }}>
      {children}
    </LoadingContext.Provider>
  );
};

