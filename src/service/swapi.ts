import { SwPaginateResponse } from "../interfaces/SwInterfaces";

export const fetchCharacters = async (): Promise<SwPaginateResponse[]> => {
    const response = await fetch("https://swapi.dev/api/people/");
    if (!response.ok) {
        throw new Error("Error al cargar el personaje");
    }
    const data = await response.json();
    return data.results;
};