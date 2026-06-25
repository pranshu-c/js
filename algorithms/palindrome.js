let str = 'levil';

function isPalindrome(str) {
  let istrue;
  let left = 0;
  let right = str.length - 1;
  if (str == null) {
    console.error('strinh is empty');
  }
  while (left < right) {
    if (str[left] === str[right]) {
      istrue = true;
    } else {
      istrue = false;
    }
    left++;
    right--;
  }
  console.log(istrue);
}
isPalindrome(str);
