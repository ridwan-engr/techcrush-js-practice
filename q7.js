//Q7: Test: formatName('  esther  ', '  ogbu  ') should return 'OGBU, Esther'
function formatName(firstName, lastName) {
  const cleanFirst = firstName.trim();
  const cleanLast = lastName.trim();
  return `${cleanLast.toUpperCase()}, ${cleanFirst.charAt(0).toUpperCase() + cleanFirst.slice(1)}`;
}
console.log(formatName('  ridwan  ', '  adeyemi  '));

