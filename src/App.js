import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeagues } from "./redux/actions";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";
import NotFound from "./pages/NotFound";
import Leagues from "./pages/Leagues";
import LeagueDetail from "./pages/LeagueDetail";
import LeagueForm from "./pages/LeagueForm";
import Clubs from "./pages/Clubs";
import ClubDetail from "./pages/ClubDetail";
import ClubForm from "./pages/ClubForm";
import Players from "./pages/Players";
import PlayerDetail from "./pages/PlayerDetail";
import PlayerForm from "./pages/PlayerForm";
import Matchs from "./pages/Matchs";
import MatchDetail from "./pages/MatchDetail";
import MatchForm from "./pages/MatchForm";

export default function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);

  // Données initiales des championnats récupérées depuis l'API une fois connecté
  useEffect(() => {
    if (isAuthenticated) dispatch(fetchLeagues());
  }, [isAuthenticated, dispatch]);

  return (
    <Routes>
      {/* Pages publiques (sans barre de navigation) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/logout" element={<Logout />} />

      {/* Pages protégées */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/leagues" element={<Leagues />} />
        <Route path="/leagues/:id" element={<LeagueDetail />} />
        <Route path="/addLeague" element={<LeagueForm />} />
        <Route path="/leagues/:id/edit" element={<LeagueForm />} />

        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:id" element={<ClubDetail />} />
        <Route path="/addclub" element={<ClubForm />} />
        <Route path="/clubs/:id/edit" element={<ClubForm />} />

        <Route path="/players" element={<Players />} />
        <Route path="/players/:id" element={<PlayerDetail />} />
        <Route path="/addplayer" element={<PlayerForm />} />
        <Route path="/players/:id/edit" element={<PlayerForm />} />

        <Route path="/matchs" element={<Matchs />} />
        <Route path="/matchs/:id" element={<MatchDetail />} />
        <Route path="/addMatch" element={<MatchForm />} />
        <Route path="/matchs/:id/edit" element={<MatchForm />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
