import { useEffect, useRef } from "react";


function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
     const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

   let particles = [];
   let hue  = 0;

    canvas.addEventListener("pointerdown", (e) => {
      for (let i = 0; i < 10; i++) {
      particles.push({
        x: e.clientX + Math.random() * 20 - 10,
        y: e.clientY + Math.random() * 20 - 10,
        life: 1
      });
    }
    })

      canvas.addEventListener("pointermove", (e) => {
     for (let i = 0; i < 3; i++) {
      particles.push({
        x: e.clientX + Math.random() * 10 - 5,
        y: e.clientY + Math.random() * 10 - 5,
        life: 1
      });
    }
  });


    function animate(){
      ctx.fillStyle = "rgba(12,12,20,0.1)";
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      hue += 0.5;

       particles.forEach((p, index) => {
      p.life -= 0.01;

      const radius = 40 * p.life;

      const gradient = ctx.createRadialGradient(
        p.x, p.y, 0,
        p.x, p.y, radius
      );

      gradient.addColorStop(
        0,
        `hsla(${hue}, 70%, 65%, ${p.life})`
      );
      gradient.addColorStop(1, "transparent");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) particles.splice(index, 1);
        });

      
    requestAnimationFrame(animate);
    }

    animate();
    
  }, []);
  return (
    <canvas ref={canvasRef} />
  );
}

export default App;
