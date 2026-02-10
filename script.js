// let x = 5500;
// let condition1 = x >= 5 && x < 10;
// let condition2 = x >= 10 && x < 100;
// let condition3 = x >= 100 && x < 1000;
// if (condition1) {
//   console.log("Skaicius daugiau uz penkis:");
// } else if (condition2) {
//   console.log("Skaicius daugiau uz desims:");
// } else if (condition3) {
//   console.log("Skaicius daugiau uz simta:");
// } else {
//   console.log("Skaicius daugiau uz tukstanti:");
// }

// let x = 5500;

// let expression1 = x >= 5 && x < 10;
// let expression2 = x >= 10 && x < 100;
// let expression3 = x >= 100 && x < 1000;

// switch (true) {
//   case expression1:
//     console.log("Skaičius daugiau už 5");
//     break;

//   case expression2:
//     console.log("Skaičius daugiau už 10");
//     break;

//   case expression3:
//     console.log("Skaičius daugiau už 100");
//     break;

//   default:
//     console.log("Skaičius daugiau už tūkstantį");
// }

// switch (new Date().getDay()) {
//   case 0:
//     day = "Sunday";
//     break;
//   case 1:
//     day = "Monday";
//     break;
//   case 2:
//     day = "Tuesday";
//     break;
//   case 3:
//     day = "Wednesday";
//     break;
//   case 4:
//     day = "Thursday";
//     break;
//   case 5:
//     day = "Friday";
//     break;
//   case 6:
//     day = "Saturday";
// }
// console.log(day);

// // MOKYMAS
// x = 10;
// y = 5;
// z = 5;
// if (x < 10 && y > 1 && z > 4) {
//   console.log("salyga tenkinama");
// } else console.log("salyga nepraejo");
console.log("***********************************");
console.log("Pirma uzduotis");
const numb1 = 123,
  numb2 = 495;
numb3 = 429;
let mining = true;
// let mining = Math.max(numb1, numb2, numb3);

if (numb1 > numb2 && numb1 > numb3) {
  console.log("Pirmas skaiciius disdesnis uz antra ir tercia");
} else if (numb2 > numb3 && numb2 > numb1) {
  console.log("Antras skaicius disdesnis uz pirma ir tercia");
} else if (numb3 > numb1 && numb3 > numb2) {
  console.log("Trecias skaicius disdesnis uz pirma ir antra");
} else console.log("Visi skaiciai lygus");
console.log("***********************************");
console.log("Antra uzduotis");
const numb4 = 123,
  numb5 = 495,
  numb6 = 429;
if (numb4 < numb5 && numb4 < numb6) {
  console.log("Pirmas skaiciius mazesnis uz antra ir tercia");
} else if (numb5 < numb4 && numb5 < numb6) {
  console.log("Antras skaicius mazesnis uz pirma ir tercia");
} else if (numb6 < numb4 && numb6 < numb5) {
  console.log("Trecias skaicius mazesnis uz pirma ir antra");
} else console.log("Visi skaiciai lygus");

console.log("***********************************");
console.log("Trecia uzduotis");
const result1 = 8,
  result2 = 9,
  result3 = 10;
const avr = (result1 + result2 + result3) / 3;
if (avr >= 8 || avr <= 10) {
  console.log("Gautas vidurkis: [8 - 10]");
} else if (avr >= 5 || avr <= 8) {
  console.log("Gautas vidurkis: [5 - 8]");
} else if (avr < 5) {
  console.log("Gautas vidurkis: < 5");
}
console.log("***********************************");
console.log("Ketvirta uzduotis");
const numb7 = 627,
  numb8 = 432;
if (numb7 > numb8 || numb7 === 0) {
  console.log("Pirmas skaicius didesnis uz antaji arba lygus nuliui");
}
if (numb8 > numb7 || numb8 === 5) {
  console.log("Antras skaicius didesnis uz pirmaji arba lygus penkiems");
}
if (numb7 > numb8 && numb7 === 20) {
  console.log("Pirmas skaicius didesnis uz antraji ir lygus dvidesim");
}
if (numb8 > numb7 && numb8 < 100) {
  console.log("Antras skaicius didesnis uz pirmaji ir mnazesnis uz  simta");
} else {
  console.log("Nei viena salyga netinka");
}

console.log("***********************************");
console.log("Ketvirta uzduotis");
const numb9 = 589,
  numb10 = 95,
  numb11 = 10;
if (numb9 == numb10 && numb9 + numb10 > 50) {
  console.log(
    "Pirmas ir antras skaiciai lygus ir ju suma didesne uz penkiasdesimt"
  );
} else if (numb10 == numb11 && numb10 + numb11 > 50) {
  console.log(
    "Antras ir trecias skaiciai lygus ir ju suma didesne uz penkiasdesimt"
  );
} else if (numb9 == numb11 && numb9 + numb11 > 50) {
  console.log(
    "Pirmas ir trecias skaiciai lygus ir ju suma didesne uz penkiasdesimt"
  );
} else console.log("patikrinimo salygos neatitinka kriteriju");

console.log("***********************************");
console.log("Penkta uzduotis");
const numb12 = 10,
  numb13 = 52,
  numb14 = 150,
  numb15 = 68;
if (
  ((numb12,
  numb13,
  numb14 <= 100 || numb13,
  numb14,
  numb15 <= 100 || numb12,
  numb14,
  numb15 <= 100) && numb12,
  numb13,
  numb14,
  numb15 >= 10)
) {
  console.log("Trys skaiciai patenka i salyga maziau 100");
} else "Nei vienas is truju skaiciu nepatenka i simtuka";

console.log("***********************************");
console.log("Sesta uzduotis");
let age = 25,
  bilietasYra = true,
  zymeVip = true;
if ((age >= 18 && bilietasYra) || zymeVip) {
  console.log("Zmogus gali ieiti nes pilnametis turi bileta ir arba turi VIP");
} else {
  console.log("Zmogaus neleisti nepilnametis arba neturi bilieto ir VIP-o");
}

console.log("***********************************");
console.log("Sesta uzduotis");
let numb16 = 72,
  numb17 = 49;
if (numb16 > numb17 && numb16 % numb17 === 0) {
  console.log("Pirmas skaicius didesnis uz antraji ir dalijasi is jo");
} else if (numb17 > numb16 && numb17 % 2 === 0) {
  console.log(
    "Antras skaicius didesnis uz pirmaji ir dalijasi is dvieju yra porinis (lyginis)"
  );
} else {
  console.log("Salygos netenkinamos");
}
console.log("***********************************");
console.log("Septinta uzduotis");
let temp = 25,
  humidt = 75,
  wind = 15;
if (temp >= 15 || (temp <= 30 && humid < 80 && wind < 10)) {
  console.log("Renginys gali vykti");
} else "Renginys vykti negali";

console.log("***********************************");
console.log("Septinta uzduotis");
let cost = 450,
  discount = 0.2,
  loyalPoint = 30,
  buyingIs = true,
  priceDiscount = cost * discount,
  priceLoyal = cost - loyalPoint;

if (priceDiscount < 20 || priceLoyal > 0) {
  console.log("Pirkimas galimas");
} else {
  console.log("Pirkimas negalimas");
}

console.log("***********************************");
console.log("Astunta  uzduotis");
const resulta1 = 7,
  resulta2 = 8.5,
  resulta3 = 9,
  testOk = resulta1 + resulta2 + resulta3 / 3;
if ((testOk >= 6 && result1, result2, result3 >= 5)) {
  console.log("Mokinys islaike egzaminus");
} else "Mokinys neislaike egzaminu";

console.log("***********************************");
console.log("Devinta  uzduotis");
const numb18 = 56,
  numb19 = 71,
  numb20 = 45;
if (numb18 > numb19 && numb19 > numb20) {
  console.log("Didejanti seka");
} else if (numb18 < numb19 && numb19 < numb20) {
  console.log("Mazejanti seka");
} else if (numb18 === numb19 || numb19 === numb20 || numb18 === numb20) {
  console.log("Yra du vienodi skaiciai");
} else console.log("Nei viena salyga netenkinama");
console.log("***********************************");
console.log("Desimta uzduotis");
const numb21 = 48,
  numb22 = 65,
  numb23 = 83,
  numb24 = 120;
if (
  (numb21, numb22, numb23, numb24 >= 0 && numb21, numb22, numb23, numb24 > 100)
) {
  console.log(
    "Visi skaiciai teigemi ir bent vienas skaicius didesnis uz simta"
  );
} else console.log("Yra neigiamu skaiciu arba visi skaiciai mazesni uz simta");

console.log("***********************************");
console.log("Vienuolikta uzduotis");
const rolAdmin = "mod",
  rolModerator = "mod",
  rolUser = "user",
  isSystem = false,
  notSystem = true;
permission = false;
if (rolAdmin === "admin" || isSystem || permission) {
  console.log(
    "Jus esate sistemoje administratoriaus teisemis arba turite specialu leidima prisijungimui."
  );
} else console.log("Jus esate vartotojo arba moderatoriaus aplinkoje.");
