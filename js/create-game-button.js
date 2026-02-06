import { PICTURES } from './pictures.js';

export function createGameButton(difficulty, container) {
  PICTURES[difficulty].forEach((picture, index) => {
    const button = document.createElement('button');
    button.classList.add('btn-reset', 'game_btn');

    button.textContent = picture.name;
    button.dataset.difficulty = difficulty;
    button.dataset.index = index;

    container.append(button);
  });
}
