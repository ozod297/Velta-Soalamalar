import { createContext, useContext, useState, useEffect } from "react";
import { newsItems as defaultNews } from "../data";

const AdminContext = createContext();

const ADMIN_CREDENTIALS = {
  username: "Admin",
  password: "velta.12342123",
};

const STORAGE_KEY = "velta-news-data";

export function AdminProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("velta-admin-auth") === "true";
  });

  const [news, setNews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultNews;
    } catch {
      return defaultNews;
    }
  });

  // News o'zgarganda localStorage'ga saqlash
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(news));
  }, [news]);

  const login = (username, password) => {
    if (
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      setIsLoggedIn(true);
      sessionStorage.setItem("velta-admin-auth", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem("velta-admin-auth");
  };

  const createNews = (item) => {
    const newItem = {
      ...item,
      id: Date.now(),
    };
    setNews((prev) => [newItem, ...prev]);
  };

  const updateNews = (id, updated) => {
    setNews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item)),
    );
  };

  const deleteNews = (id) => {
    setNews((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <AdminContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        news,
        createNews,
        updateNews,
        deleteNews,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
