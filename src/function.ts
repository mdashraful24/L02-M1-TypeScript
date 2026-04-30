// Function
// arrow function, normal function
// use case: loop (map function), object er moddhe


function addNormal(num1: number, num2: number): number {
    return num1 + num2;
}

addNormal(5, 10);


const addArrow = (num1: number, num2: number): number => num1 + num2;

addArrow(4, 8);


// object => function => method


const jobLess = {
    name: "ratul",
    job: 0,
    addJob(newJob: number): number {
        const totalJob = this.job + newJob;
        return totalJob;
    }
}

jobLess.addJob(1);



// Callback function (loop)


const arr: number[] = [3, 4, 5];

const sqrArray = arr.map((element: number): number => element * element);
