// Non Primitive Data Types
// array, object


let bazarList: string[] = ["milk", "bread", "butter", "banana"];

bazarList.push();


let mixedArr: (string | number)[] = ["eggs", 10, "rich", 5];

mixedArr.push(12);


// TS --> typescript special type "Tuple"


let coordinates: [number, number] = [10, 12];

let couple: [string, string] = ["Mama", "Mami"];

let RatulNameAndRoll: [string, number] = ["Ratul", 76];

let destination: [string, string, number] = ["Dhaka", "Mirpur", 76];
