export type Sample = { input: string; output: string };

export type Challenge = {
  topicId: string;
  title: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  samples: Sample[];
  starters: Record<string, string>;
};

const searchSamples: Sample[] = [
  { input: "5\n1 3 4 7 9\n7\n", output: "3" },
  { input: "5\n1 3 4 7 9\n2\n", output: "-1" },
];

const sortSamples: Sample[] = [
  { input: "3\n4 1 3\n", output: "1 3 4" },
  { input: "4\n5 1 4 2\n", output: "1 2 4 5" },
];

const searchStarters: Record<string, string> = {
  python: `n = int(input())
nums = list(map(int, input().split()))
target = int(input())

lo, hi = 0, n - 1
answer = -1
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target:
        answer = mid
        break
    if nums[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1

print(answer)
`,
  javascript: `const fs = require("fs");
const lines = fs.readFileSync(0, "utf8").trim().split(/\\n/);
const n = Number(lines[0]);
const nums = lines[1].split(" ").map(Number);
const target = Number(lines[2]);

let lo = 0;
let hi = n - 1;
let answer = -1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (nums[mid] === target) {
    answer = mid;
    break;
  }
  if (nums[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
console.log(answer);
`,
  typescript: `import { readFileSync } from "fs";

const lines = readFileSync(0, "utf8").trim().split(/\\n/);
const n = Number(lines[0]);
const nums = lines[1].split(" ").map(Number);
const target = Number(lines[2]);

let lo = 0;
let hi = n - 1;
let answer = -1;
while (lo <= hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (nums[mid] === target) {
    answer = mid;
    break;
  }
  if (nums[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
console.log(answer);
`,
  java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = in.nextInt();
        int target = in.nextInt();
        int lo = 0, hi = n - 1, answer = -1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (nums[mid] == target) { answer = mid; break; }
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        System.out.println(answer);
    }
}
`,
  c: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int nums[100];
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    int target;
    scanf("%d", &target);
    int lo = 0, hi = n - 1, answer = -1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) { answer = mid; break; }
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    printf("%d\\n", answer);
    return 0;
}
`,
  cpp: `#include <iostream>
#include <vector>
int main() {
    int n;
    std::cin >> n;
    std::vector<int> nums(n);
    for (int i = 0; i < n; i++) std::cin >> nums[i];
    int target;
    std::cin >> target;
    int lo = 0, hi = n - 1, answer = -1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) { answer = mid; break; }
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    std::cout << answer << "\\n";
}
`,
  go: `package main

import "fmt"

func main() {
    var n, target int
    fmt.Scan(&n)
    nums := make([]int, n)
    for i := 0; i < n; i++ {
        fmt.Scan(&nums[i])
    }
    fmt.Scan(&target)
    lo, hi, answer := 0, n-1, -1
    for lo <= hi {
        mid := (lo + hi) / 2
        if nums[mid] == target {
            answer = mid
            break
        }
        if nums[mid] < target {
            lo = mid + 1
        } else {
            hi = mid - 1
        }
    }
    fmt.Println(answer)
}
`,
  rust: `use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    let mut lines = stdin.lock().lines();
    let n: i32 = lines.next().unwrap().unwrap().trim().parse().unwrap();
    let nums: Vec<i32> = lines.next().unwrap().unwrap()
        .split_whitespace().map(|s| s.parse().unwrap()).collect();
    let target: i32 = lines.next().unwrap().unwrap().trim().parse().unwrap();
    let _ = n;
    let (mut lo, mut hi) = (0, nums.len() as i32 - 1);
    let mut answer = -1;
    while lo <= hi {
        let mid = (lo + hi) / 2;
        let value = nums[mid as usize];
        if value == target { answer = mid; break; }
        if value < target { lo = mid + 1; } else { hi = mid - 1; }
    }
    println!("{answer}");
}
`,
  kotlin: `fun main() {
    val n = readLine()!!.toInt()
    val nums = readLine()!!.split(" ").map { it.toInt() }
    val target = readLine()!!.toInt()
    var lo = 0
    var hi = n - 1
    var answer = -1
    while (lo <= hi) {
        val mid = (lo + hi) / 2
        if (nums[mid] == target) { answer = mid; break }
        if (nums[mid] < target) lo = mid + 1 else hi = mid - 1
    }
    println(answer)
}
`,
  bash: [
    "read n",
    "read -a nums",
    "read target",
    "lo=0",
    "hi=$((n - 1))",
    "answer=-1",
    'while [ "$lo" -le "$hi" ]; do',
    "  mid=$(((lo + hi) / 2))",
    '  if [ "${nums[mid]}" -eq "$target" ]; then',
    "    answer=$mid",
    "    break",
    '  elif [ "${nums[mid]}" -lt "$target" ]; then',
    "    lo=$((mid + 1))",
    "  else",
    "    hi=$((mid - 1))",
    "  fi",
    "done",
    'echo "$answer"',
    "",
  ].join("\n"),
};

const sortStarters: Record<string, string> = {
  python: `n = int(input())
nums = list(map(int, input().split()))
for i in range(1, n):
    key = nums[i]
    j = i - 1
    while j >= 0 and nums[j] > key:
        nums[j + 1] = nums[j]
        j -= 1
    nums[j + 1] = key
print(*nums)
`,
  javascript: `const fs = require("fs");
const lines = fs.readFileSync(0, "utf8").trim().split(/\\n/);
const n = Number(lines[0]);
const nums = lines[1].split(" ").map(Number);
for (let i = 1; i < n; i++) {
  const key = nums[i];
  let j = i - 1;
  while (j >= 0 && nums[j] > key) {
    nums[j + 1] = nums[j];
    j -= 1;
  }
  nums[j + 1] = key;
}
console.log(nums.join(" "));
`,
  typescript: `import { readFileSync } from "fs";

const lines = readFileSync(0, "utf8").trim().split(/\\n/);
const n = Number(lines[0]);
const nums = lines[1].split(" ").map(Number);
for (let i = 1; i < n; i++) {
  const key = nums[i];
  let j = i - 1;
  while (j >= 0 && nums[j] > key) {
    nums[j + 1] = nums[j];
    j -= 1;
  }
  nums[j + 1] = key;
}
console.log(nums.join(" "));
`,
  java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = in.nextInt();
        for (int i = 1; i < n; i++) {
            int key = nums[i], j = i - 1;
            while (j >= 0 && nums[j] > key) {
                nums[j + 1] = nums[j];
                j -= 1;
            }
            nums[j + 1] = key;
        }
        for (int i = 0; i < n; i++) {
            if (i > 0) System.out.print(" ");
            System.out.print(nums[i]);
        }
        System.out.println();
    }
}
`,
  c: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int nums[100];
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    for (int i = 1; i < n; i++) {
        int key = nums[i], j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j -= 1;
        }
        nums[j + 1] = key;
    }
    for (int i = 0; i < n; i++) {
        if (i) printf(" ");
        printf("%d", nums[i]);
    }
    printf("\\n");
    return 0;
}
`,
  cpp: `#include <iostream>
#include <vector>
int main() {
    int n;
    std::cin >> n;
    std::vector<int> nums(n);
    for (int i = 0; i < n; i++) std::cin >> nums[i];
    for (int i = 1; i < n; i++) {
        int key = nums[i], j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j -= 1;
        }
        nums[j + 1] = key;
    }
    for (int i = 0; i < n; i++) {
        if (i) std::cout << " ";
        std::cout << nums[i];
    }
    std::cout << "\\n";
}
`,
  go: `package main

import "fmt"

func main() {
    var n int
    fmt.Scan(&n)
    nums := make([]int, n)
    for i := 0; i < n; i++ {
        fmt.Scan(&nums[i])
    }
    for i := 1; i < n; i++ {
        key := nums[i]
        j := i - 1
        for j >= 0 && nums[j] > key {
            nums[j+1] = nums[j]
            j--
        }
        nums[j+1] = key
    }
    for i, value := range nums {
        if i > 0 {
            fmt.Print(" ")
        }
        fmt.Print(value)
    }
    fmt.Println()
}
`,
  rust: `use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    let mut lines = stdin.lock().lines();
    let n: usize = lines.next().unwrap().unwrap().trim().parse().unwrap();
    let mut nums: Vec<i32> = lines.next().unwrap().unwrap()
        .split_whitespace().map(|s| s.parse().unwrap()).collect();
    let _ = n;
    for i in 1..nums.len() {
        let key = nums[i];
        let mut j = i;
        while j > 0 && nums[j - 1] > key {
            nums[j] = nums[j - 1];
            j -= 1;
        }
        nums[j] = key;
    }
    let line = nums.iter().map(|v| v.to_string()).collect::<Vec<_>>().join(" ");
    println!("{line}");
}
`,
  kotlin: `fun main() {
    val n = readLine()!!.toInt()
    val nums = readLine()!!.split(" ").map { it.toInt() }.toMutableList()
    for (i in 1 until n) {
        val key = nums[i]
        var j = i - 1
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j]
            j -= 1
        }
        nums[j + 1] = key
    }
    println(nums.joinToString(" "))
}
`,
  bash: [
    "read n",
    "read -a nums",
    "for ((i = 1; i < n; i++)); do",
    '  key=${nums[i]}',
    "  j=$((i - 1))",
    '  while [ "$j" -ge 0 ] && [ "${nums[j]}" -gt "$key" ]; do',
    '    nums[$((j + 1))]=${nums[j]}',
    "    j=$((j - 1))",
    "  done",
    "  nums[$((j + 1))]=$key",
    "done",
    'echo "${nums[@]}"',
    "",
  ].join("\n"),
};

export const challenges: Challenge[] = [
  {
    topicId: "binary-search",
    title: "Binary Search",
    statement:
      "The array is sorted in increasing order. Return the index of the target, or -1 if it is not there. Use binary search: each step keeps only the half that can still hold the target.",
    inputFormat: "First line: n, the length. Second line: n integers. Third line: the target.",
    outputFormat: "One integer, the index, or -1.",
    samples: searchSamples,
    starters: searchStarters,
  },
  {
    topicId: "sorting",
    title: "Insertion Sort",
    statement:
      "Sort the numbers into increasing order with insertion sort. Grow a sorted prefix, and slide each new value left until it sits in the right hole.",
    inputFormat: "First line: n. Second line: n integers.",
    outputFormat: "The sorted numbers on one line, separated by spaces.",
    samples: sortSamples,
    starters: sortStarters,
  },
];

export function challengeFor(topicId: string): Challenge | undefined {
  return challenges.find((challenge) => challenge.topicId === topicId);
}

export function starterFor(languageId: string, topicId: string): string | undefined {
  return challengeFor(topicId)?.starters[languageId];
}
