import "./App.css";
import data from "./assets/data.json";
import ExtensionsList from "./components/ExtensionsList";
import FilterSection from "./components/FilterSection";
import Header from "./components/Header";
import { useState, useEffect } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isChecked, setIsChecked] = useState(true);
  const [extensions, setExtensions] = useState([]);

  const handleDarkmode = () => {
    setDarkMode((darkMode) => !darkMode);
    console.log("Clicked");
  };

  useEffect(() => {
    //detect user theme preference on load
    const mediaQuery = window.matchMedia("(prefers-color-scheme:dark)");
    console.log(mediaQuery);
    setDarkMode(mediaQuery.matches ? true : false);
    console.log(darkMode);

    //detect if user's preferences change
    // const changedPreference = () => {};
  }, []);

  const handleChecked = () => {
    setIsChecked((isChecked) => !isChecked);
    console.log("ischecked " + { isChecked });
  };
  useEffect(() => {
    setExtensions(() => data);
    console.log(extensions);
  }, [extensions]);

  return (
    <div className="App">
      <div className={` appWrapper ${darkMode ? "darkMode" : "lightMode"}`}>
        <Header onIconClick={handleDarkmode} darkMode={darkMode} />
        <main>
          <FilterSection />
          <ExtensionsList
            extensionItems={extensions}
            handleChecked={handleChecked}
            isChecked={isChecked}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
