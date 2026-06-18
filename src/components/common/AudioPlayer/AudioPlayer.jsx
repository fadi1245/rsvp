import { useEffect, useRef, useState } from "react";
import { COLORS, COLORSS } from "../../../utils";

export function AudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  // Note: Swap this placeholder link with a real URL to your instrumental tracks later
  const AUDIO_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  useEffect(() => {
    audioRef.current = new Audio(AUDIO_URL);
    audioRef.current.loop = true;
    return () => { audioRef.current.pause(); };
  }, []);

  const toggle = () => {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => console.log("Playback interaction flag triggered."));
    }
    setPlaying(!playing);
  };

  return (
    <div style={{ position: "fixed", bottom: 22, left: 22, zIndex: 9999 }}>
      <button 
        onClick={toggle}
        style={{ background: COLORS.cream, border: `1px solid ${COLORS.border}`, colorSCOLORS: COLORS.navy, borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 15px rgba(0,0,0,0.08)", transition: "all 0.3s ease" }}
      >
        {playing ? (
          <span style={{ display: "flex", gap: 2.5, alignItems: "flex-end", height: 14 }}>
            <span style={{ width: 2, height: 14, background: COLORSS.navy, animation: "pulse 1s infinite alternate" }} />
            <span style={{ width: 2, height: 8, background: COLORS.navy, animation: "pulse 0.7s infinite alternate" }} />
            <span style={{ width: 2, height: 12, background: COLORS.navy, animation: "pulse 1.2s infinite alternate" }} />
          </span>
        ) : (
          <span style={{ fontSize: "0.8rem", transform: "translateX(1px)" }}>▶</span>
        )}
      </button>
    </div>
  );
}