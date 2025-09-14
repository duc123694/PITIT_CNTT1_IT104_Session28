function myFilter<T>(
    arr: T[],
    value: T,
    callback: (element: T, value: T) => boolean
): T[] {
    const result: T[] = [];

    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i]!, value)) {
            result.push(arr[i]!);
        }
    }

    return result;
}
const numbers: number[] = [1, 2, 2, 3, 4, 5, 6];

const callback = (element: number, value: number): boolean => element === value;

console.log(myFilter(numbers, 2, callback));
console.log(myFilter(numbers, 10, callback));