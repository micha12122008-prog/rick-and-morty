import type { ILocation } from "./location.type";

export interface ILocationsResponse {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: ILocation[];
}
