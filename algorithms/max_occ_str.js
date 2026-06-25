let str = 'hi my name is pranshu spatel';

function maxOccuring(str) {
  let objstr = {};
  let maxCount = 0;
  let maxChar = [];
  if (str == null) {
    console.log('string is empty');
    return;
  }
  for (const i of str) {
    if (i == ' ') continue;

    objstr[i] = (objstr[i] || 0) + 1;

    if (objstr[i] > maxCount) {
      maxCount = objstr[i];
      maxChar = [i]; //1st element in arr passes like this
    } else if (objstr[i] == maxCount) {
      maxChar.push(i);
    }
  }
  console.log(`most occuring character = '${maxChar}' and occurence = '${maxCount}' `);
}
maxOccuring(str);
