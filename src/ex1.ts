type CallbackType = (result: number) => void;

const calculate = (a: number, b: number, callBack: CallbackType): void => {
  const sum: number = a + b;
  callBack(sum);
};

const handleSum: CallbackType = (result: number): void => {
  console.log("Tổng của a và b là:", result);
};

calculate(5, 7, handleSum);
