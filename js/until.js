const ALERT_SHOW_TIME = 5000;
const DEBOUNCE_DELAY = 500;

const ALERT_STYLES = {
  zIndex: '100',
  position: 'absolute',
  left: '0',
  top: '0',
  right: '0',
  padding: '10px 3px',
  fontSize: '30px',
  textAlign: 'center',
  backgroundColor: 'red',
};

function isEscapeKey(evt) {
  return evt.key === 'Escape';
}

function showAlert(message) {
  const alertContainer = document.createElement('div');
  alertContainer.classList.add('data-error');
  Object.assign(alertContainer.style, ALERT_STYLES);
  alertContainer.textContent = message;

  document.body.append(alertContainer);

  setTimeout(() => {
    alertContainer.remove();
  }, ALERT_SHOW_TIME);
}

function debounce(callback, timeoutDelay = DEBOUNCE_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

export { isEscapeKey, showAlert, debounce };
