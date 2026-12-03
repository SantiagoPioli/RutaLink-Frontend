
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { recentLoads } from "../data/mockData";

const LoadsContext = createContext();

function getInitialLoads() {
  const savedLoads = localStorage.getItem("rutalink-loads");

  if (savedLoads) {
    try {
      return JSON.parse(savedLoads);
    } catch {
      return recentLoads;
    }
  }

  return recentLoads;
}

export function LoadsProvider({ children }) {
  const [loads, setLoads] = useState(getInitialLoads);

  useEffect(() => {
    localStorage.setItem(
      "rutalink-loads",
      JSON.stringify(loads)
    );
  }, [loads]);

  function addLoad(newLoad) {
    setLoads((currentLoads) => [
      newLoad,
      ...currentLoads,
    ]);
  }

  function updateLoadStatus(loadId, newStatus) {
    setLoads((currentLoads) =>
      currentLoads.map((load) =>
        load.id === loadId
          ? { ...load, status: newStatus }
          : load
      )
    );
  }

  return (
    <LoadsContext.Provider
      value={{
        loads,
        addLoad,
        updateLoadStatus,
      }}
    >
      {children}
    </LoadsContext.Provider>
  );
}

export function useLoads() {
  return useContext(LoadsContext);
}
