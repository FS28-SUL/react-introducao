import { useState } from "react";
import Interruptor from "./components/Interruptor";
import Modal from "./components/Modal";

const App = () => {
  //parte logica
  const [modal, setModal] = useState(false);

  //parte visivel
  return (
    <>
      {/* <Interruptor /> */}
      <button onClick={() => setModal(true)}>Abrir modal</button>
      <Modal open={modal} />
    </>
  );
}

export default App;