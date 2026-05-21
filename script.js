// CHAPTER 20 TO 25
// TASK 1
document.write("<h1>TASK 1</h1>");

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName + " " + lastName;

document.write("Hello " + fullName + " Welcome!");

// TASK 2
document.write("<h1>TASK 2</h1>");
var phoneModel = prompt("Enter your favorite mobile phone model:");

var length = phoneModel.length;

document.write("My favorite phone is: " + phoneModel + "<br>");
document.write("Length of string: " + length);

// TASK 3
document.write("<h1>TASK 3</h1>");
var str = prompt("Enter any word:");
var index = str.indexOf("n");

document.write("String: " + str + "<br>");
document.write("Index of 'n': " + index);

// TASK 4
document.write("<h1>TASK 4</h1>");
var str = prompt("Enter any string (e.g. Hello World):");

var lastIndex = str.lastIndexOf("l");

document.write("String: " + str + "<br>");
document.write("Last index of 'l': " + lastIndex);

// TASK 5
document.write("<h1>TASK 5</h1>");
var word = "Pakistani";
var character = word.charAt(3);

document.write("String: " + word + "<br>");
document.write("Character at index 3: " + character);

// TASK 6
document.write("<h1>TASK 6</h1>");

var firstName = "Muhammad";
var lastName = "Anas";

// Using concat() method
var fullName = firstName.concat(" ", lastName);

document.write("Full Name: " + fullName);

// TASK 7
document.write("<h1>TASK 7</h1>");

var city = prompt("Enter city name:");

var replaceCity = city.replace("Hyderabad", "Islamabad");

document.write("City: " + city + "<br>");
document.write("After replacement: " + replaceCity);

// TASK 8
document.write("<h1>TASK 8</h1>");

var message = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = message.replaceAll("and", "&");

document.write("Before: " + message + "<br><br>");
document.write("After: " + newMessage);

// TASK 9
document.write("<h1>TASK 9</h1>");
var value = "472";

document.write("Value: " + value + "<br>");
document.write("Type: " + typeof value + "<br>");

var numValue = Number(value);

document.write("Value: " + numValue + "<br>");
document.write("Type: " + typeof numValue + "<br>");

// TASK 10
document.write("<h1>TASK 10</h1>");
var userInput = prompt("Enter something:");

document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase());

// TASK 11
document.write("<h1>TASK 11</h1>");
var userInput = prompt("Enter something:");

var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

document.write("User input: " + userInput + "<br>");
document.write("Title case: " + titleCase);

// TASK 12
document.write("<h1>TASK 12</h1>");
var num = 35.36;

document.write("Number: " + num + "<br>");

var result = num.toString().replace(".", "");

document.write("Result: " + result);

// TASK 13
document.write("<h1>TASK 13</h1>");
var username;

while (true) {

    username = prompt("Enter your username:");

    var invalid = false;

    for (var i = 0; i < username.length; i++) {

        var code = username.charCodeAt(i);

        // ! = 33
        // , = 44
        // . = 46
        // @ = 64

        if (code === 33 || code === 44 || code === 46 || code === 64) {

            invalid = true;
            alert("Please enter a valid username");
            break;
        }
    }

    if (!invalid) {
        break;
    }
}

document.write("Username: " + username);

// TASK 14
document.write("<h1>TASK 14</h1>");
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

userInput = userInput.toLowerCase();

var found = false;

for (var i = 0; i < A.length; i++) {

    if (A[i].toLowerCase() === userInput) {

        found = true;

        document.write(userInput + " is <b>available</b> at index " + i + " in our bakery");

        break;
    }
}

if (!found) {

    document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery");
}

// TASK 15
document.write("<h1>TASK 15</h1>");
while (true) {

    var password = prompt("Enter your password:");

    var hasAlphabet = false;
    var hasNumber = false;
    var valid = true;

    // Condition 1:
    if (password.length < 6) {

        alert("Password must be at least 6 characters long");
        valid = false;
    }

    // Condition 2:
    var firstCode = password.charCodeAt(0);

    if (firstCode >= 48 && firstCode <= 57) {

        alert("Password can not begin with a number");
        valid = false;
    }

    for (var i = 0; i < password.length; i++) {

        var code = password.charCodeAt(i);

        // A-Z = 65-90
        // a-z = 97-122
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {

            hasAlphabet = true;
        }

        if (code >= 48 && code <= 57) {

            hasNumber = true;
        }
    }

    // Condition 3: 
    if (!hasAlphabet || !hasNumber) {

        alert("Password must contain alphabets and numbers");
        valid = false;
    }

    if (valid) {

        document.write("Entered Password: " + password + "<br>");
        document.write("Valid Password");
        break;
    }
    else {

        alert("Please enter a valid password");
    }
}

// TASK 16
document.write("<h1>TASK 16</h1>");
var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}

// TASK 17
document.write("<h1>TASK 17</h1>");
var userInput = prompt("Enter a word");

var lastChar = userInput.charAt(userInput.length - 1);

document.write("User input: " + userInput + "<br>");
document.write("Last character of input: " + lastChar);

// TASK 18
document.write("<h1>TASK 18</h1>");
var text = "The quick brown fox jumps over the lazy dog";

text = text.toLowerCase();

var count = 0;

var arr = text.split(" ");

for (var i = 0; i < arr.length; i++) {

    if (arr[i] === "the") {

        count++;
    }
}

document.write("Text: The quick brown fox jumps over the lazy dog <br>");
document.write("There are " + count + " occurrence(s) of word 'the'");