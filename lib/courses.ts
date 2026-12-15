import type { Topic } from "./curriculum";

export const aiTopics: Topic[] = [
  {
    id: "libraries",
    track: "ai",
    title: "Libraries",
    summary: "Bring in code someone else already wrote, then call it.",
    cost: "The import is cheap. The cost is the function you call, plus the time to install the package on your machine.",
    idea: "A library is a package of functions you did not write. You add it with an import, a use line, or an include, then you call it by name. The language's own standard library is already installed. A third-party library has to be installed first, with a tool such as pip, npm, cargo, or go get.",
    logic: "Import the math tools, then ask for the square root of 16. The name math.sqrt is not your code. It is a function the library exposes. The call returns 4. You still have to pass the right kind of value. The library will not guess that the text \"16\" was meant to be a number.",
    mistakes: [
      "Importing a third-party package that was never installed.",
      "Importing the library and then never calling it.",
      "Using a name from the library without the prefix the language requires.",
    ],
    drill: {
      prompt: "You want the square root of 16 and the math tools are not written in your file. What do you add before the call?",
      answer: "An import, include, or use of the math library. Then you call its square-root function with 16.",
    },
    snippet: "libraries",
    keywords: ["library", "libraries", "import", "package", "module", "pip", "npm", "crate"],
  },
  {
    id: "artificial-intelligence",
    track: "ai",
    title: "Artificial intelligence",
    summary: "A program that chooses an action from what it can observe.",
    cost: "A rule is one check, O(1). Searching a plan of n steps grows with the number of actions you try.",
    idea: "Artificial intelligence, in this course, means a program that maps what it can see to an action. The oldest form is a rule: if the battery is low, recharge; if something blocks the way, turn; otherwise go forward. Machine learning is one way to get those rules from examples. It is not the only way.",
    logic: "The battery is 80 and the path is clear. The obstacle rule is false, the low-battery rule is false, so the action is forward. Change the battery to 10 and the same function returns recharge. The decision is in the rules, not in a wish that the program be smart.",
    mistakes: [
      "Calling any program AI because it prints a sentence.",
      "Writing rules that can all be true and never saying which one wins.",
      "Forgetting an action for the case where every special rule is false.",
    ],
    drill: {
      prompt: "Battery is 10 and the path is clear. The rules say recharge below 20, turn if blocked, otherwise go forward. Which action runs?",
      answer: "Recharge. The battery rule is true, so the later rules are not used.",
    },
    snippet: "artificial-intelligence",
    keywords: ["artificial intelligence", "intelligent", "rule based", "action", "agent"],
  },
  {
    id: "machine-learning",
    track: "ai",
    title: "Machine learning",
    summary: "Fit a rule from examples, then use it on a new input.",
    cost: "Looking at every example once is O(n). A real training run repeats that many times.",
    idea: "Machine learning fits a rule from examples instead of writing the rule by hand. Each example is an input and a label. After fitting, the model answers a new input it did not see. Here the examples are hours studied and whether the student passed. The fitted rule is a boundary halfway between the highest fail and the lowest pass.",
    logic: "The fails are 1 and 2 hours. The passes are 5 and 6. The boundary is (2 + 5) / 2, which is 3.5. A new student with 4 hours is on the pass side. A student with 1 hour is on the fail side. This is the whole loop: examples, a fitted boundary, a prediction.",
    mistakes: [
      "Testing on the same examples you fitted and calling that proof.",
      "Using a feature that is not available when you have to predict.",
      "Treating a tiny hand-fit boundary as if it were a trained neural net.",
    ],
    drill: {
      prompt: "Fails are at 1 and 2 hours. Passes are at 5 and 6. Where is the boundary, and what do you predict for 4 hours?",
      answer: "The boundary is 3.5, halfway between 2 and 5. Four hours is at least 3.5, so the prediction is pass.",
    },
    snippet: "machine-learning",
    keywords: ["machine learning", "training", "label", "feature", "predict", "model"],
  },
  {
    id: "llms",
    track: "ai",
    title: "Large language models",
    summary: "Text in, text out. A real model predicts the next token.",
    cost: "A real model reads the whole prompt. Longer prompts cost more tokens. This lesson's stand-in only scans a few stored examples.",
    idea: "A large language model takes a prompt and continues it. It was trained to predict the next piece of text, called a token, over and over. You do not hand it rules for each sentence. You hand it the prompt, and sometimes a few examples of the task. The small function in this lesson is not a model. It shows the shape of the call: prompt in, text out, chosen from examples by shared words.",
    logic: "The prompt is \"say hello\". One example starts with those words and answers \"Hello\". Another example is about adding numbers. The stand-in scores overlap and returns Hello. A real model would generate token by token from weights, not by picking a stored sentence. The call site looks the same either way.",
    mistakes: [
      "Trusting the text because it sounds sure.",
      "Pasting a secret into a prompt that leaves your machine.",
      "Judging a demo lookup as if it were a trained model.",
    ],
    drill: {
      prompt: "A prompt goes in and text comes out. What is the model predicting, one piece at a time?",
      answer: "The next token. It repeats that prediction to build the reply.",
    },
    snippet: "llms",
    keywords: ["llm", "large language model", "token", "prompt", "completion"],
  },
  {
    id: "chatbots",
    track: "ai",
    title: "Chatbots",
    summary: "A turn-taking program that can look back at what was said.",
    cost: "Each turn is one reply. Memory grows with the number of turns you keep.",
    idea: "A chatbot is a loop of turns. The person says something, the program replies, and the next turn can see what was already said. Without memory, every turn is a stranger. With a history list, the reply can use earlier turns. A scripted reply is still a chatbot. A reply from a language model is a chatbot with a different engine.",
    logic: "The first message is \"what is your name\". It is stored, and the reply is \"I'm Quill.\" The next message is \"hello\". It is stored too, and the reply echoes it. The history now has both messages, so a later turn can tell they already introduced themselves.",
    mistakes: [
      "Replying from the latest sentence and dropping the history.",
      "Saving the reply and forgetting to save what the person said.",
      "Letting the history grow without a limit until the prompt no longer fits.",
    ],
    drill: {
      prompt: "Two messages have been stored: a name question, then hello. What does the history let the next reply do that a single sentence cannot?",
      answer: "It can use the earlier turns. A single sentence has no record that the name was already asked.",
    },
    snippet: "chatbots",
    keywords: ["chatbot", "chat bot", "conversation", "dialogue", "history", "turn"],
  },
  {
    id: "agentic-ai",
    track: "ai",
    title: "Agentic AI",
    summary: "Choose a tool, read what it returns, then decide if you are done.",
    cost: "Each step is one tool call plus one decision. The loop stops when the goal is met or the step limit runs out.",
    idea: "An agent is a loop, not a single answer. It looks at a goal, chooses a tool, reads the tool's result, and decides whether to call another tool or stop. The tools are ordinary functions: add two numbers, look up a note, write a file. The agent is the part that picks which function to call. A step limit keeps a confused agent from looping forever.",
    logic: "The goal mentions add, so the agent calls the add tool with 2 and 3. The tool returns 5. That observation is enough, so the agent stops and says the sum is 5. If the goal had no matching tool, the agent would stop with that fact instead of inventing a result.",
    mistakes: [
      "Calling one model completion an agent when it never uses a tool.",
      "Trusting the tool's text without checking the goal is actually done.",
      "Leaving the loop with no step limit.",
    ],
    drill: {
      prompt: "The goal is to add 2 and 3. The add tool returns 5. What should the agent do next?",
      answer: "Stop and report 5. The tool result already meets the goal, so another call is not needed.",
    },
    snippet: "agentic-ai",
    keywords: ["agentic", "agent loop", "tool call", "observation", "step limit"],
  },
  {
    id: "architectures",
    track: "ai",
    title: "Architectures",
    summary: "Separate retrieve, decide, and answer into stages you can test.",
    cost: "Retrieval scans the notes you stored. The answer stage runs once on the note you kept.",
    idea: "An architecture is how the stages connect. A common one for answers over your own notes is retrieve, then answer. Retrieve picks the note that shares words with the question. Answer is only allowed to speak from that note. Splitting the stages means you can test retrieval without blaming the wording, and you can swap the answer stage later for a model call without changing the notes.",
    logic: "The notes mention binary search and stacks. The question is how a stack works. Retrieval scores word overlap and keeps the stack note. The answer stage prefixes that note and does not look at the other one. The path is question, note, reply.",
    mistakes: [
      "One function that both searches and invents, so a wrong reply has no stage to inspect.",
      "Retrieving a note and then ignoring it in the answer.",
      "Drawing a pile of boxes that do not match the functions in the code.",
    ],
    drill: {
      prompt: "Notes cover binary search and stacks. The question is about a stack. Which stage picks the note, and which stage writes the reply?",
      answer: "Retrieve picks the stack note by overlap. Answer writes the reply from that note.",
    },
    snippet: "architectures",
    keywords: ["architecture", "architectures", "rag", "retrieval", "pipeline", "stages"],
  },
];

const courseSnippets: Record<string, Record<string, string>> = {
  python: {
    libraries: `import math
print(math.sqrt(16))`,
    "machine-learning": `examples = [(1, "fail"), (2, "fail"), (5, "pass"), (6, "pass")]
boundary = (2 + 5) / 2

def predict(hours):
    return "pass" if hours >= boundary else "fail"

print(boundary, predict(4), predict(1))`,
    "artificial-intelligence": `def choose(battery, blocked):
    if blocked:
        return "turn"
    if battery < 20:
        return "recharge"
    return "forward"

print(choose(80, False))
print(choose(10, False))`,
    llms: `examples = [("say hello", "Hello"), ("add 2 and 2", "4")]

def complete(prompt):
    words = set(prompt.lower().split())
    best = max(examples, key=lambda item: len(words & set(item[0].lower().split())))
    return best[1]

print(complete("say hello"))`,
    chatbots: `history = []

def reply(user):
    history.append(user)
    if "name" in user.lower():
        return "I'm Quill."
    return "You said: " + user

print(reply("what is your name"))
print(reply("hello"))
print(history)`,
    "agentic-ai": `def add(text):
    a, b = text.split()
    return str(int(a) + int(b))

tools = {"add": add}

def agent(goal):
    if "add" in goal:
        found = tools["add"]("2 3")
        return "The sum is " + found
    return "I have no tool for that."

print(agent("add the numbers"))`,
    architectures: `notes = [
    "Binary search needs a sorted array.",
    "A stack is last in, first out.",
]

def retrieve(question):
    words = set(question.lower().split())
    return max(notes, key=lambda note: len(words & set(note.lower().split())))

def answer(question):
    return "From the notes: " + retrieve(question)

print(answer("How does a stack work?"))`,
  },
  javascript: {
    libraries: `console.log(Math.sqrt(16));`,
    "machine-learning": `const boundary = (2 + 5) / 2;
function predict(hours) {
  return hours >= boundary ? "pass" : "fail";
}
console.log(boundary, predict(4), predict(1));`,
    "artificial-intelligence": `function choose(battery, blocked) {
  if (blocked) return "turn";
  if (battery < 20) return "recharge";
  return "forward";
}
console.log(choose(80, false));
console.log(choose(10, false));`,
    llms: `const examples = [["say hello", "Hello"], ["add 2 and 2", "4"]];
function complete(prompt) {
  const words = new Set(prompt.toLowerCase().split(" "));
  let best = examples[0];
  let score = -1;
  for (const item of examples) {
    const overlap = item[0].toLowerCase().split(" ").filter((word) => words.has(word)).length;
    if (overlap > score) {
      score = overlap;
      best = item;
    }
  }
  return best[1];
}
console.log(complete("say hello"));`,
    chatbots: `const history = [];
function reply(user) {
  history.push(user);
  if (user.toLowerCase().includes("name")) return "I'm Quill.";
  return "You said: " + user;
}
console.log(reply("what is your name"));
console.log(reply("hello"));
console.log(history);`,
    "agentic-ai": `function add(text) {
  const [a, b] = text.split(" ").map(Number);
  return String(a + b);
}
const tools = { add };
function agent(goal) {
  if (goal.includes("add")) return "The sum is " + tools.add("2 3");
  return "I have no tool for that.";
}
console.log(agent("add the numbers"));`,
    architectures: `const notes = [
  "Binary search needs a sorted array.",
  "A stack is last in, first out.",
];
function retrieve(question) {
  const words = new Set(question.toLowerCase().split(" "));
  return notes.slice().sort((a, b) => {
    const score = (note) => note.toLowerCase().split(" ").filter((word) => words.has(word)).length;
    return score(b) - score(a);
  })[0];
}
function answer(question) {
  return "From the notes: " + retrieve(question);
}
console.log(answer("How does a stack work?"));`,
  },
  typescript: {
    libraries: `console.log(Math.sqrt(16));`,
    "machine-learning": `const boundary = (2 + 5) / 2;
function predict(hours: number): string {
  return hours >= boundary ? "pass" : "fail";
}
console.log(boundary, predict(4), predict(1));`,
    "artificial-intelligence": `function choose(battery: number, blocked: boolean): string {
  if (blocked) return "turn";
  if (battery < 20) return "recharge";
  return "forward";
}
console.log(choose(80, false));
console.log(choose(10, false));`,
    llms: `const examples: [string, string][] = [["say hello", "Hello"], ["add 2 and 2", "4"]];
function complete(prompt: string): string {
  const words = new Set(prompt.toLowerCase().split(" "));
  let best = examples[0];
  let score = -1;
  for (const item of examples) {
    const overlap = item[0].toLowerCase().split(" ").filter((word) => words.has(word)).length;
    if (overlap > score) {
      score = overlap;
      best = item;
    }
  }
  return best[1];
}
console.log(complete("say hello"));`,
    chatbots: `const history: string[] = [];
function reply(user: string): string {
  history.push(user);
  if (user.toLowerCase().includes("name")) return "I'm Quill.";
  return "You said: " + user;
}
console.log(reply("what is your name"));
console.log(reply("hello"));
console.log(history);`,
    "agentic-ai": `function add(text: string): string {
  const [a, b] = text.split(" ").map(Number);
  return String(a + b);
}
const tools: Record<string, (text: string) => string> = { add };
function agent(goal: string): string {
  if (goal.includes("add")) return "The sum is " + tools.add("2 3");
  return "I have no tool for that.";
}
console.log(agent("add the numbers"));`,
    architectures: `const notes = [
  "Binary search needs a sorted array.",
  "A stack is last in, first out.",
];
function retrieve(question: string): string {
  const words = new Set(question.toLowerCase().split(" "));
  return notes.slice().sort((a, b) => {
    const score = (note: string) => note.toLowerCase().split(" ").filter((word) => words.has(word)).length;
    return score(b) - score(a);
  })[0];
}
function answer(question: string): string {
  return "From the notes: " + retrieve(question);
}
console.log(answer("How does a stack work?"));`,
  },
  java: {
    libraries: `System.out.println(Math.sqrt(16));`,
    "machine-learning": `double boundary = (2 + 5) / 2.0;
String predict = 4 >= boundary ? "pass" : "fail";
System.out.println(boundary + " " + predict);`,
    "artificial-intelligence": `static String choose(int battery, boolean blocked) {
    if (blocked) return "turn";
    if (battery < 20) return "recharge";
    return "forward";
}
System.out.println(choose(80, false));
System.out.println(choose(10, false));`,
    llms: `String prompt = "say hello";
String reply = prompt.contains("hello") ? "Hello" : "4";
System.out.println(reply);`,
    chatbots: `java.util.List<String> history = new java.util.ArrayList<>();
history.add("what is your name");
System.out.println("I'm Quill.");
history.add("hello");
System.out.println("You said: hello");
System.out.println(history);`,
    "agentic-ai": `int found = 2 + 3;
String goal = "add the numbers";
if (goal.contains("add")) {
    System.out.println("The sum is " + found);
}`,
    architectures: `String[] notes = {
    "Binary search needs a sorted array.",
    "A stack is last in, first out."
};
String question = "How does a stack work?";
String kept = question.toLowerCase().contains("stack") ? notes[1] : notes[0];
System.out.println("From the notes: " + kept);`,
  },
  c: {
    libraries: `#include <math.h>
#include <stdio.h>
printf("%f\\n", sqrt(16));`,
    "machine-learning": `double boundary = (2 + 5) / 2.0;
const char *predict = 4 >= boundary ? "pass" : "fail";
printf("%f %s\\n", boundary, predict);`,
    "artificial-intelligence": `const char *choose(int battery, int blocked) {
    if (blocked) return "turn";
    if (battery < 20) return "recharge";
    return "forward";
}
printf("%s\\n", choose(80, 0));
printf("%s\\n", choose(10, 0));`,
    llms: `const char *prompt = "say hello";
const char *reply = strstr(prompt, "hello") ? "Hello" : "4";
printf("%s\\n", reply);`,
    chatbots: `const char *history[] = {"what is your name", "hello"};
printf("I'm Quill.\\n");
printf("You said: %s\\n", history[1]);
printf("%d turns stored\\n", 2);`,
    "agentic-ai": `const char *goal = "add the numbers";
if (strstr(goal, "add")) {
    printf("The sum is %d\\n", 2 + 3);
}`,
    architectures: `const char *notes[] = {
    "Binary search needs a sorted array.",
    "A stack is last in, first out."
};
const char *question = "How does a stack work?";
const char *kept = strstr(question, "stack") ? notes[1] : notes[0];
printf("From the notes: %s\\n", kept);`,
  },
  cpp: {
    libraries: `#include <cmath>
#include <iostream>
std::cout << std::sqrt(16) << "\\n";`,
    "machine-learning": `double boundary = (2 + 5) / 2.0;
std::string predict = 4 >= boundary ? "pass" : "fail";
std::cout << boundary << " " << predict << "\\n";`,
    "artificial-intelligence": `std::string choose(int battery, bool blocked) {
    if (blocked) return "turn";
    if (battery < 20) return "recharge";
    return "forward";
}
std::cout << choose(80, false) << "\\n";
std::cout << choose(10, false) << "\\n";`,
    llms: `std::string prompt = "say hello";
std::string reply = prompt.find("hello") != std::string::npos ? "Hello" : "4";
std::cout << reply << "\\n";`,
    chatbots: `std::vector<std::string> history;
history.push_back("what is your name");
std::cout << "I'm Quill.\\n";
history.push_back("hello");
std::cout << "You said: " << history.back() << "\\n";`,
    "agentic-ai": `std::string goal = "add the numbers";
if (goal.find("add") != std::string::npos) {
    std::cout << "The sum is " << (2 + 3) << "\\n";
}`,
    architectures: `std::vector<std::string> notes = {
    "Binary search needs a sorted array.",
    "A stack is last in, first out."
};
std::string question = "How does a stack work?";
std::string kept = question.find("stack") != std::string::npos ? notes[1] : notes[0];
std::cout << "From the notes: " << kept << "\\n";`,
  },
  go: {
    libraries: `fmt.Println(math.Sqrt(16))`,
    "machine-learning": `boundary := (2.0 + 5.0) / 2.0
predict := "fail"
if 4 >= boundary {
    predict = "pass"
}
fmt.Println(boundary, predict)`,
    "artificial-intelligence": `func choose(battery int, blocked bool) string {
    if blocked {
        return "turn"
    }
    if battery < 20 {
        return "recharge"
    }
    return "forward"
}
fmt.Println(choose(80, false))
fmt.Println(choose(10, false))`,
    llms: `prompt := "say hello"
reply := "4"
if strings.Contains(prompt, "hello") {
    reply = "Hello"
}
fmt.Println(reply)`,
    chatbots: `history := []string{}
history = append(history, "what is your name")
fmt.Println("I'm Quill.")
history = append(history, "hello")
fmt.Println("You said:", history[len(history)-1])
fmt.Println(history)`,
    "agentic-ai": `goal := "add the numbers"
if strings.Contains(goal, "add") {
    fmt.Println("The sum is", 2+3)
}`,
    architectures: `notes := []string{
    "Binary search needs a sorted array.",
    "A stack is last in, first out.",
}
question := "How does a stack work?"
kept := notes[0]
if strings.Contains(strings.ToLower(question), "stack") {
    kept = notes[1]
}
fmt.Println("From the notes:", kept)`,
  },
  rust: {
    libraries: `println!("{}", (16.0_f64).sqrt());`,
    "machine-learning": `let boundary = (2.0 + 5.0) / 2.0;
let predict = if 4.0 >= boundary { "pass" } else { "fail" };
println!("{boundary} {predict}");`,
    "artificial-intelligence": `fn choose(battery: i32, blocked: bool) -> &'static str {
    if blocked { return "turn"; }
    if battery < 20 { return "recharge"; }
    "forward"
}
println!("{}", choose(80, false));
println!("{}", choose(10, false));`,
    llms: `let prompt = "say hello";
let reply = if prompt.contains("hello") { "Hello" } else { "4" };
println!("{reply}");`,
    chatbots: `let mut history = Vec::new();
history.push("what is your name");
println!("I'm Quill.");
history.push("hello");
println!("You said: {}", history.last().unwrap());
println!("{history:?}");`,
    "agentic-ai": `let goal = "add the numbers";
if goal.contains("add") {
    println!("The sum is {}", 2 + 3);
}`,
    architectures: `let notes = [
    "Binary search needs a sorted array.",
    "A stack is last in, first out.",
];
let question = "How does a stack work?";
let kept = if question.to_lowercase().contains("stack") { notes[1] } else { notes[0] };
println!("From the notes: {kept}");`,
  },
  kotlin: {
    libraries: `println(kotlin.math.sqrt(16.0))`,
    "machine-learning": `val boundary = (2 + 5) / 2.0
fun predict(hours: Int) = if (hours >= boundary) "pass" else "fail"
println("$boundary \${predict(4)} \${predict(1)}")`,
    "artificial-intelligence": `fun choose(battery: Int, blocked: Boolean): String {
    if (blocked) return "turn"
    if (battery < 20) return "recharge"
    return "forward"
}
println(choose(80, false))
println(choose(10, false))`,
    llms: `val prompt = "say hello"
val reply = if ("hello" in prompt) "Hello" else "4"
println(reply)`,
    chatbots: `val history = mutableListOf<String>()
fun reply(user: String): String {
    history += user
    if ("name" in user.lowercase()) return "I'm Quill."
    return "You said: $user"
}
println(reply("what is your name"))
println(reply("hello"))
println(history)`,
    "agentic-ai": `fun add(text: String): String {
    val (a, b) = text.split(" ").map { it.toInt() }
    return (a + b).toString()
}
val goal = "add the numbers"
if ("add" in goal) println("The sum is \${add("2 3")}")`,
    architectures: `val notes = listOf(
    "Binary search needs a sorted array.",
    "A stack is last in, first out."
)
val question = "How does a stack work?"
val kept = if ("stack" in question.lowercase()) notes[1] else notes[0]
println("From the notes: $kept")`,
  },
  sql: {
    libraries: `SELECT SQRT(16) AS root;`,
    "machine-learning": `SELECT CASE WHEN 4 >= (2 + 5) / 2.0 THEN 'pass' ELSE 'fail' END AS prediction;`,
    "artificial-intelligence": `SELECT CASE
  WHEN 0 = 1 THEN 'turn'
  WHEN 10 < 20 THEN 'recharge'
  ELSE 'forward'
END AS action;`,
    llms: `SELECT CASE
  WHEN 'say hello' LIKE '%hello%' THEN 'Hello'
  ELSE '4'
END AS completion;`,
    chatbots: `WITH history(turn, said) AS (
  SELECT 1, 'what is your name'
  UNION ALL
  SELECT 2, 'hello'
)
SELECT turn, said FROM history ORDER BY turn;`,
    "agentic-ai": `SELECT 'The sum is ' || (2 + 3) AS reply
WHERE 'add the numbers' LIKE '%add%';`,
    architectures: `WITH notes(note) AS (
  SELECT 'Binary search needs a sorted array.'
  UNION ALL
  SELECT 'A stack is last in, first out.'
)
SELECT note FROM notes WHERE note LIKE '%stack%';`,
  },
  html: {
    libraries: `<script>
  console.log(Math.sqrt(16));
</script>`,
    "machine-learning": `<script>
  const boundary = (2 + 5) / 2;
  const predict = (hours) => (hours >= boundary ? "pass" : "fail");
  console.log(boundary, predict(4), predict(1));
</script>`,
    "artificial-intelligence": `<script>
  function choose(battery, blocked) {
    if (blocked) return "turn";
    if (battery < 20) return "recharge";
    return "forward";
  }
  console.log(choose(80, false));
</script>`,
    llms: `<script>
  const examples = [["say hello", "Hello"], ["add 2 and 2", "4"]];
  function complete(prompt) {
    return examples.find((item) => prompt.includes(item[0].split(" ")[0]))[1];
  }
  console.log(complete("say hello"));
</script>`,
    chatbots: `<form>
  <label>Message <input name="message" value="hello"></label>
</form>
<script>
  const history = [];
  function reply(user) {
    history.push(user);
    return user.toLowerCase().includes("name") ? "I'm Quill." : "You said: " + user;
  }
  console.log(reply("what is your name"));
</script>`,
    "agentic-ai": `<script>
  const tools = { add: (text) => text.split(" ").map(Number).reduce((a, b) => a + b, 0) };
  function agent(goal) {
    if (goal.includes("add")) return "The sum is " + tools.add("2 3");
    return "I have no tool for that.";
  }
  console.log(agent("add the numbers"));
</script>`,
    architectures: `<script>
  const notes = ["Binary search needs a sorted array.", "A stack is last in, first out."];
  function answer(question) {
    const kept = notes.find((note) => question.toLowerCase().split(" ").some((word) => note.toLowerCase().includes(word)));
    return "From the notes: " + kept;
  }
  console.log(answer("How does a stack work?"));
</script>`,
  },
  bash: {
    libraries: `awk 'BEGIN { print sqrt(16) }'`,
    "machine-learning": `boundary=$(awk 'BEGIN { print (2 + 5) / 2 }')
if awk "BEGIN { exit !(4 >= $boundary) }"; then
  echo "$boundary pass"
else
  echo "$boundary fail"
fi`,
    "artificial-intelligence": `choose() {
  if [ "$2" = "blocked" ]; then echo turn; return; fi
  if [ "$1" -lt 20 ]; then echo recharge; return; fi
  echo forward
}
choose 80 clear
choose 10 clear`,
    llms: `prompt="say hello"
case "$prompt" in
  *hello*) echo Hello ;;
  *) echo 4 ;;
esac`,
    chatbots: `history=""
reply() {
  history="$history | $1"
  case "$1" in
    *name*) echo "I'm Quill." ;;
    *) echo "You said: $1" ;;
  esac
}
reply "what is your name"
reply "hello"
echo "$history"`,
    "agentic-ai": `goal="add the numbers"
case "$goal" in
  *add*) echo "The sum is $((2 + 3))" ;;
  *) echo "I have no tool for that." ;;
esac`,
    architectures: `notes="Binary search needs a sorted array.|A stack is last in, first out."
question="How does a stack work?"
case "$question" in
  *[Ss]tack*) echo "From the notes: A stack is last in, first out." ;;
  *) echo "From the notes: Binary search needs a sorted array." ;;
esac`,
  },
  other: {
    libraries: `import math
print math.sqrt(16)`,
    "machine-learning": `boundary = (2 + 5) / 2
predict(hours):
    if hours >= boundary: return "pass"
    return "fail"`,
    "artificial-intelligence": `choose(battery, blocked):
    if blocked: return "turn"
    if battery < 20: return "recharge"
    return "forward"`,
    llms: `complete(prompt):
    if "hello" in prompt: return "Hello"
    return "4"`,
    chatbots: `history = []
reply(user):
    history.append(user)
    if "name" in user: return "I'm Quill."
    return "You said: " + user`,
    "agentic-ai": `agent(goal):
    if "add" in goal:
        return "The sum is " + add("2 3")
    return "I have no tool for that."`,
    architectures: `retrieve(question) -> the note that shares the most words
answer(question) -> "From the notes: " + retrieve(question)`,
  },
};

export function courseSnippet(languageId: string, key: string): string | undefined {
  const table = courseSnippets[languageId] ?? courseSnippets.other;
  return table[key];
}

export type LibraryOption = {
  id: string;
  name: string;
  blurb: string;
  code: string;
};

const libraryPacks: { id: string; name: string; blurb: string; code: Record<string, string> }[] = [
  {
    id: "math",
    name: "Math",
    blurb: "Square root and the rest of the standard math tools.",
    code: {
      python: `import math\nprint(math.sqrt(16))`,
      javascript: `console.log(Math.sqrt(16));`,
      typescript: `console.log(Math.sqrt(16));`,
      java: `System.out.println(Math.sqrt(16));`,
      c: `#include <math.h>\n#include <stdio.h>\nprintf("%f\\n", sqrt(16));`,
      cpp: `#include <cmath>\n#include <iostream>\nstd::cout << std::sqrt(16) << "\\n";`,
      go: `import (\n    "fmt"\n    "math"\n)\nfmt.Println(math.Sqrt(16))`,
      rust: `println!("{}", (16.0_f64).sqrt());`,
      kotlin: `import kotlin.math.sqrt\nprintln(sqrt(16.0))`,
      sql: `SELECT SQRT(16) AS root;`,
      html: `<script>\n  console.log(Math.sqrt(16));\n</script>`,
      bash: `awk 'BEGIN { print sqrt(16) }'`,
      other: `import math\nprint math.sqrt(16)`,
    },
  },
  {
    id: "json",
    name: "JSON",
    blurb: "Read a text record into a value you can index.",
    code: {
      python: `import json\nnote = json.loads('{"topic": "stack", "rule": "last in, first out"}')\nprint(note["rule"])`,
      javascript: `const note = JSON.parse('{"topic":"stack","rule":"last in, first out"}');\nconsole.log(note.rule);`,
      typescript: `const note = JSON.parse('{"topic":"stack","rule":"last in, first out"}') as { topic: string; rule: string };\nconsole.log(note.rule);`,
      java: `String raw = "{\\"topic\\":\\"stack\\"}";\nSystem.out.println(raw.contains("stack"));`,
      c: `const char *raw = "{\\"topic\\":\\"stack\\"}";\nprintf("%s\\n", strstr(raw, "stack") ? "stack" : "missing");`,
      cpp: `std::string raw = "{\\"topic\\":\\"stack\\"}";\nstd::cout << (raw.find("stack") != std::string::npos ? "stack" : "missing") << "\\n";`,
      go: `import (\n    "fmt"\n    "strings"\n)\nraw := "{\\"rule\\":\\"last in, first out\\"}"\nfmt.Println(strings.Contains(raw, "last in"))`,
      rust: `let raw = r#"{"rule":"last in, first out"}"#;\nprintln!("{}", raw.contains("last in"));`,
      kotlin: `val raw = """{"rule":"last in, first out"}"""\nprintln(raw.contains("last in"))`,
      sql: `SELECT json_extract('{"rule":"last in, first out"}', '$.rule') AS rule;`,
      html: `<script>\n  const note = JSON.parse('{"rule":"last in, first out"}');\n  console.log(note.rule);\n</script>`,
      bash: `raw='{"rule":"last in, first out"}'\necho "$raw" | sed 's/.*"rule":"//; s/".*//'`,
      other: `import json\nnote = json.loads('{"rule": "last in, first out"}')\nprint note["rule"]`,
    },
  },
  {
    id: "collections",
    name: "Collections",
    blurb: "A map from a key to a count, without scanning by hand each time.",
    code: {
      python: `from collections import Counter\ncounts = Counter(["stack", "queue", "stack"])\nprint(counts["stack"])`,
      javascript: `const counts = new Map();\nfor (const word of ["stack", "queue", "stack"]) {\n  counts.set(word, (counts.get(word) ?? 0) + 1);\n}\nconsole.log(counts.get("stack"));`,
      typescript: `const counts = new Map<string, number>();\nfor (const word of ["stack", "queue", "stack"]) {\n  counts.set(word, (counts.get(word) ?? 0) + 1);\n}\nconsole.log(counts.get("stack"));`,
      java: `java.util.Map<String, Integer> counts = new java.util.HashMap<>();\nfor (String word : new String[] {"stack", "queue", "stack"}) {\n    counts.merge(word, 1, Integer::sum);\n}\nSystem.out.println(counts.get("stack"));`,
      c: `int stack = 0;\nconst char *words[] = {"stack", "queue", "stack"};\nfor (int i = 0; i < 3; i++) if (strcmp(words[i], "stack") == 0) stack++;\nprintf("%d\\n", stack);`,
      cpp: `std::map<std::string, int> counts;\nfor (const char *word : {"stack", "queue", "stack"}) counts[word] += 1;\nstd::cout << counts["stack"] << "\\n";`,
      go: `counts := map[string]int{}\nfor _, word := range []string{"stack", "queue", "stack"} {\n    counts[word]++\n}\nfmt.Println(counts["stack"])`,
      rust: `use std::collections::HashMap;\nlet mut counts = HashMap::new();\nfor word in ["stack", "queue", "stack"] {\n    *counts.entry(word).or_insert(0) += 1;\n}\nprintln!("{}", counts["stack"]);`,
      kotlin: `val counts = mutableMapOf<String, Int>()\nfor (word in listOf("stack", "queue", "stack")) {\n    counts[word] = (counts[word] ?: 0) + 1\n}\nprintln(counts["stack"])`,
      sql: `WITH words(word) AS (\n  SELECT 'stack' UNION ALL SELECT 'queue' UNION ALL SELECT 'stack'\n)\nSELECT word, COUNT(*) AS n FROM words GROUP BY word;`,
      html: `<script>\n  const counts = new Map();\n  for (const word of ["stack", "queue", "stack"]) {\n    counts.set(word, (counts.get(word) ?? 0) + 1);\n  }\n  console.log(counts.get("stack"));\n</script>`,
      bash: `declare -A counts\nfor word in stack queue stack; do\n  counts[$word]=$(( \${counts[$word]:-0} + 1 ))\ndone\necho "\${counts[stack]}"`,
      other: `from collections import Counter\ncounts = Counter(["stack", "queue", "stack"])\nprint counts["stack"]`,
    },
  },
  {
    id: "random",
    name: "Random",
    blurb: "Pick one item from a list when the choice should not be fixed.",
    code: {
      python: `import random\nprint(random.choice(["stack", "queue", "array"]))`,
      javascript: `const items = ["stack", "queue", "array"];\nconsole.log(items[Math.floor(Math.random() * items.length)]);`,
      typescript: `const items = ["stack", "queue", "array"];\nconsole.log(items[Math.floor(Math.random() * items.length)]);`,
      java: `String[] items = {"stack", "queue", "array"};\nSystem.out.println(items[new java.util.Random().nextInt(items.length)]);`,
      c: `const char *items[] = {"stack", "queue", "array"};\nsrand(1);\nprintf("%s\\n", items[rand() % 3]);`,
      cpp: `const char *items[] = {"stack", "queue", "array"};\nstd::cout << items[0] << "\\n";`,
      go: `items := []string{"stack", "queue", "array"}\nfmt.Println(items[0])`,
      rust: `let items = ["stack", "queue", "array"];\nprintln!("{}", items[0]);`,
      kotlin: `val items = listOf("stack", "queue", "array")\nprintln(items.random())`,
      sql: `SELECT topic FROM (\n  SELECT 'stack' AS topic\n  UNION ALL SELECT 'queue'\n  UNION ALL SELECT 'array'\n) ORDER BY RANDOM() LIMIT 1;`,
      html: `<script>\n  const items = ["stack", "queue", "array"];\n  console.log(items[Math.floor(Math.random() * items.length)]);\n</script>`,
      bash: `items=(stack queue array)\necho "\${items[RANDOM % 3]}"`,
      other: `import random\nprint random.choice(["stack", "queue", "array"])`,
    },
  },
];

export function libraryOptions(languageId: string): LibraryOption[] {
  return libraryPacks.map((pack) => ({
    id: pack.id,
    name: pack.name,
    blurb: pack.blurb,
    code: pack.code[languageId] ?? pack.code.other,
  }));
}

export function insertLibrary(existing: string, snippet: string): string {
  const next = snippet.trim();
  if (!next) return existing;
  if (existing.includes(next)) return existing;
  if (!existing.trim()) return `${next}\n`;
  return `${next}\n\n${existing}`;
}
