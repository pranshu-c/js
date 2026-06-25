class toyotacar {
  constructor(brand, mileage) {
    this.brand = brand;
    this.mileage = mileage;
  }
  start() {
    console.log('start');
  }
  stop() {
    console.log('stop');
  }
}

let fortuner = new toyotacar('fortuner', 10);
console.log(fortuner);

//Inheritance
class person {
  eat() {
    console.log('eat');
  }
  sleep() {
    console.log('sleep');
  }
}

class engineer extends person {
  work() {
    console.log('solve problems');
  }
}

let p = new engineer();
