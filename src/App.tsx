import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>MC Build Manager</h1>
          <h3>Ideas</h3>
          <ul>
            <li>Page to see & dissect 3D rendering of Minecraft build</li>
            <li>See x, y, z of each block. Check each layer on y axis</li>
            <li>See list of all materials</li>
            <li>See order of blocks (directions?)</li>
            <li>
              user enters starting coordinate & gets step by step instructions
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default App;
