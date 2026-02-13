// spec/fahrenheit2celcius_spec.js

import { fahrenheit2celcius } from '../src/fahrenheit2celcius.js';

describe('testing fahrenheit2celcius', function() {
  it('converts 32F to 0C (freezing)', function() {
    const celsius = fahrenheit2celcius(32);
    expect(celsius).toBeCloseTo(0, 2);
  });

  it('converts 212F to 100C (boiling)', function() {
    const celsius = fahrenheit2celcius(212);
    expect(celsius).toBeCloseTo(100, 2);
  });

  it('converts 70F to ~21.11C (room temperature)', function() {
    const celsius = fahrenheit2celcius(70);
    expect(celsius).toBeCloseTo(21.11, 2);
  });
});
