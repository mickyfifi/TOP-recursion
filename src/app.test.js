const { fibs, fibsRec, mergeSort } = require('./app');

describe('fibonacci', () => {

    test('fibs - arg zero', () => {
        expect(fibs(0)).toEqual([]);
    });

    test('fibs - arg one', () => {
        expect(fibs(1)).toEqual([0]);
    });

    test('fibs - arg three', () => {
        expect(fibs(3)).toEqual([0, 1, 1]);
    });

    test('fibs - arg five', () => {
        expect(fibs(5)).toEqual([0, 1, 1, 2, 3]);
    });

    test('fibs - arg eight', () => {
        expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });

    test('fibsRec - arg zero', () => {
        expect(fibsRec(0)).toEqual([]);
    });

    test('fibsRec - arg one', () => {
        expect(fibsRec(1)).toEqual([0]);
    });

    test('fibsRec - arg three', () => {
        expect(fibsRec(3)).toEqual([0, 1, 1]);
    });

    test('fibsRec - arg five', () => {
        expect(fibsRec(5)).toEqual([0, 1, 1, 2, 3]);
    });

    test('fibsRec - arg eight', () => {
        expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });

});

describe('merge sort array', () => {

    test('empty', () => {
        expect(mergeSort([])).toEqual([]);
    });

    test('one value only - template', () => {
        expect(mergeSort([73])).toEqual([73]);
    });

    test('two values', () => {
        expect(mergeSort([7, 3])).toEqual([3, 7]);
    });

    test('three values', () => {
        expect(mergeSort([4, 10, 2])).toEqual([2, 4, 10]);
    });

    test('four values', () => {
        expect(mergeSort([4, 5, 2, 9])).toEqual([2, 4, 5, 9]);
    });

    test('five values', () => {
        expect(mergeSort([3, 8, 3, 1, 4])).toEqual([1, 3, 3, 4, 8]);
    });

    test('five values - template', () => {
        expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });

    test('eight values - template', () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });

    test('big four values - template', () => {
        expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
    });



});