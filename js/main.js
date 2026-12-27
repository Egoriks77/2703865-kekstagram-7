import { renderThumbnails } from './thumbnails.js';
import { getData } from './api.js';
import { showAlert } from './until.js';
import './form.js';

getData()
  .then((photos) => {
    renderThumbnails(photos);
  })
  .catch((err) => {
    showAlert(err.message);
  });
