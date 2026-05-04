// =========================chapter 31-34=====================
// =========================question 1========================

// var date = new Date()
// console.log(date);

// =========================question 2========================

// var date = new Date()

// var monthName = ["January", "February", "March", "April", "May", "June",
//   "July", "August", "September", "October", "November", "December"];

// var monthGet = monthName[date.getMonth()]

// alert("Current Month: " + monthGet);

// =========================question 3========================

// var date = new Date()

// var daysName = ["Sun","Mon", "Tue","Wed", "Thur","Fri", "Sat"];

// var dayGet = daysName[date.getDay()];

// alert("Today is " + dayGet);

// =========================question 4========================

// var date = new Date()

// var daysName =date.getDay()

// if(daysName === 0|| daysName === 6){
//     console.log("It's Fun Day");
// }else{
//     console.log("It's a working days");
// }

// =========================question 5========================

// var today = new Date();

// var currentDate = today.getDate();

// if (currentDate <= 15) {
//     console.log("First fifteen days of the month");
// } else {
//     console.log("Last days of the month");
// }

// =========================question 6========================


// var dateObj = new Date();

// var millsecond = dateObj.getTime();

// var minutes = millsecond / (1000 * 60);

// console.log("Current Date: " + dateObj);
// console.log("Elapsed milliseconds since January 1, 1970: " + millsecond);
// console.log("Elapsed minutes since January 1, 1970: " + minutes);

// =========================question 7========================

// var date = new Date();

// var currentHours = date.getHours();

// if(currentHours < 12){
//     console.log("It's AM");
// }else{
//     console.log("It's PM");
// }


// =========================question 8========================

// var laterDate = new Date(2020,11,31);
// console.log("Later Date " + laterDate);

// =========================question 9========================

// var ramadanDate = new Date("June 18, 2015");

// var todayDate = new Date();

// var diffTime = todayDate - ramadanDate;

// var diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

// console.log(diffDays + " days have passed since 1st Ramadan, 2015");

// =========================question 10========================

// var referenceDate = new Date("Dec 05, 2015 22:50:16");

// var beginningOf2015 = new Date("Jan 01, 2015");

// var diffInMs = referenceDate - beginningOf2015;

// var diffInSeconds = Math.floor(diffInMs / 1000);

// console.log("On reference date " + referenceDate + ", ");
// console.log(diffInSeconds + " seconds had passed since beginning of 2015");

// =========================question 11========================

// var currentDate = new Date();

// console.log("current date: " + currentDate );

// currentDate.setHours(currentDate.getHours() - 1);

// console.log("1 hour ago, it was " + currentDate);

// =========================question 12========================


// var currentDate = new Date();

// alert("current date: " + currentDate);

// currentDate.setFullYear(currentDate.getFullYear() - 100);

// alert("100 years back, it was " + currentDate);


// =========================question 13========================

// var age = +prompt("Please Enter your age");

// var currentYear = new Date().getFullYear();

// var birthYear = currentYear - age
// console.log("Your age is " + age);
// console.log("Your birth year is " + birthYear);


// =========================question 14========================
// var customerName = "ABC Customer";
// var currentMonth = "May";
// var numberOfUnits = 410;
// var chargesPerUnit = 16;
// var lateSurcharge = 350;

// var netAmount = numberOfUnits * chargesPerUnit;

// var grossAmount = netAmount + lateSurcharge;

// document.write("<h1>K-Electric Bill</h1>");
// document.write("Customer Name: <b>" + customerName + "</b><br>");
// document.write("Month: <b>" + currentMonth + "</b><br>");
// document.write("Number of units: <b>" + numberOfUnits + "</b><br>");
// document.write("Charges per unit: <b>" + chargesPerUnit.toFixed(2) + "</b><br><br>");

// document.write("Net Amount Payable (within Due Date): <b>" + netAmount.toFixed(2) + "</b><br>");
// document.write("Late Payment Surcharge: <b>" + lateSurcharge.toFixed(2) + "</b><br>");
// document.write("Gross Amount Payable (after Due Date): <b>" + grossAmount.toFixed(2) + "</b><br>");