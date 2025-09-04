import { STRAPI_API_URL } from "./utils";

export async function fetchAPI<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${STRAPI_API_URL}/api${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
      },
      //   next: { revalidate: 60 }, // ISR caching
      cache: "no-store",
    });

    if (!res.ok) throw new Error(`Failed to fetch ${endpoint}`);
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
//02400f43d08c4d1fce087da122ecc3aa476fbd631baaa5bc48170d39391b5d46ed8b280eaa4f136946b23b75a465d5c8d7744eb8486ea86121f238c9e009bc58c56deec14141dfffddfd5f7c11b04e3a76d46430a18708ae421fca4320c05311d1bb0a6bf9d47e8745d3668872646428ca0a11d2d29924e9a77335833426cf55
