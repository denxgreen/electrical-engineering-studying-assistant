/** Joins class names, skipping falsy values: cx(styles.a, isOpen && styles.open). */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
