import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Component to center text on page
function CenterText({ text }) {
  return (
    <div
      style={{
        height: "calc(100vh - 50px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "32px",
        fontWeight: "bold",
      }}
    >
      {text}
    </div>
  );
}

// Pages
function Home() {
  return <CenterText text="Home Page" />;
}

function About() {
  return <CenterText text="About Page" />;
}

function Contact() {
  return <CenterText text="Contact Page" />;
}

function PageNotFound() {
  return <CenterText text="404 Page Not Found" />;
}

function App() {
  return (
    <BrowserRouter>
      {/* NAVBAR */}
      <nav
        style={{
          padding: "10px",
          backgroundColor: "black",
        }}
      >
        <Link
          to="/"
          style={{ marginRight: "15px", color: "white", textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{ marginRight: "15px", color: "white", textDecoration: "none" }}
        >
          About
        </Link>

        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none" }}
        >
          Contact
        </Link>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;