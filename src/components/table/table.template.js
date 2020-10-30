const CHARCODES = {
  A: 65,
  Z: 90,
}

function toChar(_, index) {
  return String.fromCharCode(CHARCODES.A + index)
}

function toCell(value) {
  return `
    <div class="cell" contenteditable="">${value}</div>
  `
}

function toCol(value) {
  return `
    <div class="column"> ${value} </div>
  `
}

function createRow(content = '', value = '') {
  return `
    <div class="row">
      <div class="row-info">${value}</div>
      <div class="row-data">${content}</div>
    </div>
  `
}

export function createTable(rowsCount = 15) {
  const colsCount = CHARCODES.Z - CHARCODES.A + 1
  const rows = []
  const cols = new Array(colsCount)
    .fill('')
    .map(toChar)
    .map(toCol)
    .join('')

  rows.push(createRow(cols))

  for (let i = 1; i < rowsCount + 1; i++) {
    const cels = new Array(colsCount)
      .fill('')
      .map(toCell)
      .join('')

    rows.push(createRow(cels, i))
  }

  return rows.join('')
}
