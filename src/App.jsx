import { Routes, Route } from "react-router-dom";
import Navbar from "./components/shared/Navbar";
import News from "./components/pages/News";
import NotMatch from "./components/Error404/NotMatch";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Footer from "./components/shared/Footer";

function App() {
  const [articles, setArticles] = useState([]);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const categories = [
    { path: "/", category: "general" },
    { path: "/business", category: "business" },
    { path: "/entertainment", category: "entertainment" },
    { path: "/general", category: "general" },
    { path: "/health", category: "health" },
    { path: "/science", category: "science" },
    { path: "/sports", category: "sports" },
    { path: "/technology", category: "technology" },
  ];

  return (
    <>
      <Navbar setArticles={setArticles} />
      <Routes>
        {categories.map(({ path, category }) => (
          <Route
            key={path}
            path={path}
            element={
              <News
                country="us"
                category={category}
                articles={articles}
                setArticles={setArticles}
              />
            }
          />
        ))}

        <Route path="*" element={<NotMatch />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
