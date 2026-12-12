// Node provides this checker. It stops the script if an actual list
// differs from the list we expected.
const assert = require("node:assert/strict");

function merge(left, right) {
    // Build a fresh result. The two indexes are bookmarks.
    // Position 0 is the first number in each sorted list.
    const merged = [];
    let leftIndex = 0;
    let rightIndex = 0;

    // Keep comparing while both bookmarks still point to a number.
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            // Copy the left number if it's smaller or tied.
            // Move only the left bookmark. The right number still needs its turn.
            merged.push(left[leftIndex]);
            leftIndex += 1;
        } else {
            // Copy the right number and move only the right bookmark.
            // This is how 4 can wait while we copy 2 and then 3.
            merged.push(right[rightIndex]);
            rightIndex += 1;
        }
    }

    // One side has run out. slice(index) copies the unused numbers
    // from that bookmark to the end. It returns [] for the used-up side.
    // concat adds the remaining numbers to the result in order.
    return merged.concat(left.slice(leftIndex), right.slice(rightIndex));
}

function mergeSort(numbers) {
    // Base case. Zero or one number is already sorted.
    // Calling slice() with no arguments returns a copy of the list.
    if (numbers.length <= 1) {
        return numbers.slice();
    }

    // Find where to split. For four numbers, the split point is 2.
    // slice(0, 2) copies positions 0 and 1. slice(2) copies the rest.
    // Math.floor rounds down when the list has an odd number of items.
    const middle = Math.floor(numbers.length / 2);
    const left = numbers.slice(0, middle);
    const right = numbers.slice(middle);

    // Ask the same function to sort each smaller list.
    // The left call finishes before the right call starts.
    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);

    // Both answers are sorted now, so the helper can join them.
    return merge(sortedLeft, sortedRight);
}

// Each pair holds an input from Odin and the answer we expect back.
const cases = [
    [[], []],
    [[73], [73]],
    [[1, 2, 3, 4, 5], [1, 2, 3, 4, 5]],
    [[3, 2, 1, 13, 8, 5, 0, 1], [0, 1, 1, 2, 3, 5, 8, 13]],
    [[105, 79, 100, 110], [79, 100, 105, 110]],
];

for (const [input, expected] of cases) {
    // Save a copy so we can check the original order after sorting.
    const original = input.slice();
    const actual = mergeSort(input);

    // Check the sorted answer and confirm the input stayed the same.
    assert.deepEqual(actual, expected);
    assert.deepEqual(input, original);

    // Turn each array into text so it prints on one line in the terminal.
    console.log(JSON.stringify(input), "→", JSON.stringify(actual));
}

console.log("Merge Sort: 5 cases passed. All inputs stayed unchanged.");