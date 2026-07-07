import { Cache } from "../cache/pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};
export type Location = {
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};

export class PokeAPI {
  private cache: Cache;
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {
  this.cache = new Cache(1000 * 60 * 5);
}


  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const cached = this.cache.get<ShallowLocations>(url);

    if (cached) {
        console.log("Using cache...");
    return cached;
   }  
    
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch locations");
    }

    const data: ShallowLocations = await response.json();
    this.cache.add(url, data);

    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
  const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

  const cached = this.cache.get<Location>(url);

  if (cached) {
    return cached;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch location");
  }

  const data: Location = await response.json();

  this.cache.add(url, data);

  return data;
}

async fetchPokemon(name: string): Promise<Pokemon> {
  const url = `${PokeAPI.baseURL}/pokemon/${name}`;

  const cached = this.cache.get<Pokemon>(url);

  if (cached) {
    return cached;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Pokemon not found");
  }

  const data: Pokemon = await response.json();

  this.cache.add(url, data);

  return data;
}

async fetchRandomPokemon(): Promise<Pokemon> {
    const id = Math.floor(Math.random() * 1025) + 1;
    return this.fetchPokemon(id.toString());
}
}

