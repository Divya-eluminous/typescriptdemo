let x = 10;
console.log(x);

function add(a:number,b):any{
    return a + b;   
}

let result = add(5,"7");
console.log(result)


type objectType = {name:string, age:number};

const user : objectType = {
    name: "Alice",  
    age: 30
};

console.log(user);