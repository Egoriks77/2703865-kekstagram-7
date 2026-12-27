import { isEscapeKey } from './until.js';

const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

function hideMessage() {
  const activeMessage = document.querySelector('.success') || document.querySelector('.error');
  if (activeMessage) {
    activeMessage.remove();
  }
  document.removeEventListener('keydown', onDocumentKeydown);
  document.body.removeEventListener('click', onBodyClick);
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    evt.stopPropagation();
    hideMessage();
  }
}

function onBodyClick(evt) {
  if (evt.target.closest('.success__inner') || evt.target.closest('.error__inner')) {
    return;
  }
  hideMessage();
}

function onCloseButtonClick() {
  hideMessage();
}

function showMessage(template, closeButtonSelector) {
  const message = template.cloneNode(true);
  message.style.zIndex = '100';
  document.body.append(message);

  const closeButton = message.querySelector(closeButtonSelector);
  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.addEventListener('click', onBodyClick);
}

function showSuccessMessage() {
  showMessage(successTemplate, '.success__button');
}

function showErrorMessage() {
  showMessage(errorTemplate, '.error__button');
}

export { showSuccessMessage, showErrorMessage };
