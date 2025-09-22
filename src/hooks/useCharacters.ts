import { useState, useEffect } from "react";
import { SwPaginateResponse } from "../interfaces/SwInterfaces";
import { fetchCharacters } from "../service/swapi";

export const useCharacters = () => {
    const [characters, setCharacters] = useState<SwPaginateResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const  loadCharacters = async () => {
            setLoading(true)
            setError(null)
            try{
                const data = await fetchCharacters();
                setCharacters(data)
            } catch(err){
                setError("No se pudo cargar los personajes, sorry :(")
                console.error(err);
            } finally{
                setLoading(false)
            }
        };

        loadCharacters();

    }, []);
    return{characters, loading, error}
    
}