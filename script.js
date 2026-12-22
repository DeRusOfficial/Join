const BASE_URL = "https://join-28820-default-rtdb.europe-west1.firebasedatabase.app/"

getDatabase();

async function getDatabase(path="contacts") {
    let response = await fetch(BASE_URL + path + ".json");
    let responseToJson = await response.json();
    console.log(responseToJson)
}