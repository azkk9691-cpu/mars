function togglePassword() {
  const input = document.getElementById('pw');
  const icon  = document.getElementById('icon');

  if (input.type === 'password') {
    input.type = 'text';
    icon.innerHTML = `
      <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z"/>
      <circle cx="12" cy="12" r="3"/>
    `;
  } else {
    input.type = 'password';
    icon.innerHTML = `
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <path d="M1 1l22 22"/>
    `;
  }
}

const name = 'azizbek'
const schoolName = 'mars it schoool'
let age = 15
const city = 'tashkent'
const familiya = 'yusupov'
const num = '+998943212010'
localStorage.setItem('name', name)
localStorage.setItem('age', age)
localStorage.setItem('city', city)
localStorage.setItem('familiya', familiya)
localStorage.setItem('numberr', num)
localStorage.setItem('school Name', schoolName)
