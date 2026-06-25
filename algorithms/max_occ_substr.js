let str = 'hello world my name is pranshu';

function longestSubstr(s) {
  str = s.split(' ').join('');
  if (!str) {
    console.error('str is empty');
  }
  let st = 0;
  let end = 0;
  let maxlength = 0;
  let uniqchar = new Set();

  while (end < str.length) {
    if (!uniqchar.has(str[end])) {
      uniqchar.add(str[end]);
      maxlength = Math.max(maxlength, uniqchar.size);
      end++;
    } else {
      uniqchar.delete(str[st]);
      st++;
    }
  }
  console.log(maxlength);
}

longestSubstr(str);
