// Ejercicio 3

// 1.1
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul1 = document.createElement('ul');
countries.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  ul1.appendChild(li);
});
document.body.appendChild(ul1);

// 1.2
document.querySelector('.fn-remove-me').remove();

// 1.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const ul2 = document.createElement('ul');
cars.forEach(car => {
  const li = document.createElement('li');
  li.textContent = car;
  ul2.appendChild(li);
});
document.querySelector('[data-function="printHere"]').appendChild(ul2);

// 1.4
const countries2 = [
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const container = document.createElement('div');
countries2.forEach(country => {
  const div = document.createElement('div');
  const h4 = document.createElement('h4');
  h4.textContent = country.title;
  const img = document.createElement('img');
  img.src = country.imgUrl;
  div.appendChild(h4);
  div.appendChild(img);
  container.appendChild(div);
});
document.body.appendChild(container);

// 1.5
const btnDeleteLast = document.createElement('button');
btnDeleteLast.textContent = 'Eliminar último';
btnDeleteLast.addEventListener('click', () => {
  container.lastChild?.remove();
});
document.body.appendChild(btnDeleteLast);

// 1.6
Array.from(container.children).forEach(div => {
  const btn = document.createElement('button');
  btn.textContent = 'Eliminar este';
  btn.addEventListener('click', () => div.remove());
  div.appendChild(btn);
});