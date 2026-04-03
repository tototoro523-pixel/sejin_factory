// Q. 다음 코드의 실행 결과를 적고 실행 결과 확인하기

// let obj = { result: 0 };

// obj.add = function (x, y) {
//   function inner() {
//     this.result = x + y;
//   }
//   inner();
// };
// obj.add(3, 4);

// console.log(obj);
// console.log(result);

// --------- 실행 부분
let obj = { result: 0 };

obj.add = function (x, y) {
  function inner() {
    this.result = x + y;
  }
  inner();
};
obj.add(3, 4);

console.log(obj);
console.log(result);

//// --------- 화살표 함수 라면?
// let obj = { result: 0 };

// obj.add = function (x, y) {
//   let inner = () => {
//     this.result = x + y;
//   };
//   inner();
// };
// obj.add(3, 4);

// console.log(obj);
// // console.log(result);
