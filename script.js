// 1. 1-დან 15-მდე რიცხვების დაბეჭდვა და თუ რიცხვი 5-ზე მეტია, დაბეჭდვა "დიდია 5-ზე":

let numbers = [];
let table4 = [];

for (let i = 1; i < 16; i++) {
  numbers.push(i);
}

let compareTo5 = function (table) {
  for (let i = 0; i < table.length; i++) {
    let num = table[i];
    if (num > 5) {
      table4.push(num + " მეტია 5-ზე");
    }
  }

  return table4;
};

console.log(compareTo5(numbers));

// 2. მასივიდან [3, 6, 9, 12, 15] მხოლოდ ლუწი რიცხვების გამოტანა:

let numbers1 = [3, 6, 9, 12, 15];
let table3 = [];

let getEvenNumbers = function (table) {
  for (let i = 0; i < table.length; i++) {
    let num = table[i];
    if (num % 2 === 0) {
      table3.push(num);
    }
  }

  return table3;
};

console.log(getEvenNumbers(numbers1));

// 3. სტრიქონის თითოეული ასოს დაბეჭდვა და თუ ასო 'a'-ია, დამატებითი ტექსტის დაბეჭდვა:

let word2 = "salami da rame";

for (let i = 0; i < word2.length; i++) {
  let letter = word2[i];
  if (letter !== "a") {
    console.log(letter);
  } else {
    console.log("napovnia a");
  }
}

// 4. მასივიდან ["red", "green", "blue", "yellow"] მხოლოდ გრძელი სიტყვების (5 ასოზე მეტი) გამოტანა:

let words = ["red", "green", "blue", "yellow"];
let table5 = [];
let getWordsLongerThan5 = function (table) {
  for (let i = 0; i < table.length; i++) {
    let wrd = table[i];
    if (wrd.length > 5) {
      table5.push(wrd + " აქვს 5-ზე მეტი ასო");
    }
  }

  return table5;
};

console.log(getWordsLongerThan5(words));

// 5. 1-დან 50-მდე რიცხვების გამოტანა, რომლებიც 7-ზე იყოფა და დაბეჭდვა "გაყოფადია 7-ზე":

let numbers2 = [];

for (let i = 1; i < 51; i++) {
  numbers2.push(i);
}

let tableDivisibleBy7 = [];

let divisibleBy7 = function (table) {
  for (let i = 0; i < table.length; i++) {
    let num = table[i];

    if (num % 7 === 0) {
      tableDivisibleBy7.push(num);
    }
  }

  return tableDivisibleBy7;
};

console.log(divisibleBy7(numbers2));

// 6. მასივის [4, 8, 12, 16, 20] თითოეული ელემენტის გამრავლება 2-ზე და შედეგის დაბეჭდვა:

let numbersToMultiply = [4, 8, 12, 16, 20];

let multiplyByTwo = function (table) {
  let multiplied = [];
  for (let i = 0; i < table.length; i++) {
    let num = table[i];

    multiplied.push(num + " * 2 = " + num * 2);
  }

  return multiplied;
};

console.log(multiplyByTwo(numbersToMultiply));

// 7. სტრიქონის 'javascript' თითოეული ასოს დაბეჭდვა და თუ ასო 'j'-ია, შეწყვეტა: (for loop-ს შეუძლია სტრინგსაც გადაუაროს let word = 'javascript';
// for (let i = 0; i < word.length; i++))

let word = "javascript";
for (let i = 0; i < word.length; i++) {
  let letter = word[i];

  if (letter !== "j") {
    console.log(letter);
  }
}

// 8. მასივიდან [5, 10, 15, 20, 25] მხოლოდ იმ რიცხვების დაბეჭდვა, რომლებიც 5-ზე იყოფა:
let divisibleby5 = [5, 10, 15, 20, 25];

let divisibleBy5 = function (table) {
  let tableDivisibleBy5 = [];
  for (let i = 0; i < table.length; i++) {
    let num = table[i];

    if (num % 5 === 0) {
      tableDivisibleBy5.push(num);
    }
  }

  return tableDivisibleBy5;
};

console.log(divisibleBy5(divisibleby5));

// 9. სტრიქონში 'hello world' თითოეული ასოს დაბეჭდვა, გამოტოვებით ასო 'o':

let word1 = "hello world";
for (let i = 0; i < word1.length; i++) {
  let letter = word1[i];

  if (letter !== "o") {
    console.log(letter);
  }
}

// 10. მასივიდან [1, 2, 3, 4, 5, 6] მხოლოდ ლუწი რიცხვების ჯამის გამოთვლა:

let numbers3 = [1, 2, 3, 4, 5, 6];

let addEvenNums = function (table) {
  let total = 0;
  for (let i = 0; i < table.length; i++) {
    let num = table[i];
    if (num % 2 === 0) {
      total = total + num;
    }
  }

  return total;
};

console.log(addEvenNums(numbers3));

// 11. რიცხვის 10 გამრავლების ტაბულის დაბეჭდვა: (
// 10 x 1 = 10
// 10 x 2 = 20
// 10 x 3 = 30
// 10 x 4 = 40
// 10 x 5 = 50
// 10 x 6 = 60
// 10 x 7 = 70
// 10 x 8 = 80
// 10 x 9 = 90
// 10 x 10 = 100
// )
let table = [];

for (let i = 1; i < 11; i++) {
  let num = [i];

  table.push("10 * " + num + " = " + 10 * num);
}

console.log(table);

// 12. მასივიდან [2, 7, 4, 9, 5] თითოეული ელემენტის გამოთვლა და თუ რიცხვი 4-ზე მეტია, მისი გამრავლება 3-ზე:

let table2 = [2, 7, 4, 9, 5];
let newTable = [];
for (let i = 1; i < table2.length; i++) {
  let num = table2[i];

  if (num > 4) {
    newTable.push(num * 3);
  }
}

console.log(newTable);

// 13. 1-დან 30-მდე ყველა რიცხვის დაბეჭდვა, ხოლო თუ რიცხვი 10-ზე მეტია, დამატებითი
// ტექსტის დაბეჭდვა:

let numbers4 = [];

for (let i = 1; i < 31; i++) {
  numbers4.push(i);
}

for (let i = 0; i < numbers4.length; i++) {
  let num = numbers4[i];
  if (num <= 10) {
    console.log(num);
  } else {
    console.log(num + " aaaaaaaa");
  }
}

// 14. სტრიქონში 'frontend' ასოს 'e' პოვნისას, ტექსტის "ნაპოვნია e" დაბეჭდვა:

let word3 = "frontend";
for (let i = 0; i < word3.length; i++) {
  let letter = word3[i];

  if (letter === "e") {
    console.log("napovnia e");
  }
}

// 15. მასივიდან [100, 200, 300, 400, 500] იმ ელემენტების გამოტანა, რომლებიც 250-ზე ნაკლებია:
let numbers5 = [100, 200, 300, 400, 500];
let newTable1 = [];
for (let i = 0; i < numbers5.length; i++) {
  let num = numbers5[i];
  if (num < 250) {
    newTable1.push(num);
  }
}

console.log(newTable1);
