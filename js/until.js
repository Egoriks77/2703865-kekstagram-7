const ALERT_SHOW_TIME = 5000;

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
  Object.assign(alertContainer.style, ALERT_STYLES);
  alertContainer.textContent = message;

  document.body.append(alertContainer);

  setTimeout(() => {
    alertContainer.remove();
  }, ALERT_SHOW_TIME);
}

export { isEscapeKey, showAlert };
