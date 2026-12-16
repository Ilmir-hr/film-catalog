const STORAGE_KEY = 'film-catalog';

const DEFAULT_MOVIES = [
  {
    id: 'movie-1',
    title: 'Интерстеллар',
    description: 'Путешествие сквозь червоточину в поисках нового дома.',
    year: '2014',
    director: 'Кристофер Нолан',
    genre: 'фантастика',
    cover: 'images/covers/Интерстеллар.webp',
    favorite: false,
  },
  {
    id: 'movie-2',
    title: 'Начало',
    description: 'Вор проникает в сны, чтобы внедрить идею в подсознание.',
    year: '2010',
    director: 'Кристофер Нолан',
    genre: 'фантастика',
    cover: 'images/covers/Начало.webp',
    favorite: true,
  },
  {
    id: 'movie-3',
    title: 'Бойцовский клуб',
    description: 'Офисный клерк и харизматичный Тайлер создают подпольный клуб',
    year: '1999',
    director: 'Дэвид Финчер',
    genre: 'триллер',
    cover: 'images/covers/Бойцовский клуб.webp',
    favorite: false,
  },
  {
    id: 'movie-4',
    title: 'Побег из Шоушенка',
    description: 'История дружбы и надежды в стенах мрачной тюрьмы.',
    year: '1994',
    director: 'Фрэнк Дарабонт',
    genre: 'драма',
    cover: 'images/covers/Побег из Шоушенка.webp',
    favorite: false,
  },
  {
    id: 'movie-5',
    title: 'Матрица',
    description: 'Хакер узнаёт, что мир — симуляция, и вступает в борьбу.',
    year: '1999',
    director: 'Лана и Лилли Вачовски',
    genre: 'фантастика',
    cover: 'images/covers/Матрица.webp',
    favorite: true,
  },
  {
    id: 'movie-6',
    title: 'Зелёная миля',
    description: 'Надзиратель камеры смертников встречает необычного узника.',
    year: '1999',
    director: 'Фрэнк Дарабонт',
    genre: 'драма',
    cover: 'images/covers/Зелёная миля.webp',
    favorite: false,
  },
  {
    id: 'movie-7',
    title: 'Криминальное чтиво',
    description: 'Переплетение историй двух киллеров, боксёра и гангстера.',
    year: '1994',
    director: 'Квентин Тарантино',
    genre: 'триллер',
    cover: 'images/covers/Криминальное чтиво.webp',
    favorite: false,
  },
  {
    id: 'movie-8',
    title: 'Форрест Гамп',
    description: 'Простой парень с большим сердцем проживает необычную жизнь.',
    year: '1994',
    director: 'Роберт Земекис',
    genre: 'драма',
    cover: 'images/covers/Форрест Гамп.webp',
    favorite: true,
  },
  {
    id: 'movie-9',
    title: 'Титаник',
    description: 'История любви пассажиров злополучного лайнера.',
    year: '1997',
    director: 'Джеймс Кэмерон',
    genre: 'мелодрама',
    cover: 'images/covers/Титаник.webp',
    favorite: false,
  },
  {
    id: 'movie-10',
    title: 'Гарри Поттер и философский камень',
    description: 'Мальчик узнаёт, что он волшебник, и поступает в школу магии.',
    year: '2001',
    director: 'Крис Коламбус',
    genre: 'фэнтези',
    cover: 'images/covers/Гарри Поттер и философский камень.webp',
    favorite: false,
  },
  {
    id: 'movie-11',
    title: 'Властелин колец: Братство Кольца',
    description: 'Хоббит Фродо должен уничтожить Кольцо Всевластия.',
    year: '2001',
    director: 'Питер Джексон',
    genre: 'фэнтези',
    cover: 'images/covers/Властелин колец Братство кольца.webp',
    favorite: true,
  },
  {
    id: 'movie-12',
    title: 'Один дома',
    description: 'Мальчик остаётся дома один и защищает его от грабителей.',
    year: '1990',
    director: 'Крис Коламбус',
    genre: 'комедия',
    cover: 'images/covers/Один дома.webp',
    favorite: false,
  },
  {
    id: 'movie-13',
    title: 'Терминатор 2: Судный день',
    description: 'Киборг из будущего защищает мальчика от нового терминатора.',
    year: '1991',
    director: 'Джеймс Кэмерон',
    genre: 'боевик',
    cover: 'images/covers/Терминатор 2 Судный день.webp',
    favorite: false,
  },
  {
    id: 'movie-14',
    title: 'Молчание ягнят',
    description: 'Стажёр ФБР ищет маньяка с помощью заключённого Ганнибала.',
    year: '1991',
    director: 'Джонатан Демми',
    genre: 'детектив',
    cover: 'images/covers/Молчание ягнят.webp',
    favorite: false,
  },
  {
    id: 'movie-15',
    title: 'Пираты Карибского моря',
    description: 'Капитан Джек Воробей спасает девушку и свой корабль.',
    year: '2003',
    director: 'Гор Вербински',
    genre: 'приключения',
    cover: 'images/covers/Пираты Карибского моря.webp',
    favorite: false,
  },
  {
    id: 'movie-16',
    title: 'Оно',
    description: 'Друзья сталкиваются с древним злом, принявшим облик клоуна.',
    year: '2017',
    director: 'Андрес Мускетти',
    genre: 'ужасы',
    cover: 'images/covers/Оно.webp',
    favorite: false,
  },
  {
    id: 'movie-17',
    title: 'Зелёный слоник',
    description: 'Два офицера в заточении ведут беседы, доведшие до безумия.',
    year: '1999',
    director: 'Светлана Баскова',
    genre: 'ужасы',
    cover: 'images/covers/Зелёный слоник.webp',
    favorite: false,
  },
  {
    id: 'movie-18',
    title: 'Груз 200',
    description: 'Провинция 1984 года: милиционер похищает девушку.',
    year: '2007',
    director: 'Алексей Балабанов',
    genre: 'драма',
    cover: 'images/covers/Груз 200.webp',
    favorite: false,
  },
];

const grid = document.getElementById('movie-grid');
const template = document.getElementById('movie-card-template');
const searchInput = document.getElementById('search-input');
const filterButton = document.getElementById('filter-button');
const addButton = document.getElementById('add-button');
const emptyHint = document.getElementById('empty-hint');
const modal = document.getElementById('movie-modal');
const modalTitle = document.getElementById('modal-title');
const form = document.getElementById('movie-form');
const cancelButton = document.getElementById('modal-cancel');
const titleInput = document.getElementById('film-title');
const descriptionInput = document.getElementById('film-description');
const yearInput = document.getElementById('film-year');
const directorInput = document.getElementById('film-director');
const genreSelect = document.getElementById('film-genre');
const coverInput = document.getElementById('film-cover');

let movies = loadMovies();
let favoritesOnly = false;
let editingId = null;

function loadMovies() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_MOVIES;
  } catch {
    return DEFAULT_MOVIES;
  }
}

function saveMovies() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  } catch {
    /* хранилище переполнено */
  }
}

function matchesQuery(movie, words) {
  const text = [movie.title, movie.description, movie.year, movie.director, movie.genre]
    .join(' ')
    .toLowerCase();
  return words.every((word) => text.includes(word));
}

function createCard(movie) {
  const card = template.content.firstElementChild.cloneNode(true);
  const cover = card.querySelector('.card__cover');

  if (movie.cover) {
    const image = document.createElement('img');
    image.className = 'card__cover-img';
    image.src = movie.cover;
    image.alt = 'Обложка фильма';
    cover.append(image);
  } else {
    const placeholder = document.createElement('img');
    placeholder.className = 'card__cover-placeholder';
    placeholder.src = 'images/movie.svg';
    placeholder.alt = 'Обложка отсутствует';
    cover.append(placeholder);
  }

  card.querySelector('.card__title').textContent = movie.title;
  card.querySelector('.card__description').textContent = movie.description;
  card.querySelector('.card__year').textContent = movie.year;
  card.querySelector('.card__director').textContent = movie.director;
  card.querySelector('.card__genre').textContent = movie.genre;

  const favoriteButton = card.querySelector('.card__favorite');
  favoriteButton.querySelector('img').src = movie.favorite
    ? 'images/favorite_filled.svg'
    : 'images/favorite.svg';
  favoriteButton.title = movie.favorite
    ? 'Убрать из избранного'
    : 'Добавить в избранное';
  favoriteButton.addEventListener('click', () => {
    movie.favorite = !movie.favorite;
    saveMovies();
    render();
  });

  card.querySelector('.card__edit').addEventListener('click', () => openModal(movie));
  card.querySelector('.card__delete').addEventListener('click', () => {
    movies = movies.filter((item) => item.id !== movie.id);
    saveMovies();
    render();
  });

  return card;
}

function render() {
  const words = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = movies.filter(
    (movie) => (!favoritesOnly || movie.favorite) && matchesQuery(movie, words)
  );
  grid.replaceChildren(...visible.map(createCard));
  emptyHint.hidden = visible.length > 0;
  emptyHint.textContent = favoritesOnly
    ? 'В избранном пока пусто'
    : 'В каталоге пока нет фильмов';
}

function openModal(movie) {
  editingId = movie ? movie.id : null;
  modalTitle.textContent = movie ? 'Изменить фильм' : 'Добавить фильм';
  form.reset();
  titleInput.value = movie ? movie.title : '';
  descriptionInput.value = movie ? movie.description : '';
  yearInput.value = movie ? movie.year : '';
  directorInput.value = movie ? movie.director : '';
  genreSelect.value = movie ? movie.genre : '';
  modal.classList.add('modal_opened');
}

function closeModal() {
  modal.classList.remove('modal_opened');
}

function readCover(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

yearInput.addEventListener('input', () => {
  yearInput.value = yearInput.value.replace(/\D/g, '').slice(0, 4);
});

searchInput.addEventListener('input', render);

filterButton.addEventListener('click', () => {
  favoritesOnly = !favoritesOnly;
  filterButton.classList.toggle('toolbar__filter_active', favoritesOnly);
  filterButton.querySelector('img').src = favoritesOnly
    ? 'images/favorite_filled.svg'
    : 'images/favorite.svg';
  filterButton.title = favoritesOnly
    ? 'Показать все фильмы'
    : 'Показать только избранное';
  render();
});

addButton.addEventListener('click', () => openModal(null));

cancelButton.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = {
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    year: yearInput.value.trim(),
    director: directorInput.value.trim(),
    genre: genreSelect.value,
  };
  const file = coverInput.files[0];
  const cover = file ? await readCover(file) : null;

  if (editingId) {
    const movie = movies.find((item) => item.id === editingId);
    Object.assign(movie, data);
    if (cover !== null) movie.cover = cover;
  } else {
    movies.push({
      id: 'movie-' + Date.now(),
      favorite: false,
      cover: cover || '',
      ...data,
    });
  }

  saveMovies();
  closeModal();
  render();
});

render();
