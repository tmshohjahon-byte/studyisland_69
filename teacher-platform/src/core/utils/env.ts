/** Reads an environment value. Missing, empty or blank values give the fallback. */
export function readEnvString(value: string | undefined, fallback: string): string {
  const text = (value ?? '').trim();
  return text === '' ? fallback : text;
}
