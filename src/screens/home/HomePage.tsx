import { Link } from "react-router-dom";
import { useRickMortyStats } from "@/hooks/useRickMortyStats";

const HomePage = () => {
    const { data, isLoading, error } = useRickMortyStats();

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">

            <section className="px-6 py-20 text-center flex-grow">
                <h1 className="text-6xl font-extrabold mb-4 drop-shadow-lg">
                    Rick & Morty Explorer
                </h1>

                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                    Застосунок для перегляду персонажів, епізодів та локацій з
                    культового мультсеріалу <span className="text-green-400 font-semibold">Rick & Morty</span>.
                </p>

                <img
                    className="w-72 mx-auto my-10 drop-shadow-[0_0_20px_#22c55e]"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Rick_and_Morty.svg/2560px-Rick_and_Morty.svg.png"
                    alt="Rick and Morty logo"
                />

                <Link
                    to="/characters"
                    className="px-10 py-4 bg-green-500 hover:bg-green-600 rounded-xl text-lg font-semibold transition shadow-lg"
                >
                    Почати дослідження →
                </Link>
            </section>

            <section className="py-12 bg-slate-900">
                <h2 className="text-4xl text-center font-bold mb-12">Статистика</h2>

                {isLoading && <p className="text-center text-gray-400">Завантаження…</p>}
                {error && <p className="text-center text-red-400">Помилка завантаження</p>}

                {data && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto px-6">
                        <div className="bg-slate-800 p-6 rounded-2xl shadow-xl text-center hover:bg-slate-700 transition">
                            <h3 className="text-5xl font-bold text-green-400 mb-2">{data.characters}</h3>
                            <p className="text-gray-300">Персонажів</p>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-2xl shadow-xl text-center hover:bg-slate-700 transition">
                            <h3 className="text-5xl font-bold text-blue-400 mb-2">{data.locations}</h3>
                            <p className="text-gray-300">Локацій</p>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-2xl shadow-xl text-center hover:bg-slate-700 transition">
                            <h3 className="text-5xl font-bold text-yellow-400 mb-2">{data.episodes}</h3>
                            <p className="text-gray-300">Епізодів</p>
                        </div>
                    </div>
                )}
            </section>

            <footer className="bg-slate-900 py-6 mt-10 text-center text-gray-400 text-sm border-t border-slate-800">
                <p>
                    © {new Date().getFullYear()} Rick & Morty Explorer.
                </p>
                <p className="mt-1 opacity-75">Created by a very good student.</p>
            </footer>
        </div>
    );
};

export default HomePage;
