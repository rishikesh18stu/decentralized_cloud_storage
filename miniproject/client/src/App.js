import { useEffect, useRef, useState } from "react";
import { ethers } from "ethers";
import Upload from "./artifacts/contracts/Upload.sol/Upload.json";
import FileUpload from "./components/FileUpload";
import Display from "./components/Display";
import Modal from "./components/Modal";
import "./App.css";

/* ── Particle system ───────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const particles = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      const src = e.touches ? e.touches[0] : e;
      mouse.current = { x: src.clientX, y: src.clientY };
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });

    // spawn particles
    const COUNT = 90;
    for (let i = 0; i < COUNT; i++) {
      particles.current.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.2 + 0.4,
        alpha: Math.random() * 0.5 + 0.15,
        speed: Math.random() * 0.4 + 0.08,
        angle: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.02,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouse.current.x;
      const my = mouse.current.y;

      particles.current.forEach((p) => {
        // steer toward cursor
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const attract = Math.min(80 / dist, 1.2);

        p.angle += p.drift;
        p.x += Math.cos(p.angle) * p.speed + (dx / dist) * attract * 0.35;
        p.y += Math.sin(p.angle) * p.speed + (dy / dist) * attract * 0.35;

        // wrap edges
        if (p.x < -10) p.x = canvas.width  + 10;
        if (p.x > canvas.width  + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;

        // draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.fill();
      });

      // draw faint lines between close pairs
      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const a = particles.current[i];
          const b = particles.current[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < 8000) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - d / 8000)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, []);

  return <canvas id="particle-canvas" ref={canvasRef} />;
}

/* ── App ────────────────────────────────────────────────── */
function App() {
  const [account,    setAccount]    = useState("");
  const [contract,   setContract]   = useState(null);
  const [provider,   setProvider]   = useState(null);
  const [modalOpen,  setModalOpen]  = useState(false);

  useEffect(() => {
    const wallet = async () => {
      if (window.ethereum) {
        try {
          const provider = new ethers.providers.Web3Provider(window.ethereum);
          await provider.send("eth_requestAccounts", []);

          window.ethereum.on("accountsChanged", () => window.location.reload());

          const signer  = provider.getSigner();
          const address = await signer.getAddress();
          setAccount(address);

          // *** UPDATE THIS after each deploy ***
          const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
          const contract = new ethers.Contract(contractAddress, Upload.abi, signer);
          setContract(contract);
          setProvider(signer);
        } catch (err) {
          console.error(err);
          alert("Failed to connect MetaMask. Please check it is unlocked.");
        }
      } else {
        alert("MetaMask is not installed. Please install it to use this app.");
      }
    };
    wallet();
  }, []);

  const short = (addr) =>
    addr ? addr.slice(0, 6) + "···" + addr.slice(-4) : "";

  return (
    <>
      <ParticleCanvas />

      {/* Ambient glow orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Share button */}
      <button className="share" onClick={() => setModalOpen(true)}>
        🔗 Share Access
      </button>

      {modalOpen && (
        <Modal setModalOpen={setModalOpen} contract={contract} />
      )}

      <div className="App">
        {/* Header */}
        <header className="app-header">
          <div className="logo-badge">
            <div className="logo-icon">⬡</div>
            <h1 className="app-title">GDrive 3.0</h1>
          </div>
          <p className="app-subtitle">Decentralised · Encrypted · Yours</p>
          <div className={`account-chip ${account ? "connected" : ""}`}>
            <span className="account-dot" />
            {account ? short(account) : "Not connected"}
          </div>
        </header>

        {/* Main */}
        <main className="main-content">
          <FileUpload account={account} provider={provider} contract={contract} />
          <Display    contract={contract} account={account} />
        </main>
      </div>
    </>
  );
}

export default App;
