import { gymMembershipTotal } from '../src/gymMembership.js'

describe('testing gymMembershipTotal', function() {
  it('0 friends => no discount', function() {
    const total = gymMembershipTotal(100, 0);
    expect(total).toBeCloseTo(100, 2);
  });

  it('1 friend => 5% discount', function() {
    const total = gymMembershipTotal(200, 1);
    expect(total).toBeCloseTo(190, 2);
  });

  it('3 friends => 15% discount', function() {
    const total = gymMembershipTotal(150, 3);
    expect(total).toBeCloseTo(127.5, 2);
  });
  it('4 friends => 15% discount', function() {
    const total = gymMembershipTotal(120, 4);
    expect(total).toBeCloseTo(102, 2);
  });
});
