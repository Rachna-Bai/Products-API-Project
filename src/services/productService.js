const API_URL = 'https://dummyjson.com/products';

// GET: Fetch Product information
export async function getProduct() {
    const response = await fetch(API_URL);

    if(!response.ok) {
        throw new Error("Unable to fetch product data");
    }

    const data = await response.json();
    return data;
}