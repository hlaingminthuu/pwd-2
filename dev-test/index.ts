//this file can't run because have not ts package in node_modules

let num: number;

function add(a:number, b:number) {
    return a + b;
}

type User = {                       //same Interface function 
    name: string;
    age: number;
    gender?: "male" | "female";
}

let alice: User = { name: "Alice", age: 22};

let bob: User & { grade: "A" | "B"} = {
    name: "Bob",
    age: 22,
    grade: "A",
};

function wrap<T>(val: T) {
    return [val];
}

wrap("abc");    //wrap<string>("abc")
wrap(124);      //wrap<number>(124)
wrap(alice);    //wrap<User>(alice)