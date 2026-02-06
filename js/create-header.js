export function createHeaderGame() {
  const header = document.createElement('header');
  const container = document.createElement('div');
  const logo = document.createElement('div');
  const logoImg = document.createElement('img');
  const headerTitle = document.createElement('div');
  const headerBtn = document.createElement('div');
  const darkBtn = document.createElement('button');
  const voiceBtn = document.createElement('button');

  header.classList.add('header');
  container.classList.add('wrapper', 'header__container');
  logo.classList.add('logo', 'header__logo');
  logoImg.classList.add('logo__img');
  headerTitle.classList.add('header__title');
  headerBtn.classList.add('header__btn');
  darkBtn.classList.add('dark__btn', 'btn-reset');
  voiceBtn.classList.add('voice__btn', 'btn-reset');
  logoImg.src = 'img/favikon.png';
  logoImg.alt = 'Logo';

  headerTitle.textContent = 'Nonograms';

  logo.append(logoImg);
  headerBtn.append(darkBtn, voiceBtn);
  container.append(logo, headerTitle, headerBtn);
  header.append(container);

  return header;
}
