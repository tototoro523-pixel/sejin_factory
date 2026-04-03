// Q. foodReport 함수 작성
//     음식 목록은 가변 파라미터로 처리

function foodReport(name, age, ...favoriteFoods) {
  console.log(name + ', ' + age);
  console.log(favoriteFoods);

  // console.log(name, ', ', age);
  // console.log(`${name}, ${age}`);

  //   console.log(`${name}, ${age}
  //   ${favoriteFoods}`);
}

foodReport('이몽룡', 20, '짜장면', '냉면', '불고기');
foodReport('홍길동', 16, '초밥');
