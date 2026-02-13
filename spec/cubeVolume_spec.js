import { cubeVolume } from '../src/cubeVolume.js'

describe('testing cubeVolume', function() {
  it('1m height => 1 m^3', function() {
    const vol = cubeVolume(1);
    expect(vol).toBeCloseTo(1, 6);
  });

  it('0.5m height => 0.125 m^3', function() {
    const vol = cubeVolume(0.5);
    expect(vol).toBeCloseTo(0.125, 6);
  });

  it('2m height => 8 m^3', function() {
    const vol = cubeVolume(2);
    expect(vol).toBeCloseTo(8, 6);
  });
});
