import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./admin/Dashboard";
import Game from "./user/Game";
import Home from "./components/Home";
import Login from "./auth/Login";
import Reg from "./auth/Reg";
import Result from "./user/Result";
import SelectGameType from "./user/SelectGameType";
import { useEffect, useState } from "react";
import { api } from "./utils/api";
import type { CategoryProp } from "./utils/types";

function App() {
  //fetch common infos from the backend

  //fetch categories
  const [cate, setCate] = useState<CategoryProp[]>([
    {
      id: 0,
      nimi: "",
      totalQ: 0,
    },
  ]);

  //fetch buckets/astiat
  //astiat - buckets
  const [astiat, setAstiat] = useState<CategoryProp[]>([
    {
      id: 0,
      nimi: "",
    },
  ]);

  useEffect(() => {
    api.get("/categories").then((res) => {
      console.log("THE CATEGORIES", res.data);
      setCate(res.data);
    });

    api.get("/astiat").then((res) => {
      console.log("THE ASTIAT", res.data);
      setAstiat(res.data);
    });
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/reg" element={<Reg />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route
          path="/game/:cate_id/:length"
          element={<Game astiat={astiat} />}
        />
        <Route path="/gameType" element={<SelectGameType cate={cate} />} />
        <Route path="/result" element={<Result />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
