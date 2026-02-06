export function createField(picture, container) {
  const size = picture.length;
  const table = document.createElement('div');
  table.classList.add('table_container');

  for (let i = 0; i < size; i++) {
    const row = document.createElement('div');
    row.classList.add('row');

    for (let j = 0; j < size; j++) {
      const cell = document.createElement('div');
      cell.classList.add('col');

      cell.dataset.row = i;
      cell.dataset.col = j;

      if (picture[i][j] === 1) {
        cell.dataset.solution = '1';
      }

      row.append(cell);
    }
    table.append(row);
  }

  container.append(table);
}
