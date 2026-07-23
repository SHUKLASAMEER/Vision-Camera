// A running counter seeded from the highest existing id — avoids the
// `array.length + 1` pattern, which reuses/collides ids once deletes exist.
function createIdGenerator(seed = []) {
  let nextId = seed.reduce((max, item) => Math.max(max, item.id ?? 0), 0) + 1
  return () => nextId++
}

module.exports = { createIdGenerator }
