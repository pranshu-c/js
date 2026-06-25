//get attributes
let p = document.querySelector('p');
console.log(p.getAttribute('class'));

//set attribute
console.log(p.setAttribute('class', 'newpara'));

//css in js
let div = document.querySelector('div');
div.style.backgroundColor = 'aqua';

//append (adding somethin at the end)
div.append('\nlorem ipsum');

//prepend (adding something at the beggining)
div.prepend('this is prepend\n');

//before (use to add something before the selected tag)
div.before('before');

//after (use to add something after the selected tag)
div.after('after');

//remove (use to remove a tag or something)
// div.remove(p)
