class teacher {
  constructor(rollnum) {
    this.rollnum = rollnum;
  }
  attendence() {
    console.log(`roll number = ${this.rollnum}`);
  }
}

class student extends teacher {
  constructor(name, age, rollnum) {
    super(rollnum);
    this.name = name;
    this.age = age;
  }
}

let std1 = new student('pranshu', 15, '27');
console.log(std1);
