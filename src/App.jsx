import { useEffect, useRef } from "react";


function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
     const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let x =0;
    let pointer = {x:null, y:null};

    canvas.addEventListener("pointerdown", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    })

      canvas.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

   canvas.addEventListener("pointerup", () => {
    pointer.x = null;
    pointer.y = null;
  });

    function animate(){
      ctx.fillStyle = "rgba(12,12,20,0.1)";
      ctx.clearRect(0, 0, canvas.width, canvas.height);

       if (pointer.x !== null) {
      ctx.fillStyle = "rgba(255, 100, 150, 0.7)";
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 30, 0, Math.PI * 2);
      ctx.fill();
    }

      
    requestAnimationFrame(animate);
    }

    animate();
    
  }, []);
  return (
    <canvas ref={canvasRef} />
  );
}

export default App;
