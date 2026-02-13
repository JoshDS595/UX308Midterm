// input
export function cubeVolume(heightMeters = 0) {
  const volume = Math.pow(heightMeters, 3);
  return Math.round(volume * 1000000) / 1000000;
}

// developer test
if (typeof import.meta !== 'undefined' && import.meta.main) {
  console.log(`cubeVolume(1) returns ${cubeVolume(1)}`);
  console.log(`cubeVolume(0.5) returns ${cubeVolume(0.5)}`);
}
