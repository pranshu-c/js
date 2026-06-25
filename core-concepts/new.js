function menu(item, price) {
  this.item = item;
  this.price = price;

  return this;
}

menu.prototype.printTax = function () {
  let tax = this.price - (18 / this.price) * 100;
  console.log(`price is ${this.price + tax}`);
};
let tea = new menu('tea', 49);
let coffe = new menu('coffe', 279);

tea.printTax();
