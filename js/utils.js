export function findMaxValueInArray(array) {
    if (!array || array.length === 0) {
        return null;
    }
    return Math.max(...array);
}

export function findMinValueInArray(array) {
    if (!array || array.length === 0) {
        return null;
    }
    return Math.min(...array);
}

export function findAverageValueInArray(array) {
    if (!array || array.length === 0) {
        return null;
    }
    const sum = array.reduce((acc, val) => acc + val, 0);
    return sum / array.length;
}
