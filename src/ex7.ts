function myForEach<T>(
    array: T[],
    callback: (element: T, index: number, arr: T[]) => void
): void {
    for (let i = 0; i < array.length; i++) {
        callback(array[i]!, i, array);
    }
}
const numbers: number[] = [1, 2, 3, 4, 5, 6];

myForEach(numbers, (element, index, arr) => {
    console.log(`Vị trí: ${index} | Phần tử: ${element} | Mảng:`, arr);
});