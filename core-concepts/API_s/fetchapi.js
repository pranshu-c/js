let url = 'https://catfact.ninja/fact/';

async function getFacts() {
  try {
    let response = await fetch(url); //fetch will return a promise
    let data = await response.json(); //convert json to js object
    console.log(data.fact);
  } catch (error) {
    console.log(error);
  }
}
getFacts();
