type Callback = (result:boolean) => void;
function checkCondition(condition:boolean,cb:Callback):void {
    setTimeout(() =>{
        cb(condition);
    },1000)
}
const display:Callback = (result) => {
    console.log("Dieu kien tra ve:",result);
    
}
checkCondition(true,display);
checkCondition(false,display);