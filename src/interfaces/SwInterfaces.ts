export interface SwPaginateResponse {
    name:       string;
    heigth:     string | number;
    mass:       string;
    gender:     string;
    birth_year: string;
    url:        string
}
export interface Results{
    name:   string;
    url:    string;
}

export interface NewSwList{
    id:         string | number;
    name:       string;
    picture:    string;
}


export const tatooine = {
    name: "Tatooine",
    rotation_period: "23",
    orbital_period: "304",
    diameter: "10465",
    climate: "arid",
    gravity: "1 standard",
    terrain: "desert",
    surface_water: "1",
    population: "200000",
    residents: [
        "https://swapi.info/api/people/1",
        "https://swapi.info/api/people/2",
        "https://swapi.info/api/people/4",
        "https://swapi.info/api/people/6",
        "https://swapi.info/api/people/7",
        "https://swapi.info/api/people/8",
        "https://swapi.info/api/people/9",
        "https://swapi.info/api/people/11",
        "https://swapi.info/api/people/43",
        "https://swapi.info/api/people/62"
    ]
};