// great classes
class Character {
    constructor(name, hp, attack) {
        this.name = name,
            this.hp = hp,
            this.attack = attack
    }
    takeDamage(damage) {
        this.hp -= damage
        if (this.hp < 0) {
            this.hp = 0
        }
        console.log(this.name + " khser " + damage + " hp, b9a lih " + this.hp + " hp");

    }
}

class Hero extends Character {
    constructor(name, hp, attack) {
        super(name, hp, attack)
        this.chance = 1
    }

    defence() {
        this.attack = Math.random(this.attack * 0.5)
        this.hp = Math.random(this.hp * 2.5)
        this.chance = this.chance * 2

    }
    attackStence() {
        this.attack = Math.round(this.attack * 1.4)
        this.hp = Math.round(this.hp * 0.75)
    }
    hit(boss, damage) {
        console.log("");
        console.log(this.name + " drb " + boss.name + " b " + damage);
        boss.takeDamage(damage)

    }
}
class Warrior extends Hero {
    constructor(name, hp, attack) {
        super(name, hp, attack)
        this.rage = 0
    }
    play(boss) {
        this.rage++
        if (this.rage == 4) {
            console.log(this.name + " t3assab ");
            this.hit(boss, Math.round(this.attack * 1.25))
            this.rage = 0
        } else {
            this.hit(boss, this.attack)
        }
        console.log(this.name + " rage: " + this.rage);

    }
}

class Mage extends Hero {
    constructor(name, hp, attack) {
        super(name, hp, attack)
        this.mana = random([7, 9, 11])
    }
    play(boss) {
        if (this.name >= 2) {
            this.name -= 2
            this.hit(this.name + " b9a lih " + this.mana)
        } else {
            this.name += 7
            console.log(this.name + " kayrtah, daba 3ado f mana : " + this.mana);
        }
    }
}
class Archer extends Hero {
    constructor(name, hp, attack) {
        super(name, hp, attack)
        this.arrows = random([7, 8, 9, 10, 11])
    }
    play(boss) {
        if (this.arrows >= 2) {
            this.arrows -= 2
            this.hit(boss, this.attack)
            this.arrows += 1
            console.log(this.name + " b9a lih " + this.arrows + " arrows.");
        } else {
            this.arrows += 6
            console.log(this.name + " kayjma3 o db 3ado " + this.arrows + " arrows");
        }
    }
}
class Boss extends Character {
    constructor(name, hp, attack) {
        super(name, hp, attack)
        this.maxHp = hp
    }
}

// functions
function random(list) {
    return list[Math.floor(Math.random() * list.length)]
}

function clean(text) {
    return text.toLowerCase().replaceAll(" ", " ")
}
function askName(type) {
    let name = ""
    while (name == "") {
        name = prompt("smya ta3 " + type + " : ").trim()
    }
    return name
}

function askNumber(question, max) {
    let value = Number(prompt(question + " (1- " + max + " ):"))
    while (!Number.isInteger(value || value < 1 || value > max)) {
        value = Number(prompt("ghalat, 3awad dakhal ra9am bin 1 o " + max + " :"))
    }
    return value
}

// the bosses
let sauron = new Boss("Saouron", 900, 60)
let chronos = new Boss("Chronos", 800, 70)
let lilith = new Boss("Lilith", 1000, 55)

let boss = random([sauron, chronos, lilith])

console.log("l boss hwa " + boss.name + " : " + boss.hp + " HP, " + boss.attack + " attack.");

//  the heroes
let totalHp = 600
let totalAttack = 150

console.log("3adkom " + totalHp + " HP o " + totalAttack + " attack bach t9asmohom 3likom .");

let warriorName = askName("Warrior")
let warriorHp = askNumber("HP dyal " + warriorName, totalAttack - 2)
let warriorAttack = askNumber("Attack dyal " + warriorName, totalAttack - 2)

totalHp -= warriorHp
totalAttack -= warriorAttack

let mageName = askName("Mage")
let mageHp = askNumber("HP dyal " + mageName, totalHp - 1)
let mageAttack = askNumber("Attack dyal " + mageName, totalAttack - 1)

totalHp -= mageHp
totalAttack -= mageAttack

let archerName = askName("Archer")
console.log(archerName + " ayakhode dakchi li b9a li how : " + totalHp + " HP " + totalAttack + " Attack.");

let heroes = [
    new Warrior(warriorName, warriorHp, warriorAttack),
    new Mage(mageName, mageHp, mageAttack),
    new Archer(archerName, totalHp, totalAttack)
]
