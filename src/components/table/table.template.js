const CHARCODES = {
  A: 65,
  Z: 90,
}

function toChar(_, index) {
  return String.fromCharCode(CHARCODES.A + index)
}

function toCell(value, colIndex) {
  return `
    <div class="cell" contenteditable="" data-col="${colIndex}">${value}</div>
  `
}

function toCol(value, colIndex) {
  return `
    <div class="column"  data-type="resizable" data-col="${colIndex}"> 
      ${value} 
      <div class="resize" data-resize="col"></div>
    </div>
  `
}

function createRow(content = '', value = '') {
  const resizeHTML = value ? `<div class="resize" data-resize="row"></div>` : ''
  return `
    <div class="row" data-type="resizable" data-row="${value}">
      <div class="row-info">
        ${value}
        ${resizeHTML}
      </div>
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
