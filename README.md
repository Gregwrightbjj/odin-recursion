# Project 14 · Odin Recursion

This terminal project practices solving a problem by giving a smaller version of it to the same function. Node.js runs the JavaScript file and checks its answers. The first checkpoint is Fibonacci, where a loop and a recursive function build the same list. [The Odin Project assignment](https://www.theodinproject.com/lessons/javascript-recursion)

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

## Next checkpoint

Merge Sort will use the same smaller-problem idea to sort a list. [Project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-recursion.md)
