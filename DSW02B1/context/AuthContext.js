import React, { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../utils/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sub = auth.onAuthStateChanged(async (u) => {
      if (u) await AsyncStorage.setItem("user", JSON.stringify(u));
      else await AsyncStorage.removeItem("user");
      setUser(u);
      setLoading(false);
    });
    return sub;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);