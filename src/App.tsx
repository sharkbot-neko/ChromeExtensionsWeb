import Header from "./components/Header"

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./routes/Home";
import Footer from "./components/Footer";

import YajuConnectorServers from "./routes/YajuConnector/Servers";
import YajuConnectorInstall from "./routes/YajuConnector/Install";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/yaju-connector/install" element={<YajuConnectorInstall />} />
        <Route path="/yaju-connector/servers" element={<YajuConnectorServers />} />
      </Routes>

      <Footer />
    </ BrowserRouter>
  )
}

export default App
