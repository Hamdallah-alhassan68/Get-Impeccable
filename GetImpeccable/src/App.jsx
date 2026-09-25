import { Routes, Route } from "react-router-dom";

import Navbar from './component/Nav'
import Footer from './component/Footer'
import { PopupProvider, QuickActions } from "./component/Popup";
import ScrollToTop from "./component/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import Milestones from "./pages/Milestones";
import Partner from "./pages/Partner";
import Delegate from "./pages/Delegate";
import Classes from "./pages/Classes";
import Program from "./pages/Program";
import Product from "./pages/Product";
import Podcast from "./pages/Podcast";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import Opportunities from "./pages/Opportunities";
import TestimonialsPage from "./pages/TestimonialsPage";
import Faq from "./pages/Faq";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <PopupProvider>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/milestones" element={<Milestones />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/delegate" element={<Delegate />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/program" element={<Program />} />
        <Route path="/product" element={<Product />} />
        <Route path="/podcast" element={<Podcast />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

   <Footer/>
      <QuickActions />
    </PopupProvider>
  );
}

export default App;