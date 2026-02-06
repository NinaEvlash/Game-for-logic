import { createLevelsButton } from './create-levels-button.js';
import { createHelpButton } from './create-help-button.js';

export function createMainTopButton() {
  const mainTopConteiner = document.createElement('div');
  mainTopConteiner.classList.add('game__content_round');

  const levelsButton = createLevelsButton();
  const helpButton = createHelpButton();

  mainTopConteiner.append(levelsButton, helpButton);

  return mainTopConteiner;
}
