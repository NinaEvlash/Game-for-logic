import { createMainTopButton } from './create-maintop-button.js';
import { createGameContainer } from './create-game-container.js';

export function createGameContent(difficulty, index) {
  const game = document.createElement('div');
  const mainTop = createMainTopButton();
  const gameContainer = createGameContainer(difficulty, index);

  game.classList.add('game__content', 'wrapper');

  game.append(mainTop, gameContainer);

  return game;
}
