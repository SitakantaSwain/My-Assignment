//Syntax to store data in type Script
//variableDeclaration varibale:dataType=value;

//tow type of data types
//1.primitive data types
//2.non-primitive data types


//Primitive data types
//1. Number data type
let num1:number=10;
let num2:number=10.5;
 console.log(num1);
 console.log(num2);

//2. String data type

let str1:string="Hello";
let str2:string='World';
console.log(str1);
console.log(str2);

//3. Boolean data type
let isStudent1:boolean=true;
let isStudent2:boolean=false;
console.log(isStudent1);
console.log(isStudent2);

//4. Null data type
let nullValue:null=null;
console.log(nullValue);     

//5. Undefined data type
let undefinedValue:undefined=undefined;
console.log(undefinedValue);    

//6.Union data type
let employeeAddress:string|number |boolean="123 main St";
console.log(employeeAddress);   
console.log(employeeAddress);
employeeAddress=true;
console.log(employeeAddress);

//any data type
let data:any="Hello";
console.log(data);
data=10;
console.log(data);
data=true;
console.log(data);


////////////
//Non-primitive data types
//1. Object data type
let person:{
    name:string,
    age:number
    visaStatus:boolean
    address:{
        city:string
        houseNumber:number
        state:string
    }                                               
}={name:"John",age:30,visaStatus:true,address:{city:"New York",houseNumber:123,state:"NY"}}     ;
console.log(person);

//2. Array data type
let fruits:string[]=["Apple","Banana","Orange"];
let prices:number[]=[1.25,2.50,3.75];
let fruitsAndPPrices:(string | number)[]=["Apple",1.25,"Banana",2.50,"Orange",3.75];

console.log(fruits);
console.log(prices);
console.log(fruitsAndPPrices);

//3.tuple data type
//Array vs Tuple
//store employee name,employee age, employee visa status
let empInfo:[string,number,boolean]=["John",30,true];


//store employee name,employee age, employee visa status
let newEmpInfo:[string,number,boolean]=["Jane",25,false];


//4. function data type
function launchBrowserAndLogin(BrowserName:string) :void{
    console.log(`Launching ${BrowserName} browser...`);
    console.log("Navigating to login page...");
    console.log("Entering username and password...");
    console.log("Clicking login button...");
    console.log("Login successful!");   
}

function getAccountBalance() :number{
    console.log("Fetching balance for account number");
        let accountBalance:number=1000.50;
        return accountBalance;
}


//map> Map represents a collection of key-value pairs where each key is unique. It allows you to store and retrieve values based on their associated keys. Maps are useful when you need to associate data with specific keys and want to maintain the order of insertion.
let employeeMap:Map<string,number>=new Map();
employeeMap.set("John",30);
employeeMap.set("Jane",25);
employeeMap.set("Bob",35);      


//set> Set represents a collection of unique values. It allows you to store and manage a group of values without duplicates. Sets are useful when you want to ensure that a collection contains only unique items and don't care about the order of insertion.
let employeeSet:Set<string>=new Set();
employeeSet.add("John");
employeeSet.add("Jane");
employeeSet.add("Bob");
employeeSet.add("John"); // Duplicate entry, will not be added to the set

console.log(employeeMap);
console.log(employeeSet);       

//


