class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }

  print() {
    console.log(`Имя: ${this.name}, Фамилия: ${this.surname}`);
  }
}

class User extends Person {
  #password;

  constructor(name, surname, password) {
    super(name, surname);
    this.#password = password;
  }

  print() {
    const inputPassword = prompt("Введите пароль:");

    if (inputPassword === this.#password) {
      super.print();
    } else {
      console.log("Доступ запрещен: неверный пароль");
    }
  }
}

const myUser = new User("Али", "Мамедов", "секрет123");
myUser.print();