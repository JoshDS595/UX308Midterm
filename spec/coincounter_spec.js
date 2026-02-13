//spec.countercounter_spec.js

import { coins } from '../src/coincounter.js'

describe("testing coins", function() {
    it("calculates the total amount of coins", function() {
      let total = coins(1, 2, 3, 4, 5);
      expect(total).toBe(15);
    });
    it("calculates the total amount of coins with no input", function() {
      let total = coins();
      expect(total).toBe(0);
    });
    it("calculates the total amount of coins with only nickels", function() {
      let total = coins(2, 0, 0, 0, 0);
      expect(total).toBeCloseTo(0.10, 2);
    });
    it("calculates the total amount for varying coins", function() {
      // 3 nickels (0.15) + 4 dimes (0.40) + 5 quarters (1.25) + 1 loonie (1.00) + 0 toonies (0)
      let total = coins(3, 4, 5, 1, 0);
      expect(total).toBeCloseTo(2.80, 2);
    });
});