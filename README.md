# Project 14 · Odin Recursion

This project answers two questions. How do you build a list when each new number depends on the two before it? How do you sort a list by sorting smaller pieces first? Both exercises let you see **recursion** in action. Recursion is when a function calls itself with a smaller job. A **base case** is a job small enough that the function can answer it immediately. [Odin’s project assignment](https://www.theodinproject.com/lessons/javascript-recursion)

| Script | What you should see |
| --- | --- |
| `fibonacci.js` | The loop and recursive function both pass five input lengths, for **10 checks** in total. |
| `fibonacci.js --trace` | **Seven** call messages, followed by **eight** Fibonacci numbers. |
| `merge-sort.js` | **Five** sorted results. The checks also confirm each original list stayed in its original order. |

[Setup](#set-up-in-ubuntu-wsl) · [Fibonacci](#fibonacci-two-ways) · [Merge Sort](#merge-sort) · [Troubleshooting](#if-you-get-stuck) · [Full walkthrough with commented code and diagrams](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-recursion.md)

## Set up in Ubuntu WSL

You need **Node.js**, which runs JavaScript in the terminal, and **Git** if you want to clone the repo. We used a plain GitHub repo for this project. Node.js runs both scripts directly and supplies the built-in assertions that check their answers. An **assertion** compares the answer you got with the one you expected and stops the script if they differ.

If you already cloned the repo, open its `odin-recursion` folder in WSL. For a fresh copy, start in the folder where you want the repo and run the first two commands as well.

```bash
# For a fresh copy, clone over SSH. Expect a new odin-recursion folder.
git clone git@github.com:Gregwrightbjj/odin-recursion.git

# Enter the cloned project so Node can find the two scripts by name.
cd odin-recursion

# Check that Node runs. Expect a version beginning with v.
node --version

# Confirm you are in the project. Expect both scripts and README.md.
ls -- fibonacci.js merge-sort.js README.md
```

**What these commands do.** Git downloads the repository and its history into `odin-recursion`. The folder changes put the following project commands inside the clone. The version command prints what this terminal is actually running. The listing confirms whether the named files exist in that folder.

## Fibonacci two ways

Fibonacci starts with `0` and `1`. Each number after that is the sum of the previous two. When you ask for five terms, you get `[0, 1, 1, 2, 3]`. The input `5` means “give me five numbers.”

| Moment | Loop in `fibs(5)` | Recursion in `fibsRec(5)` |
| --- | --- | --- |
| Get started | Start an empty list. Keep `0` and `1` ready to use. | Ask for four terms, then three, then two. |
| Reach `[0, 1]` | Two passes have added the first two numbers. | The call for two terms gives back `[0, 1]` in one step. |
| Finish the list | Add one number per pass until the list has five. | As the answers come back, the waiting calls add `1`, then `2`, then `3`. |

**How to read it.** Follow one column from top to bottom. The loop adds to the list as it goes. The recursive version asks for smaller lists first, then adds the missing numbers on the way back.

```bash
# Test 0, 1, 2, 5, and 8 terms with both functions. Expect "Fibonacci: 10 checks passed."
node fibonacci.js

# Watch the calls start. Expect seven trace lines and then the eight-number list.
node fibonacci.js --trace
```

**What you just did.** The regular run checked both functions against the same expected lists. In trace mode, the messages count **calls**, from `fibsRec(8)` down to `fibsRec(2)`. The list at the end counts **numbers**. The call for two returns `[0, 1]` together, and each of the six waiting calls adds one number. That’s how seven calls give you eight numbers.

## Merge Sort

Merge Sort splits a list into halves until each piece is small enough to answer right away. A list with zero or one number is already sorted. Once two halves are sorted, the `merge` helper makes one new list by taking the smaller of the two numbers at the front.

```mermaid
flowchart TD
  A["Start with [4, 1, 3, 2]"] --> B["Left half [4, 1]"]
  A --> C["Right half [3, 2]"]
  B --> D["Split into [4] and [1], then merge to [1, 4]"]
  C --> E["Split into [3] and [2], then merge to [2, 3]"]
  D --> F["Merge to [1, 2, 3, 4]"]
  E --> F
```

**How to read it.** Start at the top. The two branches show the lists that get sorted separately. At the bottom, compare the fronts of `[1, 4]` and `[2, 3]`. Take `1`, then compare `4` with `2`. Take `2`, then `3`, then copy the remaining `4`.

```bash
# Run Odin’s five sorting cases. Expect "Merge Sort: 5 cases passed. All inputs stayed unchanged."
node merge-sort.js
```

**What you just did.** Node checked an empty list, a one-number list, an already sorted list, and two unsorted lists. One unsorted case contains two `1`s. The answer keeps both. For every case, Node also checks the input against a saved copy, which confirms sorting gave back a new result while keeping the original values in their original order.

**Why these two jobs use recursion differently.** Fibonacci asks for one smaller list and adds the next number when that answer comes back. Merge Sort asks for two sorted halves, then joins them in order. Divide and conquer here means split a big sorting problem into smaller problems, sort those pieces, and combine the answers. Both need a stopping point. Two Fibonacci terms already have a known answer, and a Merge Sort piece with a single item is already sorted.

## Project files

| File | What it does |
| --- | --- |
| [fibonacci.js](fibonacci.js) | Defines the two Fibonacci functions, compares their answers against five expected lists, and runs the optional trace. |
| [merge-sort.js](merge-sort.js) | Defines the split-and-sort function and the merge helper, then checks sorted results and original inputs. |

**Follow one example.** Walk through what would happen if you called `fibsRec(3)`. First it asks `fibsRec(2)` for a shorter list. That smaller call hands back `[0, 1]` immediately. The waiting call adds `0 + 1` to the end and returns `[0, 1, 1]`. That is **two calls** and **three numbers**, because the smallest call supplies two numbers together.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| Node says it cannot find a script. | The terminal may be in the wrong folder or the file may have a different name. | Confirm your terminal is in `odin-recursion` and use the file listing in the setup section to check both names. |
| The trace prints seven messages and returns eight terms. | The call for two returns both starting numbers. | Look for `0` and `1` at the start of the final list. |
| Node prints an assertion error. | A result differs from a list the script expected. | Read the actual and expected arrays in the error. For Merge Sort, check whether the failed assertion compares the sorted result or the original input. |

## What you just did

You solved two jobs by making them smaller. The loop and recursive Fibonacci versions both give `[0, 1, 1, 2, 3]` for five terms. Merge Sort splits a list, sorts the smaller halves, and joins them by taking the next smallest number. Passing the checks shows the methods give the expected answers.
