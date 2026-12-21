let count = 0

/**
 * Get an id that is unique on the page, to wire the elements of a component to
 * each other: a label to its field, a field to its hint. A render runs once,
 * so the id a component takes in it stays for its whole life
 * @returns The id
 */
/* @__NO_SIDE_EFFECTS__ */
export function useId() {
  return `nv-${++count}`
}
