let speed = 5000;
let altitude = 1000;
let fuel = 100; 
const PROBE_NAME = "Mars Explorer One";
let isGearsReadyForLanding = false;


while (altitude > 0 ) {
 
 console.log(`You current altitude: ${altitude} , your current speed ${speed} , remaining fuel ${fuel} %`);
 altitude = altitude - 100; 
 fuel = fuel - 5;
 speed = speed / 2;
 
 if (altitude <= 500)
 {
    isGearsReadyForLanding = true;
 }

 
}

function checkLandingResult(){
if (speed < 20 && isGearsReadyForLanding ==true)    {
            alert(" It was a perfect landing. ");
        }
    else 
        {
           alert(`Fail at the landing , and the speed is  ${speed}`);
    }
}

setTimeout(checkLandingResult,2000);


    
