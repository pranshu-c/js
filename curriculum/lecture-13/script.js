const url = 'https://cat-fact.herokuapp.com/facts';
let btn = document.querySelector('.btn');

const getFacts = async () => {
  console.log('getting data....');
  let response = await fetch(url);
  console.log(response);
  let data = await response.json();
  btn.innerText = data[1].text;
};

btn.addEventListener('click', getFacts);
