const billboard = document.querySelector('.billboard-container');
const categoryBtn = document.querySelectorAll('.categories');
const favContainer = document.querySelector('.favorite-container');

let series = [];
let favorites = [];

async function cargarSeries() {
    const response = await fetch('data.json')
    const data = await response.json()

    series = data.series;
    console.log(series)
    renderSeries(series);
}

cargarSeries();

// Load all Series 
const renderSeries = (series) =>{
     
    billboard.innerHTML = '';

    series.forEach(serie => {
        
        billboard.innerHTML += `
        
            <div class="card">
                <div class="card-poster">
                <img src="${serie.image}" alt="${serie.title}">
                <button class="fav-btn" data-id="${serie.id}">♡</button>
            </div>

            <div class="card-body">
                <span class="card-badge">${serie.genre}</span>
                <div class="card-title">${serie.title}</div>
                <div class="card-year">${serie.year}</div>
                <div class="card-synopsis">${serie.synopsis}</div>
            </div>
        </div>
        `; 
    });
}   


//Config Category Btns
categoryBtn.forEach((btn) => {
  btn.addEventListener('click', function() {

    const genero = btn.textContent.toLowerCase();

    if(genero === 'all'){
      renderSeries(series);
    } else {
      const filtrada = series.filter((serie) => {
        return serie.genre === genero;
      });
    renderSeries(filtrada);
    }

  });
});

//config Fav Btn

billboard.addEventListener('click', (e) => {
  if (e.target.matches('.fav-btn')) {
  const btn = e.target;
  btn.classList.toggle('isFavorite');
  btn.textContent = btn.classList.contains('isFavorite') ? '♥' : '♡';
    const id = String(btn.dataset.id);

    const serie = series.find(s => String(s.id) === id);
    if (!serie) return;

    if (btn.classList.contains('isFavorite')) {
      favContainer.innerHTML += `
        <div class="card" data-id="${serie.id}">
          <div class="card-poster">
            <img src="${serie.image}" alt="${serie.title}">
            <button class="fav-btn" data-id="${serie.id}">♥</button>
          </div>
          <div class="card-body">
            <span class="card-badge">${serie.genre}</span>
            <div class="card-title">${serie.title}</div>
            <div class="card-year">${serie.year}</div>
            <div class="card-synopsis">${serie.synopsis}</div>
          </div>
        </div>
      `;
    } else {
      const existing = favContainer.querySelector(`.card[data-id="${serie.id}"]`);
      if (existing) existing.remove();
    }
  }
});