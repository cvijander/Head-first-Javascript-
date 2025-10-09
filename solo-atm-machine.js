let balance = 1000;
let amountToTake = 750; 
const LIMIT_PER_TRANSACTION = 200;

while (amountToTake > 0)
{
    if (balance < LIMIT_PER_TRANSACTION)
    {
        console.log("You balance is smaller than amount you want to take ");
        break;
    }
    else 
    {
        balance = balance - LIMIT_PER_TRANSACTION;
        amountToTake = amountToTake - LIMIT_PER_TRANSACTION;
        console.log(`You have succesfully taken ${LIMIT_PER_TRANSACTION}. Your new balance is ${balance}`);
    }

}

alert (`You have left with ${balance}`);