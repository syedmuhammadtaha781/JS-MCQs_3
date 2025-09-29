Q1
var age = prompt("Enter your age.");
if(age<13){
    console.log("Child");
}
else if(age>=13 & age<=19){
    console.log("Teenager");
}
else{
    console.log("Adult");
}

Q2
var num = prompt("Enter a number");
num = Number(num);
if(num%2 === 0 & num%3 === 0){
    console.log("Divisible by both");
}
else{
    console.log("Non Divisible by both");
}

Q3
var password = prompt("Enter password");
if(password === "saylani123"){
    console.log("Access Granted");
}
else{
    console.log("Access Denied");
}

Q4
var num1 = prompt("Enter first number");
num1 = Number(num1)
var num2 = prompt("Enter second number");
num2 = Number(num2)
if(num1 > num2){
    console.log("First number is larger than second one");
}
else if(num1 < num2){
    console.log("Second number is larger than first one");
}

Q5
var colors = ["Red","Blue","Green","Yellow"," Purple"];
alert(colors[0] +  colors[4]);

Q6
var fruits = ["Apple","Banana","Orange"];
console.log(fruits);
fruits.push("Peach");
console.log(fruits);

Q7
var citynames = ["Karachi","Islamabad","Peshawar","Lahore"];
console.log(citynames);
citynames.shift();
console.log(citynames);

Q8
var listnumbers = [10,20,30,40,50];
console.log(listnumbers);
listnumbers.splice(2,1)
console.log(listnumbers);

Q9
var numbers = [100,200,300,400,500];
console.log(numbers);
numbers.splice(1,4);
console.log(numbers);

Q10
var Mathsnumber = prompt("Enter Maths Number");
Mathsnumber = Number(Mathsnumber);
var Englishnumber = prompt("Enter English Number");
Englishnumber = Number(Englishnumber);
var Computernumber = prompt("Enter Computer Number");
Computernumber = Number(Computernumber);
var Subjectnumbers = [Mathsnumber,Englishnumber,Computernumber];
console.log(Subjectnumbers);
var total = Subjectnumbers[0] + Subjectnumbers[1] + Subjectnumbers[2];
console.log(total);
var avg = total*100/300;
console.log(avg+"%")



Q11
var month = prompt("Enter A month number(1-12)");
month = Number(month);
if(month === 12 || month === 1 || month === 2){
    console.log("Winter");
}
else if(month === 3 || month === 4 || month === 5){
    console.log("Spring");
}
else if(month === 6 || month === 7 || month === 8){
    console.log("Summer");
}
else if(month === 9 || month === 10 || month === 11){
    console.log("Autumn");
}
else{
    console.log("Please Enter number in brtween 1 and 12");
}

//Q12
for(var i=2; i<=20 ;i+=2){
    console.log(i);
    
}
    

//Q13
var a=["Ali","Sara","Ahmed","Ayesha"];
for(var i=0;i<=a.length;i++){
    console.log(a[i]);
}
    
//Q14
let number = prompt("Enter a number:");  // ask user for input
number = Number(number);  // convert input to number

for (let i = 1; i <= 10; i++) {
  console.log(number + " x " + i + " = " + (number * i));
}



// Q15
let numbers = [2, 4, 6, 8, 10];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];   // add each element to sum
}

console.log("The sum is: " + sum);


Q16
var personname = prompt("Enter name");
if(personname === "Alice" || personname === "Bob"){
    console.log("Welcome!");
}
else{
    console.log("You are not authorized");
}

Q17
var no = prompt("Enter Number");
if(no > 0){
    if(no % 2 === 0){
        console.log("Positive Even");
    }
    else{
        console.log("Positive Odd");
    }
}
else{
    console.log("Negative Number");
}

//Q18
var fruitsss = ["Apple","Banana","Cherry","Date","Elderberry"];
fruitsss.splice(2,0,"Mango");
console.log(fruitsss);







