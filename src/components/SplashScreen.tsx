import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1; // Ralenti de 2 à 1 pour doubler la durée
      });
    }, 30); // Augmenté de 20 à 30ms pour ralentir encore plus

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-yabiso-blue via-yabiso-blue to-yabiso-blue/90 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-96 h-96 bg-yabiso-orange/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-yabiso-gold/10 rounded-full blur-3xl"
        />
      </div>

      <div className="text-center relative z-10">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.6,
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          className="mb-8"
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <div className="absolute inset-0 bg-yabiso-orange/20 blur-2xl rounded-full animate-pulse-glow" />
            <img 
              src="/logo-source.png" 
              alt="Ya Biso RDC" 
              className="w-32 h-32 mx-auto drop-shadow-2xl relative z-10 object-cover rounded-2xl"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h1 className="text-5xl font-black text-white mb-2 tracking-tighter">
            Ya Biso <span className="text-yabiso-orange">RDC</span>
          </h1>
          <p className="text-white/60 text-sm uppercase tracking-[0.3em] font-bold mb-12">
            Super-App Congolaise
          </p>

          {/* Progress Bar */}
          <div className="w-72 h-2 bg-white/10 rounded-full overflow-hidden mx-auto backdrop-blur-sm border border-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-yabiso-orange via-yabiso-gold to-yabiso-orange bg-[length:200%_100%]"
              initial={{ width: 0 }}
              animate={{ 
                width: `${progress}%`,
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ 
                width: { duration: 0.1 },
                backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" }
              }}
            />
          </div>

          <motion.div
            className="mt-6 flex items-center justify-center gap-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-yabiso-orange rounded-full"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
            <p className="text-white/60 text-sm font-medium ml-2">
              Chargement
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
