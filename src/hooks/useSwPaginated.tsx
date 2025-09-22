import { useState, useRef, useEffect } from "react";
// Ensure the file exists at ../api/swApi.ts and exports swApi
import { swApi } from  "../api/swApi";
import { SwPaginateResponse, Results, NewSwList } from "../interfaces/SwInterfaces";

interface UseSwPaginated {
    isLoading:          boolean;
    simpleSwList:  NewSwList[];
    loadSw:        () => void;
}

export const useSwPaginate = (): UseSwPaginated => {

    const [ isLoading, setIsLoading ] = useState<boolean>(false);

    const [ simpleSwList, setSimpleSwList ] = useState<NewSwList[]>([]);

    const nextPageUrl = useRef("https://swapi.info/api/people/2");

    const loadSw = async () => {
        setIsLoading(true);
        const response = await swApi.get<SwPaginateResponse>(nextPageUrl.current);
        nextPageUrl.current = response.data.next;
        mapSwList( response.data.results );
    }


    const mapSwList = ( SwList: Results[] ) => {

        const newSwList: NewSwList[] = SwList.map( ({ name, url }) => {
            // https://swapi.info/api/people/1
            const urlParts = url.split('/');
            const id = urlParts[ urlParts.length - 2 ];
            const picture = `https://starwars-visualguide.com/assets/img/characters/${id}.jpg`
            return {
                id,
                name,
                picture
            }
        });

        setSimpleSwList( (prevList) => [ ...prevList, ...newSwList ] );

        setIsLoading(false);

    }

    useEffect(() => {
        loadSw();
    },[]);

    return { isLoading, simpleSwList, loadSw };
}