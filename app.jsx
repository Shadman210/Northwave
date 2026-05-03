/* global React, ReactDOM, NW */
const { useState: useStateApp, useEffect: useEffectApp } = React;

function App() {
  const [theme, setTheme] = NW.useTheme();
  const [route, setRoute] = useStateApp(() => {
    const h = window.location.hash.replace("#","");
    return ["home","services","about","case","contact"].includes(h) ? h : "home";
  });

  const navigate = (r) => {
    setRoute(r);
    window.location.hash = r;
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffectApp(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#","");
      if (["home","services","about","case","contact"].includes(h)) setRoute(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <>
      <NW.Nav route={route} navigate={navigate} theme={theme} toggleTheme={toggleTheme}/>
      <main>
        {route === "home" && (
          <>
            <NW.Hero navigate={navigate}/>
            <NW.TrustBar/>
            <NW.ServicesGrid navigate={navigate}/>
            <NW.Stats/>
            <NW.Process/>
            <NW.Industries/>
            <NW.CaseStudy navigate={navigate}/>
            <NW.FAQ/>
            <NW.CtaBanner navigate={navigate}/>
          </>
        )}
        {route === "services" && <NW.ServicesPage navigate={navigate}/>}
        {route === "about" && <NW.AboutPage navigate={navigate}/>}
        {route === "case" && <NW.CasePage navigate={navigate}/>}
        {route === "contact" && <NW.ContactPage navigate={navigate}/>}
      </main>
      <NW.Footer navigate={navigate}/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
