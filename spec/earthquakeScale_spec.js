import { earthquakeDamage } from '../src/earthquakeScale.js';

describe('testing earthquakeDamage', function() {
  it('intensity < 5 => Little or no damage', function() {
    const result = earthquakeDamage(3);
    expect(result).toBe('Little or no damage');
  });

  it('5 <= intensity < 5.5 => Some damage', function() {
    const result = earthquakeDamage(5.2);
    expect(result).toBe('Some damage');
  });

  it('5.5 <= intensity < 6.5 => Serious damage: walls may crack or fall', function() {
    const result = earthquakeDamage(6.0);
    expect(result).toBe('Serious damage: walls may crack or fall');
  });

  it('6.5 <= intensity < 7.5 => Disaster: buildings may collapse', function() {
    const result = earthquakeDamage(7.0);
    expect(result).toBe('Disaster: buildings may collapse');
  });

  it('intensity >= 7.5 => Catastrophe: most buildings destroyed', function() {
    const result = earthquakeDamage(8.2);
    expect(result).toBe('Catastrophe: most buildings destroyed');
  });
});
