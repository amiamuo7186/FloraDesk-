const API = axios.create({
    baseURL: "https://api.cityapi.org/v1",
    timeout: 10000
});

export async function getCities() {
    try {
        const response = await API.get("/cities");

        console.log(response.data);
        return response.data;

    } catch (error) {
        console.error("Erreur lors du chargement des villes :", error);
        throw error;
    }
}