import type { IEpisode } from "./episode.type";

export interface IEpisodesResponse {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: IEpisode[];
}
