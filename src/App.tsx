import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HomePage from "@/screens/home/HomePage";
import CharactersListPage from "@/screens/characters/CharactersListPage";
import CharacterDetailsPage from "@/screens/characters/CharacterDetailsPage";
import EpisodesListPage from "@/screens/episodes/EpisodesListPage";
import LocationsListPage from "@/screens/locations/LocationsListPage";

const App = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/characters" element={<CharactersListPage />} />
                <Route path="/characters/:id" element={<CharacterDetailsPage />} />
                <Route path="/episodes" element={<EpisodesListPage />} />
                <Route path="/locations" element={<LocationsListPage />} />
            </Routes>
        </>
    );
};

export default App;
