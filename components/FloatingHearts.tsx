
import React, { useEffect, useState } from 'react';

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; duration: string; size: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: `${Math.random() * 100}%`,
        duration: `${5 + Math.random() * 5}s`,
        size: `${10 + Math.random() * 20}px`
      };
      setHearts(prev => [...prev.slice(-20), newHeart]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="heart-particle fa-solid fa-heart text-pink-500/30"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
            bottom: '-50px'
          }}
        />
      ))}
    </>
  );
};

export default FloatingHearts;
