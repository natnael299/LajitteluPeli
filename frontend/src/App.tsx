import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./admin/Dashboard";
import Game from "./user/Game";
import Home from "./Home";
import Login from "./auth/Login";
import Reg from "./auth/Reg";
import Result from "./user/Result";
import SelectGameType from "./user/SelectGameType";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/reg" element={<Reg />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/gameType" element={<SelectGameType />} />
        <Route path="/result" element={<Result />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
