import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
    getFirestore,
    collection,
    doc,
    setDoc,
    addDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDR2M9lBEm0M51ELGi5cdfUcf1OaAl7ko8",
  authDomain: "join-28820.firebaseapp.com",
  databaseURL: "https://join-28820-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "join-28820",
  storageBucket: "join-28820.firebasestorage.app",
  messagingSenderId: "975467943945",
  appId: "1:975467943945:web:622b35433eb567f06640d8"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth();
// let testID;

await signInAsGuest();
await getCurrentUser();
async function getCurrentUser() {
    const user = auth.currentUser;
    if (!user) {
        console.log('Niemand eingeloggt');
    } else {
        console.log('User: ', user.uid);
    }
}



await getUID('tasks');
await getItemsOfDatabases('users');


/**
 * Shows all items of a database
 * @param {string} col - collection / database like 'users', 'tasks' and 'contacts' 
 */
async function getItemsOfDatabases(col) {
    let items = await getUID(col);
    items.forEach(item => {
        console.log(item)
    });
}

/**
 * Shows the docs of needed collection (with other word - shows the items of needed database)
 * @param {string} col - collection / needed database like 'users', 'tasks' and 'contacts' 
 */
async function getUID(col) {
    const snapshot = await getDocs(collection(db, col));
    const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
    }));
    console.log(items)
    return items;
}


async function signInAsGuest() {
    const result = await signInAnonymously(auth);
    console.log('Guest-UID: ', result.user.uid);    
}



// Funktion, um die Databases mit entsprechenden Daten gefüllt. Nur zu Demonstrationszwecken

// let data = [
//     {
//       "name": "Ben Hoffmann",
//       "phone": "+49 30 23125102",
//       "email": "ben.hoffmann@example.com"
//     },
//     {
//       "name": "Clara Neumann",
//       "phone": "+49 30 23125103",
//       "email": "clara.neumann@example.com"
//     },
//     {
//       "name": "David Schulz",
//       "phone": "+49 40 66969104",
//       "email": "david.schulz@example.com"
//     },
//     {
//       "name": "Elena Rossi",
//       "phone": "+49 40 66969105",
//       "email": "elena.rossi@example.com"
//     },
//     {
//       "name": "Felix Wagner",
//       "phone": "+49 40 66969106",
//       "email": "felix.wagner@example.com"
//     },
//     {
//       "name": "Hannah Klein",
//       "phone": "+49 69 90009107",
//       "email": "hannah.klein@example.com"
//     },
//     {
//       "name": "Jonas Richter",
//       "phone": "+49 69 90009108",
//       "email": "jonas.richter@example.com"
//     },
//     {
//       "name": "Laura Vogel",
//       "phone": "+49 69 90009109",
//       "email": "laura.vogel@example.com"
//     },
//     {
//       "name": "Mehmet Yilmaz",
//       "phone": "+49 89 99998110",
//       "email": "mehmet.yilmaz@example.com"
//     },
//     {
//       "name": "Sophie Lang",
//       "phone": "+49 89 99998111",
//       "email": "sophie.lang@example.com"
//     },
//     {
//       "name": "Tim Krause",
//       "phone": "+49 89 99998112",
//       "email": "tim.krause@example.com"
//     }
// ]

// addNeededDocs(data);

// function addNeededDocs(data) {
//     data.forEach(item => {
//         addDoc(collection(db, 'test'), item);
//     })
// }