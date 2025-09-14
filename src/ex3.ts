type Callback =(value:number) =>void;
function processArray(arr:number[],callback:Callback):void{
    arr.forEach((value,index) => {
        setTimeout(() => {
            callback(value);
        },1000*(index +1));
    });
}
const printElement: Callback = (num) => {
    console.log("Phan tu thu:",num);
    
}
processArray([1,2,3,4,5,6],printElement);