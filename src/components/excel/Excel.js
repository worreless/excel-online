import { $ } from '@/core/Dom'

export class Excel {
  constructor(selector, options) {
    this.$el = $(selector)
    this.components = options.components || []
  }

  getRoot() {
    const $root = $.create('div', 'excel')

    this.components = this.components.map((Component) => {
      const childElem = $.create('div', Component.className)
      const component = new Component(childElem);
      childElem.html(component.toHTML())

      $root.append(childElem.$el)

      return component
    });

    return $root.$el;
  }

  render() {
    this.$el.clear().append(this.getRoot())

    this.components.forEach((component) => component.init());


    // this.$el.insertAdjacentHTML('afterbegin', `<h1> Hello World! </h1>`)
    /**
     * 'beforebegin': до самого element (до открывающего тега).
     * 'afterbegin': сразу после открывающего тега  element (перед первым потомком).
     * 'beforeend': сразу перед закрывающим тегом element (после последнего потомка).
     * 'afterend': после element (после закрывающего тега).
     *
     * Более простой вариант: $el.innerHTML()
     * или $el.append(html), более старый $el.appendChild(html)
     * или создать ноду:
     *    const node = document.createElement('h1')
     *    node.textContent = 'Hello'
     *    this.$el.append(node)
     *
     * https://learn.javascript.ru/modifying-document#prepend-append-before-after
     */
  }
}
