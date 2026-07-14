import "./App.css";
import { BrowserRouter } from "react-router-dom";
import Approuters from "./Approuters";

function App() {
  return (
    <>
      <BrowserRouter>
        <Approuters></Approuters>
      </BrowserRouter>
    </>
  );
}

export default App;
