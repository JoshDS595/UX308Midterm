// input
export function gymMembershipTotal(cost, friends = 0) {
  // determine discount rate
  let discount = 0;
  if (friends >= 3) {
    discount = 0.15;
  } else if (friends === 2) {
    discount = 0.10;
  } else if (friends === 1) {
    discount = 0.05;
  }

  const total = cost * (1 - discount);
  return Math.round(total * 100) / 100;
}

// developer quick test
if (typeof import.meta !== 'undefined' && import.meta.main) {
  console.log('gymMembershipTotal(100,0) =>', gymMembershipTotal(100,0));
  console.log('gymMembershipTotal(200,1) =>', gymMembershipTotal(200,1));
  console.log('gymMembershipTotal(150,3) =>', gymMembershipTotal(150,3));
  // example with 4 friends (same 15% discount as 3+ friends)
  console.log('gymMembershipTotal(120,4) =>', gymMembershipTotal(120,4));
}
