
import { useState, useRef } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { COLORS, loadRsvps } from "./utils";
import Hero from "./components/sections/Hero";
import Details from "./components/sections/Details";
import Footer from "./components/sections/Footer";
import { submitRsvp } from "./services/rsvp/rsvpService";
import RsvpSection from "./components/sections/RSVP/RsvpSection";


// ── Main App ────────────────────────────────────────────────
export default function App() {
  const [rsvps, setRsvps] = useState(() => loadRsvps());
  const rsvpRef = useRef(null);

  function scrollToRsvp() {
    rsvpRef.current?.scrollIntoView({ behavior: "smooth" });
  }

async function handleRsvpSubmit(entry) {
  try {
    await submitRsvp(entry);

    toast.success("RSVP submitted successfully");
  } catch (error) {
    toast.error("Failed to submit RSVP")
    throw(error);
  }
}

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;1,400&family=Cinzel:wght@400;500&display=swap" rel="stylesheet" />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
        
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${COLORS.cream2}; overflow-x: hidden; }
        ::selection { background: rgba(45,74,122,0.18); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.blue}; border-radius: 3px; }
        
        /* Input Enhancements */
        input:focus { border-color: ${COLORS.navy} !important; box-shadow: 0 0 0 3px rgba(45,74,122,0.1); }
        
        /* Interactive Hover Effects */
        .detail-card:hover { transform: translateY(-5px); box-shadow: 0 12px 30px rgba(45,74,122,0.06); border-color: rgba(45,74,122,0.3) !important; }
        .rsvp-submit-btn:hover { background: ${COLORS.blue} !important; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(45,74,122,0.2); }
        
        /* Image Accent Hover Effect */
        .img-container:hover img { transform: scale(1.03); filter: sepia(10%) brightness(1) contrast(1.1) !important; }
        .img-container:hover .img-corner { width: 40px !important; height: 40px !important; border-width: 2px !important; }
      `}</style>
  <ToastContainer/>
      <div style={{ minHeight: "100vh", fontFamily: "'EB Garamond', Georgia, serif", color: COLORS.navy }}>
        <Hero onRsvpClick={scrollToRsvp} />
        <Details />
        <RsvpSection onSubmit={handleRsvpSubmit} rsvpRef={rsvpRef} />
        <Footer />
        {/* <Dashboard rsvps={rsvps} /> */}
      </div>
    </>
  );
}