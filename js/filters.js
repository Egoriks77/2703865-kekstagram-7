import { renderThumbnails } from './thumbnails.js';
import { debounce } from './until.js';

const PICTURES_COUNT = 10;
const RANDOM_SORT_OFFSET = 0.5;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filterElement = document.querySelector('.img-filters');
const filterForm = filterElement.querySelector('.img-filters__form');

let currentFilter = Filter.DEFAULT;
let defaultPictures = [];
let discussedPictures = [];

function sortRandomly() {
  return Math.random() - RANDOM_SORT_OFFSET;
}

function compareByComments(pictureA, pictureB) {
  return pictureB.comments.length - pictureA.comments.length;
}

function getFilteredPictures() {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...defaultPictures].sort(sortRandomly).slice(0, PICTURES_COUNT);
    case Filter.DISCUSSED:
      return discussedPictures;
    default:
      return defaultPictures;
  }
}

const debouncedRender = debounce(() => {
  renderThumbnails(getFilteredPictures());
});

function onFilterFormClick(evt) {
  const clickedButton = evt.target.closest('.img-filters__button');

  if (!clickedButton || clickedButton.id === currentFilter) {
    return;
  }

  const activeButton = filterForm.querySelector(`.${ACTIVE_BUTTON_CLASS}`);
  if (activeButton) {
    activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
  }

  clickedButton.classList.add(ACTIVE_BUTTON_CLASS);
  currentFilter = clickedButton.id;
  debouncedRender();
}

function initFilters(loadedPictures) {
  defaultPictures = [...loadedPictures];
  discussedPictures = [...loadedPictures].sort(compareByComments);

  filterElement.classList.remove('img-filters--inactive');
  filterForm.addEventListener('click', onFilterFormClick);
}

export { initFilters };
