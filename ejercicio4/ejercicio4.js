// 1.1
document.getElementById('btnToClick').addEventListener('click', (event) => {
  console.log('1.1:', event)
})

// 1.2
document.querySelector('.focus').addEventListener('focus', (event) => {
  console.log('1.2:', event.target.value)
})

// 1.3
document.querySelector('.value').addEventListener('input', (event) => {
  console.log('1.3:', event.target.value)
})

// Albums
const albums = [
  'De Mysteriis Dom Sathanas',
  'Reign of Blood',
  'Ride the Lightning',
  'Painkiller',
  'Iron Fist'
]

const ul = document.createElement('ul')
albums.forEach((album) => {
  const li = document.createElement('li')
  li.textContent = album
  ul.appendChild(li)
})
document.body.appendChild(ul)
