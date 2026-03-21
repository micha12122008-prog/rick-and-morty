import { useFiltersStore } from "@/store/filters.store";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState } from "react";
import type { Status, Gender } from "@/store/filters.store";

const FiltersBar = () => {
    const { name, status, gender, setName, setStatus, setGender, reset } =
        useFiltersStore();

    const [localName, setLocalName] = useState(name);
    const debouncedName = useDebounce(localName, 800);

    useEffect(() => {
        setName(debouncedName);
    }, [debouncedName, setName]);

    return (
        <div className="flex gap-4 p-4 bg-slate-800 rounded-xl mb-6">
            <input
                placeholder="Search name"
                value={localName}
                onChange={(e) => setLocalName(e.target.value)}
                className="px-3 py-2 rounded bg-slate-700"
            />

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Status)}
                className="px-3 py-2 rounded bg-slate-700"
            >
                <option value="">Status</option>
                <option value="alive">Alive</option>
                <option value="dead">Dead</option>
                <option value="unknown">Unknown</option>
            </select>

            <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="px-3 py-2 rounded bg-slate-700"
            >
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="genderless">Genderless</option>
                <option value="unknown">Unknown</option>
            </select>

            <button
                onClick={() => {
                    reset();
                    setLocalName("");
                }}
                className="px-3 py-2 bg-red-500 rounded"
            >
                Reset
            </button>
        </div>
    );
};

export default FiltersBar;
