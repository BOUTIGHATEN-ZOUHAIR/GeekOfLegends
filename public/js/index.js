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

    defense() {
        this.attack = Math.round(this.attack * 0.5)
        this.hp = Math.round(this.hp * 2.5)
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
        if (this.rage >= 4) {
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
        this.maxMana = 11
    }
    play(boss) {
        if (this.mana >= 2) {
            this.mana -= 2
            this.hit(boss, this.attack)
            console.log(this.name + " b9a lih " + this.mana + " mana");
        } else {
            this.mana = Math.min(this.mana + 7, this.maxMana)
            console.log(this.name + " kayrtah, daba 3ado f mana : " + this.mana + "  mana");
        }
    }
}
class Archer extends Hero {
    constructor(name, hp, attack) {
        super(name, hp, attack)
        this.arrows = random([7, 8, 9, 10, 11])
        this.maxArrows = 11
    }
    play(boss) {
        if (this.arrows >= 2) {
            this.arrows -= 2
            this.hit(boss, this.attack)
            this.arrows += 1
            console.log(this.name + " b9a lih " + this.arrows + " arrows.");
        } else {
            this.arrows = Math.min(this.arrows + 6, this.maxArrows)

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
    return text.trim().toLowerCase()
}
function askName(type) {
    let name = ""
    while (name == "") {
        let answer = prompt("smya ta3 " + type + " : ")
        if (answer !== null) {
            name = answer.trim()
        }
    }
    return name
}

function askNumber(question, max) {
    let value = Number(prompt(question + " (1- " + max + " ):"))
    while (!Number.isInteger(value) || value < 1 || value > max) {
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
let totalAttack = 200

console.log("3adkom " + totalHp + " HP o " + totalAttack + " attack bach t9asmohom 3likom .");

let warriorName = askName("Warrior")
let warriorHp = askNumber("HP dyal " + warriorName, totalHp - 2)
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

for (let i = 0; i < heroes.length; i++) {
    let hero = heroes[i]
    let stance = clean(prompt("stace dyal " + hero.name + " (attack / defense / normal):") || "")
    while (stance != "attack" && stance != "defense" && stance != "normal") {
        stance = clean(prompt("Kteb attack ola defense ola normal: "))
    }

    if (stance == "attack") {
        hero.attackStence()
    } else if (stance == "defense") {
        hero.defense()
    }
    console.log(hero.name + " : " + hero.hp + " HP " + hero.attack + " attack .");

}

//  The Battle
while (heroes.length > 0 && boss.hp > boss.maxHp * 0.2) {
    prompt(" dghat enter ")
    for (let i = 0; i < heroes.length; i++) {
        if (boss.hp > boss.maxHp * 0.2) {
            if (heroes[i].hp > 0) {
                heroes[i].play(boss)
            }
        }
    }
    if (boss.hp > boss.maxHp * 0.2) {
        let targets = []
        for (let i = 0; i < heroes.length; i++) {
            if (heroes[i].hp > 0) {
                for (let j = 0; j < heroes[i].chance; j++) {
                    targets.push(heroes[i])
                }
            }
        }

        let target = random(targets)

        console.log("");
        console.log(boss.name + " hjam 3la " + target.name);
        target.takeDamage(boss.attack)

        if (target.hp == 0) {
            console.log(target.name + " mat");
            heroes.splice(heroes.indexOf(target), 1)
        }

    }
}

//  mrhlat l2ss2illa (riddle)

if (heroes.length > 0) {

    let indexQuestion = 'what is the index of the first "i" in this question? '
    let riddle = random([
        { question: indexQuestion, answers: [String(indexQuestion.indexOf("i"))] },
        { question: "hajit 3la sad bant sad li katgol une foit tbda tdwi matb9ach ana idan ana chkon? ", answers: ["samt", "Silence", "skat", "s9il"] },
        { question: "hajitak 3la jarbitna matdwa oflossna maythassbo okhon ahona mn hna lhna, achnahoma ?", answers: ["sma , njom ol9amar"] },
        { question: "achno lkharij ta3 Math.floor(1.3 * 10) ?", answers: [String(Math.floor(1.3 * 10))] }
    ])

    let tries = 3
    let win = false
    console.log("");
    console.log(boss.name + " kayswlkom " + riddle.question);

    while (tries > 0 && !win) {

        let answer = clean(prompt("jawb ( " + tries + " mohawalat): ") || "")
        for (let i = 0; i < riddle.answers.length; i++) {
            if (answer == clean(riddle.answers[i])) {
                win = true
                break
            }
        }
        tries--
    }

    if (win) {
        boss.hp = 0
        console.log("barvo ljwab shih " + boss.name + " tghlab");

    } else {
        for (let i = 0; i < heroes.length; i++) {
            heroes[i].hp = 0
            console.log(heroes[i].name + " mat");
        }
        console.log(boss.name + " rbah");

    }

} else {
    console.log(" kolchi mat. " + boss.name + " rabh");
    console.log(" Game Over");

}
