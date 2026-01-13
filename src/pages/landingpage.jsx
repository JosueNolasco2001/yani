import React, { useEffect, useState, useRef } from 'react';

function LandingPage() {
  const [showMessage, setShowMessage] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const [showCake, setShowCake] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [blowDetected, setBlowDetected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  useEffect(() => {
    setTimeout(() => setShowMessage(true), 1000);
  }, []);

  const startBlowDetection = async () => {
    try {
      setIsListening(true);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream);
      
      microphoneRef.current.connect(analyserRef.current);
      analyserRef.current.fftSize = 512;
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      const detectBlow = () => {
        analyserRef.current.getByteFrequencyData(dataArray);
        
        // Detectar soplido (frecuencias altas con volumen considerable)
        // Calcular el volumen promedio general
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;
        
        // Calcular el pico máximo
        const max = Math.max(...dataArray);
        
        // Detectar frecuencias bajas típicas del soplido
        let lowFreqSum = 0;
        const lowFreqRange = Math.floor(bufferLength * 0.3); // Primeros 30% de frecuencias
        for (let i = 0; i < lowFreqRange; i++) {
          lowFreqSum += dataArray[i];
        }
        const lowFreqAverage = lowFreqSum / lowFreqRange;
        
        // Requerir que tanto el promedio como las frecuencias bajas sean altas
        // Y que haya un pico significativo
        if (average > 70 && lowFreqAverage > 80 && max > 120) { // Umbrales más altos y estrictos
          setCandlesLit(false);
          setBlowDetected(true);
          stopListening();
          return;
        }
        
        animationFrameRef.current = requestAnimationFrame(detectBlow);
      };
      
      detectBlow();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('No se pudo acceder al micrófono. Por favor, permite el acceso o usa el botón alternativo.');
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (microphoneRef.current) {
      microphoneRef.current.disconnect();
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setIsListening(false);
  };

  const handleManualBlow = () => {
    setCandlesLit(false);
    setBlowDetected(true);
    if (isListening) {
      stopListening();
    }
  };

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      fontFamily: "'Georgia', serif",
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Nubes animadas de fondo - se mueven de izquierda a derecha completamente */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={`cloud-${i}`}
            style={{
              position: 'absolute',
              fontSize: `${Math.random() * 60 + 40}px`,
              left: '-100px',
              top: `${10 + i * 10}%`,
              animation: `cloudDrift ${30 + i * 5}s linear infinite`,
              animationDelay: `${i * -3}s`,
              opacity: 0.4,
              filter: 'blur(2px)'
            }}
          >
            ☁️
          </div>
        ))}
      </div>

      {/* Nubes más grandes y lentas */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={`bigcloud-${i}`}
            style={{
              position: 'absolute',
              fontSize: `${Math.random() * 80 + 60}px`,
              left: '-150px',
              top: `${15 + i * 15}%`,
              animation: `cloudDrift ${50 + i * 10}s linear infinite`,
              animationDelay: `${i * -8}s`,
              opacity: 0.25,
              filter: 'blur(3px)'
            }}
          >
            ☁️
          </div>
        ))}
      </div>

      {/* Flores flotantes - movimiento suave arriba y abajo */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 2
      }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={`flower-${i}`}
            style={{
              position: 'absolute',
              fontSize: `${Math.random() * 40 + 30}px`,
              left: `${5 + i * 6}%`,
              top: `${Math.random() * 80}%`,
              animation: `gentleFloat ${5 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.3
            }}
          >
            {['🌸', '🌺', '🌷', '💐', '🌻'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      {/* Confeti cayendo completamente de arriba a abajo */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 3
      }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={`confetti-${i}`}
            style={{
              position: 'absolute',
              fontSize: '20px',
              left: `${5 + i * 4.5}%`,
              top: '-50px',
              animation: `confettiFall ${5 + Math.random() * 3}s linear infinite`,
              animationDelay: `${i * 0.3}s`,
              opacity: 0.8
            }}
          >
            {['🎊', '🎉', '✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 6)]}
          </div>
        ))}
      </div>

      {/* Mariposas con movimiento ondulante */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 4
      }}>
        {[...Array(6)].map((_, i) => (
          <div
            key={`butterfly-${i}`}
            style={{
              position: 'absolute',
              fontSize: '30px',
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
              animation: `butterflyPath ${10 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`,
              opacity: 0.7
            }}
          >
            🦋
          </div>
        ))}
      </div>

      {/* Estrellas pulsantes */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 3
      }}>
        {[...Array(12)].map((_, i) => (
          <div
            key={`star-${i}`}
            style={{
              position: 'absolute',
              fontSize: '25px',
              left: `${8 + i * 8}%`,
              top: `${Math.random() * 90}%`,
              animation: `starTwinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Globos subiendo de abajo hacia arriba completamente */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 2
      }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={`balloon-${i}`}
            style={{
              position: 'absolute',
              fontSize: '40px',
              left: `${10 + i * 11}%`,
              bottom: '-80px',
              animation: `balloonRise ${12 + i * 2}s linear infinite`,
              animationDelay: `${i * 2}s`
            }}
          >
            {['🎈', '🎀', '💜', '💝'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
      </div>

      {/* Corazones pulsantes */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 3
      }}>
        {[...Array(10)].map((_, i) => (
          <div
            key={`heart-${i}`}
            style={{
              position: 'absolute',
              fontSize: '20px',
              left: `${5 + i * 9.5}%`,
              top: `${15 + i * 7}%`,
              animation: `heartPulse ${1.5 + Math.random() * 1.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
              opacity: 0.6
            }}
          >
            💜
          </div>
        ))}
      </div>

      {/* Botón de regalo flotante */}
      {!showGift && (
        <div
          onClick={() => setShowGift(true)}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            fontSize: '50px',
            cursor: 'pointer',
            zIndex: 100,
            animation: 'giftBounce 2s ease-in-out infinite',
            filter: 'drop-shadow(0 5px 15px rgba(0, 0, 0, 0.3))',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          🎁
        </div>
      )}

      {/* Modal del regalo */}
      {showGift && !showCake && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 200,
          animation: 'fadeIn 0.5s ease-out'
        }}
        onClick={() => setShowGift(false)}
        >
          <div
            style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              textAlign: 'center',
              maxWidth: '400px',
              width: '90%',
              animation: 'giftOpen 1s ease-out'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '100px', marginBottom: '1rem' }}>
              🎁
            </div>
            <h2 style={{
              fontSize: '2rem',
              color: '#764ba2',
              marginBottom: '1rem',
              fontFamily: "'Playfair Display', Georgia, serif"
            }}>
              ¡Sorpresa para Yani!
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
              Haz click en el regalo para abrirlo
            </p>
            <button
              onClick={() => {
                setShowGift(false);
                setTimeout(() => setShowCake(true), 300);
              }}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '15px 40px',
                fontSize: '1.2rem',
                borderRadius: '50px',
                cursor: 'pointer',
                fontWeight: 'bold',
                boxShadow: '0 5px 15px rgba(118, 75, 162, 0.4)',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Abrir Regalo 🎉
            </button>
          </div>
        </div>
      )}

      {/* Modal del pastel */}
      {showCake && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 200,
          animation: 'fadeIn 0.5s ease-out'
        }}>
          <div
            style={{
              background: 'linear-gradient(135deg, #ffeef8 0%, #ffe5f5 100%)',
              borderRadius: '20px',
              padding: '2rem',
              textAlign: 'center',
              maxWidth: '500px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
            }}
          >
            {!blowDetected ? (
              <>
                <h2 style={{
                  fontSize: '2rem',
                  color: '#764ba2',
                  marginBottom: '1rem',
                  fontFamily: "'Playfair Display', Georgia, serif"
                }}>
                  ¡Sopla las velitas!
                </h2>
                
                {/* Pastel con velas */}
                <div style={{
                  fontSize: '120px',
                  marginBottom: '1rem',
                  position: 'relative'
                }}>
                  <div style={{ marginBottom: '-20px' }}>
                    {candlesLit && (
                      <span style={{ animation: 'flicker 1.5s ease-in-out infinite' }}>
                        🕯️🕯️🕯️
                      </span>
                    )}
                    {!candlesLit && <span>💨💨💨</span>}
                  </div>
                  <div>🎂</div>
                </div>

                <p style={{
                  fontSize: '1.1rem',
                  color: '#666',
                  marginBottom: '1.5rem'
                }}>
                  {isListening ? '¡Sopla ahora! 💨' : 'Presiona el botón y sopla tu micrófono o usa el botón alternativo'}
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  {!isListening ? (
                    <button
                      onClick={startBlowDetection}
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '15px 30px',
                        fontSize: '1.1rem',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        boxShadow: '0 5px 15px rgba(118, 75, 162, 0.4)',
                        transition: 'transform 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      🎤 Activar Micrófono
                    </button>
                  ) : (
                    <button
                      onClick={stopListening}
                      style={{
                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '15px 30px',
                        fontSize: '1.1rem',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        animation: 'pulse 1.5s ease-in-out infinite'
                      }}
                    >
                      🎤 Escuchando...
                    </button>
                  )}
                  
                  <button
                    onClick={handleManualBlow}
                    style={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '15px 30px',
                      fontSize: '1.1rem',
                      borderRadius: '50px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      boxShadow: '0 5px 15px rgba(245, 87, 108, 0.4)',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    💨 Soplar Velitas
                  </button>
                </div>
              </>
            ) : (
              <>
                <div style={{
                  fontSize: '80px',
                  marginBottom: '1rem',
                  animation: 'celebration 1s ease-out'
                }}>
                  🎉🎊🎈
                </div>
                <h2 style={{
                  fontSize: '2.5rem',
                  color: '#764ba2',
                  marginBottom: '1rem',
                  fontFamily: "'Playfair Display', Georgia, serif",
                  animation: 'scaleIn 0.5s ease-out'
                }}>
                  ¡Feliz Cumpleaños Yani!
                </h2>
                
                {/* Ramo de flores hermoso */}
                <div style={{
                  fontSize: '100px',
                  margin: '2rem 0',
                  animation: 'bouquetGrow 1.5s ease-out',
                  filter: 'drop-shadow(0 10px 25px rgba(118, 75, 162, 0.4))',
                  position: 'relative'
                }}>
                  💐
                  <div style={{
                    position: 'absolute',
                    top: '-20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: '40px',
                    animation: 'floralSpread 1s ease-out 0.5s both'
                  }}>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0s' }}>🌸</span>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.2s' }}>🌺</span>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.4s' }}>🌷</span>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.6s' }}>🌻</span>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.8s' }}>🏵️</span>
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '-10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: '35px',
                    animation: 'floralSpread 1s ease-out 0.7s both'
                  }}>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.3s' }}>🌹</span>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.5s' }}>💮</span>
                    <span style={{ display: 'inline-block', animation: 'floatPetal 3s ease-in-out infinite', animationDelay: '0.7s' }}>🌼</span>
                  </div>
                  {/* Hojas verdes */}
                  <div style={{
                    position: 'absolute',
                    bottom: '0',
                    left: '20%',
                    fontSize: '30px',
                    animation: 'leafGrow 1s ease-out 0.9s both'
                  }}>
                    🍃
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '0',
                    right: '20%',
                    fontSize: '30px',
                    animation: 'leafGrow 1s ease-out 1s both',
                    transform: 'scaleX(-1)'
                  }}>
                    🍃
                  </div>
                  {/* Brillos */}
                  <div style={{
                    position: 'absolute',
                    top: '10%',
                    right: '10%',
                    fontSize: '25px',
                    animation: 'sparkleFloat 2s ease-in-out infinite'
                  }}>
                    ✨
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: '20%',
                    left: '5%',
                    fontSize: '20px',
                    animation: 'sparkleFloat 2s ease-in-out infinite',
                    animationDelay: '0.5s'
                  }}>
                    💫
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '30%',
                    right: '5%',
                    fontSize: '22px',
                    animation: 'sparkleFloat 2s ease-in-out infinite',
                    animationDelay: '1s'
                  }}>
                    ⭐
                  </div>
                </div>

                <p style={{
                  fontSize: '1.3rem',
                  color: '#f5576c',
                  fontWeight: 'bold',
                  marginBottom: '1rem'
                }}>
                  ¡Que se cumplan todos tus deseos! ✨💜
                </p>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#764ba2',
                  fontStyle: 'italic',
                  marginBottom: '1.5rem'
                }}>
                  Aquí están tus flores, tan hermosas como tú 🌸
                </p>
               
                <button
                  onClick={() => {
                    setShowCake(false);
                    setCandlesLit(true);
                    setBlowDetected(false);
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    padding: '12px 30px',
                    fontSize: '1rem',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    marginTop: '1rem'
                  }}
                >
                  Cerrar
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Contenedor principal */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.92)',
        borderRadius: '20px',
        padding: '2rem 1.5rem',
        maxWidth: '700px',
        width: '90%',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
        textAlign: 'center',
        position: 'relative',
        zIndex: 5,
        animation: 'fadeIn 1.5s ease-out',
        maxHeight: '85vh',
        overflowY: 'auto'
      }}>
        
        {/* Ramo de flores principal */}
        <div style={{
          fontSize: '60px',
          marginBottom: '0.5rem',
          animation: 'bouquetGrow 2s ease-out',
          filter: 'drop-shadow(0 10px 20px rgba(118, 75, 162, 0.3))'
        }}>
          💐🌸🌺🌷
        </div>

        {/* Nombre */}
        <h1 style={{
          fontSize: 'clamp(2rem, 8vw, 3.5rem)',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          margin: '0 0 0.8rem 0',
          fontFamily: "'Playfair Display', Georgia, serif",
          fontWeight: 'bold',
          letterSpacing: '1px'
        }}>
          Yani Vasquez Jimenez
        </h1>

        {/* Mensaje de cumpleaños */}
        <div style={{
          opacity: showMessage ? 1 : 0,
          transform: showMessage ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 1s ease-out',
          transitionDelay: '0.5s'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
            color: '#764ba2',
            marginBottom: '1rem',
            fontFamily: "'Playfair Display', Georgia, serif"
          }}>
            ¡Feliz Cumpleaños! 🎉
          </h2>

          <p style={{
            fontSize: 'clamp(1rem, 3.5vw, 1.2rem)',
            lineHeight: '1.6',
            color: '#4a4a4a',
            marginBottom: '1rem',
            textAlign: 'left',
            padding: '0 0.5rem'
          }}>
            Hoy quiero regalarte algo que nunca habías recibido: un hermoso ramo de flores virtuales, tan especiales como tú. Cada una representa un deseo de felicidad, amor y alegría para ti.
          </p>

          <div style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '1rem',
            borderRadius: '12px',
            margin: '1rem 0',
            boxShadow: '0 8px 20px rgba(118, 75, 162, 0.2)'
          }}>
            <p style={{
              fontSize: 'clamp(0.95rem, 3.2vw, 1.15rem)',
              lineHeight: '1.6',
              color: 'white',
              margin: 0,
              fontStyle: 'italic',
              textAlign: 'left'
            }}>
              Eres una persona increíblemente especial, llena de luz y cariño. Tu presencia alegra la vida de quienes te rodean, y tu sonrisa tiene el poder de iluminar hasta el día más gris. Mereces todo lo hermoso que la vida tiene para ofrecer. Eres tan querida, Yani, y hoy celebramos lo maravillosa que eres. 💜
            </p>
          </div>

          <p style={{
            fontSize: 'clamp(1rem, 3.5vw, 1.2rem)',
            lineHeight: '1.6',
            color: '#4a4a4a',
            marginBottom: '0.8rem',
            textAlign: 'left',
            padding: '0 0.5rem'
          }}>
            Que este nuevo año de vida esté lleno de momentos hermosos, de risas, de amor, de sueños cumplidos y de aventuras inolvidables. Que cada flor de este ramo virtual te recuerde lo especial que eres.
          </p>

          <p style={{
            fontSize: 'clamp(1.1rem, 4vw, 1.4rem)',
            color: '#764ba2',
            fontWeight: 'bold',
            marginTop: '1.5rem',
            fontFamily: "'Playfair Display', Georgia, serif"
          }}>
            ¡Te deseo lo mejor hoy y siempre! 🌸✨
          </p>
        </div>

        {/* Flores decorativas abajo */}
        <div style={{
          marginTop: '1.5rem',
          fontSize: 'clamp(25px, 8vw, 40px)',
          animation: 'bounce 2s infinite'
        }}>
          🌷 🌺 🌸 🌻 🌷
        </div>
      </div>

      {/* Estilos CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap');
        
        /* Scrollbar personalizado para el modal */
        div::-webkit-scrollbar {
          width: 6px;
        }
        
        div::-webkit-scrollbar-track {
          background: rgba(118, 75, 162, 0.1);
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb {
          background: rgba(118, 75, 162, 0.5);
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(118, 75, 162, 0.7);
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bouquetGrow {
          0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          60% {
            transform: scale(1.1) rotate(10deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        /* Nubes - se mueven completamente de izquierda a derecha */
        @keyframes cloudDrift {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(100vw + 200px));
          }
        }

        /* Flores - flotan suavemente */
        @keyframes gentleFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        /* Confeti - cae completamente */
        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(calc(100vh + 100px)) rotate(360deg);
            opacity: 0.5;
          }
        }

        /* Mariposas - movimiento ondulante */
        @keyframes butterflyPath {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(40px, -40px) rotate(10deg);
          }
          50% {
            transform: translate(20px, -80px) rotate(-10deg);
          }
          75% {
            transform: translate(60px, -40px) rotate(5deg);
          }
        }

        /* Estrellas - titilan */
        @keyframes starTwinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        /* Globos - suben completamente */
        @keyframes balloonRise {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.9;
          }
          100% {
            transform: translateY(calc(-100vh - 150px)) rotate(20deg);
            opacity: 0;
          }
        }

        /* Corazones - pulsan */
        @keyframes heartPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.9;
          }
        }
        
        /* Regalo - rebote */
        @keyframes giftBounce {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-15px) rotate(-5deg);
          }
          75% {
            transform: translateY(-5px) rotate(5deg);
          }
        }
        
        /* Apertura del regalo */
        @keyframes giftOpen {
          0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          60% {
            transform: scale(1.1) rotate(10deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        
        /* Dispersión floral */
        @keyframes floralSpread {
          0% {
            transform: translateX(-50%) scale(0);
            opacity: 0;
          }
          60% {
            transform: translateX(-50%) scale(1.1);
          }
          100% {
            transform: translateX(-50%) scale(1);
            opacity: 1;
          }
        }
        
        /* Flotación de pétalos */
        @keyframes floatPetal {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }
        
        /* Crecimiento de hojas */
        @keyframes leafGrow {
          0% {
            transform: scale(0) rotate(-90deg);
            opacity: 0;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        
        /* Flotación de brillos */
        @keyframes sparkleFloat {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-15px) scale(1.3);
            opacity: 1;
          }
        }
        
        /* Parpadeo de velas */
        @keyframes flicker {
          0%, 100% {
            opacity: 1;
            filter: brightness(1);
          }
          50% {
            opacity: 0.8;
            filter: brightness(1.2);
          }
        }
        
        /* Pulso del botón de escuchar */
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 5px 15px rgba(245, 87, 108, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 5px 25px rgba(245, 87, 108, 0.6);
          }
        }
        
        /* Celebración */
        @keyframes celebration {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        /* Escala de entrada */
        @keyframes scaleIn {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        /* Media queries para dispositivos móviles */
        @media (max-width: 768px) {
          /* Reducir tamaño de elementos animados en móvil para mejor visibilidad del fondo */
          @keyframes butterflyPath {
            0%, 100% {
              transform: translate(0, 0) rotate(0deg) scale(0.8);
            }
            25% {
              transform: translate(30px, -30px) rotate(10deg) scale(0.8);
            }
            50% {
              transform: translate(15px, -60px) rotate(-10deg) scale(0.8);
            }
            75% {
              transform: translate(45px, -30px) rotate(5deg) scale(0.8);
            }
          }
        }
      `}</style>
    </div>
  );
}

export default LandingPage;