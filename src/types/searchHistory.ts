import type { ZipCodeResult } from './zipcode';

export type SearchHistoryItem = {
    id: string;
    zipCode: string;
    results: ZipCodeResult[];
    searchedAt: string;
};
