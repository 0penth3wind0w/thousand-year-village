/** Read `--name number` pairs. */
export function args<T extends Record<string, number>>(defaults: T): T {
  const out: Record<string, number> = { ...defaults };
  const given = process.argv.slice(2);
  for (let i = 0; i < given.length; i += 2) {
    const name = (given[i] ?? '').replace(/^--/, '');
    const value = Number(given[i + 1]);
    if (!(name in defaults) || !Number.isInteger(value)) {
      console.error(`Unknown or invalid option: ${given[i]} ${given[i + 1] ?? ''}\nOptions: ${Object.keys(defaults).map((k) => `--${k} <whole number>`).join(', ')}`);
      process.exit(1);
    }
    out[name] = value;
  }
  return out as T;
}
