// Q. 다음 출력이 되도록 각 함수의 매개변수를 선언
// addContact2() 함수의 빈칸을 채우기

// function addContact1() {
//   console.log(name, phone, email, age);
// }
// addContact1({ name: '이몽룡', phone: '010-3434-8989' });

// function addContact2() {
//   if (!contact.email) contact.email = '이메일없음';
//   if (!contact.age) contact.age = 0;
//   let {} = contact;
//   console.log(name, phone, email, age);
// }
// addContact2({name: '이몽룡', phone: '010-3434-8989' })

// function addContact3(name, phone, ) {
//     console.log(name, phone, email, age);
// }
// addContact3("이몽룡", "010-3434-8989")

function addContact1({ name, phone, email = '이메일없음', age = 0 }) {
  console.log(name, phone, email, age);
}
addContact1({ name: '이몽룡', phone: '010-3434-8989' });

function addContact2(contact) {
  if (!contact.email) contact.email = '이메일없음';
  if (!contact.age) contact.age = 0;
  let { name, phone, email, age } = contact;
  console.log(name, phone, email, age);
}
addContact2({ name: '이몽룡', phone: '010-3434-8989' });

function addContact3(name, phone, email = '이메일없음', age = 0) {
  console.log(name, phone, email, age);
}
addContact3('이몽룡', '010-3434-8989');
