type Callback = () => void;

function delayedCallback(cb: Callback, delay: number): void {
    setTimeout(() => {
        cb();
    }, delay);
}

const sayHello: Callback = () => {
    console.log("Hello ");
};

delayedCallback(sayHello, 2000);