import { ExcelComponent } from '@core/ExcelComponent'
import { createTable } from './table.template'

export class Table extends ExcelComponent {
  // значенеи static доступно без инстанса
  static className = 'excel__table'

  toHTML() {
    return createTable()
  }
}
