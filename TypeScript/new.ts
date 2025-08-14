// // type Buttons = {
// //     up: string,
// //     right: string,
// //     down: string,
// //     left: string
// // }

// // type last = Buttons & {
// //     x: boolean
// // }

// // function getActions(btns:last) {
// //     console.log(btns.up);
// //     console.log(btns.right);
// //     console.log(btns.down);
// //     console.log(btns.left);
// // }


// // getActions({up:"up", right:"right", down:"down", left:"left", x:true});

// // let article: readonly [number, string] = [1, "two"];

// // console.log(article);

// // function a(): number {
// //     return 1
// // }

// // let data: any = 100;
// // console.log(<string>data);

// // let obj: {
// //     name?: string
// // } = {
// //     name: "m"
// // }

// interface User {
//     id: number;
//     name: string;
//     sayHello() : string;
//     say: () => number ;
// }

// // let customer: User = {
// //     id: 0,
// //     name: "ahmed",
// //     sayHello() {return "hello"} ,
// //     say: () => "h"
// // }

// // customer.say();


// class customer implements User {
//     private static i = 0;
    
//     constructor(public id = 1, public name: string) {}

//     log(): void {
//         console.log();
//     }
//     sayHello(): string {
//         return "hello";
//     }
//     say: () => number = () => 1;
// }


// let a = new customer(0,"a");
// a.id = 5;
// console.log(a.id);


// // Edit The Interface To Fix The Problems
// interface Member {
//     id: (number | string);
//     username: string;
//     country?: string;
//     readonly state: boolean;
//     getName(): string
//   }
  
//   // Do Not Edit The Code Below
//   let user: Member = { // Property 'country' is missing in type
//     id: 100,
//     username: "Elzero",
//     state: true,
//     getName() { // 'getName' does not exist in type 'Member'
//       return this.username;
//     }
//   }
  
//   user.id = 200;
//   user.id = "200"; // Type 'string' is not assignable to type 'number'
//   user.state = false; // Cannot assign to 'state' because it is a read-only property

// Create Interface Here

// interface Client {
//     id:number;
//     username: string;
//     active: boolean;
//     discount: number;
//     getPrice(price: number): number
// }
// // Do Not Edit The Code Below
// let client: Client = {
//     id: 100,
//     username: "Elzero",
//     active: true,
//     discount: 10,
//     getPrice(price: number) {
//       return price - this.discount;
//     }
//   }
  
//   console.log(`Client Id Is ${client.id}`);
//   console.log(`Client Name Is ${client.username}`);
//   console.log(`Client Has Dicount ${client.discount}`);
//   console.log(`Client Product After Discount Is ${client.getPrice(200)}`);


// Do Not Edit The Code Below
// interface Man {
//     title: string;
//     weight: number;
//     age: number;
//   }
  
//   interface Bird {
//     canFly: boolean;
//   }
  
//   let creature: Superman = {
//     title: "Superman",
//     weight: 100,
//     age: 500,
//     canFly: true,
//     bodyType: "Iron",
//     origin: "Krypton"
//   }

//   interface Superman extends Man, Bird {
//     bodyType: string;
//     origin: string;
//   }


// Create Class Here
// class Player {
//     public vipString: string = "VIP";
//     constructor(public name: string, public type: string, public level: (string | number), public vip?: boolean) {}
//     details(): string {
//         if(this.vip) {
//             return `${this.vipString} ${this.name}, Type Is ${this.type} Level Is ${this.level}`;
//         }else { return `${this.name}, Type Is ${this.type} Level Is ${this.level}`;}
//     }
// }

// // Do Not Edit The Code Below
// let player1 = new Player("Osama", "Mage", 90, true);
// let player2 = new Player("Shady", "Archer", "85", false);
// let player3 = new Player("Amr", "Fighter", 50, true);
// let player4 = new Player("Mahmoud", "Assassin", 77);

// console.log(player1.details()); // VIP Osama, Type Is Mage Level Is 90
// console.log(player2.details()); // Shady, Type Is Archer Level Is 85
// console.log(player3.details()); // VIP Amr, Type Is Fighter Level Is 50
// console.log(player4.details()); // Mahmoud, Type Is Assassin Level Is 77


// class Show {
//     constructor (private _title: string) {}
//     get(): string { return this._title;}
//     set(title: string): void { this._title = title;}
//   }
  
//   let tester = new Show("Elzero");
  
//   console.log(tester.get()); // Property 'title' does not exist on type 'Show'
//   tester.set("Osama"); // Property 'title' does not exist on type 'Show'
//   console.log(tester.get()); // Property 'title' does not exist on type 'Show'


abstract class Food {
    constructor(public title: string) {}

    abstract cook(): void ;
    getCooked(): void {
        console.log("cooked");
    }
}