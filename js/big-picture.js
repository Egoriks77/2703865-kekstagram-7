const COMMENTS_PER_PORTION = 5;

const bigPicture = document.querySelector('.big-picture');
const body = document.querySelector('body');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

let commentsShown = 0;
let comments = [];

const createCommentElement = ({ avatar, name, message }) => {
  const comment = document.createElement('li');
  comment.classList.add('social__comment');

  const image = document.createElement('img');
  image.classList.add('social__picture');
  image.src = avatar;
  image.alt = name;
  image.width = 35;
  image.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;

  comment.append(image, text);
  return comment;
};

const renderComments = () => {
  commentsShown += COMMENTS_PER_PORTION;

  if (commentsShown >= comments.length) {
    commentsLoader.classList.add('hidden');
    commentsShown = comments.length;
  } else {
    commentsLoader.classList.remove('hidden');
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < commentsShown; i++) {
    const comment = createCommentElement(comments[i]);
    fragment.append(comment);
  }

  socialComments.innerHTML = '';
  socialComments.append(fragment);
  commentCountBlock.innerHTML = `${commentsShown} из <span class="comments-count">${comments.length}</span> комментариев`;
};

const renderPictureDetails = ({ url, likes, description }) => {
  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCount.textContent = likes;
  socialCaption.textContent = description;
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  commentsShown = 0;
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
}

const onCloseButtonClick = () => {
  closeBigPicture();
};

const onCommentsLoaderClick = () => {
  renderComments();
};

const openBigPicture = (pictureData) => {
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');
  commentCountBlock.classList.remove('hidden');

  renderPictureDetails(pictureData);
  comments = pictureData.comments;
  if (comments.length > 0) {
    renderComments();
  } else {
    socialComments.innerHTML = '';
    commentsLoader.classList.add('hidden');
    commentCountBlock.innerHTML = '0 из <span class="comments-count">0</span> комментариев';
  }

  document.addEventListener('keydown', onDocumentKeydown);
};

closeButton.addEventListener('click', onCloseButtonClick);
commentsLoader.addEventListener('click', onCommentsLoaderClick);

export { openBigPicture };
