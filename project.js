// Array Function with loop and condition
console.log("---------Array Function with loop and condition---------");

const arr = [90, 15, 87, 29, 67, 55];
const arr1 = [99, 47, 25, 77];

function length() {
  let count = 0;

  for (let i = 0; arr[i] != undefined; i++) {
    count++;
  }
  console.log("\nLength is:", count, "\n");
}
length();

const IndexOf = function (num) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
      return num + " at index " + i;
    }
  }
  console.log("Not found at index");
};
console.log(IndexOf(67));

const Join = () => {
  let arr2 = [];

  for (let i = 0; i < arr.length; i++) {
    arr2.push(arr[i]);
  }

  for (let i = 0; i < arr1.length; i++) {
    arr2.push(arr1[i]);
  }

  return arr2;
};
console.log("\nJoin Function:\n", Join());

const Sort = function () {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] < arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
};
console.log("\nSort Function:\n", Sort());

(function (start, end) {
  let splice = [];

  for (let i = start; i < end && i < arr.length; i++) {
    splice.push(arr[i]);
  }

  console.log("\nSplice Function:\n",splice);
})(1, 4);


// String Function with loop and condition
console.log("\n---------String Function with loop and condition---------");

const string = "object932@gamil.com";

function UpperCase() {
  let upper = "";

  for (let i = 0; string[i]; i++) {
    upper = upper + string[i].toUpperCase();
  }

  console.log("\nUpperCase Function: ",upper);
}
UpperCase();

(function () {
  let replace = "";

  for (let i = 0; string[i]; i++) {
    if (string[i] == "@") {
      replace = replace + "#";
    } else {
      replace = replace + string[i];
    }
  }

  console.log("\nReplace Function: ",replace);
})();

const SubString = (string, start, end, addText) => {
  let sub = "";

  for (let i = start; i < end; i++) {
    sub = sub + string[i];
  }

  sub = sub + addText;

  console.log("\nSubString Function: ",sub);
};
SubString(string, 0, 3, "***");

const Length = function () {
  let count = 0;

  for (let i = 0; string[i]; i++) {
    count = count + 1;
  }
  console.log("\nLength is:", count);
};
Length();

const getChar = function (index) {
  console.log("\nStartWith Function: ",string.charAt(index));
};
getChar(5);