
import { useRef } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { COLORS} from "./utils";
import Hero from "./components/sections/Hero";
import Details from "./components/sections/Details";
import Footer from "./components/sections/Footer";
import { submitRsvp } from "./services/rsvp/rsvpService";
import RsvpSection from "./components/sections/RSVP/RsvpSection";
import "./styles/index.css";
import "./styles/animation.css";


// ── Main App ────────────────────────────────────────────────
export default function App() {

  const rsvpRef = useRef(null);

  function scrollToRsvp() {
    rsvpRef.current?.scrollIntoView({ behavior: "smooth" });
  }

async function handleRsvpSubmit(entry) {
  try {
    await submitRsvp(entry);

    toast.success("RSVP submitted successfully");
  } catch (error) {
    console.log(error);
    toast.error("Failed to submit RSVP")
  }
}

  return (
    <>
  <ToastContainer/>
      <div style={{ minHeight: "100vh", fontFamily: "'EB Garamond', Georgia, serif", color: COLORS.navy }}>
        <Hero onRsvpClick={scrollToRsvp} />
        <Details />
        <RsvpSection onSubmit={handleRsvpSubmit} rsvpRef={rsvpRef} />
        <Footer />
      </div>
    </>
  );
}