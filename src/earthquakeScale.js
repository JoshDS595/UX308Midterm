// input
export function earthquakeDamage(intensity = 0) {
  if (intensity < 5) {
    return 'Little or no damage';
  } else if (intensity < 5.5) {
    return 'Some damage';
  } else if (intensity < 6.5) {
    return 'Serious damage: walls may crack or fall';
  } else if (intensity < 7.5) {
    return 'Disaster: buildings may collapse';
  } else {
    return 'Catastrophe: most buildings destroyed';
  }
}

// developer test
if (typeof import.meta !== 'undefined' && import.meta.main) {
  console.log('earthquakeDamage(3) =>', earthquakeDamage(3));
  console.log('earthquakeDamage(5.2) =>', earthquakeDamage(5.2));
  console.log('earthquakeDamage(6.0) =>', earthquakeDamage(6.0));
  console.log('earthquakeDamage(7.0) =>', earthquakeDamage(7.0));
  console.log('earthquakeDamage(8.0) =>', earthquakeDamage(8.0));
}
