# Project 14 · Odin Recursion

This terminal project practices solving a problem by giving a smaller version of it to the same function. Node.js runs the JavaScript files and checks their answers. Fibonacci builds the same list with a loop and with recursion. Merge Sort puts a list in order by sorting and joining smaller pieces. [The Odin Project assignment](https://www.theodinproject.com/lessons/javascript-recursion)

## Run Fibonacci

Open Ubuntu WSL in your `odin-recursion` folder.

```bash
# Test five lengths with both Fibonacci functions. Expect 10 checks passed.
node fibonacci.js

# Show when the recursive calls start. Expect seven messages and then eight numbers.
node fibonacci.js --trace
```

## What those results mean

Both functions return five numbers when you pass `5`, giving `[0, 1, 1, 2, 3]`. The loop adds one number per turn. The recursive version asks for a shorter list and adds one number after that list comes back. For example, the call for three gets `[0, 1]` from the call for two, adds `0 + 1`, and returns `[0, 1, 1]`.

In the regular run, the script checks both functions at five lengths, giving ten checks. The trace run calls `fibsRec(8)` once. Each call prints its message as it starts, from eight down to two. The call for two returns `[0, 1]` together. Six waiting calls add one number each, so the last line shows eight terms.

If Node says it cannot find `fibonacci.js`, check that you are inside `odin-recursion` and the file is saved there. If an assertion fails, compare the expected list with the actual list printed in the error.

## Run Merge Sort

```bash
# Run Odin’s five sorting cases. Expect 5 cases passed and unchanged input lists.
node merge-sort.js
```

### What you just did

`mergeSort` splits `[4, 1, 3, 2]` and sorts the two halves. `merge` takes the smallest unused number from `[1, 4]` and `[2, 3]` until the new result is `[1, 2, 3, 4]`. In the terminal, `5 cases passed` means Node checked the returned order and the original input order for all five examples. That includes a list with two `1`s, so the sort keeps both copies.

Fibonacci asks for one shorter list and adds a number. Merge Sort asks for two sorted halves and joins the answers. [Full project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-recursion.md)

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| The trace prints seven messages and returns eight terms. | That is expected. The call for two terms returns `0` and `1` together. | Count the entries on the final line. The earlier lines count calls from eight down to two. |
| Merge Sort returns the right order but reports an assertion error. | The original list may have changed. The tests also check that the input stayed as it was. | Compare the terminal’s actual and expected arrays. If it shows the original input changed, check whether splitting or merging writes into that input. |

**How to read it.** Compare the normal result and the trace separately. In the trace, each message counts a function call. The last line contains the numbers the function returned.
