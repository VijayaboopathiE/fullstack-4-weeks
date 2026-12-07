
/*
const product={
    name:"Laptop",
    price:50000,
    stock:10,
    available:true
};

console.log(product.name);
console.log(product.price);
console.log(product.stock);
console.log(product.available);
*/

/*
const mobile = {
    brand: "Apple",
    price: 80000,
    stock: 15
};


mobile.price=75000;
mobile.color="Black";
delete mobile.stock;
console.log(mobile);
*/
/*
const laptop = {
    brand: "Dell",
    price: 55000,
    ram: "16GB"
};

let property = "ram";

console.log(laptop.brand);
console.log(laptop["price"]);
console.log(laptop[property]);*/

/*

const rectangle={
    length:10,
    width:5,
    calculateArea(){
        return(this.length*this.width);
    }
};

console.log(rectangle.calculateArea());

*/

/*
const employee = {
    name: "Kumar",
    salary: 35000,
    department: "IT"
};


console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));
*/
/*
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
];

console.log(products[1].name);
console.log(products[2].price);
products.forEach((product)=>console.log(product.name));*/

/*
const employee = {
    employeeName: "Kumar",
    salary: 45000,
    department: "IT"
};

const{employeeName,salary,department}=employee;

console.log(employeeName+"\n"+salary+"\n"+department);

*/


/*

const technologies = ["React", "Spring Boot", "PostgreSQL"];


const[frontend, backend,database]=technologies;

console.log(frontend+"\n"+backend+"\n"+database);
*/
/*

const frontend = ["HTML", "CSS", "React"];
const backend = ["Java", "Spring Boot"];


const fullStack=[...frontend,...backend,"PostgreSQL"];

console.log(fullStack);
*/


function calculateTotal(...nums){
    return nums.reduce((sum,num)=>sum+num,0);
}
console.log(calculateTotal(500, 1000));
console.log(calculateTotal(100, 200, 300, 400));
