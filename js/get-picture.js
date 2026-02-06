import { PICTURES } from './pictures.js';

export function getPicture(difficulty, index) {
  return PICTURES[difficulty][index].image;
}
