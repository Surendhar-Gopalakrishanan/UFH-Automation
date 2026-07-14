const permissionCombos = [
  { addressBook: true, account: true, masked: true, rates: true },
  { addressBook: false, account: false, masked: false, rates: false },
  { addressBook: true, account: false, masked: false, rates: false },
  { addressBook: false, account: true, masked: true, rates: false },
  { addressBook: false, account: true, masked: false, rates: false },
  { addressBook: false, account: false, masked: false, rates: true },
  { addressBook: true, account: true, masked: true, rates: false },
  { addressBook: true, account: true, masked: false, rates: false },
  { addressBook: true, account: false, masked: false, rates: true },
  { addressBook: false, account: true, masked: false, rates: true },
  { addressBook: true, account: true, masked: false, rates: true }
];
module.exports=permissionCombos;