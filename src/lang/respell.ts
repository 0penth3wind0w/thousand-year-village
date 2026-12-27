/**
 * The engine makes names out of sounds, and now and then the sounds make a word: "It was One." A language may name the words that would trip
 * its readers. Such a name gets an ending the engine never gives (no name of its own ends in -et, -it or -ot), so it is nobody else's.
 */
export function respell(words: string): (name: string) => string {
  const all = new Set(words.split(' '));
  return (name) => (all.has(name) ? `${name}${/[aeiou]$/.test(name) ? 't' : 'ot'}` : name);
}
