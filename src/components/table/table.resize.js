

import { $ } from '@/core/Dom'
export function resizeHandler(event, $root) {
  const blockType = event.target.dataset.resize

  const $resizer = $(event.target)
  const $parent = $resizer.closest('[data-type=resizable')
  const $parentCoords = $parent.getCoords()
  const currentIndex = $parent.data.col
  let value
  let delta
  const route = blockType === 'col' ? 'height' : 'width'

  $resizer.css({
    'opacity': 1,
    [route]: '100vh',
  })

  document.onmousemove = (e) => {
    if (blockType === 'col') {
      delta = e.clientX - $parentCoords.right
      value = $parentCoords.width + delta

      $resizer.css({
        right: - delta + 'px',
      })
    } else {
      delta = e.clientY - $parentCoords.bottom
      value = $parentCoords.height + delta

      $resizer.css({
        bottom: - delta + 'px',
      })
    }
  }

  document.onmouseup = () => {
    document.onmousemove = document.onmouseup = null


    $resizer.css({
      'opacity': 0,
      'right': 0,
      'bottom': 0,
      [route]: 'initial',
    })


    if (blockType == 'col') {
      const colLIst = $root.findAll(`[data-col="${currentIndex}"]`)

      colLIst.forEach((el) => {
        el.style.width = value + 'px'
      })
    } else {
      $parent.css({
        height: value + 'px',
      })
    }
  }
}
