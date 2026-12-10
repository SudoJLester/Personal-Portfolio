import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { ThemeProvider } from "./context/ThemeContext";
import "./styles/global.css";
import "./styles/variables.scss";

// Each page becomes its own chunk, so visitors only download the route they open.
const Home = lazy(() => import("./pages/Home"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Guestbook = lazy(() => import("./pages/Guestbook"));

const PAGE_TITLES = { "/": "Profile", "/gallery": "Gallery", "/guestbook": "Guestbook" };

function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `${PAGE_TITLES[pathname] ?? "Profile"} | JL.dev`;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="container page" tabIndex={-1}>
        <Suspense fallback={<p className="loading-state">Loading section...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout />
      </BrowserRouter>
    </ThemeProvider>
  );
}


export default App;
