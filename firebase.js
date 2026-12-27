const BASE_URL = "https://join-28820-default-rtdb.europe-west1.firebasedatabase.app/";

async function onloadFunc() {
    await getSpecificData('contacts');
    console.log(await getSpecificData('contacts'));
}

/**
 * Edit the value or data of a specific database
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 * @param {number} index - index of the received data for which the key is to be retrieved
 * @param {string} editKey - key whose value is to be changed
 * @param {object} newData - array containing the key and value to be changed
 * Example: editSpecificData('contacts', 4, 'phone', '+7 810 707 23 77');
 */
async function editSpecificData(path, index, editKey, newData) {
    let receivedData = await getSpecificData(path)
    let key = `${receivedData[index].id}/${editKey}`
    let data = {
        [key]:newData
    }
    await patchData(path, data);
}

/**
 * Retrieve values/data from a specific database
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 */
async function getSpecificData(path) {
    let dataResponse = await getAllData(path);
    let dataArr = [];
    let dataKeysArr = Object.keys(dataResponse);

    for (let index = 0; index < dataKeysArr.length; index++) {
        dataArr.push({
            id: dataKeysArr[index],
            [path]: dataResponse[dataKeysArr[index]]
        });
        
    }
    return dataArr;
}

/**
 * Retrieve all values/data from the database
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 */
async function getAllData(path="") {
    let response = await fetch(BASE_URL + path + '.json');
    let responseToJson = await response.json();
    return responseToJson;
}

/**
 * Add data
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 * @param {map} data={} - object with values ​​that is being added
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
 * Change specific data
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 * @param {map} data={} - object with values ​​that modifies specific data
 */
async function patchData(path="", data={}) {
        let response = await fetch(BASE_URL + path + '.json', {
        method: "PATCH",
        header: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    });
    return responseToJson = await response.json();
}

/**
 * Add or overwrite values/data (deletes all values ​​that are not specified)
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 * @param {map} data={} - object containing values ​​that deletes and overwrites old data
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

/**
 * Delete data
 * @param {string} path - path for determining the required database, based on BASE_URL - 'users', 'tasks' or 'contacts'
 */
async function deleteData(path="") {
    let response = await fetch(BASE_URL + path + '.json', {
        method: "DELETE"
    });
    return responseToJson = await response.json();
}