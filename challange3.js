class Hero {
  constructor(name, age, type) {
    this.name = name;
    this.age = age;
    this.type = type;
    if (this.type === "Warrior") {
      this.weapon = "Sword";
    }
    else if (this.type === "Mage") {
      this.weapon = "Staff";
    }
    else if (this.type === "Monk") {
      this.weapon = "Marcial Arts";
    }

    }
    showHeroInfo() {
        console.log(`The ${this.name} has attacked using ${this.weapon}`);
    }
}


let hero1 = new Hero("Aragorn", 87, "Warrior");
let hero2 = new Hero("Gandalf", 150, "Mage");
let hero3 = new Hero("Lumino", 25, "Monk");

hero1.showHeroInfo();
hero2.showHeroInfo();
hero3.showHeroInfo();
