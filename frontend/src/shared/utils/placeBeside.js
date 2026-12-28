const GAP = 4
const SCREEN_MARGIN = 8

// Where to put a floating list: below its button, or above when there is more
// room there. Never taller than the room it has.
export function placeBeside(rect, wantedHeight) {
  const roomBelow = window.innerHeight - rect.bottom - GAP - SCREEN_MARGIN
  const roomAbove = rect.top - GAP - SCREEN_MARGIN
  if (roomBelow >= wantedHeight || roomBelow >= roomAbove) {
    return { top: rect.bottom + GAP, maxHeight: Math.min(wantedHeight, roomBelow) }
  }
  return { bottom: window.innerHeight - rect.top + GAP, maxHeight: Math.min(wantedHeight, roomAbove) }
}
