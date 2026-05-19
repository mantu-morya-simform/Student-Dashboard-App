import "./App.css";
import Main from "./components/Main";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="h-screen flex flex-col items-start justify-start bg-white">
      <Navbar />
      <Main />
    </div>
  );
}

export default App;
