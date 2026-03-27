// Chapter 6 

// Q1:
var x = 5;
x += 1;
alert("succeed");

// Q2:
var x2 = 100;
x2--;
alert("OK");

// Q3:
var x = 50;
var y = x++;
console.log("Q3:", y);

// Q4:
var y2 = 50;
var z = --y2;
console.log("Q4:", z);

// Q5:
var num = 10;
var newNum = num--;
alert("Done");

// Q6:
var a = 5;
var b = a++;
alert("nikal");

// Q7:
var num1 = 7;
num1++;
alert("Q7: " + num1);

// Chapter 7

// Q1:
var calculatedNum1 = 2 + (2 * 6);
console.log("Q1:", calculatedNum1);

// Q2:
var calculatedNum2 = (2 + 2) * 6;
console.log("Q2:", calculatedNum2);

// Q3:
var calculatedNum3 = (2 + 2) * (4 + 2);
console.log("Q3:", calculatedNum3);

// Q4:
var calculatedNum4 = ((2 + 2) * 4) + 2;
console.log("Q4:", calculatedNum4);

// Q5:
var cost = (2 + 2) * (4 + 10);
console.log("Q5:", cost);

// Q6:
var units = (2 + 2 * 4) + 10;
console.log("Q6:", units);

// Q7:
var pressure = (4 / 2) + 4 - 3;
console.log("Q7:", pressure);

// Chapter 8

// Q1:
var num = "2" + "2";
console.log('Q1: "' + num + '"');

// Q2:
var message = ("Hello," + "Dolly");
alert("Q2: " + message);

// Q3:
alert("Q3: " + ("33" + 3));

// Q4:
alert("Q4: " + ("Pakistan " + "Zindabad"));

// Q5:
var result = "Number is " + 5;
console.log("Q5:", result);

// Q6:
var first = "Hello ";
var second = "World";
var third = first + second;
console.log("Q6:", third);

// Chapter 9 

// Q1:
var firstName = prompt("Enter first name");

// Q2:
var country = prompt("Country?", "China");

// Q3:
var yourName = prompt("Enter Your Name");

// Q4:
var city = prompt("Enter your city", "Karachi");

// Q5:
var msg = "Enter value";
var def = "Default";
var response = prompt(msg, def);
var final = response;

// Q6:
var answer = prompt("Enter something", "Hello");
alert("Q6: " + answer);

// Chapter 10 

// Q1:
var city = "Karachi";
if (city === "Karachi") {
    console.log("The City OF Lights");
}

// Q2:
var x = 5;
var y = 5;
if (x === y) {
    var z = prompt("Enter value of z");
}

// Q3:
var zipCode = "10010";
if (zipCode === "10010") {
    alert("Karachi");
} else {
    alert("Please write correct correctly");
}

// Q4:
var num = 1;
if (num === 1) {
    num = 2;
}
alert("Q4:" + num);

// Chapter 11

// Q1:
if (5 != 6) { }
alert("Q1:" + true);

// Q2:
var a1 = 10;
var b1 = 5;
if (a1 >= b1) { }
alert("Q2:" + a1);

// Q3:
var value = 7;
if (value != 5) {
    value = 5;
}
alert("Q3:" + value);

// Q4:
if (4 != 5) {
    alert("Congratulations");
}

// Chapter 12

// Q1:
var numA = 10;
var numB = 5;
if (numA >= numB) {
    alert("A is greater or equal");
} else {
    alert("B is greater");
}

// Q2:
var marks = prompt("Enter your marks");
var percentage = (marks / 100) * 100;

if (percentage >= 80) {
    alert("Grade A");
} else if (percentage >= 50) {
    alert("Grade C");
} else {
    alert("Fail");
}

// Q3:
var a2 = 5;
if (a2 === 10) {
    alert("a is 10");
} else {
    alert("The correct value of a is 10");
}

// Q4:
var cityName = prompt("Enter city");
if (cityName === "Karachi") {
    alert("It is Karachi");
} else if (cityName === "Lahore") {
    alert("It is Lahore");
} else {
    alert("Different city");
}

// Chapter 13
// Q1:
var a = 5, b = 5, c = 5, d = 5;
if (a === b && c === d) {
    alert("Q1: Dono side match kar rahi hain!");
}

// Q2:
if (a === b || c !== d) {
    alert("Q2: Kam az kam ek condition sahi hai!");
}
// Q3:
var name = "Hamza";
var age = 30;
if ((name === "Hamza" || name === "Arsalan") && age < 60) { }
alert("Q3: ho gaya bhai");

// Q4:
var num1 = 5;
var num2 = 10;
if (num1 < num2 || num1 > num2) {
    alert("Numbers are not equal");
}

// Q5:
var firstN = "Zain";
var lastN = "Ali";
var f = prompt("Enter first name");
var l = prompt("Enter last name");
if (f === firstN && l === lastN) {
    alert("Match");
}

//  Chapter 14 

// Q1:
var password = prompt("Enter password");
if (password !== "") {
    if (password.length <= 5) {
        alert("Password must be greater than 5");
    } else {
        alert("OK");
    }
}

// Q2:
var a = 1;
var c = "Max";
if (a === 1) {
    if (c === "Max") {
        alert("Done");
    }
}

// Q3:
if (a === 1 && c === "Max") {
    alert("uff ohh");
}

// Q4:
var num1 = 10;
var num2 = 10;
if (num1 === num2) {
    if (num1 <= num2) {
        alert("Both conditions are true");
    }
}

// Chapter 15

// Q1:
var arr = [];
alert("Q1:" + arr)

// Q2:
var arr1 = ["Hello"];
alert("Q2:" + arr1)
// Q3:
var alphabet = ["h", "i", "j", "k"];
alert(alphabet[2]);

// Q4:
var alphabet2 = ["h", "i", "j", "k", "l", "m", "n", "o"];
alert(alphabet2.length);

// Q5:
var arr2 = ["First"];
arr2[1] = "Second";
alert(arr2[1]);

// Chapter 16 

// Q1:
var arr3 = ["One"];
arr3.push("Two");
alert("Q1: " + arr3[arr3.length - 1]);

// Q2:
var Alphabet = ["h", "i", "j", "k"];
Alphabet.pop();
alert("Q2: " + Alphabet);

// Q3:
var Alphabet2 = ["h", "i", "j", "k"];
Alphabet2.push(5);
alert("Q3: " + Alphabet2);

// Q3(1):
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.shift();
alert("Q3(1): " + sizes);

// Q3(2):
var sizes2 = ["S", "M", "XL", "XXL", "XXXL"];
sizes2.unshift(1, 2, 3);
alert("Q3(2): " + sizes2);

// Q3(3):
var arr4 = ["First"];
arr4.unshift("NewFirst");
alert("Q3(3): " + arr4[0]);

// Q4:
var sizes3 = ["S", "M", "XL", "XXL", "XXXL"];
sizes3.splice(2, 0, "L");
alert("Q4:" + sizes3);

// Q5:
var sizes4 = ["S", "M", "XL", "XXL", "XXXL"];
var regSizes = sizes4.slice(0, 3);
alert("Q5: " + regSizes);

// Q6:
var pets = ["dog", "cat", "ox", "duck", "frog"];
pets.splice(1, 3, "lion", "tiger");
alert("Q6: " + pets);

// Q7:
var pets2 = ["dog", "cat", "ox", "duck", "frog"];
pets2.splice(1, 2);
alert("Q7: " + pets2);

// Q8:
var pets3 = ["dog", "cat", "ox", "duck", "frog", "flea"];
var newPets = pets3.slice(3, 5);
alert("Q8: " + newPets);

// Chapter#6 to 9
// Q1: 
var a = 10;

document.write("<h2>Question 1</h2>");
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("--------------------------------<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");

// Q2: 
document.write("<hr><h2>Question 2</h2>");
var x = 2, y = 1;

var stage1 = --x;
var stage2 = stage1 - --y;
var stage3 = stage2 + ++y;
var stage4 = stage3 + y--;

document.write("a is 2, b is 1<br>");
document.write("The result of --a - --b + ++b + b-- is: " + stage4 + "<br>");

// Q3:
document.write("<hr><h2>Question 3</h2>");
var userName = prompt("Enter your name");
if (userName) {
    document.write("Hello " + userName + "! Welcome to the site.<br>");
}

// Q5: 
document.write("<hr><h2>Question 5</h2>");
var num = prompt("Enter a number for the table", 5);

if (num === "" || num === null) {
    num = 5;
}

document.write("Multiplication Table of " + num + "<br><br>");
for (var i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

// Q6:
// a) 
document.write("<hr><h2>Question 6</h2>");
var sub1 = prompt("Enter first subject name");
var sub2 = prompt("Enter second subject name");
var sub3 = prompt("Enter third subject name");


// b) 
var totalMarksPerSubject = 100;
document.write(totalMarksPerSubject)


// c) 

var marks1 = +prompt("Enter obtained marks for " + sub1);


// d)

var marks2 = +prompt("Enter obtained marks for " + sub2);
var marks3 = +prompt("Enter obtained marks for " + sub3);


// e) 

var totalMarks = totalMarksPerSubject * 3;
var totalObtained = marks1 + marks2 + marks3;
var percentage = (totalObtained / totalMarks) * 100;

document.write("<table border='1'>");

document.write("<tr>");
document.write("<th>Subject</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Percentage</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + sub1 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks1 + "</td>");
document.write("<td>" + (marks1 / 100 * 100) + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + sub2 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks2 + "</td>");
document.write("<td>" + (marks2 / 100 * 100) + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + sub3 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks3 + "</td>");
document.write("<td>" + (marks3 / 100 * 100) + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th></th>");
document.write("<th>" + totalMarks + "</th>");
document.write("<th>" + totalObtained + "</th>");
document.write("<th>" + percentage.toFixed(0) + "%</th>");
document.write("</tr>");

document.write("</table>");

// Chapter#9 to 11
// Q1:
document.write("<hr><h2>Question 1</h2>");
var city = prompt("Enter city name");

if (city === "Karachi") {
    document.write("Welcome to city of lights");
}

// Q2:
document.write("<hr><h2>Question 2</h2>");
var gender = prompt("Enter gender");

if (gender === "male") {
    document.write("Good Morning Sir");
} else if (gender === "female") {
    document.write("Good Morning Ma’am");
}

// Q3:
document.write("<hr><h2>Question 3</h2>");
var color = prompt("Enter signal color");

if (color === "red") {
    document.write("Must Stop");
} else if (color === "yellow") {
    document.write("Ready to move");
} else if (color === "green") {
    document.write("Move now");
}

// Q4:
document.write("<hr><h2>Question 4</h2>");
var fuel = +prompt("Enter remaining fuel");

if (fuel < 0.25) {
    document.write("Please refill the fuel in your car");
}

// Q5:
document.write("<hr><h2>Question 5</h2>");
// a
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

// b
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// c
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// e
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

// f
if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Q6:
document.write("<hr><h2>Question 6</h2>");
var total = 300;
var obtained = +prompt("Enter obtained marks");

var percentage = (obtained / total) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("Marks Sheet<br><br>");
document.write("Total marks : " + total + "<br>");
document.write("Marks obtained : " + obtained + "<br>");
document.write("Percentage : " + percentage.toFixed(0) + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);

// Q7:
document.write("<hr><h2>Question 7</h2>");
var secretNumber = 7;

var userGuess = +prompt("Guess the secret number (1 to 10):");

if (userGuess === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) {
    alert("Close enough to the correct answer");
}
else {
    alert("Try again!");
}

// Q8:
document.write("<hr><h2>Question 8</h2>");
var number = +prompt("Enter a number:");

if (number % 3 === 0) {
    alert("The number is divisible by 3");
}

// Q9:
document.write("<hr><h2>Question 9</h2>");
var num = +prompt("Enter a number:");

if (num % 2 === 0) {
    document.write("The number is Even");
}
else {
    document.write("The number is Odd");
}

// Q10:
document.write("<hr><h2>Question 10</h2>");
var T = +prompt("Enter temperature:");

if (T > 40) {
    document.write("It is too hot outside.");
}
else if (T > 30) {
    document.write("The Weather today is Normal.");
}
else if (T > 20) {
    document.write("Today's Weather is cool.");
}
else if (T > 10) {
    document.write("OMG! Today's weather is so Cool.");
}
else {
    document.write("It's very cold.");
}

// Q11:
document.write("<hr><h2>Question 11</h2>");
var firstNumber = +prompt("Enter first number:");
var secondNumber = +prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /, %):");

if (operation === "+") {
    alert("Result: " + (firstNumber + secondNumber));
}
else if (operation === "-") {
    alert("Result: " + (firstNumber - secondNumber));
}
else if (operation === "*") {
    alert("Result: " + (firstNumber * secondNumber));
}
else if (operation === "/") {
    alert("Result: " + (firstNumber / secondNumber));
}
else if (operation === "%") {
    alert("Result: " + (firstNumber % secondNumber));
}
else {
    alert("Invalid operation");
}

// Chapter#12 to 13
// Q1:
document.write("<hr><h2>Question 1</h2>");
var input = prompt("Enter a single character:");

var ascii = input.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    document.write("It is a number.");
}
else if (ascii >= 65 && ascii <= 90) {
    document.write("It is an uppercase letter.");
}
else if (ascii >= 97 && ascii <= 122) {
    document.write("It is a lowercase letter.");
}
else {
    document.write("It is not a number or alphabet.");
}

// Q2:
document.write("<hr><h2>Question 2</h2>");
var num1 = parseInt(prompt("Enter first number:"));
var num2 = parseInt(prompt("Enter second number:"));

if (num1 === num2) {
    document.write("Both numbers are equal.");
}

else if (num1 > num2) {
    document.write("Larger number is: " + num1);
}
else {
    document.write("Larger number is: " + num2);
}

// Q3:
document.write("<hr><h2>Question 3</h2>");
var number = parseInt(prompt("Enter a number:"));

if (number > 0) {
    alert("The number is Positive.");
}
else if (number < 0) {
    alert("The number is Negative.");
}
else {
    alert("The number is Zero.");
}

// Q4:
document.write("<hr><h2>Question 4</h2>");
var ch = prompt("Enter a single character:");

ch = ch.toLowerCase();

if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
    document.write("true");
}
else {
    document.write("false");
}

// Q5:
document.write("<hr><h2>Question 5</h2>");
var correctPassword = "12345";

var userPassword = prompt("Enter your password:");
if (!userPassword) {
    alert("Please enter your password");
}

else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password.");
}
else {
    alert("Incorrect password");
}

// Q6:
document.write("<hr><h2>Question 6</h2>");
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}
alert(greeting);

// Q7:
document.write("<hr><h2>Question 7</h2>");
var time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
}
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
}
else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
}
else {
    alert("Invalid Time!");
}
// --- Chapter#14 to 16 ---

// Q1: 
document.write("<hr><h2>Question 1</h2>");
var studentNames1 = ["Ali"];
document.writeln("Student Name: " + studentNames1 + "<br>");

// Q2: 
document.write("<hr><h2>Question 2</h2>");
var studentNames2 = new Array("Muhammad", "Jahangir");
document.writeln("Student Names: " + studentNames2 + "<br>");

// Q3:
document.write("<hr><h2>Question 3</h2>");
var stringsArray = ["Apple", "Mango", "Banana"];
document.writeln("stringsArray: " + stringsArray + "<br>");

// Q4:
document.write("<hr><h2>Question 4</h2>");
var numbersArray = [10, 20, 30, 40];
document.writeln("numbersArray: " + numbersArray + "<br>");

// Q5:
document.write("<hr><h2>Question 5</h2>");
var booleanArray = [true, false, true];
document.writeln("booleanArray: " + booleanArray + "<br>");

// Q6:
document.write("<hr><h2>Question 6</h2>");
var mixedArray = ["Zain", 25, true, null];
document.writeln("mixedArray: " + mixedArray + "<br>");

// Q7:
document.write("<hr><h2>Question 7</h2>");
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.writeln("<h3>Qualifications:</h3>");
for (var i = 0; i < qualifications.length; i++) {
    document.writeln((i + 1) + ") " + qualifications[i] + "<br>");
}

// Q8: 
document.write("<hr><h2>Question 8</h2>");
var studentsList = ["Michael", "John", "Tony"];
var scoresList = [320, 230, 480];
var totalMarks = 500;

for (var i = 0; i < studentsList.length; i++) {
    var perc = (scoresList[i] / totalMarks) * 100;
    document.writeln("Score of " + studentsList[i] + " is " + scoresList[i] + ". Percentage: " + perc + "%<br>");
}

// Q9: 
document.write("<hr><h2>Question 9</h2>");
var colorList = ["Red", "Green", "Blue"];
document.writeln("Original Colors: " + colorList + "<br>");

var colorStart = prompt("Enter color to add at the beginning:");
colorList.unshift(colorStart);
document.writeln("Updated (Start): " + colorList + "<br>");

var colorEnd = prompt("Enter color to add at the end:");
colorList.push(colorEnd);
document.writeln("Updated (End): " + colorList + "<br>");

// Q10: 
document.write("<hr><h2>Question 10</h2>");
var scoreArr = [320, 230, 480, 120];
document.writeln("Scores of Students: " + scoreArr + "<br>");
scoreArr.sort(function (a, b) { return a - b });
document.writeln("Ordered Scores: " + scoreArr + "<br>");

// Q11: 
document.write("<hr><h2>Question 11</h2>");
var cityList = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCityList = cityList.slice(2, 4);
document.writeln("Cities list: " + cityList + "<br>");
document.writeln("Selected cities: " + selectedCityList + "<br>");

// Q12:
document.write("<hr><h2>Question 12</h2>");
var catArr = ["This", "is", "my", "cat"];
document.writeln("Array: " + catArr + "<br>");
var Cat = catArr.join(" ");
document.writeln("String: " + Cat + "<br>");

// Q13:
document.write("<hr><h2>Question 13</h2>");
var device = ["keyboard", "mouse", "printer", "monitor"];
document.writeln("Devices: " + device + "<br>");
while (device.length > 0) {
    document.writeln("Out: " + device.shift() + "<br>");
}

// Q14: 
document.write("<hr><h2>Question 14</h2>");
var gadgets = ["keyboard", "mouse", "printer", "monitor"];
document.writeln("Devices: " + gadgets + "<br>");
while (gadgets.length > 0) {
    document.writeln("Out: " + gadgets.pop() + "<br>");
}

// Q15: 
document.write("<hr><h2>Question 15</h2>");
var phoneBrands = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (var i = 0; i < phoneBrands.length; i++) {
    document.write("<option>" + phoneBrands[i] + "</option>");
}
document.write("</select><br>");


// Chapter#17 to 20 

// Q1 & Q2: 
document.write("<hr><h2>Question 1 & 2 </h2>");
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
for (var i = 0; i < matrix.length; i++) {
    document.writeln(matrix[i].join(" ") + "<br>");
}

// Q3: 
document.write("<hr><h2>Question 3</h2>");
for (var i = 1; i <= 10; i++) {
    document.writeln(i + "<br>");
}

// Q4: 
document.write("<hr><h2>Question 4</h2>");
var tNum = prompt("Enter a number for table:");
var tLen = prompt("Enter length of table:");
document.writeln("Table of " + tNum + " (Length: " + tLen + ")<br>");
for (var i = 1; i <= tLen; i++) {
    document.writeln(tNum + " x " + i + " = " + (tNum * i) + "<br>");
}

// Q5:
document.write("<hr><h2>Question 5</h2>");
var fruitList = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruitList.length; i++) {
    document.writeln("Element at index " + i + " is " + fruitList[i] + "<br>");
}

// Q6: 
document.write("<hr><h2>Question 6</h2>");
document.writeln("<b>Counting:</b> ");
for (var i = 1; i <= 15; i++) document.write(i + ", ");
document.write("<br><b>Reverse:</b> ");
for (var i = 10; i >= 1; i--) document.write(i + ", ");
document.writeln("<br><b>Even:</b> ");
for (var i = 0; i <= 20; i += 2) document.writeln(i + (i < 20 ? ", " : ""));
document.writeln("<br><b>Odd:</b> ");
for (var i = 1; i <= 19; i += 2) document.writeln(i + (i < 19 ? ", " : ""));
document.writeln("<br><b>Series:</b> ");
for (var i = 2; i <= 20; i += 2) document.writeln(i + "k" + (i < 20 ? ", " : ""));

// Q7:
document.write("<hr><h2>Question 7</h2>");
var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Welcome to ABC Bakery. What do you want?").toLowerCase();
var Index = bakeryItems.indexOf(search);

if (Index !== -1) {
    document.writeln(search + " is available at index " + Index + "<br>");
} else {
    document.writeln("Sorry, " + search + " is not available.<br>");
}

// Q8 & Q9: 
document.write("<hr><h2>Question 8 & 9</h2>");
var nums = [24, 53, 78, 91, 12];
document.writeln("Array items: " + nums + "<br>");
document.writeln("Largest: " + Math.max(...nums) + "<br>");
document.writeln("Smallest: " + Math.min(...nums) + "<br>");

// Q10: 
document.write("<hr><h2>Question 10</h2>");
for (var i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}