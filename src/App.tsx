import './App.css';

import MainPage from "../pages/MainPage.tsx";
import Footer from "./components/Footer.tsx";
import Hero from "./components/Hero.tsx";
import BlogDetailPage from "../pages/BlogDetailPage.tsx";
import Auth from "./components/Auth.tsx";
import SubmitBlog from "../pages/SubmitBlog.tsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import {ToastProvider} from "../context/ToastContext.tsx";

function App() {
  return (
    <div className="bg-black">

<ToastProvider>
      <Router>
        <Routes>

          <Route path="/" element={
            <>
              <Navbar />
              <Hero />
              <MainPage />
              <Footer />
            </>
          } />

          <Route path="/blog/:id" element={<BlogDetailPage />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/submit-blog" element={<SubmitBlog />} />

        </Routes>
      </Router>
</ToastProvider>


    </div>
  );
}

export default App;
