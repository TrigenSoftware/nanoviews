let count = 0

/**
 * Get the id that wires the elements of a component to each other: a label to its
 * field, a field to its hint. A render runs once, so the id a component takes in
 * it stays for its whole life
 * @param id - The id the component was given, if any
 * @returns The given id, or else one that is unique on the page
 */
/* @__NO_SIDE_EFFECTS__ */
export function useId(id?: string) {
  return id ?? `nv-${++count}`
}
