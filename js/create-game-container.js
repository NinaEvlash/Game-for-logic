import { createGameButton } from './create-game-button.js';
import { getPicture } from './get-picture.js';
import { createField } from './create-game-fild.js';
import { getHints } from './get-hints.js';
import { renderRowHints, renderColHints } from './render-hints.js';

export function createGameContainer(difficulty, index) {
  const gameContainer = document.createElement('div');
  const gameButtonContainer = document.createElement('div');
  const gameFildContainer = document.createElement('div');

  gameContainer.classList.add('game__container');
  gameButtonContainer.classList.add('game__container_btn');
  gameFildContainer.classList.add('game__container_fild');

  const picture = getPicture(difficulty, index);

  createGameButton(difficulty, gameButtonContainer);
  createField(picture, gameFildContainer);

  const rowHints = picture.map((row) => getHints(row));
  console.log('Row:', rowHints);

  const colHints = [];

  for (let col = 0; col < picture.length; col++) {
    const column = picture.map((row) => row[col]);
    colHints.push(getHints(column));
  }

  console.log('Col:', colHints);

  renderRowHints(rowHints, gameFildContainer);
  renderColHints(colHints, gameFildContainer);

  gameContainer.append(gameButtonContainer, gameFildContainer);

  return gameContainer;
}
