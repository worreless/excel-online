import { capitalize } from '@core/utils'

export class DomListener {
  constructor($root, listeners = []) {
    if (Boolean($root) === false) {
      throw new Error('No $root provided for DomListener!')
    }

    this.$root = $root
    this.listeners = listeners
  }

  initDomListeners() {
    this.listeners.forEach((listener) => {
      const method = getMethodName(listener)

      if (Boolean(this[method]) === false) {
        throw new Error(`Metod ${method} don't finded in component ${this.name} `)
      }

      this[method] = this[method].bind(this)

      this.$root.on(listener, this[method])
    })
  }

  removeDomListeners() {
    this.listeners.forEach((listener) => {
      const method = getMethodName(listener)
      this.$root.off(listener, this[method])
    })
  }
}

function getMethodName(eventName) {
  return 'on' + capitalize(eventName)
}
