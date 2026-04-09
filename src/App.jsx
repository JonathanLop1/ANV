import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Heart, Stars, Camera, Gift, Mail, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURACIÓN ---
const ANNIVERSARY_DATE = new Date(2021, 3, 9); // 9 de Abril de 2021

const photos = [
  { id: 1, src: '/imagenes/accidente.jpg', title: 'Juntos en las Duras', desc: 'Recuerda cuando me accidenté y cuidaste de mí.' },
  { id: 2, src: '/imagenes/emprendimiento.jpg', title: 'Tu Emprendimiento', desc: 'Nuestro primer emprendimiento.' },
  { id: 3, src: '/imagenes/en_casa.jpg', title: 'En Casa Contigo', desc: 'El día que tuvimos mucha pasión luego de que nos hicimos novios.' },
  { id: 4, src: '/imagenes/medellin.jpg', title: 'Medellín', desc: 'Ese día nos perdimos en otra ciudad, jajaja.' },
  { id: 5, src: '/imagenes/navidad.jpg', title: 'Navidad Juntos', desc: 'Festejar todas las navidades juntos.' },
  { id: 6, src: '/imagenes/playa_arena.jpg', title: 'Playa y Arena', desc: 'Pollo, arena y playa, y más arena.' },
  { id: 7, src: '/imagenes/pueblito.jpg', title: 'El Pueblito', desc: 'Nuestros paseítos a pueblos, visitando cascadas y ríos.' },
  { id: 8, src: '/imagenes/serrania.jpg', title: 'La Serranía', desc: 'Nuestra primera aventura y la más alta.' },
  { id: 9, src: '/imagenes/valledupar.jpg', title: 'Valledupar', desc: 'La ciudad donde todo empezó.' },
];

// Componente Contador
const LoveTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ years: 0, months: 0, days: 0, hours: 0, min: 0, sec: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      let years = now.getFullYear() - ANNIVERSARY_DATE.getFullYear();
      let months = now.getMonth() - ANNIVERSARY_DATE.getMonth();
      let days = now.getDate() - ANNIVERSARY_DATE.getDate();

      if (days < 0) {
        months -= 1;
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
      }
      if (months < 0) {
        years -= 1;
        months += 12;
      }

      const diffMs = now.getTime() - ANNIVERSARY_DATE.getTime();
      
      setTimeLeft({
        years,
        months,
        days,
        hours: Math.floor((diffMs / (1000 * 60 * 60)) % 24),
        min: Math.floor((diffMs / 1000 / 60) % 60),
        sec: Math.floor((diffMs / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="timer-card">
      <div className="timer-item"><span className="timer-val">{timeLeft.years}</span><span className="timer-label">Años</span></div>
      <div className="timer-item"><span className="timer-val">{timeLeft.months}</span><span className="timer-label">Meses</span></div>
      <div className="timer-item"><span className="timer-val">{timeLeft.days}</span><span className="timer-label">Días</span></div>
      <div className="timer-item"><span className="timer-val">{timeLeft.hours}</span><span className="timer-label">Hrs</span></div>
      <div className="timer-item"><span className="timer-val">{timeLeft.min}</span><span className="timer-label">Min</span></div>
      <div className="timer-item"><span className="timer-val">{timeLeft.sec}</span><span className="timer-label">Seg</span></div>
    </div>
  );
};

// Hook para Estela de Corazones
const useHeartTrail = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (Math.random() > 0.1) return;
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = Math.random() > 0.5 ? '💙' : '💖'; // Alternando colores
      heart.style.left = `${e.clientX}px`;
      heart.style.top = `${e.clientY}px`;
      heart.style.fontSize = `${Math.random() * 20 + 10}px`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
};

// Componente del Juego de Memoria
const MemoryGame = ({ onComplete }) => {
  const [shuffledPhotos, setShuffledPhotos] = useState([]);
  const [shuffledTexts, setShuffledTexts] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedText, setSelectedText] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongMatch, setWrongMatch] = useState({ photoId: null, textId: null });

  useEffect(() => {
    // Barajar fotos y textos por separado
    const photosToShuffle = [...photos].sort(() => Math.random() - 0.5);
    const textsToShuffle = [...photos].sort(() => Math.random() - 0.5);
    setShuffledPhotos(photosToShuffle);
    setShuffledTexts(textsToShuffle);
  }, []);

  useEffect(() => {
    if (selectedPhoto && selectedText) {
      if (selectedPhoto.id === selectedText.id) {
        // Acierto
        setMatchedIds(prev => [...prev, selectedPhoto.id]);
        setSelectedPhoto(null);
        setSelectedText(null);
      } else {
        // Error
        setWrongMatch({ photoId: selectedPhoto.id, textId: selectedText.id });
        setTimeout(() => {
          setSelectedPhoto(null);
          setSelectedText(null);
          setWrongMatch({ photoId: null, textId: null });
        }, 800);
      }
    }
  }, [selectedPhoto, selectedText]);

  useEffect(() => {
    if (matchedIds.length === photos.length) {
      onComplete();
    }
  }, [matchedIds, onComplete]);

  return (
    <div className="game-container">
      <div className="game-instructions text-center">
        <h2 className="title-romance" style={{ fontSize: '2.5rem', color: '#0d47a1' }}>Nuestro Reto de Recuerdos</h2>
        <p style={{ fontSize: '1.2rem', color: '#1565c0' }}>Une cada foto con el momento que describe. ¡Demuestra cuánto recordamos!</p>
        <div style={{ marginTop: '15px' }}>
          <span style={{ 
            background: 'rgba(25, 118, 210, 0.1)', 
            padding: '8px 20px', 
            borderRadius: '20px', 
            fontWeight: '600', 
            color: '#1976d2',
            border: '1px solid rgba(25, 118, 210, 0.2)'
          }}>
            Parejas encontradas: {matchedIds.length} / {photos.length}
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '40px', marginTop: '40px' }}>
        {/* Columna de Fotos */}
        <div className="flex flex-col gap-4">
          <h3 className="title-romance text-center" style={{ fontSize: '1.8rem', color: '#1976d2' }}>Fotos</h3>
          <div className="game-grid">
            {shuffledPhotos.map(photo => (
              <motion.div
                key={`photo-${photo.id}`}
                className={`game-card photo ${selectedPhoto?.id === photo.id ? 'selected' : ''} ${matchedIds.includes(photo.id) ? 'matched' : ''} ${wrongMatch.photoId === photo.id ? 'incorrect' : ''}`}
                onClick={() => !matchedIds.includes(photo.id) && setSelectedPhoto(photo)}
                whileHover={!matchedIds.includes(photo.id) ? { scale: 1.05 } : {}}
                layout
              >
                <img src={photo.src} alt="Recuerdo" className="photo-img" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Columna de Textos */}
        <div className="flex flex-col gap-4">
          <h3 className="title-romance text-center" style={{ fontSize: '1.8rem', color: '#d81b60' }}>Momentos</h3>
          <div className="game-grid">
            {shuffledTexts.map(photo => (
              <motion.div
                key={`text-${photo.id}`}
                className={`game-card text glass ${selectedText?.id === photo.id ? 'selected' : ''} ${matchedIds.includes(photo.id) ? 'matched' : ''} ${wrongMatch.textId === photo.id ? 'incorrect' : ''}`}
                onClick={() => !matchedIds.includes(photo.id) && setSelectedText(photo)}
                whileHover={!matchedIds.includes(photo.id) ? { scale: 1.02 } : {}}
                layout
              >
                <p style={{ margin: 0, lineHeight: '1.4' }}>{photo.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  useHeartTrail();
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const handleCelebrate = () => {
    confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 }, colors: ['#1976d2', '#ff4d6d', '#42a5f5', '#ffb6c1', '#fff'] });
  };

  const onGameComplete = () => {
    setGameWon(true);
    handleCelebrate();
    setTimeout(() => {
      document.getElementById('final-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 1000);
  };

  const handleOpenLetter = () => {
    if (!isLetterOpen) {
      setIsLetterOpen(true);
      setTimeout(() => setIsRevealed(true), 600);
    } else {
      setIsRevealed(false);
      setTimeout(() => setIsLetterOpen(false), 400);
    }
  };

  return (
    <div className="min-h-screen">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-2 z-50 origin-left" 
        style={{ scaleX, background: 'linear-gradient(90deg, #d81b60, #1976d2)', position: 'fixed', top: 0, left: 0, right: 0, height: '6px' }} 
      />

      {/* Hero Section */}
      <header style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ zIndex: 10 }}
        >
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Heart size={100} color="#1976d2" fill="#1976d2" />
          </motion.div>
          <h1 className="title-romance" style={{ fontSize: 'clamp(3rem, 12vw, 6.5rem)', color: '#0d47a1', margin: '10px 0' }}>
            Nuestra Historia
          </h1>
          <p style={{ fontSize: '1.5rem', color: '#1565c0', marginBottom: '20px', fontWeight: '500' }}>Desde el 9 de Abril de 2021:</p>
          <LoveTimer />
          <button className="btn-primary" style={{ marginTop: '40px' }} onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
            Jugar a Recordar ✨
          </button>
        </motion.div>
        
        {/* Parallax Background */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none' }}>
           {[...Array(20)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute"
               initial={{ x: Math.random() * 100 + '%', y: Math.random() * 100 + '%' }}
               animate={{ y: [0, -50, 0], rotate: 360 }}
               transition={{ duration: 12 + i, repeat: Infinity }}
             >
               <Heart size={30 + i * 4} color={i % 2 === 0 ? "#1976d2" : "#d81b60"} />
             </motion.div>
           ))}
        </div>
      </header>

      {/* Game Section */}
      <main className="py-20 px-4">
        <MemoryGame onComplete={onGameComplete} />
      </main>

      {/* Final Section (Visible only after winning) */}
      <AnimatePresence>
        {gameWon && (
          <motion.div
            id="final-section"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <section style={{ padding: '120px 20px', textAlign: 'center', background: 'linear-gradient(180deg, transparent, rgba(187, 222, 251, 0.3))' }}>
              <div className="congrats-card glass" style={{ maxWidth: '600px', margin: '0 auto 60px auto' }}>
                <Stars size={40} color="#1976d2" />
                <h2 className="title-romance" style={{ fontSize: '3rem', color: '#0d47a1' }}>¡Lo lograste!</h2>
                <p style={{ fontSize: '1.2rem', color: '#34495e' }}>Tu memoria es increíble, igual que nuestro amor. Aquí tienes tu recompensa...</p>
              </div>

              <h2 className="title-romance" style={{ fontSize: '3.5rem', color: '#0d47a1', marginBottom: '40px' }}>Tengo algo para ti...</h2>

              {/* Envelope */}
              <div className={`envelope-wrapper ${isLetterOpen ? 'open' : ''}`} onClick={handleOpenLetter}>
                <div className="envelope-flap"></div>
                <div className="letter">
                  <h3 className="title-romance" style={{ margin: '0 0 10px 0', color: '#1565c0' }}>Mi Amor,</h3>
                  <p style={{ fontSize: '0.85rem', color: '#34495e', lineHeight: '1.5' }}>
                    Haz clic para descubrir tu sorpresa... ✨
                  </p>
                  <div style={{ textAlign: 'right', marginTop: '15px' }}><Heart size={24} fill="#1976d2" color="#1976d2" /></div>
                </div>
                <div style={{ position: 'absolute', bottom: '15px', left: '0', right: '0', zIndex: 5, color: 'white' }}>
                  <Mail size={35} />
                </div>
              </div>
              <p style={{ color: '#1565c0', marginTop: '30px', fontSize: '1.1rem', fontWeight: '500' }}>
                {isLetterOpen ? 'Haz clic para cerrar' : 'Haz clic para abrir tu carta 💌'}
              </p>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === REVEAL SCREEN (siempre_juntos.jpg) === */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              position: 'fixed', inset: 0, zIndex: 100,
              overflowY: 'auto',
              backgroundColor: '#07091a',
            }}
          >
            {/* Floating hearts background */}
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
              {[...Array(14)].map((_, i) => (
                <motion.div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    fontSize: `${Math.random() * 22 + 10}px`,
                  }}
                  animate={{ y: [0, -50, 0], opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 5 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
                >
                  {i % 2 === 0 ? '💙' : '💖'}
                </motion.div>
              ))}
            </div>

            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              onClick={() => { setIsRevealed(false); setTimeout(() => setIsLetterOpen(false), 400); }}
              style={{
                position: 'fixed', top: '20px', right: '24px', zIndex: 20,
                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
                borderRadius: '50%', width: '42px', height: '42px',
                color: 'white', fontSize: '1.1rem', cursor: 'pointer',
                backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >✕</motion.button>

            {/* Two-column layout */}
            <div style={{
              position: 'relative', zIndex: 10,
              minHeight: '100vh',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0',
              boxSizing: 'border-box',
            }}>
              {/* LEFT — Photo */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '40px 32px 40px 40px',
                  boxSizing: 'border-box',
                }}
              >
                <img
                  src="/imagenes/siempre_juntos.jpg"
                  alt="Siempre juntos"
                  style={{
                    width: '100%',
                    maxHeight: '85vh',
                    objectFit: 'contain',
                    borderRadius: '20px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.07)',
                  }}
                />
              </motion.div>

              {/* RIGHT — Content */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '60px 40px 40px 32px',
                  boxSizing: 'border-box',
                  textAlign: 'center',
                }}
              >
                {/* Pulsing heart */}
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  style={{ marginBottom: '16px' }}
                >
                  <Heart size={56} color="#ff4d8d" fill="#ff4d8d" />
                </motion.div>

                {/* Title */}
                <motion.h2
                  className="title-romance"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                    color: 'white',
                    margin: '0 0 8px 0',
                    textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                  }}
                >
                  Siempre Juntos
                </motion.h2>

                {/* Divider */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  style={{
                    width: '90px', height: '2px',
                    background: 'linear-gradient(90deg, transparent, #ff4d8d, transparent)',
                    margin: '0 auto 24px auto',
                  }}
                />

                {/* Letter card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '20px',
                    padding: '28px 28px',
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: '0.97rem',
                    lineHeight: '1.75',
                    textAlign: 'left',
                    boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
                    boxSizing: 'border-box',
                  }}
                >
                  <p style={{ margin: '0 0 14px 0', fontSize: '1.2rem', color: 'white', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
                    Mi amor,
                  </p>
                  <p style={{ margin: '0 0 14px 0' }}>
                    Todo este tiempo para mí ha sido algo maravilloso, lleno de mucho amor, de alegrías, de tristezas, de momentos emotivos que me hacen amarte cada día más. Cada detalle y cada momento junto a ti ha sido único, y quiero que estés conmigo toda la vida.
                  </p>
                  <p style={{ margin: '0 0 14px 0' }}>
                    Lamento mucho todo el daño que alguna vez te causé. Aunque me veas tranquilo y sin preocupaciones, por mi mente siempre están pasando muchas cosas. TE AMO mi cielito, y siempre voy a ser tu pastelito y tu agua de grifo. TE AMO, TE AMO, TE AMO con todo mi corazón y con todas mis fuerzas.
                  </p>
                  <p style={{ margin: 0, textAlign: 'right', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.1rem', color: '#ffb6c1' }}>
                    Con todo mi amor 💙
                  </p>
                </motion.div>


                {/* Celebrate button */}
                <motion.button
                  className="btn-primary"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  onClick={handleCelebrate}
                  style={{ marginTop: '28px', fontSize: '1.05rem', padding: '13px 40px' }}
                >
                  ¡Feliz Aniversario! 💙💖
                </motion.button>
              </motion.div>
            </div>

            {/* Responsive: stack vertically on small screens */}
            <style>{`
              @media (max-width: 768px) {
                .reveal-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>


      <style>{`
        .game-grid { display: grid; grid-template-columns: 1fr; gap: 15px; }
        @media (min-width: 640px) {
          .game-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .game-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </div>
  );
}

export default App;
