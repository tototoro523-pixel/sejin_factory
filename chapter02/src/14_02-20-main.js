// Q. modules/02-19-module.js 모듈을 정의함. => 모듈을 임포트하여 사용하기
// + getBase 추가됨.

// console.log(add(4))

import getBase, { add } from './modules/14_02-20-module.js';

console.log(add(4));
console.log(getBase());
