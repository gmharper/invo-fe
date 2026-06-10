interface pos {
    x:number,
    y:number
};

export const linkRegistry = new Map<
  string,
  {
    path: SVGPathElement
    getStart: () => { x: number; y: number }
    getEnd: () => { x: number; y: number },
    prevStart: pos,
    prevEnd: pos
  }
>();

const drawLine = (from:pos, to:pos) => {
    return `M${from.x} ${from.y} L${to.x} ${to.y}`
};

function updateAllLinks() {
  for (const link of linkRegistry.values()) {
    const start = link.getStart()
    const end = link.getEnd()

    // Compare to previous frame
    if (
      start.x === link.prevStart.x &&
      start.y === link.prevStart.y &&
      end.x === link.prevEnd.x &&
      end.y === link.prevEnd.y
    ) {
      continue // nothing changed → skip drawLine + DOM write
    }

    // Update cache
    link.prevStart = start
    link.prevEnd = end

    // Recompute path
    const d = drawLine(start, end)
    link.path.setAttribute("d", d)
  }

  requestAnimationFrame(updateAllLinks)
};

requestAnimationFrame(updateAllLinks);