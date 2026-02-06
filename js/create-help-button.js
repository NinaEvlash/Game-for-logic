export function createHelpButton() {
  const helpButtonContainer = document.createElement('div');
  const saveBtn = document.createElement('button');
  const resetBtn = document.createElement('button');
  const solutionBtn = document.createElement('button');
  const randomBtn = document.createElement('button');
  const continueBtn = document.createElement('button');

  helpButtonContainer.classList.add('section_level_btn');
  saveBtn.classList.add('picture_btn', 'btn-reset', 'pic_one_btn');
  resetBtn.classList.add('picture_btn', 'btn-reset', 'pic_second_btn');
  solutionBtn.classList.add('picture_btn', 'btn-reset', 'pic_therd_btn');
  randomBtn.classList.add('picture_btn', 'btn-reset', 'pic_four_btn');
  continueBtn.classList.add('picture_btn', 'btn-reset', 'pic_five_btn');

  saveBtn.textContent = 'save game';
  resetBtn.textContent = 'reset game';
  solutionBtn.textContent = 'solution';
  randomBtn.textContent = 'random game';
  continueBtn.textContent = 'continue game';

  helpButtonContainer.append(
    saveBtn,
    resetBtn,
    solutionBtn,
    randomBtn,
    continueBtn
  );

  return helpButtonContainer;
}
