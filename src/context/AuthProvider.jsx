import React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { fetchData } from "../utils/rapidapi";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [value, setValue] = useState("New");

  const fetchAlldata = (query) => {
    // setLoading(true);
    fetchData(`search/?q=${query}`)
      .then((contents) => {
        setData(contents);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAlldata(value);
  }, [value]);

  return (
    <AuthContext.Provider value={{ loading, data, value, setValue }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
