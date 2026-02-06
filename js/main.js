import { createHeaderGame } from './create-header.js';
import { createMainGame } from './create-main.js';
import { createGameContent } from './create-game-content.js';

const body = document.querySelector('body');
const head = createHeaderGame();
const main = createMainGame();
const gameContent = createGameContent('easy', 0);

main.append(gameContent);

body.append(head, main);
