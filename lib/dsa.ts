import type { Topic } from "./curriculum";

export const dsaTopics: Topic[] = [
  {
    id: "complexity",
    track: "dsa",
    title: "Complexity",
    summary: "Count the work. One visit per item is linear.",
    cost: "A single pass is O(n). A pass inside a pass is O(n²). Halving the window is O(log n).",
    idea: "Complexity is how the work grows as the input grows. Ignore the stopwatch. Count the visits. If you touch every item once, doubling the input doubles the work. If you halve the remaining problem each time, the work grows much more slowly.",
    logic: "Walk three numbers and add one to count each time: count becomes 1, then 2, then 3. Three items, three visits. That shape is linear. The syntax can change. The count does not.",
    mistakes: [
      "Timing a tiny input and calling that the complexity.",
      "Nested loops that each run n times, described as linear.",
      "Forgetting that a 'cheap' lookup can still be a hidden scan.",
    ],
    drill: {
      prompt: "A function visits every item in a list once. The list grows from 3 items to 6. What happens to the number of visits?",
      answer: "The visits double, from 3 to 6. One visit per item is linear work.",
    },
    snippet: "complexity",
    keywords: ["complexity", "big o", "linear", "runtime", "performance", "logic"],
  },
  {
    id: "arrays",
    track: "dsa",
    title: "Arrays",
    summary: "Cells in a row. The first index is 0. You can jump.",
    cost: "Read or write by index is O(1). Inserting at the front shifts every later cell, which is O(n).",
    idea: "An array stores values in contiguous cells. An index is the cell number, and counting starts at 0. Because the cells sit in a row, you can jump to index 3 without visiting 0, 1, and 2.",
    logic: "In [1, 3, 4, 7, 9], index 0 holds 1 and index 3 holds 7. Replace index 3 with 8 and only that cell changes. The neighbors stay put.",
    mistakes: [
      "Starting at index 1 and skipping the first value.",
      "Reading one past the last index.",
      "Assuming insert-at-front is as cheap as an index read.",
    ],
    drill: {
      prompt: "The array is [1, 3, 4, 7, 9]. What is at index 0, and what is at index 3 before any edit?",
      answer: "Index 0 holds 1. Index 3 holds 7. Indexes start at 0.",
    },
    snippet: "arrays",
    keywords: ["array", "index", "cell", "contiguous", "random access"],
  },
  {
    id: "linked-list",
    track: "dsa",
    title: "Linked lists",
    summary: "A value plus a link to the next node. No jumping.",
    cost: "Walking to the k-th node is O(k). Inserting beside a node you already hold is O(1).",
    idea: "A linked list is a chain of nodes. Each node holds a value and a link to the next node. The last link is empty. You cannot jump to the third node. You follow the link, then follow it again.",
    logic: "Start at the head, value 1. Follow next to 3. Follow next to 4. The next link is empty, so the walk stops. Three nodes, two hops to reach the last one.",
    mistakes: [
      "Using an index as if the list were an array.",
      "Losing the head, so the rest of the chain cannot be found.",
      "Forgetting to stop when the link is empty.",
    ],
    drill: {
      prompt: "The chain is 1 → 3 → 4. How do you reach 4, and why can't you jump there?",
      answer: "Follow next twice, from 1 to 3 and from 3 to 4. A link only knows the next node, so there is no jump.",
    },
    snippet: "linked-list",
    keywords: ["linked list", "node", "pointer", "next", "chain"],
  },
  {
    id: "stack",
    track: "dsa",
    title: "Stacks",
    summary: "Last in, first out. The call stack works this way.",
    cost: "Push and pop at the top are O(1).",
    idea: "A stack is a pile. Push puts a value on top. Pop removes the top. The last value in is the first value out. Function calls use the same rule: the call you entered last is the one that returns first.",
    logic: "Push 1, then push 3. The top is 3. Pop returns 3 and leaves 1. You do not remove 1 while 3 is sitting on it.",
    mistakes: [
      "Popping the first value instead of the latest.",
      "Popping an empty stack.",
      "Mixing up the call stack with the heap.",
    ],
    drill: {
      prompt: "You push 1, then push 3. What does the next pop return, and what is left?",
      answer: "Pop returns 3. The stack still holds 1. Last in, first out.",
    },
    snippet: "stack",
    keywords: ["stack", "push", "pop", "lifo", "last in", "call stack"],
  },
  {
    id: "queue",
    track: "dsa",
    title: "Queues",
    summary: "First in, first out. A line, not a pile.",
    cost: "Enqueue and dequeue at the two ends are O(1) with a proper queue.",
    idea: "A queue is a line. Enqueue joins the back. Dequeue leaves from the front. The first value in is the first value out. Breadth-first search uses a queue so nearer nodes are handled before farther ones.",
    logic: "Enqueue 1, then enqueue 3. The front is 1. Dequeue returns 1 and leaves 3 at the front. 3 waits its turn.",
    mistakes: [
      "Removing the latest value and calling it a queue.",
      "Using an array shift without noticing the cost in some languages.",
      "Forgetting which end is the front.",
    ],
    drill: {
      prompt: "You enqueue 1, then enqueue 3. What does the next dequeue return?",
      answer: "Dequeue returns 1. 3 is still in line. First in, first out.",
    },
    snippet: "queue",
    keywords: ["queue", "enqueue", "dequeue", "fifo", "first in", "line"],
  },
  {
    id: "hash-map",
    track: "dsa",
    title: "Hash maps",
    summary: "A key opens its value without scanning the whole table.",
    cost: "Average lookup, insert, and delete are O(1). A collision chain or a C scan can degrade toward O(n).",
    idea: "A hash map stores values under keys. The key is converted to a slot, so a lookup does not walk every pair first. Names, ids, and counts belong here. If two keys land in the same slot, the map keeps a short chain and still has to look along that chain.",
    logic: "The key Grace is stored with 85. Asking for Grace returns 85. Asking for a missing key does not return a neighbor's value. C has no built-in map, so the C example scans pairs and says so.",
    mistakes: [
      "Using a list scan and calling it a hash lookup.",
      "Assuming every language has a map in the core syntax. C does not.",
      "Mutating a key after inserting it, so the slot no longer matches.",
    ],
    drill: {
      prompt: "The map holds Ada → 36 and Grace → 85. What does a lookup of Grace return, and does it scan Ada first?",
      answer: "It returns 85. A hash map jumps to the slot for Grace instead of scanning every pair.",
    },
    snippet: "hash-map",
    keywords: ["hash", "map", "dictionary", "object", "lookup", "key"],
  },
  {
    id: "recursion",
    track: "dsa",
    title: "Recursion",
    summary: "A function calls itself on a smaller input, then stops.",
    cost: "fact(n) does O(n) calls. The call stack also holds O(n) frames.",
    idea: "Recursion solves a problem by solving a smaller copy of itself. Every recursive function needs a base case that stops the calls. The returns then combine on the way back up. The call stack is the stack from the stack lesson.",
    logic: "fact(4) is 4 * fact(3). fact(3) is 3 * fact(2). fact(2) is 2 * fact(1). fact(1) hits the base case and returns 1. Then the pending multiplications finish: 2, 6, 24.",
    mistakes: [
      "No base case, so the calls never stop.",
      "The smaller call is not actually smaller.",
      "Trying to use a result before the recursive call has returned.",
    ],
    drill: {
      prompt: "What does fact(4) return, and which call stops the recursion?",
      answer: "fact(4) returns 24. fact(1) stops it, because the base case returns 1 without another call.",
    },
    snippet: "recursion",
    keywords: ["recursion", "recursive", "base case", "factorial", "call stack"],
  },
  {
    id: "binary-search",
    track: "dsa",
    title: "Binary search",
    summary: "On a sorted array, throw away half of the window each time.",
    cost: "O(log n) comparisons on a sorted array. The algorithm is wrong if the array is not sorted.",
    idea: "Binary search only works on sorted data. Look at the middle of the current window. If it is too small, the target can only be to the right. If it is too large, the target can only be to the left. Each probe discards half of what remains.",
    logic: "The array is [1, 3, 4, 7, 9] and the target is 7. The window is indexes 0 through 4. The middle is 2, and the value is 4. 4 is smaller than 7, so the window becomes 3 through 4. The new middle is 3, and the value is 7. Stop. The index is 3.",
    mistakes: [
      "Using it on unsorted data.",
      "Moving the window the wrong direction.",
      "An infinite loop when the bound is not excluded, so lo or hi never changes.",
    ],
    drill: {
      prompt: "Sorted array [1, 3, 4, 7, 9], target 7. The middle value is 4. Which half do you keep, and where is 7?",
      answer: "Keep the right half. 4 is smaller than 7, so the target is at index 3.",
    },
    snippet: "binary-search",
    keywords: ["binary search", "sorted", "log n", "algorithm", "search", "half"],
  },
  {
    id: "sorting",
    track: "dsa",
    title: "Sorting",
    summary: "Insertion sort grows a sorted prefix one value at a time.",
    cost: "Insertion sort is O(n²) comparisons in the worst case, and O(n) if the input is already sorted.",
    idea: "Sorting puts values in order. Insertion sort keeps a sorted prefix at the front. Each new value walks left until it finds the hole where it belongs, and the larger values shift right to make room.",
    logic: "Start with [4, 1, 3]. Take 1 and slide 4 right: [1, 4, 3]. Take 3, slide 4 right, and stop before 1: [1, 3, 4]. The prefix is sorted after each insertion.",
    mistakes: [
      "Shifting the wrong direction and losing a value.",
      "Comparing neighbors once and stopping, which is not a full sort.",
      "Forgetting that many faster sorts need extra memory or a different strategy.",
    ],
    drill: {
      prompt: "Insertion sort starts at [4, 1, 3]. What does the array look like after 1 is inserted, and after 3 is inserted?",
      answer: "After 1, it is [1, 4, 3]. After 3, it is [1, 3, 4].",
    },
    snippet: "sorting",
    keywords: ["sort", "sorting", "insertion", "ordered", "comparison"],
  },
  {
    id: "graph-bfs",
    track: "dsa",
    title: "Graphs and BFS",
    summary: "Nodes, edges, and a queue that visits near nodes first.",
    cost: "Breadth-first search is O(nodes + edges). Each node enters the queue once.",
    idea: "A graph is a set of nodes and the edges between them. Breadth-first search uses a queue. Visit a node, then enqueue its unseen neighbors. Neighbors are handled before their neighbors, so distance from the start increases one step at a time.",
    logic: "A connects to B and C. B connects to D. Start at A and enqueue B, then C. Dequeue B and enqueue D. Dequeue C, which has no new neighbor. Dequeue D. The visit order is A, B, C, D.",
    mistakes: [
      "Using a stack and getting depth-first order instead.",
      "Enqueueing a node that was already seen, so the walk cycles forever.",
      "Treating an undirected edge as one-way without saying so.",
    ],
    drill: {
      prompt: "BFS starts at A. A links to B and C, and B links to D. What is the visit order?",
      answer: "A, B, C, D. B was queued before C, and D is reached from B.",
    },
    snippet: "graph-bfs",
    keywords: ["graph", "bfs", "breadth", "edge", "neighbor", "traversal"],
  },
];

const snippets: Record<string, Record<string, string>> = {
  python: {
    complexity: `def visits(nums):
    count = 0
    for _ in nums:
        count += 1
    return count

print(visits([1, 3, 4]))`,
    arrays: `nums = [1, 3, 4, 7, 9]
print(nums[0], nums[3])
nums[3] = 8
print(nums)`,
    "linked-list": `class Node:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

node = Node(1, Node(3, Node(4)))
while node:
    print(node.value)
    node = node.next`,
    stack: `stack = []
stack.append(1)
stack.append(3)
print(stack.pop())
print(stack)`,
    queue: `from collections import deque

queue = deque()
queue.append(1)
queue.append(3)
print(queue.popleft())
print(list(queue))`,
    "hash-map": `ages = {"Ada": 36, "Grace": 85}
print(ages["Grace"])`,
    recursion: `def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(4))`,
    "binary-search": `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return None

print(binary_search([1, 3, 4, 7, 9], 7))`,
    sorting: `def insertion_sort(nums):
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums

print(insertion_sort([4, 1, 3]))`,
    "graph-bfs": `from collections import deque

graph = {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}
seen = {"A"}
queue = deque(["A"])
order = []
while queue:
    node = queue.popleft()
    order.append(node)
    for nxt in graph[node]:
        if nxt not in seen:
            seen.add(nxt)
            queue.append(nxt)
print(order)`,
  },
  javascript: {
    complexity: `function visits(nums) {
  let count = 0;
  for (const _ of nums) count += 1;
  return count;
}

console.log(visits([1, 3, 4]));`,
    arrays: `const nums = [1, 3, 4, 7, 9];
console.log(nums[0], nums[3]);
nums[3] = 8;
console.log(nums);`,
    "linked-list": `function node(value, next = null) {
  return { value, next };
}

let current = node(1, node(3, node(4)));
while (current) {
  console.log(current.value);
  current = current.next;
}`,
    stack: `const stack = [];
stack.push(1);
stack.push(3);
console.log(stack.pop());
console.log(stack);`,
    queue: `const queue = [];
queue.push(1);
queue.push(3);
console.log(queue.shift());
console.log(queue);`,
    "hash-map": `const ages = new Map([["Ada", 36], ["Grace", 85]]);
console.log(ages.get("Grace"));`,
    recursion: `function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}

console.log(fact(4));`,
    "binary-search": `function binarySearch(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return undefined;
}

console.log(binarySearch([1, 3, 4, 7, 9], 7));`,
    sorting: `function insertionSort(nums) {
  for (let i = 1; i < nums.length; i++) {
    const key = nums[i];
    let j = i - 1;
    while (j >= 0 && nums[j] > key) {
      nums[j + 1] = nums[j];
      j -= 1;
    }
    nums[j + 1] = key;
  }
  return nums;
}

console.log(insertionSort([4, 1, 3]));`,
    "graph-bfs": `const graph = { A: ["B", "C"], B: ["D"], C: [], D: [] };
const seen = new Set(["A"]);
const queue = ["A"];
const order = [];
while (queue.length) {
  const node = queue.shift();
  order.push(node);
  for (const nxt of graph[node]) {
    if (!seen.has(nxt)) {
      seen.add(nxt);
      queue.push(nxt);
    }
  }
}
console.log(order);`,
  },
  typescript: {
    complexity: `function visits(nums: number[]): number {
  let count = 0;
  for (const _ of nums) count += 1;
  return count;
}

console.log(visits([1, 3, 4]));`,
    arrays: `const nums: number[] = [1, 3, 4, 7, 9];
console.log(nums[0], nums[3]);
nums[3] = 8;
console.log(nums);`,
    "linked-list": `type Node = { value: number; next: Node | null };

function node(value: number, next: Node | null = null): Node {
  return { value, next };
}

let current: Node | null = node(1, node(3, node(4)));
while (current) {
  console.log(current.value);
  current = current.next;
}`,
    stack: `const stack: number[] = [];
stack.push(1);
stack.push(3);
console.log(stack.pop());
console.log(stack);`,
    queue: `const queue: number[] = [];
queue.push(1);
queue.push(3);
console.log(queue.shift());
console.log(queue);`,
    "hash-map": `const ages = new Map<string, number>([["Ada", 36], ["Grace", 85]]);
console.log(ages.get("Grace"));`,
    recursion: `function fact(n: number): number {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}

console.log(fact(4));`,
    "binary-search": `function binarySearch(nums: number[], target: number): number | undefined {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return undefined;
}

console.log(binarySearch([1, 3, 4, 7, 9], 7));`,
    sorting: `function insertionSort(nums: number[]): number[] {
  for (let i = 1; i < nums.length; i++) {
    const key = nums[i];
    let j = i - 1;
    while (j >= 0 && nums[j] > key) {
      nums[j + 1] = nums[j];
      j -= 1;
    }
    nums[j + 1] = key;
  }
  return nums;
}

console.log(insertionSort([4, 1, 3]));`,
    "graph-bfs": `const graph: Record<string, string[]> = {
  A: ["B", "C"], B: ["D"], C: [], D: [],
};
const seen = new Set(["A"]);
const queue = ["A"];
const order: string[] = [];
while (queue.length) {
  const node = queue.shift()!;
  order.push(node);
  for (const nxt of graph[node]) {
    if (!seen.has(nxt)) {
      seen.add(nxt);
      queue.push(nxt);
    }
  }
}
console.log(order);`,
  },
  java: {
    complexity: `static int visits(int[] nums) {
    int count = 0;
    for (int ignored : nums) count += 1;
    return count;
}`,
    arrays: `int[] nums = {1, 3, 4, 7, 9};
System.out.println(nums[0] + " " + nums[3]);
nums[3] = 8;`,
    "linked-list": `class Node {
    int value;
    Node next;
    Node(int value, Node next) { this.value = value; this.next = next; }
}

Node current = new Node(1, new Node(3, new Node(4, null)));
while (current != null) {
    System.out.println(current.value);
    current = current.next;
}`,
    stack: `ArrayDeque<Integer> stack = new ArrayDeque<>();
stack.push(1);
stack.push(3);
System.out.println(stack.pop());`,
    queue: `ArrayDeque<Integer> queue = new ArrayDeque<>();
queue.add(1);
queue.add(3);
System.out.println(queue.remove());`,
    "hash-map": `Map<String, Integer> ages = Map.of("Ada", 36, "Grace", 85);
System.out.println(ages.get("Grace"));`,
    recursion: `static int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}`,
    "binary-search": `static int binarySearch(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    sorting: `static void insertionSort(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        int key = nums[i], j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j -= 1;
        }
        nums[j + 1] = key;
    }
}`,
    "graph-bfs": `Map<String, List<String>> graph = Map.of(
    "A", List.of("B", "C"),
    "B", List.of("D"),
    "C", List.of(),
    "D", List.of()
);
Set<String> seen = new HashSet<>();
ArrayDeque<String> queue = new ArrayDeque<>();
seen.add("A");
queue.add("A");
List<String> order = new ArrayList<>();
while (!queue.isEmpty()) {
    String node = queue.remove();
    order.add(node);
    for (String nxt : graph.get(node)) {
        if (seen.add(nxt)) queue.add(nxt);
    }
}`,
  },
  c: {
    complexity: `int visits(const int *nums, int n) {
    int count = 0;
    for (int i = 0; i < n; i++) count += 1;
    return count;
}`,
    arrays: `int nums[] = {1, 3, 4, 7, 9};
printf("%d %d\\n", nums[0], nums[3]);
nums[3] = 8;`,
    "linked-list": `struct Node { int value; struct Node *next; };

void walk(struct Node *node) {
    while (node) {
        printf("%d\\n", node->value);
        node = node->next;
    }
}`,
    stack: `int stack[4];
int top = 0;
stack[top++] = 1;
stack[top++] = 3;
printf("%d\\n", stack[--top]);`,
    queue: `int queue[4] = {1, 3};
int head = 0;
printf("%d\\n", queue[head++]);`,
    "hash-map": `/* C has no built-in map, so this scan is O(n), not a hash jump. */
struct Pair { const char *key; int value; };
struct Pair ages[] = {{"Ada", 36}, {"Grace", 85}};
for (int i = 0; i < 2; i++) {
    if (strcmp(ages[i].key, "Grace") == 0)
        printf("%d\\n", ages[i].value);
}`,
    recursion: `int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}`,
    "binary-search": `int binary_search(const int *nums, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    sorting: `void insertion_sort(int *nums, int n) {
    for (int i = 1; i < n; i++) {
        int key = nums[i], j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j -= 1;
        }
        nums[j + 1] = key;
    }
}`,
    "graph-bfs": `/* 0=A 1=B 2=C 3=D. -1 means no more neighbor. */
int graph[4][2] = {{1, 2}, {3, -1}, {-1, -1}, {-1, -1}};
int queue[4] = {0}, seen[4] = {1, 0, 0, 0};
int head = 0, tail = 1;
while (head < tail) {
    int node = queue[head++];
    printf("%d\\n", node);
    for (int i = 0; i < 2 && graph[node][i] != -1; i++) {
        int nxt = graph[node][i];
        if (!seen[nxt]) {
            seen[nxt] = 1;
            queue[tail++] = nxt;
        }
    }
}`,
  },
  cpp: {
    complexity: `int visits(const std::vector<int>& nums) {
    int count = 0;
    for (int ignored : nums) count += 1;
    return count;
}`,
    arrays: `std::vector<int> nums{1, 3, 4, 7, 9};
std::cout << nums[0] << " " << nums[3] << "\\n";
nums[3] = 8;`,
    "linked-list": `struct Node { int value; Node* next; };

void walk(Node* node) {
    while (node) {
        std::cout << node->value << "\\n";
        node = node->next;
    }
}`,
    stack: `std::stack<int> stack;
stack.push(1);
stack.push(3);
std::cout << stack.top() << "\\n";
stack.pop();`,
    queue: `std::queue<int> queue;
queue.push(1);
queue.push(3);
std::cout << queue.front() << "\\n";
queue.pop();`,
    "hash-map": `std::unordered_map<std::string, int> ages{{"Ada", 36}, {"Grace", 85}};
std::cout << ages["Grace"] << "\\n";`,
    recursion: `int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}`,
    "binary-search": `int binary_search(const std::vector<int>& nums, int target) {
    int lo = 0, hi = static_cast<int>(nums.size()) - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    sorting: `void insertion_sort(std::vector<int>& nums) {
    for (size_t i = 1; i < nums.size(); i++) {
        int key = nums[i];
        int j = static_cast<int>(i) - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j -= 1;
        }
        nums[j + 1] = key;
    }
}`,
    "graph-bfs": `std::unordered_map<std::string, std::vector<std::string>> graph{
    {"A", {"B", "C"}}, {"B", {"D"}}, {"C", {}}, {"D", {}}
};
std::queue<std::string> queue;
std::unordered_set<std::string> seen{"A"};
queue.push("A");
while (!queue.empty()) {
    auto node = queue.front();
    queue.pop();
    std::cout << node << "\\n";
    for (const auto& nxt : graph[node]) {
        if (seen.insert(nxt).second) queue.push(nxt);
    }
}`,
  },
  go: {
    complexity: `func visits(nums []int) int {
    count := 0
    for range nums {
        count++
    }
    return count
}`,
    arrays: `nums := []int{1, 3, 4, 7, 9}
fmt.Println(nums[0], nums[3])
nums[3] = 8`,
    "linked-list": `type Node struct {
    Value int
    Next  *Node
}

node := &Node{1, &Node{3, &Node{4, nil}}}
for node != nil {
    fmt.Println(node.Value)
    node = node.Next
}`,
    stack: `stack := []int{}
stack = append(stack, 1, 3)
top := stack[len(stack)-1]
stack = stack[:len(stack)-1]
fmt.Println(top)`,
    queue: `queue := []int{1, 3}
front := queue[0]
queue = queue[1:]
fmt.Println(front)`,
    "hash-map": `ages := map[string]int{"Ada": 36, "Grace": 85}
fmt.Println(ages["Grace"])`,
    recursion: `func fact(n int) int {
    if n <= 1 {
        return 1
    }
    return n * fact(n-1)
}`,
    "binary-search": `func binarySearch(nums []int, target int) (int, bool) {
    lo, hi := 0, len(nums)-1
    for lo <= hi {
        mid := (lo + hi) / 2
        if nums[mid] == target {
            return mid, true
        }
        if nums[mid] < target {
            lo = mid + 1
        } else {
            hi = mid - 1
        }
    }
    return 0, false
}`,
    sorting: `func insertionSort(nums []int) []int {
    for i := 1; i < len(nums); i++ {
        key := nums[i]
        j := i - 1
        for j >= 0 && nums[j] > key {
            nums[j+1] = nums[j]
            j--
        }
        nums[j+1] = key
    }
    return nums
}`,
    "graph-bfs": `graph := map[string][]string{
    "A": {"B", "C"}, "B": {"D"}, "C": {}, "D": {},
}
seen := map[string]bool{"A": true}
queue := []string{"A"}
order := []string{}
for len(queue) > 0 {
    node := queue[0]
    queue = queue[1:]
    order = append(order, node)
    for _, nxt := range graph[node] {
        if !seen[nxt] {
            seen[nxt] = true
            queue = append(queue, nxt)
        }
    }
}`,
  },
  rust: {
    complexity: `fn visits(nums: &[i32]) -> i32 {
    let mut count = 0;
    for _ in nums {
        count += 1;
    }
    count
}`,
    arrays: `let mut nums = [1, 3, 4, 7, 9];
println!("{} {}", nums[0], nums[3]);
nums[3] = 8;`,
    "linked-list": `struct Node { value: i32, next: Option<Box<Node>> }

let mut node = Some(Box::new(Node {
    value: 1,
    next: Some(Box::new(Node {
        value: 3,
        next: Some(Box::new(Node { value: 4, next: None })),
    })),
}));
while let Some(current) = node {
    println!("{}", current.value);
    node = current.next;
}`,
    stack: `let mut stack = Vec::new();
stack.push(1);
stack.push(3);
println!("{}", stack.pop().unwrap());`,
    queue: `use std::collections::VecDeque;
let mut queue = VecDeque::new();
queue.push_back(1);
queue.push_back(3);
println!("{}", queue.pop_front().unwrap());`,
    "hash-map": `use std::collections::HashMap;
let ages = HashMap::from([("Ada", 36), ("Grace", 85)]);
println!("{}", ages["Grace"]);`,
    recursion: `fn fact(n: i32) -> i32 {
    if n <= 1 { 1 } else { n * fact(n - 1) }
}`,
    "binary-search": `fn binary_search(nums: &[i32], target: i32) -> Option<usize> {
    let (mut lo, mut hi) = (0, nums.len() - 1);
    while lo <= hi {
        let mid = (lo + hi) / 2;
        if nums[mid] == target { return Some(mid); }
        if nums[mid] < target { lo = mid + 1; }
        else {
            if mid == 0 { break; }
            hi = mid - 1;
        }
    }
    None
}`,
    sorting: `fn insertion_sort(nums: &mut [i32]) {
    for i in 1..nums.len() {
        let key = nums[i];
        let mut j = i;
        while j > 0 && nums[j - 1] > key {
            nums[j] = nums[j - 1];
            j -= 1;
        }
        nums[j] = key;
    }
}`,
    "graph-bfs": `use std::collections::{HashMap, HashSet, VecDeque};
let graph = HashMap::from([
    ("A", vec!["B", "C"]),
    ("B", vec!["D"]),
    ("C", vec![]),
    ("D", vec![]),
]);
let mut seen = HashSet::from(["A"]);
let mut queue = VecDeque::from(["A"]);
let mut order = Vec::new();
while let Some(node) = queue.pop_front() {
    order.push(node);
    for nxt in graph[node] {
        if seen.insert(nxt) {
            queue.push_back(nxt);
        }
    }
}`,
  },
  kotlin: {
    complexity: `fun visits(nums: List<Int>): Int {
    var count = 0
    for (ignored in nums) count += 1
    return count
}`,
    arrays: `val nums = intArrayOf(1, 3, 4, 7, 9)
println("\${nums[0]} \${nums[3]}")
nums[3] = 8`,
    "linked-list": `class Node(val value: Int, var next: Node? = null)

var node: Node? = Node(1, Node(3, Node(4)))
while (node != null) {
    println(node.value)
    node = node.next
}`,
    stack: `val stack = ArrayDeque<Int>()
stack.addLast(1)
stack.addLast(3)
println(stack.removeLast())`,
    queue: `val queue = ArrayDeque<Int>()
queue.addLast(1)
queue.addLast(3)
println(queue.removeFirst())`,
    "hash-map": `val ages = mapOf("Ada" to 36, "Grace" to 85)
println(ages["Grace"])`,
    recursion: `fun fact(n: Int): Int {
    if (n <= 1) return 1
    return n * fact(n - 1)
}`,
    "binary-search": `fun binarySearch(nums: IntArray, target: Int): Int? {
    var lo = 0
    var hi = nums.lastIndex
    while (lo <= hi) {
        val mid = (lo + hi) / 2
        if (nums[mid] == target) return mid
        if (nums[mid] < target) lo = mid + 1
        else hi = mid - 1
    }
    return null
}`,
    sorting: `fun insertionSort(nums: IntArray): IntArray {
    for (i in 1 until nums.size) {
        val key = nums[i]
        var j = i - 1
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j]
            j -= 1
        }
        nums[j + 1] = key
    }
    return nums
}`,
    "graph-bfs": `val graph = mapOf(
    "A" to listOf("B", "C"),
    "B" to listOf("D"),
    "C" to emptyList(),
    "D" to emptyList()
)
val seen = mutableSetOf("A")
val queue = ArrayDeque(listOf("A"))
val order = mutableListOf<String>()
while (queue.isNotEmpty()) {
    val node = queue.removeFirst()
    order += node
    for (nxt in graph.getValue(node)) {
        if (seen.add(nxt)) queue.addLast(nxt)
    }
}`,
  },
  sql: {
    complexity: `SELECT COUNT(*) AS visits
FROM (VALUES (1), (3), (4)) AS nums(n);`,
    arrays: `SELECT i, n
FROM (VALUES (0,1),(1,3),(2,4),(3,7),(4,9)) AS nums(i, n)
WHERE i IN (0, 3);`,
    "linked-list": `-- pos is the link order. Follow it; you cannot jump by value.
SELECT n
FROM (VALUES (1,1),(2,3),(3,4)) AS chain(pos, n)
ORDER BY pos;`,
    stack: `-- Highest pos was pushed last, so it leaves first.
SELECT value
FROM (VALUES (1,1),(2,3)) AS stack(pos, value)
ORDER BY pos DESC
LIMIT 1;`,
    queue: `-- Lowest pos arrived first, so it leaves first.
SELECT value
FROM (VALUES (1,1),(2,3)) AS queue(pos, value)
ORDER BY pos
LIMIT 1;`,
    "hash-map": `SELECT value
FROM (VALUES ('Ada',36),('Grace',85)) AS ages(key, value)
WHERE key = 'Grace';`,
    recursion: `WITH RECURSIVE fact(n, total) AS (
  SELECT 1, 1
  UNION ALL
  SELECT n + 1, total * (n + 1) FROM fact WHERE n < 4
)
SELECT total FROM fact WHERE n = 4;`,
    "binary-search": `-- Sorted (i,n): (0,1) (1,3) (2,4) (3,7) (4,9). Target 7.
-- Mid of 0 and 4 is 2, value 4, so the window becomes 3..4.
-- Mid of 3 and 4 is 3, value 7.
SELECT i, n
FROM (VALUES (0,1),(1,3),(2,4),(3,7),(4,9)) AS nums(i, n)
WHERE i = (3 + 4) / 2;`,
    sorting: `SELECT n
FROM (VALUES (4),(1),(3)) AS nums(n)
ORDER BY n;`,
    "graph-bfs": `-- Edges A->B, A->C, B->D. BFS order is A, B, C, D.
WITH RECURSIVE bfs(node, step) AS (
  SELECT 'A', 0
  UNION ALL
  SELECT e.dst, bfs.step + 1
  FROM bfs
  JOIN (VALUES ('A','B'),('A','C'),('B','D')) AS e(src, dst)
    ON e.src = bfs.node
)
SELECT node FROM bfs GROUP BY node ORDER BY MIN(step), node;`,
  },
  html: {
    complexity: `<ol>
  <li>Visit 1</li>
  <li>Visit 3</li>
  <li>Visit 4</li>
</ol>
<script>
  document.querySelectorAll("li").length; // 3 visits, linear in the list
</script>`,
    arrays: `<script>
  const nums = [1, 3, 4, 7, 9];
  nums[3] = 8;
</script>`,
    "linked-list": `<script>
  const head = { value: 1, next: { value: 3, next: { value: 4, next: null } } };
  let node = head;
  while (node) node = node.next;
</script>`,
    stack: `<script>
  const stack = [];
  stack.push(1);
  stack.push(3);
  stack.pop(); // 3
</script>`,
    queue: `<script>
  const queue = [];
  queue.push(1);
  queue.push(3);
  queue.shift(); // 1
</script>`,
    "hash-map": `<script>
  const ages = new Map([["Ada", 36], ["Grace", 85]]);
  ages.get("Grace"); // 85
</script>`,
    recursion: `<script>
  function fact(n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
  }
  fact(4); // 24
</script>`,
    "binary-search": `<script>
  function binarySearch(nums, target) {
    let lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (nums[mid] === target) return mid;
      if (nums[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  binarySearch([1, 3, 4, 7, 9], 7); // 3
</script>`,
    sorting: `<script>
  function insertionSort(nums) {
    for (let i = 1; i < nums.length; i++) {
      const key = nums[i];
      let j = i - 1;
      while (j >= 0 && nums[j] > key) {
        nums[j + 1] = nums[j];
        j -= 1;
      }
      nums[j + 1] = key;
    }
    return nums;
  }
  insertionSort([4, 1, 3]); // [1, 3, 4]
</script>`,
    "graph-bfs": `<script>
  const graph = { A: ["B", "C"], B: ["D"], C: [], D: [] };
  const seen = new Set(["A"]);
  const queue = ["A"];
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const nxt of graph[node]) {
      if (!seen.has(nxt)) {
        seen.add(nxt);
        queue.push(nxt);
      }
    }
  }
</script>`,
  },
  bash: {
    complexity: `count=0
for n in 1 3 4; do
  count=$((count + 1))
done
echo "$count"`,
    arrays: `nums=(1 3 4 7 9)
echo "\${nums[0]} \${nums[3]}"
nums[3]=8`,
    "linked-list": `# Bash has no nodes. A positional list is the chain, walked in order.
chain=(1 3 4)
for n in "\${chain[@]}"; do
  echo "$n"
done`,
    stack: `stack=()
stack+=(1)
stack+=(3)
echo "\${stack[-1]}"
unset 'stack[-1]'`,
    queue: `queue=(1 3)
echo "\${queue[0]}"
queue=("\${queue[@]:1}")`,
    "hash-map": `declare -A ages=([Ada]=36 [Grace]=85)
echo "\${ages[Grace]}"`,
    recursion: `fact() {
  if [ "$1" -le 1 ]; then
    echo 1
    return
  fi
  local smaller
  smaller=$(fact $(($1 - 1)))
  echo $(($1 * smaller))
}
fact 4`,
    "binary-search": `nums=(1 3 4 7 9)
target=7
lo=0
hi=4
while [ "$lo" -le "$hi" ]; do
  mid=$(((lo + hi) / 2))
  if [ "\${nums[mid]}" -eq "$target" ]; then
    echo "$mid"
    break
  elif [ "\${nums[mid]}" -lt "$target" ]; then
    lo=$((mid + 1))
  else
    hi=$((mid - 1))
  fi
done`,
    sorting: `insertion_sort() {
  nums=("$@")
  for ((i = 1; i < \${#nums[@]}; i++)); do
    key=\${nums[i]}
    j=$((i - 1))
    while [ "$j" -ge 0 ] && [ "\${nums[j]}" -gt "$key" ]; do
      nums[$((j + 1))]=\${nums[j]}
      j=$((j - 1))
    done
    nums[$((j + 1))]=$key
  done
  echo "\${nums[@]}"
}`,
    "graph-bfs": `neighbors() {
  case "$1" in
    A) echo "B C" ;;
    B) echo "D" ;;
    *) echo "" ;;
  esac
}
queue="A"
seen=" A "
order=""
while [ -n "$queue" ]; do
  node=\${queue%% *}
  queue=\${queue#* }
  [ "$node" = "$queue" ] && queue=""
  order="$order $node"
  for nxt in $(neighbors "$node"); do
    case "$seen" in
      *" $nxt "*) ;;
      *)
        seen="$seen$nxt "
        if [ -z "$queue" ]; then queue="$nxt"; else queue="$queue $nxt"; fi
        ;;
    esac
  done
done
echo "$order"`,
  },
  other: {
    complexity: `count = 0
for item in items:
    count = count + 1`,
    arrays: `nums = [1, 3, 4, 7, 9]
print nums[0], nums[3]
nums[3] = 8`,
    "linked-list": `node = Node(1, Node(3, Node(4)))
while node is not empty:
    print node.value
    node = node.next`,
    stack: `push 1
push 3
pop  # 3`,
    queue: `enqueue 1
enqueue 3
dequeue  # 1`,
    "hash-map": `ages["Grace"] = 85
lookup ages["Grace"]`,
    recursion: `fact(n):
    if n <= 1: return 1
    return n * fact(n - 1)`,
    "binary-search": `lo = 0
hi = last index
while lo <= hi:
    mid = (lo + hi) / 2
    if nums[mid] == target: return mid
    if nums[mid] < target: lo = mid + 1
    else: hi = mid - 1`,
    sorting: `for each new value:
    shift larger sorted values right
    place the new value in the hole`,
    "graph-bfs": `queue = [A]
while queue is not empty:
    visit the front
    enqueue its unseen neighbors
# order: A, B, C, D`,
  },
};

export function dsaSnippet(languageId: string, key: string): string | undefined {
  const table = snippets[languageId] ?? snippets.other;
  return table[key];
}
