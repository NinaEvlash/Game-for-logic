export function createLevelsButton() {
  const mainTopLevelsButton = document.createElement('div');
  const levels = document.createElement('div');
  const easyBtn = document.createElement('button');
  const mediumBtn = document.createElement('button');
  const hardBtn = document.createElement('button');

  mainTopLevelsButton.classList.add('main_top_content');
  levels.classList.add('levels');
  easyBtn.classList.add('btn-reset', 'level_btn', 'active', 'easy_btn');
  mediumBtn.classList.add('btn-reset', 'level_btn', 'medium_btn');
  hardBtn.classList.add('btn-reset', 'level_btn', 'hard_btn');

  easyBtn.textContent = 'easy';
  mediumBtn.textContent = 'medium';
  hardBtn.textContent = 'hard';

  levels.append(easyBtn, mediumBtn, hardBtn);
  mainTopLevelsButton.append(levels);

  return mainTopLevelsButton;
}
