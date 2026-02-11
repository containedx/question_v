import { useState, useRef } from 'react'
import cat from "./assets/cat.png";
import bubu_dudu from "./assets/bubu_dudu.gif";
import './App.css'

function App() {

  const [image, setImage] = useState(cat);
  const [clicked, setClicked] = useState(false);

  const handleYes = () => {
    setImage(bubu_dudu);
    setClicked(true);
  };


  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const noRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!noRef.current) return;

    const rect = noRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 100) {
      const newX = Math.random() * 200 - 100;
      const newY = Math.random() * 200 - 100;
      setNoPosition({ x: newX, y: newY });
    }
  };


  return (
    <>
      <div 
        onMouseMove={handleMouseMove}

        style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}>
        <img src={image}
        style={{ maxWidth: "50vh", marginTop: "8vh", marginBottom: "4vh" }} />

        {!clicked && (<div>
          <button
            onClick={() => handleYes()}

            style={{
            padding: "16px 40px",
            fontSize: "22px",
            backgroundColor: "green",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            margin: "1vh"
          }}>
            Yes
          </button>


          {/* moving no */}

          <button
              ref={noRef}
              style={{
                position: "relative",
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`
              }}>
            No
          </button>
        </div>)}
    </div>
    </>
  )
}

export default App
