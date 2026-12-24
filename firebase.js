const BASE_URL = "https://join-28820-default-rtdb.europe-west1.firebasedatabase.app/";

async function onloadFunc() {
    await getSpecificData('tasks');
}

/**
 * Get the items/data of specific database
 * @param {string} path - path to find needed database from BASE_URL - 'users', 'tasks' or 'contacts' 
 */
async function getSpecificData(path) {
    let dataResponse = await getAllData(path);
    let itemsArr = [];
    let dataKeysArr = Object.keys(dataResponse);

    for (let index = 0; index < dataKeysArr.length; index++) {
        itemsArr.push({
            id: dataKeysArr[index],
            [path]: dataResponse[dataKeysArr[index]]
        });
        
    }
    console.log(itemsArr)
}

/**
 * Get all items/data of the database
 * @param {string} path - path to find needed database from BASE_URL - 'users', 'tasks' or 'contacts' 
 */
async function getAllData(path="") {
    let response = await fetch(BASE_URL + path + '.json');
    let responseToJson = await response.json();
    return responseToJson;
}

/**
 * Add some data
 * @param {string} path - path to find needed database from BASE_URL - 'users', 'tasks' or 'contacts' 
 * @param {map} data={} - object with items, which will be added 
 */
async function postData(path="", data={}) {
    let response = await fetch(BASE_URL + path + '.json', {
        method: "POST",
        header: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    });
    let responseToJson = await response.json();
    return responseToJson;
}

/**
 * Delete some data
 * @param {string} path - path to find needed database from BASE_URL - 'users', 'tasks' or 'contacts' 
 */
async function deleteData(path="") {
    let response = await fetch(BASE_URL + path + '.json', {
        method: "DELETE"
    });
    return responseToJson = await response.json();
}

/**
 * Overwrite all and add current data
 * @param {string} path - path to find needed database from BASE_URL - 'users', 'tasks' or 'contacts' 
 * @param {map} data={} - object with items, that will overwrite old data
 */
async function putData(path="", data={}) {
        let response = await fetch(BASE_URL + path + '.json', {
        method: "PUT",
        header: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    });
    return responseToJson = await response.json();
}



// async function addEditSingleUser(id=7, user={name: 'Sergej'}) {
//     putData(`names/${id}`, user)
// }