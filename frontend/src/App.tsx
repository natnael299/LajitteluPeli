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
import ProtectedRoutes from "./ProtectedRoutes";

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
      setCate(res.data);
    });

    api.get("/astiat").then((res) => {
      setAstiat(res.data);
    });
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/reg" element={<Reg />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        {/** USER ROUTES */}
        <Route element={<ProtectedRoutes role="user" />}>
          <Route path="/gameType" element={<SelectGameType cate={cate} />} />
          <Route
            path="/game/:cate_id/:length"
            element={<Game astiat={astiat} />}
          />
          <Route path="/result/:score/:length" element={<Result />} />
        </Route>

        {/** ADMIN ROUTES */}
        <Route element={<ProtectedRoutes role="admin" />}>
          <Route
            path="/dashboard"
            element={<Dashboard cate={cate} astiat={astiat} />}
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
