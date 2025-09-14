type Callback = (value:number) =>void;
function displayNumbers(callback:Callback , delay:number):void{
    let counter = 1;
    setInterval(() => {
        callback(counter);
        counter++;
    },delay)
}
const printNumber:Callback =(num) => {
    console.log("So thu tu:",num);
    
}
displayNumbers(printNumber,1000);