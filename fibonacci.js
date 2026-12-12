// Node provides this testing tool. It stops the script if two arrays differ.
const assert = require("node:assert/strict");

// Node puts words typed after the filename in process.argv.
// Adding --trace tells this file to run only Odin's tracing demo.
const showTrace = process.argv.includes("--trace");

function checkCount(count) {
    // A length like -1 or 2.5 makes no sense for this exercise.
    // Reject it before a recursive call could keep stepping away from a base case.
    if (!Number.isInteger(count) || count < 0) {
        throw new RangeError("Enter a non-negative whole number of terms.");
    }
}

function fibs(count) {
    checkCount(count);

    // Start with the next value to add and the value that follows it.
    // The empty array also gives us the right result when count is zero.
    const sequence = [];
    let current = 0;
    let next = 1;

    for (let index = 0; index < count; index += 1) {
        sequence.push(current);

        // Work out the next pair before either original value gets replaced.
        const following = current + next;
        current = next;
        next = following;
    }

    return sequence;
}

function fibsRec(count) {
    // This line runs as soon as each call starts, including the base case.
    if (showTrace) {
        console.log("This was printed recursively");
    }

    checkCount(count);

    // Base cases give back arrays straight away. Two terms give us the
    // starting pair needed to calculate the next Fibonacci number.
    if (count === 0) return [];
    if (count === 1) return [0];
    if (count === 2) return [0, 1];

    // Ask for one fewer term. This call waits for that shorter array.
    const shorter = fibsRec(count - 1);
    const lastIndex = shorter.length - 1;

    // Add the last two values to get the missing term. The shorter array
    // belongs to this call chain, so we can extend it with push.
    shorter.push(shorter[lastIndex - 1] + shorter[lastIndex]);
    return shorter;
}

if (showTrace) {
    // Call the recursive function only once so we can count its calls.
    console.log(fibsRec(8));
} else {
    const cases = [
        [0, []],
        [1, [0]],
        [2, [0, 1]],
        [5, [0, 1, 1, 2, 3]],
        [8, [0, 1, 1, 2, 3, 5, 8, 13]],
    ];

    for (const [count, expected] of cases) {
        const iterative = fibs(count);
        const recursive = fibsRec(count);

        // Compare the length, order, and value of every element to the expected array.
        assert.deepEqual(iterative, expected);
        assert.deepEqual(recursive, expected);

        console.log("Passed for count", count, "→", recursive);
    }

    console.log("Fibonacci: 10 checks passed.");
}