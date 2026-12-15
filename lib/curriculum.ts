import { courseSnippet, aiTopics } from "./courses";
import { dsaSnippet, dsaTopics } from "./dsa";

export type Level = "beginner" | "comfortable" | "sharp";
export type Mode = "learn" | "fix" | "drill";
export type Coach = "guide" | "show";

export type Language = {
  id: string;
  name: string;
  family: string;
  note: string;
  fence: string;
};

export type Topic = {
  id: string;
  title: string;
  summary: string;
  idea: string;
  logic: string;
  cost?: string;
  mistakes: string[];
  drill: { prompt: string; answer: string };
  snippet: string;
  keywords: string[];
  track?: "dsa" | "basics" | "ai";
};

export type SnippetKey =
  | "hello"
  | "values"
  | "decisions"
  | "loops"
  | "functions"
  | "collections"
  | "errors"
  | "logic";

export const levels: { id: Level; label: string; hint: string }[] = [
  { id: "beginner", label: "Beginner", hint: "Plain words, one idea at a time" },
  { id: "comfortable", label: "Comfortable", hint: "Short examples, fewer definitions" },
  { id: "sharp", label: "Sharp", hint: "Edge cases and precise language" },
];

export const languages: Language[] = [
  { id: "python", name: "Python", family: "Script", note: "A clear first language, and still used everywhere.", fence: "python" },
  { id: "javascript", name: "JavaScript", family: "Web", note: "The language of the browser, and of Node.", fence: "javascript" },
  { id: "typescript", name: "TypeScript", family: "Web", note: "JavaScript with types you can check before you run.", fence: "typescript" },
  { id: "java", name: "Java", family: "Classic", note: "Explicit types, classes, and a huge ecosystem.", fence: "java" },
  { id: "c", name: "C", family: "Systems", note: "Close to the machine. You manage memory yourself.", fence: "c" },
  { id: "cpp", name: "C++", family: "Systems", note: "C's speed with stronger tools for structure.", fence: "cpp" },
  { id: "go", name: "Go", family: "Systems", note: "Small language, clear concurrency, fast builds.", fence: "go" },
  { id: "rust", name: "Rust", family: "Systems", note: "The compiler helps you keep memory safe.", fence: "rust" },
  { id: "kotlin", name: "Kotlin", family: "Classic", note: "Concise, and a common choice on the JVM and Android.", fence: "kotlin" },
  { id: "sql", name: "SQL", family: "Data", note: "You describe the result you want from tables.", fence: "sql" },
  { id: "html", name: "HTML & CSS", family: "Web", note: "Structure and presentation, not general logic.", fence: "html" },
  { id: "bash", name: "Bash", family: "Tools", note: "Glue for files, programs, and the terminal.", fence: "bash" },
  { id: "other", name: "Any other", family: "Ask", note: "Name it in chat. Quill can teach languages beyond this list.", fence: "text" },
];

const foundationTopics: Topic[] = [
  {
    id: "program",
    title: "How a program runs",
    summary: "Instructions, order, and what the computer does not know.",
    idea: "A program is a list of instructions. The computer follows them from top to bottom unless an instruction sends it somewhere else. It does not know your goal. If the instructions are wrong, it will do the wrong thing faithfully.",
    logic: "Read a program the way you would a recipe: what exists before this line, what this line changes, and what the next line will see. When something surprises you, the bug is almost always an earlier line, not the line where it crashed.",
    mistakes: [
      "Expecting the computer to infer what you meant.",
      "Skipping the first lines and starting at the error message.",
      "Changing three things at once, so you cannot tell which change mattered.",
    ],
    drill: {
      prompt: "What happens first when you run a program: the computer guesses your goal, or it follows the instructions in order?",
      answer: "It follows the instructions in order. It does not know your goal unless those instructions say so.",
    },
    snippet: "hello",
    keywords: ["program", "run", "compile", "interpret", "hello", "order", "computer"],
  },
  {
    id: "values",
    title: "Names, values, and types",
    summary: "A name points at a value. The type says what you may do with it.",
    idea: "A variable is a name for a value. The value has a type: text, number, true or false, or something you built. The type decides which operations make sense. Adding numbers is addition. Adding text is joining. Mixing them without converting is a classic bug.",
    logic: "When you see name = value, two things happen: the value is created, and the name starts referring to it. Later lines use the name, not a fresh copy of your intention. If you assign again, the name moves to the new value.",
    mistakes: [
      "Using a name before it has a value.",
      "Treating text digits like \"10\" as a number.",
      "Assuming two names with the same value are the same object later.",
    ],
    drill: {
      prompt: "After the name is set to Ada, what does that name refer to?",
      answer: "The text value Ada. The name is a label; Ada is the value.",
    },
    snippet: "values",
    keywords: ["variable", "value", "type", "string", "number", "boolean", "const", "let", "name"],
  },
  {
    id: "decisions",
    title: "Decisions",
    summary: "Ask a yes-or-no question, then take one path.",
    idea: "A condition is an expression that is true or false. if runs a block only when the condition is true. else is the other path. else if checks another question after the first was false. Conditions use comparisons, and they combine with and, or, and not.",
    logic: "Evaluate the condition before you enter a branch. 70 >= 60 is true, so the passing branch runs and the other branch is skipped entirely. It is not run and then ignored.",
    mistakes: [
      "Writing = (assignment) where you meant a comparison.",
      "Forgetting that the first true branch wins and the rest are skipped.",
      "Chaining ranges incorrectly, like 0 < x < 10, in languages where that does not mean what it looks like.",
    ],
    drill: {
      prompt: "The score is 70 and the branch is score >= 60. Which path runs?",
      answer: "The passing path. 70 is greater than or equal to 60, so the condition is true.",
    },
    snippet: "decisions",
    keywords: ["if", "else", "condition", "boolean", "branch", "decision", "true", "false"],
  },
  {
    id: "loops",
    title: "Loops",
    summary: "Repeat while a condition holds, and know when to stop.",
    idea: "A loop repeats a block. A for-each loop walks a collection. A counted loop walks a range. A while loop repeats as long as a condition stays true. Every loop needs a reason to stop. If that reason never happens, the program spins.",
    logic: "The sum of 1, 2, and 3 updates total three times: 0+1=1, 1+2=3, 3+3=6. The update happens inside the loop. The print happens after, when the repeating is finished.",
    mistakes: [
      "Updating the total outside the loop, so it only counts once.",
      "A while condition that never becomes false.",
      "Off-by-one: stopping one item too early or one too late.",
    ],
    drill: {
      prompt: "In the loop over 1, 2, and 3, how many times is total updated, and what is the final total?",
      answer: "Three times. The total becomes 1, then 3, then 6.",
    },
    snippet: "loops",
    keywords: ["loop", "for", "while", "repeat", "iterate", "sum", "off-by-one"],
  },
  {
    id: "functions",
    title: "Functions",
    summary: "Name a piece of work, give it inputs, get an output.",
    idea: "A function packages steps under a name. Parameters are the inputs. The return value is the output. Calling the function runs those steps with the arguments you pass. The names inside the function are local unless you deliberately use something from outside.",
    logic: "average([2, 4, 6]) binds nums to that list, adds to 12, divides by 3, and returns 4. The caller receives 4. The temporary total disappears when the function ends.",
    mistakes: [
      "Forgetting to return, so the caller gets nothing or a default.",
      "Mixing up parameters (the definition) and arguments (the call).",
      "Doing extra work in the function that the name does not mention.",
    ],
    drill: {
      prompt: "Why put the average steps in a function instead of copying them at every call site?",
      answer: "So you can reuse one definition with different inputs, and fix a bug in one place.",
    },
    snippet: "functions",
    keywords: ["function", "def", "return", "parameter", "argument", "scope", "method"],
  },
  {
    id: "collections",
    title: "Collections",
    summary: "Lists, maps, and the fact that the first index is usually 0.",
    idea: "A list keeps values in order. A map (dictionary, object, hash) keeps values under keys. You pick a list when order and position matter, and a map when you want to look something up by name. In most languages here, the first position is index 0.",
    logic: "If names has two items, index 0 is the first and index 1 is the second. There is no index 2. Asking for it is an error, or in some languages a crash. SQL does not use indexes this way: you filter rows. HTML lists are elements, not a random-access array, unless a script treats them as one.",
    mistakes: [
      "Starting at 1 and skipping the first item, or reading one past the end.",
      "Using a list where a map would make the lookup obvious.",
      "Changing a collection while you are walking it.",
    ],
    drill: {
      prompt: "A list has two names. What is the index of the first name in Python, JavaScript, Java, C, Go, Rust, and Kotlin?",
      answer: "0. The second name is index 1. SQL and HTML are not indexed this way.",
    },
    snippet: "collections",
    keywords: ["array", "list", "map", "dictionary", "index", "collection", "object"],
  },
  {
    id: "errors",
    title: "Errors and debugging",
    summary: "Make failure visible, then change one thing.",
    idea: "An error is information. Read the message, then the line it names, then the lines above that produced the bad value. Handle the cases you expect (missing input, empty list) with a clear message. Let unexpected failures stay loud so you can see them.",
    logic: "Divide by the length of a list only after you know the list is not empty. Otherwise the failure is a divide-by-zero, and the real problem — no data — is hidden. Check the assumption first, and say what was wrong.",
    mistakes: [
      "Empty catch blocks that swallow the error.",
      "Fixing the symptom line instead of the value that arrived there.",
      "Printing a guess instead of the actual value.",
    ],
    drill: {
      prompt: "If a number the program needs is missing, should it fail visibly or keep going quietly?",
      answer: "Fail visibly, with a message that says what was missing. Quiet failure hides the bug.",
    },
    snippet: "errors",
    keywords: ["error", "exception", "debug", "bug", "try", "catch", "fail"],
  },
  {
    id: "logic",
    title: "Logic and algorithms",
    summary: "A small plan: stop when you already have the answer.",
    idea: "An algorithm is a plan that always finishes and gives the right result for the cases you care about. Say the inputs, the output, and the steps before you write syntax. The simplest correct plan is better than a clever one you cannot trace.",
    logic: "To find the first even number, look at each value once. Odd: keep going. Even: stop and return it. If you finish the list with no even number, say so. You do not keep scanning after you found 4.",
    mistakes: [
      "Solving a different problem than the one you named.",
      "Forgetting the 'not found' case.",
      "Nesting so much logic that you can no longer trace one example by hand.",
    ],
    drill: {
      prompt: "You want the first even number. You see 7, then 4. What do you do when you see 4?",
      answer: "Stop and return 4. The numbers after it do not matter.",
    },
    snippet: "logic",
    keywords: ["plan", "even", "stop", "first even"],
  },
];

const snippets: Record<string, Record<SnippetKey, string>> = {
  python: {
    hello: `print("Hello, I'm here to learn.")`,
    values: `name = "Ada"
year = 1843
print(f"{name} noted the Analytical Engine in {year}")`,
    decisions: `score = 70
if score >= 60:
    print("pass")
else:
    print("try again")`,
    loops: `total = 0
for n in (1, 2, 3):
    total = total + n
print(total)`,
    functions: `def average(nums):
    total = 0
    for n in nums:
        total = total + n
    return total / len(nums)

print(average([2, 4, 6]))`,
    collections: `names = ["Ada", "Grace"]
print(names[0])

scores = {"Ada": 10, "Grace": 12}
print(scores["Grace"])`,
    errors: `def average(nums):
    if len(nums) == 0:
        raise ValueError("nums needs at least one number")
    return sum(nums) / len(nums)`,
    logic: `def first_even(nums):
    for n in nums:
        if n % 2 == 0:
            return n
    return None

print(first_even([7, 4, 9]))`,
  },
  javascript: {
    hello: `console.log("Hello, I'm here to learn.");`,
    values: `const name = "Ada";
const year = 1843;
console.log(\`\${name} noted the Analytical Engine in \${year}\`);`,
    decisions: `const score = 70;
if (score >= 60) {
  console.log("pass");
} else {
  console.log("try again");
}`,
    loops: `let total = 0;
for (const n of [1, 2, 3]) {
  total = total + n;
}
console.log(total);`,
    functions: `function average(nums) {
  let total = 0;
  for (const n of nums) {
    total = total + n;
  }
  return total / nums.length;
}

console.log(average([2, 4, 6]));`,
    collections: `const names = ["Ada", "Grace"];
console.log(names[0]);

const scores = { Ada: 10, Grace: 12 };
console.log(scores.Grace);`,
    errors: `function average(nums) {
  if (nums.length === 0) {
    throw new Error("nums needs at least one number");
  }
  return nums.reduce((sum, n) => sum + n, 0) / nums.length;
}`,
    logic: `function firstEven(nums) {
  for (const n of nums) {
    if (n % 2 === 0) return n;
  }
  return undefined;
}

console.log(firstEven([7, 4, 9]));`,
  },
  typescript: {
    hello: `console.log("Hello, I'm here to learn.");`,
    values: `const name: string = "Ada";
const year: number = 1843;
console.log(\`\${name} noted the Analytical Engine in \${year}\`);`,
    decisions: `const score: number = 70;
if (score >= 60) {
  console.log("pass");
} else {
  console.log("try again");
}`,
    loops: `let total = 0;
for (const n of [1, 2, 3]) {
  total = total + n;
}
console.log(total);`,
    functions: `function average(nums: number[]): number {
  let total = 0;
  for (const n of nums) {
    total = total + n;
  }
  return total / nums.length;
}

console.log(average([2, 4, 6]));`,
    collections: `const names: string[] = ["Ada", "Grace"];
console.log(names[0]);

const scores: Record<string, number> = { Ada: 10, Grace: 12 };
console.log(scores.Grace);`,
    errors: `function average(nums: number[]): number {
  if (nums.length === 0) {
    throw new Error("nums needs at least one number");
  }
  return nums.reduce((sum, n) => sum + n, 0) / nums.length;
}`,
    logic: `function firstEven(nums: number[]): number | undefined {
  for (const n of nums) {
    if (n % 2 === 0) return n;
  }
  return undefined;
}

console.log(firstEven([7, 4, 9]));`,
  },
  java: {
    hello: `System.out.println("Hello, I'm here to learn.");`,
    values: `String name = "Ada";
int year = 1843;
System.out.println(name + " noted the Analytical Engine in " + year);`,
    decisions: `int score = 70;
if (score >= 60) {
    System.out.println("pass");
} else {
    System.out.println("try again");
}`,
    loops: `int total = 0;
for (int n : new int[] {1, 2, 3}) {
    total = total + n;
}
System.out.println(total);`,
    functions: `static double average(int[] nums) {
    int total = 0;
    for (int n : nums) {
        total = total + n;
    }
    return (double) total / nums.length;
}`,
    collections: `java.util.List<String> names = java.util.List.of("Ada", "Grace");
System.out.println(names.get(0));

java.util.Map<String, Integer> scores = java.util.Map.of("Ada", 10, "Grace", 12);
System.out.println(scores.get("Grace"));`,
    errors: `static double average(int[] nums) {
    if (nums.length == 0) {
        throw new IllegalArgumentException("nums needs at least one number");
    }
    int total = 0;
    for (int n : nums) total += n;
    return (double) total / nums.length;
}`,
    logic: `static Integer firstEven(int[] nums) {
    for (int n : nums) {
        if (n % 2 == 0) return n;
    }
    return null;
}`,
  },
  c: {
    hello: `#include <stdio.h>

int main(void) {
    printf("Hello, I'm here to learn.\\n");
    return 0;
}`,
    values: `#include <stdio.h>

int main(void) {
    const char *name = "Ada";
    int year = 1843;
    printf("%s noted the Analytical Engine in %d\\n", name, year);
    return 0;
}`,
    decisions: `int score = 70;
if (score >= 60) {
    printf("pass\\n");
} else {
    printf("try again\\n");
}`,
    loops: `int total = 0;
int nums[] = {1, 2, 3};
for (int i = 0; i < 3; i++) {
    total = total + nums[i];
}
printf("%d\\n", total);`,
    functions: `double average(const int *nums, int length) {
    int total = 0;
    for (int i = 0; i < length; i++) {
        total = total + nums[i];
    }
    return (double) total / length;
}`,
    collections: `const char *names[] = {"Ada", "Grace"};
printf("%s\\n", names[0]);`,
    errors: `double average(const int *nums, int length) {
    if (length <= 0) {
        fprintf(stderr, "nums needs at least one number\\n");
        return 0;
    }
    int total = 0;
    for (int i = 0; i < length; i++) total += nums[i];
    return (double) total / length;
}`,
    logic: `int first_even(const int *nums, int length, int *found) {
    for (int i = 0; i < length; i++) {
        if (nums[i] % 2 == 0) {
            *found = nums[i];
            return 1;
        }
    }
    return 0;
}`,
  },
  cpp: {
    hello: `#include <iostream>

int main() {
    std::cout << "Hello, I'm here to learn.\\n";
}`,
    values: `#include <iostream>
#include <string>

int main() {
    std::string name = "Ada";
    int year = 1843;
    std::cout << name << " noted the Analytical Engine in " << year << "\\n";
}`,
    decisions: `int score = 70;
if (score >= 60) {
    std::cout << "pass\\n";
} else {
    std::cout << "try again\\n";
}`,
    loops: `int total = 0;
for (int n : {1, 2, 3}) {
    total = total + n;
}
std::cout << total << "\\n";`,
    functions: `double average(const std::vector<int>& nums) {
    int total = 0;
    for (int n : nums) total += n;
    return static_cast<double>(total) / nums.size();
}`,
    collections: `std::vector<std::string> names{"Ada", "Grace"};
std::cout << names[0] << "\\n";

std::unordered_map<std::string, int> scores{{"Ada", 10}, {"Grace", 12}};
std::cout << scores["Grace"] << "\\n";`,
    errors: `double average(const std::vector<int>& nums) {
    if (nums.empty()) {
        throw std::invalid_argument("nums needs at least one number");
    }
    int total = 0;
    for (int n : nums) total += n;
    return static_cast<double>(total) / nums.size();
}`,
    logic: `std::optional<int> first_even(const std::vector<int>& nums) {
    for (int n : nums) {
        if (n % 2 == 0) return n;
    }
    return std::nullopt;
}`,
  },
  go: {
    hello: `fmt.Println("Hello, I'm here to learn.")`,
    values: `name := "Ada"
year := 1843
fmt.Printf("%s noted the Analytical Engine in %d\\n", name, year)`,
    decisions: `score := 70
if score >= 60 {
    fmt.Println("pass")
} else {
    fmt.Println("try again")
}`,
    loops: `total := 0
for _, n := range []int{1, 2, 3} {
    total = total + n
}
fmt.Println(total)`,
    functions: `func average(nums []int) float64 {
    total := 0
    for _, n := range nums {
        total = total + n
    }
    return float64(total) / float64(len(nums))
}`,
    collections: `names := []string{"Ada", "Grace"}
fmt.Println(names[0])

scores := map[string]int{"Ada": 10, "Grace": 12}
fmt.Println(scores["Grace"])`,
    errors: `func average(nums []int) (float64, error) {
    if len(nums) == 0 {
        return 0, errors.New("nums needs at least one number")
    }
    total := 0
    for _, n := range nums {
        total += n
    }
    return float64(total) / float64(len(nums)), nil
}`,
    logic: `func firstEven(nums []int) (int, bool) {
    for _, n := range nums {
        if n%2 == 0 {
            return n, true
        }
    }
    return 0, false
}`,
  },
  rust: {
    hello: `println!("Hello, I'm here to learn.");`,
    values: `let name = "Ada";
let year = 1843;
println!("{name} noted the Analytical Engine in {year}");`,
    decisions: `let score = 70;
if score >= 60 {
    println!("pass");
} else {
    println!("try again");
}`,
    loops: `let mut total = 0;
for n in [1, 2, 3] {
    total = total + n;
}
println!("{total}");`,
    functions: `fn average(nums: &[i32]) -> f64 {
    let total: i32 = nums.iter().sum();
    total as f64 / nums.len() as f64
}`,
    collections: `let names = vec!["Ada", "Grace"];
println!("{}", names[0]);

let scores = HashMap::from([("Ada", 10), ("Grace", 12)]);
println!("{}", scores["Grace"]);`,
    errors: `fn average(nums: &[i32]) -> Result<f64, String> {
    if nums.is_empty() {
        return Err("nums needs at least one number".into());
    }
    let total: i32 = nums.iter().sum();
    Ok(total as f64 / nums.len() as f64)
}`,
    logic: `fn first_even(nums: &[i32]) -> Option<i32> {
    nums.iter().copied().find(|n| n % 2 == 0)
}`,
  },
  kotlin: {
    hello: `println("Hello, I'm here to learn.")`,
    values: `val name = "Ada"
val year = 1843
println("$name noted the Analytical Engine in $year")`,
    decisions: `val score = 70
if (score >= 60) {
    println("pass")
} else {
    println("try again")
}`,
    loops: `var total = 0
for (n in listOf(1, 2, 3)) {
    total = total + n
}
println(total)`,
    functions: `fun average(nums: List<Int>): Double {
    var total = 0
    for (n in nums) total += n
    return total.toDouble() / nums.size
}`,
    collections: `val names = listOf("Ada", "Grace")
println(names[0])

val scores = mapOf("Ada" to 10, "Grace" to 12)
println(scores["Grace"])`,
    errors: `fun average(nums: List<Int>): Double {
    require(nums.isNotEmpty()) { "nums needs at least one number" }
    return nums.sum().toDouble() / nums.size
}`,
    logic: `fun firstEven(nums: List<Int>): Int? {
    return nums.firstOrNull { it % 2 == 0 }
}`,
  },
  sql: {
    hello: `SELECT 'Hello, I''m here to learn.' AS message;`,
    values: `SELECT 'Ada' AS name, 1843 AS year;`,
    decisions: `SELECT CASE
  WHEN score >= 60 THEN 'pass'
  ELSE 'try again'
END AS result
FROM (SELECT 70 AS score) AS attempt;`,
    loops: `-- SQL prefers a set to a loop. This adds the three values.
SELECT SUM(n) AS total
FROM (VALUES (1), (2), (3)) AS nums(n);`,
    functions: `SELECT AVG(n) AS average
FROM (VALUES (2), (4), (6)) AS nums(n);`,
    collections: `SELECT name
FROM (VALUES ('Ada'), ('Grace')) AS people(name)
ORDER BY name;`,
    errors: `SELECT AVG(n) AS average
FROM (VALUES (2), (4), (6)) AS nums(n);
-- AVG of no rows is NULL. Check COUNT(*) before you trust a result.`,
    logic: `SELECT n
FROM (VALUES (7), (4), (9)) AS nums(n)
WHERE n % 2 = 0
ORDER BY n
LIMIT 1;`,
  },
  html: {
    hello: `<p>Hello, I'm here to learn.</p>`,
    values: `<p><strong>Ada</strong> noted the Analytical Engine in 1843.</p>`,
    decisions: `<!-- HTML has no if. A script decides; CSS can hide. -->
<p class="result">pass</p>
<style>
  .result { color: #1f6b5a; }
</style>`,
    loops: `<!-- HTML does not loop. Repeat elements, or generate them with a script. -->
<ul>
  <li>1</li>
  <li>2</li>
  <li>3</li>
</ul>`,
    functions: `<!-- Reuse with a component in your framework, or a template. -->
<template id="person">
  <p class="name"></p>
</template>`,
    collections: `<ul>
  <li>Ada</li>
  <li>Grace</li>
</ul>`,
    errors: `<!-- Unclosed tags and bad nesting are the usual bugs. -->
<p>This paragraph is closed.</p>`,
    logic: `<ol>
  <li>Look at each number.</li>
  <li>Stop at the first even one.</li>
</ol>`,
  },
  bash: {
    hello: `echo "Hello, I'm here to learn."`,
    values: `name="Ada"
year=1843
echo "$name noted the Analytical Engine in $year"`,
    decisions: `score=70
if [ "$score" -ge 60 ]; then
  echo "pass"
else
  echo "try again"
fi`,
    loops: `total=0
for n in 1 2 3; do
  total=$((total + n))
done
echo "$total"`,
    functions: `average() {
  total=0
  count=0
  for n in "$@"; do
    total=$((total + n))
    count=$((count + 1))
  done
  echo $((total / count))
}

average 2 4 6`,
    collections: `names=("Ada" "Grace")
echo "\${names[0]}"`,
    errors: `set -euo pipefail
if [ "$#" -eq 0 ]; then
  echo "need at least one number" >&2
  exit 1
fi`,
    logic: `first_even() {
  for n in "$@"; do
    if [ $((n % 2)) -eq 0 ]; then
      echo "$n"
      return 0
    fi
  done
  return 1
}

first_even 7 4 9`,
  },
  other: {
    hello: `print "Hello, I'm here to learn."`,
    values: `name = "Ada"
year = 1843
print name, "noted the Analytical Engine in", year`,
    decisions: `if score >= 60:
    print "pass"
else:
    print "try again"`,
    loops: `total = 0
for n in [1, 2, 3]:
    total = total + n
print total`,
    functions: `function average(nums):
    total = 0
    for n in nums:
        total = total + n
    return total / length(nums)`,
    collections: `names = ["Ada", "Grace"]
print names[0]`,
    errors: `if length(nums) == 0:
    fail "nums needs at least one number"`,
    logic: `for n in nums:
    if n is even:
        return n
return nothing`,
  },
};

export const buggyExamples: Record<string, string> = {
  python: `def average(nums)
    total = 0
    for n in nums
        total = total + n
    return total / len(nums)

print(average([2, 4, 6])`,
  javascript: `function average(nums) {
  let total = 0
  for (const n of nums) {
    total = total + n
  }
  return total / nums.length
}

consol.log(average([2, 4, 6])`,
  typescript: `function average(nums: number[]): number {
  let total = 0
  for (const n of nums) {
    total = total + n
  }
  return total / nums.length
}

consol.log(average([2, 4, 6])`,
  java: `static double average(int[] nums) {
    int total = 0
    for (int n : nums) {
        total = total + n
    }
    return total / nums.length;
}`,
  c: `int total = 0
for (int i = 0; i < 3; i++) {
    total = total + nums[i]
}
printf("%d\\n", total);`,
  cpp: `int total = 0
for (int n : nums) {
    total = total + n
}
std::cout << total << "\\n";`,
  go: `func average(nums []int) float64 {
    total := 0
    for _, n := range nums {
        total = total + n
    }
    return float64(total) / float64(len(nums)
}`,
  rust: `fn average(nums: &[i32]) -> f64 {
    let total: i32 = nums.iter().sum()
    total as f64 / nums.len() as f64
}`,
  kotlin: `fun average(nums: List<Int>): Double {
    var total = 0
    for (n in nums) {
        total = total + n
    return total.toDouble() / nums.size
}`,
  sql: `SELECT name year FROM people`,
  html: `<p><strong>Ada</p>`,
  bash: `name=Ada
echo $name noted the engine`,
  other: `def average(nums)
    total = 0
    for n in nums
        total = total + n
    return total / len(nums)`,
};

export function languageById(id: string | undefined): Language {
  return languages.find((language) => language.id === id) ?? languages[0];
}

export const topics: Topic[] = [
  ...dsaTopics,
  ...aiTopics,
  ...foundationTopics.map((topic) => ({ ...topic, track: "basics" as const })),
];

export function topicById(id: string | undefined): Topic | undefined {
  return topics.find((topic) => topic.id === id);
}

export function snippetFor(languageId: string, key: string): string {
  return dsaSnippet(languageId, key) ?? courseSnippet(languageId, key) ?? (snippets[languageId] ?? snippets.other)[key as SnippetKey] ?? "";
}

export function matchTopic(text: string): Topic | undefined {
  const haystack = text.toLowerCase();
  let best: { topic: Topic; score: number } | undefined;
  for (const topic of topics) {
    let score = 0;
    if (haystack.includes(topic.title.toLowerCase())) score += 3;
    for (const keyword of topic.keywords) {
      if (haystack.includes(keyword)) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) best = { topic, score };
  }
  return best?.topic;
}
