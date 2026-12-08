export const fibs = (n) => {
    if (n < 1) {
        return [];
    }

    if (n == 1) {
        return [0];
    }

    const result = [0, 1];


    for (let i = 2; i < n; i++) {
        result.push(result[i - 2] + result[i - 1]);
    }

    return result;
}

export const fibsRec = (n) => {

    if (n < 1) {
        return [];
    }

    if (n == 1) {
        return [0];
    }

    if (n == 2) {
        return [0, 1];
    }

    const result = [];

    const prevArr = fibsRec(n - 1);

    result.push(...prevArr);
    result.push(prevArr[(n - 1) - 2] + prevArr[(n - 1) - 1]);

    return result;
}

const merge = (leftArr, rightArr) => {
    const result = [];

    let left = 0;
    let right = 0;

    for (let i = 0; i < leftArr.length + rightArr.length; i++) {
        if (right >= rightArr.length || (left < leftArr.length && leftArr[left] <= rightArr[right]) ) {
            result.push(leftArr[left]);
            left++;
            continue;
        }

        result.push(rightArr[right]);
        right++;

    }

    return result;
}

export const mergeSort = (arr) => {
    
    if (arr.length == 0) {
        return [];
    }

    if (arr.length == 1) {
        return arr;
    }

    if (arr.length == 2) {
        if (arr[0] > arr[1]) {
            return [arr[1], arr[0]];
        }

        return arr;
    }

    const mid = Math.floor(arr.length/2);
    const leftArr = mergeSort([...arr].slice(0, mid));
    const rightArr = mergeSort([...arr].slice(mid, arr.length));

    return merge(leftArr, rightArr);

}
