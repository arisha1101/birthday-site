import { Gift, Heart, Sparkles, Cake, Play, Pause, Music } from "lucide-react";
import { useRef, useState,useEffect} from "react";
import confetti from "canvas-confetti";

import "./birthday.css";

export default function Birthday() {
  // ✅ ALL hooks at the top
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [page, setPage] = useState(1);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };
 useEffect(() => {
  if (page === 2) {
    // 🎶 music
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play();
      setPlaying(true);
    }

    // 🎉 confetti burst
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#ff69b4", "#ffc0cb", "#ffd1dc", "#ffffff"],
    });
  }
}, [page]);
const goToSurprise = () => {
  setPage(2);

  setTimeout(() => {
    confetti({
      particleCount: 120,
      spread: 120,
      origin: { x: 0.2, y: 0.6 },
    });
  }, 300);

  setTimeout(() => {
    confetti({
      particleCount: 120,
      spread: 120,
      origin: { x: 0.8, y: 0.6 },
    });
  }, 600);
};



  return (
    <div className="birthday-page">
      {/* 🎵 Background Music */}
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* 🎶 Music Button */}
      <button className="music-btn" onClick={toggleMusic}>
        <Music size={18} />
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>

      <div className="wrapper">
        {/* PAGE 1 */}
        {page === 1 && (
          <div className="page page1">
            <span className="float" style={{ top: "12%", left: "6%" }}>🎀</span>
            <span className="float" style={{ top: "25%", right: "8%" }}>✨</span>
            <span className="float" style={{ top: "45%", left: "10%" }}>🐰</span>
            <span className="float" style={{ top: "65%", right: "12%" }}>🐱</span>

            <h1>Happy 19th Birthday RUQIIII!!!!!!!!</h1>

            <p className="subtitle">
              <Sparkles size={16} /> Wishing you the most magical day{" "}
              <Sparkles size={16} />
            </p>

            <p className="small">
              <Cake size={14} /> May all your dreams come true <Cake size={14} />
            </p>

            <button onClick={goToSurprise}>
              <Gift size={18} /> Click for Your Surprise <Gift size={18} />
            </button>

            <div className="balloons">
              🎈 🎈 🎈 🎈 🎈 🎈 🎈 🎈
            </div>
          </div>
        )}

        {/* PAGE 2 */}
        {page === 2 && (
          <div className="page page2">
            <h2>💖 For You 💖</h2>

            <p className="letter">
              You make everything brighter just by being you.
              Today is all about love, smiles, and cake 🎂
              HAPPYY 19!!!!!!!! CUTUUUUU

            </p>

            <div className="icons">
              <Heart />
              <Sparkles />
              <Gift />
            </div>

           <div className="photos">
  <div className="polaroid delay1">
    <img src="./images/pic5.jpeg" alt="memory 1" />
    <p>Cutest picture iss saal ki 🥹</p>
  </div>

  <div className="polaroid delay2">
    <video src="/images/vid1.mp4" autoPlay loop muted playsInline />
    <p>Pure chaos.....</p>
  </div>

  <div className="polaroid delay3">
    <img src="./images/pic6.jpeg" alt="memory 3" />
    <p>2saal purani picture ig??? ✨</p>
  </div>

  <div className="polaroid delay4">
    <img src="../images/pic7.jpeg" alt="memory 4" />
    <p>EIDDD   💖</p>
  </div>
</div>

          </div>
        )}
      </div>
    </div>
  );
}
