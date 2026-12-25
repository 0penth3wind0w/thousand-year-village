import { describe, it } from 'vitest';
import { names } from '../../../src/lang/ja/names.ts';
import { checkBynames, checkNames, checkThings } from '../names.ts';

describe('names in ja', () => {
  it('are always written the same way, and two never become one', () => checkNames(names, /^[ァ-ヶー]+$/));
  it('leave no place, sickness, heirloom or food out', () => checkThings(names));
  it('tell people of the same name apart', () => checkBynames(names));
});
