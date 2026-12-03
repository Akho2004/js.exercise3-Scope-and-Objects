// TODO: Create a global variable called globalCount
 
let globalCount = 10;

function increaseGlobalCount() {
    globalCount++;
}

increaseGlobalCount();

console.log(globalCount);

// TODO: Create a function that demonstrates local scope

function demonstrateLocalScope() {

    let localCount = 20;

    console.log(localCount);
}

demonstrateLocalScope();

// TODO: Create a function that tries to modify both variable

let globalcount = 10;

function updateCount() {
    let localCount = 5;

    globalCount ++;
     localCount ++;

    console.log("globalCount: ", globalCount);
    console.log("localCount: " ,  localCount);


}

updateCount();

// TODO: Create a Student constructor function

function Student(name, age, course) {

    this.name = name;
    this.age = age;
    this.course = course;
}

let student1 = new Student("John", 20, "Computer Science");
let student2 = new Student("Akho", 22, "coding");

console.log(student1);
console.log(student2);

// TODO: Create several student instances

function Student(name, age, course) {

    this.name = name;
    this.age = age;
    this.course = course;
}

let student3 = new Student("mbali", 21, "computer science");
let student4 = new Student("esona", 23, "webdesign");
let student5 = new Student("otha", 19, "web development");

console.log(student3);
console.log(student4);
console.log(student5);


// TODO: Create an object literal with nested properties 

const student = {
    name: "Akho",
    age: 22,
    course: "Web Development",

    address: {
        street: "ngxama street",
        city: "Cape Town",
        country: "South Africa"
    }
};

console.log(student);
console.log(student.address.city);
