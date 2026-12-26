// great classes
class Character{
    constructor(name, hp , attack){
        this.name = name,
        this.hp=hp,
        this.attack=attack
    }
    ateDamage(damage){
        this.hp-=damage
        if(this.hp<0){
            this.hp=0
        }
        console.log(this.name+" khser "+damage+" hp, b9a lih "+this.hp+" hp");
        
    }
}

class Hero extends Character{
    constructor(name, hp ,attack){
        super(name, hp, attack)
        this.chance = 1
    }
    
    defence(){

    }
    attackStence(){

    }
    hit(boss,damage){

    }
}
 class Warrior extends Hero{
    constructor(name, hp, attack){
        super(name, hp, attack)
        this.rage = 0
    }
    play(boss){

    }
 }

 class Mage extends hero {
    constructor(name, hp, attack){
        super(name,hp,attack)
        this.mana=random([7,9,11])
    }
    play(boss){

    }
 }
 class Archer extends Hero {
    constructor(name,hp,attack){
        super(name,hp,attack)
        this.arrows=random([7,8,9,10,11])
    }
    play(boss){

    }
 }
 class Boss extends Character{
    constructor(name,hp,attack){
        super(name,hp,attack)
        this.maxHp =hp
    }
 }