let currentFloor = 0;
const LAST_FLOOR = 10;
let peopleInElevator = 0;
const elevatorCapacity = 5;



while (currentFloor !== LAST_FLOOR)
{
   let random = Math.random();
    
    console.log(`We are at the ${currentFloor} floor.Door are opening .. .`);
     

     if(random < 0.5 && peopleInElevator < elevatorCapacity) {
        peopleInElevator ++;
        console.log(`There are now ${peopleInElevator} people in elevator`);        
     }
     else if (peopleInElevator > 0) 
     {
        peopleInElevator --;
        console.log(`There is one pasenger leaving a elevator , so now there is ${peopleInElevator}`);
        
     }
     currentFloor++;

}

console.log(`You have reached a last floor`);