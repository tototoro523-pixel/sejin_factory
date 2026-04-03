// Q. 함수를 화살표 함수로 정의하여 호출

// const test1 = function(a,b) {
//     return a+b;
// }

// const test2 =

// const test3 =

// console.log(test1(3, 4));
// console.log(test2(3, 4));
// console.log(test3(3, 4));

const test1 = function (a, b) {
  return a + b;
};

const test2 = (a, b) => {
  return a + b;
};

const test3 = (a, b) => a + b;

console.log(test1(3, 4));
console.log(test2(3, 4));
console.log(test3(3, 4));
