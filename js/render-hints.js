export function renderRowHints(rowHints, container) {
  const hintsContainer = document.createElement('div');
  hintsContainer.classList.add('row-hints');

  rowHints.forEach((hints) => {
    const row = document.createElement('div');
    row.classList.add('hint-row');

    hints.forEach((num) => {
      const cell = document.createElement('div');
      cell.classList.add('hint-cell');
      cell.textContent = num;
      row.append(cell);
    });

    hintsContainer.append(row);
  });

  container.append(hintsContainer);
}

export function renderColHints(colHints, container) {
  const hintsContainer = document.createElement('div');
  hintsContainer.classList.add('col-hints');

  colHints.forEach((hints) => {
    const col = document.createElement('div');
    col.classList.add('hint-col');

    hints.forEach((num) => {
      const cell = document.createElement('div');
      cell.classList.add('hint-cell');
      cell.textContent = num;
      col.append(cell);
    });

    hintsContainer.append(col);
  });

  container.append(hintsContainer);
}
