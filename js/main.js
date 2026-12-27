import { renderThumbnails } from './thumbnails.js';
import { getData } from './api.js';
import { showAlert } from './until.js';
import { initFilters } from './filters.js';
import './form.js';

getData()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch((err) => {
    showAlert(err.message);
  });
