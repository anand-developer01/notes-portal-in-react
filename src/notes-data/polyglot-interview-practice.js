import { jScodeChallengeData } from "./javascript-code-challenge.js";

const challengeSolutions = {
  1: {
    name: "Find the second-largest distinct number",
    difficulty: "Easy",
    javascriptCode: `function secondLargest(values) {
  const distinct = [...new Set(values)].sort((a, b) => b - a);
  return distinct.length > 1 ? distinct[1] : null;
}`,
    java: {
      approach: "Track the two largest distinct values in one pass.",
      code: `static Integer secondLargest(int[] values) {
    Integer largest = null, second = null;
    for (int value : values) {
        if (largest == null || value > largest) {
            if (largest != null && value != largest) second = largest;
            largest = value;
        } else if (value != largest && (second == null || value > second)) {
            second = value;
        }
    }
    return second;
}`,
    },
    python: {
      approach: "Sort the distinct values descending and return the second item when it exists.",
      code: `def second_largest(values):
    distinct = sorted(set(values), reverse=True)
    return distinct[1] if len(distinct) > 1 else None`,
    },
  },
  2: {
    name: "Remove array duplicates",
    difficulty: "Easy",
    java: {
      approach: "Use a LinkedHashSet to remove duplicates while preserving the original order.",
      code: `static <T> List<T> removeDuplicates(List<T> values) {
    return new ArrayList<>(new LinkedHashSet<>(values));
}

// removeDuplicates(List.of(1, 2, 2, 3)) -> [1, 2, 3]`,
    },
    python: {
      approach: "Use insertion-ordered dictionary keys to retain the first occurrence of each value.",
      code: `def remove_duplicates(values):
    return list(dict.fromkeys(values))

print(remove_duplicates([1, 2, 2, 3]))  # [1, 2, 3]`,
    },
  },
  3: {
    name: "Replace smiley faces with sad faces",
    difficulty: "Easy",
    java: {
      approach: "Replace every literal smiley substring; String.replace treats the search text literally.",
      code: `static String replaceSmilies(String text) {
    return text.replace(":)", ":(");
}

// replaceSmilies("Hi :)") -> "Hi :("`,
    },
    python: {
      approach: "Use str.replace to replace every matching smiley.",
      code: `def replace_smilies(text):
    return text.replace(":)", ":(")

print(replace_smilies("Hi :)"))  # Hi :(`,
    },
  },
  4: {
    name: "Replace every third array position with All",
    difficulty: "Easy",
    java: {
      approach: "Copy the input and replace positions 2, 5, 8, and so on using zero-based indexing.",
      code: `static List<Object> replaceEveryThird(List<?> values) {
    List<Object> result = new ArrayList<>(values);
    for (int index = 2; index < result.size(); index += 3) {
        result.set(index, "All");
    }
    return result;
}`,
    },
    python: {
      approach: "Use zero-based indexes 2, 5, 8, and so on while preserving all other values.",
      code: `def replace_every_third(values):
    result = list(values)
    for index in range(2, len(result), 3):
        result[index] = "All"
    return result`,
    },
  },
  5: {
    name: "Check for a Disarium number",
    difficulty: "Easy",
    java: {
      approach: "Raise each digit to its one-based position and compare the sum with the original number.",
      code: `static boolean isDisarium(int number) {
    String digits = Integer.toString(number);
    int sum = 0;
    for (int i = 0; i < digits.length(); i++) {
        int digit = digits.charAt(i) - '0';
        sum += (int) Math.pow(digit, i + 1);
    }
    return sum == number;
}`,
    },
    python: {
      approach: "Sum each digit raised to its one-based position and compare with the input.",
      code: `def is_disarium(number):
    digits = str(number)
    return sum(int(digit) ** (index + 1)
               for index, digit in enumerate(digits)) == number`,
    },
  },
  6: {
    name: "Move zeros to the end",
    difficulty: "Easy",
    java: {
      approach: "Copy non-zero values first, then append the same number of zeros to preserve order.",
      code: `static int[] moveZerosToEnd(int[] values) {
    int[] result = new int[values.length];
    int next = 0;
    for (int value : values) if (value != 0) result[next++] = value;
    return result;
}`,
    },
    python: {
      approach: "Keep non-zero elements in order and append the required zeros.",
      code: `def move_zeros_to_end(values):
    nonzero = [value for value in values if value != 0]
    return nonzero + [0] * (len(values) - len(nonzero))`,
    },
  },
  7: {
    name: "Move zeros to the beginning",
    difficulty: "Easy",
    java: {
      approach: "Count zeros, then concatenate them with the non-zero values in their original order.",
      code: `static int[] moveZerosToFront(int[] values) {
    int[] result = new int[values.length];
    int zeros = 0;
    for (int value : values) if (value == 0) zeros++;
    int next = zeros;
    for (int value : values) if (value != 0) result[next++] = value;
    return result;
}`,
    },
    python: {
      approach: "Count zeros and prepend them to the stable list of non-zero values.",
      code: `def move_zeros_to_front(values):
    nonzero = [value for value in values if value != 0]
    return [0] * (len(values) - len(nonzero)) + nonzero`,
    },
  },
  8: {
    name: "Move even numbers to the front",
    difficulty: "Easy",
    java: {
      approach: "Partition into even and odd lists, preserving relative order within each partition.",
      code: `static int[] evensFirst(int[] values) {
    return IntStream.concat(
            Arrays.stream(values).filter(value -> value % 2 == 0),
            Arrays.stream(values).filter(value -> value % 2 != 0))
            .toArray();
}`,
    },
    python: {
      approach: "Concatenate the stable even and odd partitions.",
      code: `def evens_first(values):
    return ([value for value in values if value % 2 == 0]
            + [value for value in values if value % 2 != 0])`,
    },
  },
  9: {
    name: "Partition negative and non-negative numbers",
    difficulty: "Easy",
    java: {
      approach: "Collect negative values first and then non-negative values, preserving order.",
      code: `static int[] partitionNegatives(int[] values) {
    return IntStream.concat(
            Arrays.stream(values).filter(value -> value < 0),
            Arrays.stream(values).filter(value -> value >= 0))
            .toArray();
}`,
    },
    python: {
      approach: "Use two stable partitions so negative values appear before zero and positive values.",
      code: `def partition_negatives(values):
    return ([value for value in values if value < 0]
            + [value for value in values if value >= 0])`,
    },
  },
  10: {
    name: "Compress consecutive repeated characters",
    difficulty: "Easy",
    java: {
      approach: "Scan consecutive runs and append each character with its run length.",
      code: `static String compress(String value) {
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < value.length();) {
        int end = i + 1;
        while (end < value.length() && value.charAt(end) == value.charAt(i)) end++;
        result.append(value.charAt(i)).append(end - i);
        i = end;
    }
    return result.toString();
}`,
    },
    python: {
      approach: "Count each consecutive run and append its character and count.",
      code: `def compress(value):
    result, start = [], 0
    while start < len(value):
        end = start + 1
        while end < len(value) and value[end] == value[start]:
            end += 1
        result.append(value[start] + str(end - start))
        start = end
    return "".join(result)`,
    },
  },
  11: {
    name: "Replace spaces only inside quoted text",
    difficulty: "Medium",
    java: {
      approach: "Track whether the scan is inside double quotes and replace spaces only in that region.",
      code: `static String replaceQuotedSpaces(String text) {
    StringBuilder result = new StringBuilder();
    boolean quoted = false;
    for (char character : text.toCharArray()) {
        if (character == '"') quoted = !quoted;
        result.append(quoted && character == ' ' ? '_' : character);
    }
    return result.toString();
}`,
    },
    python: {
      approach: "Toggle a quote-state flag while scanning, changing spaces only between quote marks.",
      code: `def replace_quoted_spaces(text):
    result, quoted = [], False
    for character in text:
        if character == '"':
            quoted = not quoted
        result.append("_" if quoted and character == " " else character)
    return "".join(result)`,
    },
  },
  12: {
    name: "Minimum coin change",
    difficulty: "Medium",
    javascriptCode: `function minimumCoins(coins, amount) {
  const best = Array(amount + 1).fill(Infinity);
  best[0] = 0;
  for (let total = 1; total <= amount; total++) {
    for (const coin of coins) {
      if (coin <= total) best[total] = Math.min(best[total], best[total - coin] + 1);
    }
  }
  return Number.isFinite(best[amount]) ? best[amount] : -1;
}`,
    java: {
      approach: "Use bottom-up dynamic programming; each state stores the fewest coins for that amount.",
      code: `static int minimumCoins(int[] coins, int amount) {
    int[] best = new int[amount + 1];
    Arrays.fill(best, amount + 1);
    best[0] = 0;
    for (int total = 1; total <= amount; total++)
        for (int coin : coins)
            if (coin <= total) best[total] = Math.min(best[total], best[total - coin] + 1);
    return best[amount] > amount ? -1 : best[amount];
}`,
    },
    python: {
      approach: "Build the minimum coin count for every amount from zero up to the target.",
      code: `def minimum_coins(coins, amount):
    best = [float("inf")] * (amount + 1)
    best[0] = 0
    for total in range(1, amount + 1):
        for coin in coins:
            if coin <= total:
                best[total] = min(best[total], best[total - coin] + 1)
    return best[amount] if best[amount] != float("inf") else -1`,
    },
  },
  13: {
    name: "Sort using ginortS character order",
    difficulty: "Medium",
    java: {
      approach: "Sort by category: lowercase, uppercase, odd digits, then even digits; sort within each group.",
      code: `static String ginortS(String value) {
    return value.chars().mapToObj(c -> (char) c)
            .sorted(Comparator.comparingInt((Character c) ->
                    Character.isLowerCase(c) ? 0 : Character.isUpperCase(c) ? 1 :
                    Character.isDigit(c) && (c - '0') % 2 == 1 ? 2 : 3)
                    .thenComparingInt(c -> c))
            .map(String::valueOf).collect(Collectors.joining());
}`,
    },
    python: {
      approach: "Sort using a tuple key that first orders the required category and then the character.",
      code: `def ginort_s(value):
    def key(character):
        group = (0 if character.islower() else 1 if character.isupper()
                 else 2 if int(character) % 2 else 3)
        return group, character
    return "".join(sorted(value, key=key))`,
    },
  },
  14: {
    name: "Count words typable with a broken key",
    difficulty: "Easy",
    java: {
      approach: "Count words that do not contain the unavailable key, ignoring letter case.",
      code: `static long countTypableWords(String text, char brokenKey) {
    return Arrays.stream(text.trim().split("\\\\s+"))
            .filter(word -> !word.toLowerCase(Locale.ROOT)
                    .contains(String.valueOf(brokenKey).toLowerCase(Locale.ROOT)))
            .count();
}`,
    },
    python: {
      approach: "Normalize the broken key and count words that do not contain it.",
      code: `def count_typable_words(text, broken_key):
    broken_key = broken_key.lower()
    return sum(broken_key not in word.lower()
               for word in text.split())`,
    },
  },
  15: {
    name: "Check for a pronic number",
    difficulty: "Easy",
    java: {
      approach: "A pronic number equals n multiplied by n + 1 for some non-negative integer n.",
      code: `static boolean isPronic(int value) {
    for (int n = 0; n * (n + 1) <= value; n++)
        if (n * (n + 1) == value) return true;
    return false;
}`,
    },
    python: {
      approach: "Search consecutive factors until their product reaches or exceeds the value.",
      code: `def is_pronic(value):
    factor = 0
    while factor * (factor + 1) < value:
        factor += 1
    return factor * (factor + 1) == value`,
    },
  },
  16: {
    name: "Function and block scope comparison",
    difficulty: "Medium",
    java: {
      approach: "Java local variables are block-scoped; a variable declared inside an if block cannot be used after it.",
      code: `if (true) {
    int value = 1;
    System.out.println(value); // 1
}
// value is out of scope here; referencing it does not compile.`,
    },
    python: {
      approach: "Python if blocks do not create a new local scope; a name assigned in the block remains available.",
      code: `if True:
    value = 1

print(value)  # 1`,
    },
  },
  17: {
    name: "Compare loose and strict equality",
    difficulty: "Easy",
    javascriptCode: `console.log(5 == "5");  // true: coercion is applied
console.log(5 === "5"); // false: type and value must match
console.log(null == undefined);  // true
console.log(null === undefined); // false`,
    java: {
      approach: "Java has no loose equality for primitives; use == for primitive values and equals for value comparison of objects.",
      code: `System.out.println(5 == Integer.parseInt("5")); // true
System.out.println("5".equals(String.valueOf(5))); // true
// Java does not implicitly coerce a String to an integer for ==.`,
    },
    python: {
      approach: "Python equality compares values; use type checks when the distinction between types matters.",
      code: `print(5 == int("5"))        # True
print(type(5) is type("5"))  # False
print(5 == "5")              # False`,
    },
  },
  18: {
    name: "Convert text to title case",
    difficulty: "Easy",
    java: {
      approach: "Split into words, uppercase each first character, and lowercase the remainder.",
      code: `static String titleCase(String text) {
    return Arrays.stream(text.toLowerCase(Locale.ROOT).split("\\\\s+"))
            .map(word -> word.isEmpty() ? word :
                    Character.toUpperCase(word.charAt(0)) + word.substring(1))
            .collect(Collectors.joining(" "));
}`,
    },
    python: {
      approach: "Split on whitespace and capitalize each word before joining the result.",
      code: `def title_case(text):
    return " ".join(word[:1].upper() + word[1:].lower()
                    for word in text.split())`,
    },
  },
  19: {
    name: "Generate a random hexadecimal color",
    difficulty: "Easy",
    java: {
      approach: "Generate a random integer in the 24-bit RGB range and format it as six hexadecimal digits.",
      code: `static String randomColor() {
    return String.format("#%06X", new Random().nextInt(1 << 24));
}`,
    },
    python: {
      approach: "Generate an integer from the 24-bit color range and format it as six hexadecimal digits.",
      code: `import secrets

def random_color():
    return f"#{secrets.randbelow(1 << 24):06x}"`,
    },
  },
  20: {
    name: "Identify arrays and null values",
    difficulty: "Easy",
    javascriptCode: `function getType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

console.log(getType([]));   // array
console.log(getType(null)); // null`,
    java: {
      approach: "Check null before using instanceof; use the relevant array or collection type for the value.",
      code: `static String getType(Object value) {
    if (value == null) return "null";
    if (value instanceof List<?>) return "list";
    if (value.getClass().isArray()) return "array";
    return value.getClass().getSimpleName().toLowerCase(Locale.ROOT);
}`,
    },
    python: {
      approach: "Check None explicitly and use isinstance to recognize lists as array-like values.",
      code: `def get_type(value):
    if value is None:
        return "null"
    if isinstance(value, list):
        return "array"
    return type(value).__name__`,
    },
  },
  22: {
    name: "Find the first and last occurrence",
    difficulty: "Easy",
    java: {
      approach: "Scan once and remember the first and most recent matching indexes.",
      code: `static int[] firstAndLast(int[] values, int target) {
    int first = -1, last = -1;
    for (int i = 0; i < values.length; i++) {
        if (values[i] == target) {
            if (first == -1) first = i;
            last = i;
        }
    }
    return new int[]{first, last};
}`,
    },
    python: {
      approach: "Collect matching indexes and return the first and last, or -1 when absent.",
      code: `def first_and_last(values, target):
    indexes = [i for i, value in enumerate(values) if value == target]
    return [indexes[0], indexes[-1]] if indexes else [-1, -1]`,
    },
  },
  23: {
    name: "Maximize a number with one digit swap",
    difficulty: "Medium",
    java: {
      approach: "Try every pair of digit positions and keep the largest resulting number.",
      code: `static String largestAfterOneSwap(String value) {
          char[] original = value.toCharArray();
          char[] best = original.clone();
          for (int i = 0; i < original.length; i++) {
              for (int j = i + 1; j < original.length; j++) {
                  char[] candidate = original.clone();
            char temp = candidate[i]; candidate[i] = candidate[j]; candidate[j] = temp;
            if (new String(candidate).compareTo(new String(best)) > 0) best = candidate;
        }
    }
    return new String(best);
}`,
    },
    python: {
      approach: "Try every pair of digit positions and compare the candidates as strings.",
      code: `def largest_after_one_swap(value):
    digits = list(str(value))
    best = digits[:]
    for i in range(len(digits)):
        for j in range(i + 1, len(digits)):
            candidate = digits[:]
            candidate[i], candidate[j] = candidate[j], candidate[i]
            if candidate > best:
                best = candidate
    return int("".join(best))`,
    },
  },
  24: {
    name: "Method receiver and detached method behavior",
    difficulty: "Medium",
    java: {
      approach: "Java method references retain their receiver, so a detached reference still invokes the method on its original instance.",
      code: `static class Counter {
    int value = 7;
    int getValue() { return value; }
}
`,
    },
    python: {
      approach: "A bound Python method retains its instance when assigned to another variable.",
      code: `class Counter:
    def __init__(self):
        self.value = 7
    def get_value(self):
        return self.value

counter = Counter()
detached = counter.get_value
print(detached())  # 7`,
    },
  },
  25: {
    name: "Compare object identity and value",
    difficulty: "Easy",
    java: {
      approach: "Use == to compare object identity and equals to compare object values.",
      code: `List<Integer> first = new ArrayList<>(List.of(1, 2));
List<Integer> second = new ArrayList<>(List.of(1, 2));
System.out.println(first == second);      // false: different objects
System.out.println(first.equals(second)); // true: same contents`,
    },
    python: {
      approach: "Use is for object identity and == for value equality.",
      code: `first = [1, 2]
second = [1, 2]
print(first is second)  # False: distinct objects
print(first == second)  # True: equal contents`,
    },
  },
  26: {
    name: "Check whether two strings are anagrams",
    difficulty: "Easy",
    java: {
      approach: "Normalize case and sort both character arrays before comparing them.",
      code: `static boolean areAnagrams(String first, String second) {
    char[] a = first.toLowerCase(Locale.ROOT).replaceAll("\\\\s", "").toCharArray();
    char[] b = second.toLowerCase(Locale.ROOT).replaceAll("\\\\s", "").toCharArray();
    Arrays.sort(a);
    Arrays.sort(b);
    return Arrays.equals(a, b);
}`,
    },
    python: {
      approach: "Normalize case and whitespace, then compare the sorted character sequences.",
      code: `def are_anagrams(first, second):
    normalize = lambda value: sorted(value.replace(" ", "").lower())
    return normalize(first) == normalize(second)`,
    },
  },
  29: {
    name: "Calculate a right triangle hypotenuse",
    difficulty: "Easy",
    java: {
      approach: "Apply the Pythagorean theorem and return the square root of the sum of squared sides.",
      code: `static double hypotenuse(double base, double height) {
    return Math.hypot(base, height);
}`,
    },
    python: {
      approach: "Use math.hypot to calculate the hypotenuse robustly.",
      code: `import math

def hypotenuse(base, height):
    return math.hypot(base, height)`,
    },
  },
  31: {
    name: "Capture each loop value in an asynchronous callback",
    difficulty: "Medium",
    java: {
      approach: "Capture a final copy of each loop value before scheduling the callback.",
      code: `ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();
for (int i = 1; i <= 5; i++) {
    int captured = i;
    timer.schedule(() -> System.out.println(captured), captured, TimeUnit.SECONDS);
}
timer.shutdown();`,
    },
    python: {
      approach: "Bind the current loop value as a default argument so each delayed callback keeps its own value.",
      code: `import threading

for value in range(1, 6):
    threading.Timer(value, lambda current=value: print(current)).start()`,
    },
  },
  32: {
    name: "Mutate one object through an alias, reassign another",
    difficulty: "Medium",
    java: {
      approach: "Two variables can refer to one mutable object; reassigning a separate variable does not change that alias.",
      code: `Map<String, String> first = new HashMap<>(Map.of("key", "value"));
Map<String, String> alias = first;
Map<String, String> second = new HashMap<>(Map.of("key", "value"));
first.put("key", "new value");
second = new HashMap<>(Map.of("key", "replacement"));
System.out.println(alias.get("key")); // new value`,
    },
    python: {
      approach: "Mutating a shared dictionary is visible through its alias; rebinding another name does not replace it.",
      code: `first = {"key": "value"}
alias = first
second = {"key": "value"}
first["key"] = "new value"
second = {"key": "replacement"}
print(alias["key"])  # new value`,
    },
  },
  33: {
    name: "Read a property through an object argument",
    difficulty: "Easy",
    java: {
      approach: "Pass an object reference to a method and read the object's field.",
      code: `record Box(int foo) {}

static int addFoo(Box box) {
    return box.foo() + 1;
}`,
    },
    python: {
      approach: "Read the object's attribute in the function and return the incremented value.",
      code: `def add_foo(value):
    return value["foo"] + 1

print(add_foo({"foo": 1}))  # 2`,
    },
  },
  34: {
    name: "Loop callbacks and captured indexes",
    difficulty: "Medium",
    java: {
      approach: "Capture a final loop index for each scheduled task instead of sharing a changing variable.",
      code: `ScheduledExecutorService timer = Executors.newScheduledThreadPool(5);
for (int i = 0; i < 5; i++) {
    int captured = i;
    timer.schedule(() -> System.out.println(captured), 1, TimeUnit.SECONDS);
}
timer.shutdown();`,
    },
    python: {
      approach: "Bind each loop index into the callback at creation time.",
      code: `import threading

for index in range(5):
    threading.Timer(1, lambda current=index: print(current)).start()`,
    },
  },
  35: {
    name: "Observe a shared counter in delayed callbacks",
    difficulty: "Medium",
    java: {
      approach: "Each callback reads the shared counter when it runs; incrementing before execution means they observe the final value.",
      code: `AtomicInteger value = new AtomicInteger();
ScheduledExecutorService timer = Executors.newScheduledThreadPool(5);
for (int i = 0; i < 5; i++) {
    timer.schedule(() -> System.out.println(value.get()), 1, TimeUnit.SECONDS);
    value.incrementAndGet();
}
timer.shutdown();`,
    },
    python: {
      approach: "Delayed callbacks read the shared variable when they execute, after the loop increments it.",
      code: `import threading

value = 0
for _ in range(5):
    threading.Timer(1, lambda: print(value)).start()
    value += 1`,
    },
  },
  36: {
    name: "Mutate fields of objects in a collection",
    difficulty: "Easy",
    java: {
      approach: "Iterate over object references and update each mutable object's field.",
      code: `static class Item {
    int value;
    Item(int value) { this.value = value; }
}

static void incrementAll(List<Item> items) {
    items.forEach(item -> item.value++);
}`,
    },
    python: {
      approach: "Iterate over the list and update the value in each mutable dictionary.",
      code: `items = [{"value": 1}, {"value": 2}]
for item in items:
    item["value"] += 1
print(items)  # [{'value': 2}, {'value': 3}]`,
    },
  },
  37: {
    name: "Merge object properties into a nested object",
    difficulty: "Easy",
    java: {
      approach: "Copy the source map first, then add or override entries to create the merged object.",
      code: `Map<String, Object> source = Map.of("name", "John", "age", 25);
Map<String, Object> merged = new HashMap<>(source);
merged.put("address", Map.of("city", "Pune"));
merged.put("age", 26);`,
    },
    python: {
      approach: "Use dictionary unpacking to copy and combine fields, including a nested dictionary.",
      code: `source = {"name": "John", "age": 25}
merged = {**source, "address": {"city": "Pune"}, "age": 26}`,
    },
  },
  38: {
    name: "Create an object with named fields",
    difficulty: "Easy",
    java: {
      approach: "Represent named values with a record, a concise immutable data carrier.",
      code: `record User(String name, int age) {}`,
    },
    python: {
      approach: "Use a dictionary literal to associate field names with their values.",
      code: `user = {"name": "John", "age": 25}
print(user["name"])`,
    },
  },
  39: {
    name: "Distinguish null and a missing value",
    difficulty: "Medium",
    java: {
      approach: "Java has null but no undefined value; Optional can represent a value that may be absent.",
      code: `String value = null;
Optional<String> maybeValue = Optional.ofNullable(value);
System.out.println(value == null);       // true
System.out.println(maybeValue.isEmpty()); // true`,
    },
    python: {
      approach: "Python uses None for an explicit empty value; a sentinel can distinguish a missing key from None.",
      code: `_MISSING = object()
data = {"value": None}
value = data.get("value", _MISSING)
print(value is None)       # True
print(value is _MISSING)   # False`,
    },
  },
  40: {
    name: "Sum positive numbers",
    difficulty: "Easy",
    java: {
      approach: "Filter values greater than zero and sum them.",
      code: `static int sumPositive(int[] values) {
    return Arrays.stream(values).filter(value -> value > 0).sum();
}`,
    },
    python: {
      approach: "Use sum with a generator that includes only positive values.",
      code: `def sum_positive(values):
    return sum(value for value in values if value > 0)`,
    },
  },
  41: {
    name: "Remove vowels from a string",
    difficulty: "Easy",
    java: {
      approach: "Filter out vowels while preserving the order and case of all other characters.",
      code: `static String removeVowels(String text) {
    return text.replaceAll("(?i)[aeiou]", "");
}`,
    },
    python: {
      approach: "Keep characters whose lowercase form is not a vowel.",
      code: `def remove_vowels(text):
    return "".join(char for char in text if char.lower() not in "aeiou")`,
    },
  },
  42: {
    name: "Check whether a string is a palindrome",
    difficulty: "Easy",
    java: {
      approach: "Compare the input with its reversed form.",
      code: `static boolean isPalindrome(String value) {
    return value.contentEquals(new StringBuilder(value).reverse());
}`,
    },
    python: {
      approach: "A string is a palindrome when it equals its reverse.",
      code: `def is_palindrome(value):
    return value == value[::-1]`,
    },
  },
  43: {
    name: "Validate an IPv4 address",
    difficulty: "Medium",
    java: {
      approach: "Require four decimal octets, each from 0 to 255, without leading zeros.",
      code: `static boolean isValidIPv4(String value) {
    String[] parts = value.split("\\\\.", -1);
    if (parts.length != 4) return false;
    for (String part : parts) {
        if (!part.matches("0|[1-9]\\\\d{0,2}")) return false;
        if (Integer.parseInt(part) > 255) return false;
    }
    return true;
}`,
    },
    python: {
      approach: "Split into exactly four decimal parts and validate their format and numeric range.",
      code: `def is_valid_ipv4(value):
    parts = value.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        if not part.isdigit() or (len(part) > 1 and part[0] == "0"):
            return False
        if not 0 <= int(part) <= 255:
            return False
    return True`,
    },
  },
  44: {
    name: "Nested function and variable scope",
    difficulty: "Medium",
    java: {
      approach: "Java local variables are block-scoped and must be declared before use; nested methods cannot be declared inside methods.",
      code: `static int outer() {
    int value = 1;
    if (value == 1) {
        int nestedValue = 2;
        return nestedValue;
    }
    // nestedValue is not in scope here.
    return value;
}`,
    },
    python: {
      approach: "Python nested functions can read enclosing locals; assigning to an enclosing name requires nonlocal.",
      code: `def outer():
    value = 1
    def inner():
        return value + 1
    return inner()

print(outer())  # 2`,
    },
  },
  45: {
    name: "Filter even numbers recursively",
    difficulty: "Medium",
    java: {
      approach: "Recursively process the tail and include the first value only when it is even.",
      code: `static List<Integer> evenNumbers(int[] values, int index) {
    if (index == values.length) return new ArrayList<>();
    List<Integer> result = evenNumbers(values, index + 1);
    if (values[index] % 2 == 0) result.add(0, values[index]);
    return result;
}`,
    },
    python: {
      approach: "Use the first value and a recursive result for the remaining values.",
      code: `def even_numbers(values):
    if not values:
        return []
    rest = even_numbers(values[1:])
    return ([values[0]] if values[0] % 2 == 0 else []) + rest`,
    },
  },
  46: {
    name: "Reverse a string in three ways",
    difficulty: "Easy",
    java: {
      approach: "StringBuilder, a backward loop, and recursion are three common reversal techniques.",
      code: `static String reverseBuiltIn(String value) {
    return new StringBuilder(value).reverse().toString();
}
static String reverseLoop(String value) {
    char[] result = new char[value.length()];
    for (int i = 0; i < value.length(); i++) result[i] = value.charAt(value.length() - 1 - i);
    return new String(result);
}
static String reverseRecursive(String value) {
    return value.isEmpty() ? value :
            reverseRecursive(value.substring(1)) + value.charAt(0);
}`,
    },
    python: {
      approach: "Slicing, a backward loop, and recursion each produce a reversed string.",
      code: `def reverse_string(value):
    return value[::-1]

def reverse_loop(value):
    result = ""
    for character in value:
        result = character + result
    return result

def reverse_recursive(value):
    return value if len(value) < 2 else reverse_recursive(value[1:]) + value[0]`,
    },
  },
  47: {
    name: "FizzBuzz variation",
    difficulty: "Easy",
    java: {
      approach: "Check divisibility by both numbers first, then handle each individual multiple.",
      code: `static List<String> fizzBuzz() {
    List<String> result = new ArrayList<>();
    for (int n = 1; n <= 50; n++) {
        result.add(n % 15 == 0 ? "AlphaBeta" :
                n % 3 == 0 ? "Alpha" : n % 5 == 0 ? "Beta" : String.valueOf(n));
    }
    return result;
}`,
    },
    python: {
      approach: "Test multiples of both divisors before testing each divisor separately.",
      code: `def fizz_buzz():
    result = []
    for number in range(1, 51):
        if number % 15 == 0:
            result.append("AlphaBeta")
        elif number % 3 == 0:
            result.append("Alpha")
        elif number % 5 == 0:
            result.append("Beta")
        else:
            result.append(str(number))
    return result`,
    },
  },
  48: {
    name: "Find the first non-repeating character",
    difficulty: "Easy",
    java: {
      approach: "Count characters, then scan the original text to preserve order and find the first count of one.",
      code: `static Character firstNonRepeating(String value) {
    Map<Character, Integer> counts = new LinkedHashMap<>();
    for (char c : value.toCharArray()) counts.merge(c, 1, Integer::sum);
    for (char c : value.toCharArray()) if (counts.get(c) == 1) return c;
    return null;
}`,
    },
    python: {
      approach: "Count characters first, then return the first character with a count of one.",
      code: `from collections import Counter

def first_non_repeating(value):
    counts = Counter(value)
    return next((char for char in value if counts[char] == 1), None)`,
    },
  },
  49: {
    name: "Find the missing number from 1 through N",
    difficulty: "Easy",
    java: {
      approach: "Subtract the actual sum from the expected arithmetic-series sum.",
      code: `static int missingNumber(int[] values, int n) {
    long expected = (long) n * (n + 1) / 2;
    long actual = Arrays.stream(values).asLongStream().sum();
    return (int) (expected - actual);
}`,
    },
    python: {
      approach: "Compare the expected sum from 1 through N with the input sum.",
      code: `def missing_number(values, n):
    return n * (n + 1) // 2 - sum(values)`,
    },
  },
  50: {
    name: "Bubble sort",
    difficulty: "Easy",
    java: {
      approach: "Repeatedly swap adjacent out-of-order values and stop early when a pass makes no swaps.",
      code: `static void bubbleSort(int[] values) {
    for (int end = values.length - 1; end > 0; end--) {
        boolean swapped = false;
        for (int i = 0; i < end; i++) {
            if (values[i] > values[i + 1]) {
                int temp = values[i]; values[i] = values[i + 1]; values[i + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    },
    python: {
      approach: "Compare adjacent values, swapping when needed, and shorten each pass by one element.",
      code: `def bubble_sort(values):
    result = list(values)
    for end in range(len(result) - 1, 0, -1):
        swapped = False
        for index in range(end):
            if result[index] > result[index + 1]:
                result[index], result[index + 1] = result[index + 1], result[index]
                swapped = True
        if not swapped:
            break
    return result`,
    },
  },
  51: {
    name: "Group consecutive numbers",
    difficulty: "Medium",
    java: {
      approach: "Append a number to the current group only when it is one greater than the previous number.",
      code: `static List<List<Integer>> groupConsecutive(int[] values) {
    List<List<Integer>> groups = new ArrayList<>();
    for (int value : values) {
        if (groups.isEmpty() ||
                value != groups.get(groups.size() - 1).get(groups.get(groups.size() - 1).size() - 1) + 1) {
            groups.add(new ArrayList<>());
        }
        groups.get(groups.size() - 1).add(value);
    }
    return groups;
}`,
    },
    python: {
      approach: "Start a new group when the next number is not consecutive with the current group's last value.",
      code: `def group_consecutive(values):
    groups = []
    for value in values:
        if not groups or value != groups[-1][-1] + 1:
            groups.append([])
        groups[-1].append(value)
    return groups`,
    },
  },
  52: {
    name: "Print 1 through 5 with a one-second delay",
    difficulty: "Medium",
    java: {
      approach: "Schedule each number with an increasing delay, then shut down the scheduler.",
      code: `static void printOneToFive() throws InterruptedException {
    ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();
    for (int number = 1; number <= 5; number++) {
        int current = number;
        timer.schedule(() -> System.out.println(current), number, TimeUnit.SECONDS);
    }
    timer.shutdown();
    timer.awaitTermination(6, TimeUnit.SECONDS);
}`,
    },
    python: {
      approach: "Schedule one timer per number using a delay equal to that number of seconds.",
      code: `import threading

for number in range(1, 6):
    threading.Timer(number, lambda current=number: print(current)).start()`,
    },
  },
  54: {
    name: "Create an incrementing counter",
    difficulty: "Easy",
    java: {
      approach: "Store the current count in a mutable object captured by the returned function.",
      code: `static IntSupplier createCounter(int initial) {
    AtomicInteger current = new AtomicInteger(initial);
    return current::getAndIncrement;
}`,
    },
    python: {
      approach: "Capture the initial value in a closure and return it before incrementing on each call.",
      code: `def create_counter(initial):
    current = initial
    def next_value():
        nonlocal current
        value = current
        current += 1
        return value
    return next_value`,
    },
  },
  55: {
    name: "Create an expect helper for assertions",
    difficulty: "Easy",
    java: {
      approach: "Return an assertion object whose methods compare values and throw when the expectation fails.",
      code: `record Expect(int actual) {
    boolean toBe(int expected) {
        if (actual != expected) throw new AssertionError("Not Equal");
        return true;
    }
    boolean notToBe(int expected) {
        if (actual == expected) throw new AssertionError("Equal");
        return true;
    }
}`,
    },
    python: {
      approach: "Return a small assertion helper that raises when equality or inequality is not satisfied.",
      code: `class Expect:
    def __init__(self, value):
        self.value = value
    def to_be(self, expected):
        if self.value != expected:
            raise AssertionError("Not Equal")
        return True
    def not_to_be(self, expected):
        if self.value == expected:
            raise AssertionError("Equal")
        return True`,
    },
  },
  56: {
    name: "Create a counter with increment, decrement, and reset",
    difficulty: "Easy",
    java: {
      approach: "Encapsulate current and initial values, exposing methods that update and return the current value.",
      code: `static class Counter {
    private final int initial;
    private int current;
    Counter(int initial) { this.initial = initial; this.current = initial; }
    int increment() { return ++current; }
    int decrement() { return --current; }
    int reset() { return current = initial; }
}`,
    },
    python: {
      approach: "Use an object to retain the initial and current values between method calls.",
      code: `class Counter:
    def __init__(self, initial):
        self.initial = self.current = initial
    def increment(self):
        self.current += 1
        return self.current
    def decrement(self):
        self.current -= 1
        return self.current
    def reset(self):
        self.current = self.initial
        return self.current`,
    },
  },
  57: {
    name: "Apply a transformation to each array element",
    difficulty: "Easy",
    java: {
      approach: "Call the supplied function with each value and its index, collecting results in a new list.",
      code: `static <T, R> List<R> transform(List<T> values, BiFunction<T, Integer, R> fn) {
    List<R> result = new ArrayList<>();
    for (int i = 0; i < values.size(); i++) result.add(fn.apply(values.get(i), i));
    return result;
}`,
    },
    python: {
      approach: "Enumerate the values and pass each value and index to the transformation function.",
      code: `def transform(values, function):
    return [function(value, index) for index, value in enumerate(values)]`,
    },
  },
  58: {
    name: "Add the results of two asynchronous tasks",
    difficulty: "Medium",
    java: {
      approach: "Combine both CompletableFuture results once they are available.",
      code: `static CompletableFuture<Integer> addTwo(
        CompletableFuture<Integer> first, CompletableFuture<Integer> second) {
    return first.thenCombine(second, Integer::sum);
}`,
    },
    python: {
      approach: "Await both coroutines concurrently and return the sum of their results.",
      code: `import asyncio

async def add_two(first, second):
    left, right = await asyncio.gather(first, second)
    return left + right`,
    },
  },
  59: {
    name: "Sleep asynchronously for a duration",
    difficulty: "Medium",
    java: {
      approach: "Use a scheduled future to complete after the requested delay without blocking the caller.",
      code: `static CompletableFuture<Void> sleep(long millis, ScheduledExecutorService timer) {
    CompletableFuture<Void> result = new CompletableFuture<>();
    timer.schedule(() -> result.complete(null), millis, TimeUnit.MILLISECONDS);
    return result;
}`,
    },
    python: {
      approach: "Use asyncio.sleep so other coroutines can run during the delay.",
      code: `import asyncio

async def sleep(millis):
    await asyncio.sleep(millis / 1000)`,
    },
  },
  60: {
    name: "Cancel a delayed function call",
    difficulty: "Medium",
    java: {
      approach: "Keep the ScheduledFuture and cancel it before the scheduled task executes.",
      code: `static ScheduledFuture<?> scheduleCancelable(
        ScheduledExecutorService scheduler, Runnable function, long delayMillis) {
    return scheduler.schedule(function, delayMillis, TimeUnit.MILLISECONDS);
}`,
    },
    python: {
      approach: "Keep the Timer instance and cancel it to prevent its callback from running.",
      code: `import threading

def schedule_cancelable(function, args, delay_seconds):
    timer = threading.Timer(delay_seconds, function, args=args)
    timer.start()
    return timer.cancel`,
    },
  },
  61: {
    name: "Cancel a repeating function",
    difficulty: "Medium",
    java: {
      approach: "Cancel the scheduled repeating task and shut down its scheduler when finished.",
      code: `static ScheduledFuture<?> startRepeating(
        ScheduledExecutorService scheduler, Runnable function, long intervalMillis) {
    return scheduler.scheduleAtFixedRate(
            function, 0, intervalMillis, TimeUnit.MILLISECONDS);
}`,
    },
    python: {
      approach: "Use a stop event checked between interval calls, then set it to end repetition.",
      code: `import threading
import time

def start_repeating(function, interval_seconds):
    stop = threading.Event()
    def repeat():
        while not stop.is_set():
            function()
            if stop.wait(interval_seconds):
                break
    thread = threading.Thread(target=repeat, daemon=True)
    thread.start()
    return stop.set`,
    },
  },
  62: {
    name: "Apply a time limit to an asynchronous operation",
    difficulty: "Medium",
    java: {
      approach: "Use CompletableFuture.orTimeout to fail the returned future if it does not complete in time.",
      code: `static <T> CompletableFuture<T> withTimeout(
        CompletableFuture<T> task, long timeoutMillis) {
    return task.orTimeout(timeoutMillis, TimeUnit.MILLISECONDS);
}`,
    },
    python: {
      approach: "Use asyncio.wait_for to raise TimeoutError when the coroutine exceeds its time limit.",
      code: `import asyncio

async def with_timeout(task, timeout_seconds):
    return await asyncio.wait_for(task, timeout=timeout_seconds)`,
    },
  },
  63: {
    name: "Allow a function to run only once",
    difficulty: "Easy",
    java: {
      approach: "Guard the function with an atomic flag so only the first invocation executes.",
      code: `static Runnable once(Runnable function) {
    AtomicBoolean called = new AtomicBoolean();
    return () -> {
        if (called.compareAndSet(false, true)) function.run();
    };
}`,
    },
    python: {
      approach: "Capture a called flag and invoke the wrapped function only on the first call.",
      code: `def once(function):
    called = False
    def wrapper(*args, **kwargs):
        nonlocal called
        if called:
            return None
        called = True
        return function(*args, **kwargs)
    return wrapper`,
    },
  },
  64: {
    name: "Compose a list of functions",
    difficulty: "Medium",
    java: {
      approach: "Compose functions from right to left so the last function runs first.",
      code: `static <T> Function<T, T> compose(List<Function<T, T>> functions) {
    return value -> {
        T result = value;
        for (int i = functions.size() - 1; i >= 0; i--)
            result = functions.get(i).apply(result);
        return result;
    };
}`,
    },
    python: {
      approach: "Apply functions in reverse list order to match right-to-left composition.",
      code: `def compose(functions):
    def composed(value):
        for function in reversed(functions):
            value = function(value)
        return value
    return composed`,
    },
  },
  65: {
    name: "Memoize a function",
    difficulty: "Medium",
    java: {
      approach: "Cache results by argument list and call the function only for an unseen key.",
      code: `static <R> Function<List<Object>, R> memoize(
        Function<List<Object>, R> function) {
    Map<List<Object>, R> cache = new HashMap<>();
    return args -> cache.computeIfAbsent(List.copyOf(args), function);
}`,
    },
    python: {
      approach: "Cache results by the argument tuple and reuse the stored result for repeated calls.",
      code: `def memoize(function):
    cache = {}
    def wrapped(*args):
        if args not in cache:
            cache[args] = function(*args)
        return cache[args]
    return wrapped`,
    },
  },
  66: {
    name: "Memoize sum, factorial, and Fibonacci",
    difficulty: "Medium",
    java: {
      approach: "Use a map per function to cache previously calculated values.",
      code: `static long factorial(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (cache.containsKey(n)) return cache.get(n);
    long result = n * factorial(n - 1, cache);
    cache.put(n, result);
    return result;
}
static long fib(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (cache.containsKey(n)) return cache.get(n);
    long result = fib(n - 1, cache) + fib(n - 2, cache);
    cache.put(n, result);
    return result;
}
static int sum(int a, int b, Map<List<Integer>, Integer> cache) {
    List<Integer> key = List.of(a, b);
    return cache.computeIfAbsent(key, ignored -> a + b);
}`,
    },
    python: {
      approach: "Use an unbounded memoization cache for recursive values and a tuple key for multi-argument sums.",
      code: `from functools import lru_cache

@lru_cache(None)
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

@lru_cache(None)
def fib(n):
    return 1 if n <= 1 else fib(n - 1) + fib(n - 2)

@lru_cache(None)
def sum_values(a, b):
    return a + b`,
    },
  },
};

const cleanMarkup = (value) =>
  value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();

const javaExamples = {
  1: "System.out.println(secondLargest(new int[]{9, 8, 90, 6, 56, 12, 7}));",
  2: "System.out.println(removeDuplicates(List.of(1, 2, 2, 3)));",
  3: "System.out.println(replaceSmilies(\"Hi :)\"));",
  4: "System.out.println(replaceEveryThird(Arrays.asList(1, 2, 3, 4, 5, 6)));",
  5: "System.out.println(isDisarium(135));",
  6: "System.out.println(Arrays.toString(moveZerosToEnd(new int[]{0, 1, 0, 3, 12})));",
  7: "System.out.println(Arrays.toString(moveZerosToFront(new int[]{6, 8, 0, 7, 0})));",
  8: "System.out.println(Arrays.toString(evensFirst(new int[]{2, 6, 9, 8, 3, 1})));",
  9: "System.out.println(Arrays.toString(partitionNegatives(new int[]{-1, 4, -3, 0, 2})));",
  10: "System.out.println(compress(\"aaabbcddddee\"));",
  11: "System.out.println(replaceQuotedSpaces(\"My number is \\\"hello world\\\"\"));",
  12: "System.out.println(minimumCoins(new int[]{1, 2, 5}, 11));",
  13: "System.out.println(ginortS(\"Sorting1234\"));",
  14: "System.out.println(countTypableWords(\"JavaScript challenges are fun\", 'a'));",
  15: "System.out.println(isPronic(42));",
  18: "System.out.println(titleCase(\"hello world from java\"));",
  19: "System.out.println(randomColor());",
  20: "System.out.println(getType(new int[]{1, 2}) + \", \" + getType(null));",
  22: "System.out.println(Arrays.toString(firstAndLast(new int[]{5, 13, 14, 13, 14, 15}, 13)));",
  23: "System.out.println(largestAfterOneSwap(\"39452\"));",
  24: "Counter counter = new Counter(); System.out.println(((IntSupplier) counter::getValue).getAsInt());",
  26: "System.out.println(areAnagrams(\"listen\", \"silent\"));",
  29: "System.out.println(hypotenuse(3, 4));",
  31: "",
  33: "System.out.println(addFoo(new Box(1)));",
  36: "List<Item> items = new ArrayList<>(List.of(new Item(1), new Item(2)));\nincrementAll(items);\nSystem.out.println(items.stream().map(item -> item.value).toList());",
  37: "System.out.println(merged);",
  38: "User user = new User(\"John\", 25);\nSystem.out.println(user.name());",
  40: "System.out.println(sumPositive(new int[]{-2, 5, 0, 3}));",
  41: "System.out.println(removeVowels(\"Java Programming\"));",
  42: "System.out.println(isPalindrome(\"level\"));",
  43: "System.out.println(isValidIPv4(\"192.168.1.1\"));",
  44: "System.out.println(outer());",
  45: "System.out.println(evenNumbers(new int[]{1, 2, 3, 4, 6}, 0));",
  46: "System.out.println(reverseBuiltIn(\"hello\"));\nSystem.out.println(reverseLoop(\"hello\"));\nSystem.out.println(reverseRecursive(\"hello\"));",
  47: "System.out.println(fizzBuzz());",
  48: "System.out.println(firstNonRepeating(\"swiss\"));",
  49: "System.out.println(missingNumber(new int[]{1, 2, 3, 5, 6}, 6));",
  50: "int[] values = {5, 1, 4, 2, 8};\nbubbleSort(values);\nSystem.out.println(Arrays.toString(values));",
  51: "System.out.println(groupConsecutive(new int[]{1, 2, 3, 7, 8, 10}));",
  52: "printOneToFive();",
  54: "IntSupplier counter = createCounter(10);\nSystem.out.println(counter.getAsInt());\nSystem.out.println(counter.getAsInt());",
  55: "System.out.println(new Expect(5).toBe(5));",
  56: "Counter counter = new Counter(5);\nSystem.out.println(counter.increment());\nSystem.out.println(counter.reset());\nSystem.out.println(counter.decrement());",
  57: "System.out.println(transform(List.of(1, 2, 3), (value, index) -> value + index));",
  58: "System.out.println(addTwo(CompletableFuture.completedFuture(2), CompletableFuture.completedFuture(5)).join());",
  59: "ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();\nsleep(25, timer).join();\ntimer.shutdown();\nSystem.out.println(\"awake\");",
  60: "ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();\nScheduledFuture<?> task = scheduleCancelable(timer, () -> System.out.println(\"ran\"), 1000);\ntask.cancel(false);\ntimer.shutdown();\nSystem.out.println(\"cancelled\");",
  61: "ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();\nScheduledFuture<?> task = startRepeating(timer, () -> System.out.println(\"tick\"), 50);\nThread.sleep(120);\ntask.cancel(false);\ntimer.shutdownNow();",
  62: "System.out.println(withTimeout(CompletableFuture.completedFuture(\"done\"), 100).join());",
  63: "AtomicInteger calls = new AtomicInteger();\nRunnable runOnce = once(calls::incrementAndGet);\nrunOnce.run();\nrunOnce.run();\nSystem.out.println(calls.get());",
  64: "Function<Integer, Integer> composed = compose(List.of(value -> value + 1, value -> value * 2));\nSystem.out.println(composed.apply(3));",
  65: "Function<List<Object>, Integer> sum = memoize(values -> (Integer) values.get(0) + (Integer) values.get(1));\nSystem.out.println(sum.apply(List.of(2, 3)));",
  66: "System.out.println(sum(2, 3, new HashMap<>()));\nSystem.out.println(factorial(5, new HashMap<>()));\nSystem.out.println(fib(5, new HashMap<>()));",
};

const pythonExamples = {
  1: "print(second_largest([9, 8, 90, 6, 56, 12, 7]))",
  2: "print(remove_duplicates([1, 2, 2, 3]))",
  3: "print(replace_smilies(\"Hi :)\"))",
  4: "print(replace_every_third([1, 2, 3, 4, 5, 6]))",
  5: "print(is_disarium(135))",
  6: "print(move_zeros_to_end([0, 1, 0, 3, 12]))",
  7: "print(move_zeros_to_front([6, 8, 0, 7, 0]))",
  8: "print(evens_first([2, 6, 9, 8, 3, 1]))",
  9: "print(partition_negatives([-1, 4, -3, 0, 2]))",
  10: "print(compress(\"aaabbcddddee\"))",
  11: "print(replace_quoted_spaces('My number is \"hello world\"'))",
  12: "print(minimum_coins([1, 2, 5], 11))",
  13: "print(ginort_s(\"Sorting1234\"))",
  14: "print(count_typable_words(\"JavaScript challenges are fun\", \"a\"))",
  15: "print(is_pronic(42))",
  18: "print(title_case(\"hello world from python\"))",
  19: "print(random_color())",
  20: "print(get_type([1, 2]), get_type(None))",
  22: "print(first_and_last([5, 13, 14, 13, 14, 15], 13))",
  23: "print(largest_after_one_swap(39452))",
  26: "print(are_anagrams(\"listen\", \"silent\"))",
  29: "print(hypotenuse(3, 4))",
  33: "print(add_foo({\"foo\": 1}))",
  36: "print(items)",
  37: "print(merged)",
  38: "print(user[\"name\"])",
  40: "print(sum_positive([-2, 5, 0, 3]))",
  41: "print(remove_vowels(\"Python Programming\"))",
  42: "print(is_palindrome(\"level\"))",
  43: "print(is_valid_ipv4(\"192.168.1.1\"))",
  44: "print(outer())",
  45: "print(even_numbers([1, 2, 3, 4, 6]))",
  46: "print(reverse_string(\"hello\"))\nprint(reverse_loop(\"hello\"))\nprint(reverse_recursive(\"hello\"))",
  47: "print(fizz_buzz())",
  48: "print(first_non_repeating(\"swiss\"))",
  49: "print(missing_number([1, 2, 3, 5, 6], 6))",
  50: "print(bubble_sort([5, 1, 4, 2, 8]))",
  51: "print(group_consecutive([1, 2, 3, 7, 8, 10]))",
  54: "counter = create_counter(10)\nprint(counter())\nprint(counter())",
  55: "print(Expect(5).to_be(5))",
  56: "counter = Counter(5)\nprint(counter.increment())\nprint(counter.reset())\nprint(counter.decrement())",
  57: "print(transform([1, 2, 3], lambda value, index: value + index))",
  58: "async def demo_add():\n    async def resolved(value):\n        return value\n    print(await add_two(resolved(2), resolved(5)))\n\nasyncio.run(demo_add())",
  59: "asyncio.run(sleep(25))\nprint(\"awake\")",
  60: "cancel = schedule_cancelable(lambda value: print(value), [\"ran\"], 1)\ncancel()",
  61: "cancel = start_repeating(lambda: print(\"tick\"), 0.05)\ntime.sleep(0.12)\ncancel()",
  62: "async def demo_timeout():\n    async def task():\n        await asyncio.sleep(0.01)\n        return \"done\"\n    print(await with_timeout(task(), 1))\n\nasyncio.run(demo_timeout())",
  63: "calls = []\nrun_once = once(lambda value: calls.append(value))\nrun_once(\"first\")\nrun_once(\"second\")\nprint(calls)",
  64: "print(compose([lambda value: value + 1, lambda value: value * 2])(3))",
  65: "memoized_sum = memoize(lambda a, b: a + b)\nprint(memoized_sum(2, 3))\nprint(memoized_sum(2, 3))",
  66: "print(sum_values(2, 3))\nprint(factorial(5))\nprint(fib(5))",
};

const exampleOutputs = {
  1: { java: "56", python: "56" },
  2: { java: "[1, 2, 3]", python: "[1, 2, 3]\n[1, 2, 3]" },
  3: { java: "Hi :(", python: "Hi :(\nHi :(" },
  4: { java: "[1, 2, All, 4, 5, All]", python: "[1, 2, 'All', 4, 5, 'All']" },
  5: { java: "true", python: "True" },
  6: { java: "[1, 3, 12, 0, 0]", python: "[1, 3, 12, 0, 0]" },
  7: { java: "[0, 0, 6, 8, 7]", python: "[0, 0, 6, 8, 7]" },
  8: { java: "[2, 6, 8, 9, 3, 1]", python: "[2, 6, 8, 9, 3, 1]" },
  9: { java: "[-1, -3, 4, 0, 2]", python: "[-1, -3, 4, 0, 2]" },
  10: { java: "a3b2c1d4e2", python: "a3b2c1d4e2" },
  11: { java: 'My number is "hello_world"', python: 'My number is "hello_world"' },
  12: { java: "3", python: "3" },
  13: { java: "ginortS1324", python: "ginortS1324" },
  14: { java: "1", python: "1" },
  15: { java: "true", python: "True" },
  16: { java: "1", python: "1" },
  17: { java: "true\ntrue", python: "True\nFalse\nFalse" },
  18: { java: "Hello World From Java", python: "Hello World From Python" },
  19: { java: "#RRGGBB (random)", python: "#RRGGBB (random)" },
  20: { java: "array, null", python: "array null" },
  22: { java: "[1, 3]", python: "[1, 3]" },
  23: { java: "93452", python: "93452" },
  24: { java: "7", python: "7" },
  25: { java: "false\ntrue", python: "False\nTrue" },
  26: { java: "true", python: "True" },
  29: { java: "5.0", python: "5.0" },
  31: { java: "1\n2\n3\n4\n5", python: "1\n2\n3\n4\n5" },
  32: { java: "new value", python: "new value" },
  33: { java: "2", python: "2\n2" },
  34: { java: "1\n0\n4\n3\n2", python: "0\n1\n2\n3\n4" },
  35: { java: "5\n5\n5\n5\n5", python: "5\n5\n5\n5\n5" },
  36: { java: "[2, 3]", python: "[{'value': 2}, {'value': 3}]\n[{'value': 2}, {'value': 3}]" },
  37: { java: "{name=John, age=26, address={city=Pune}}", python: "{'name': 'John', 'age': 26, 'address': {'city': 'Pune'}}" },
  38: { java: "John", python: "John\nJohn" },
  39: { java: "true\ntrue", python: "True\nFalse" },
  40: { java: "8", python: "8" },
  41: { java: "Jv Prgrmmng", python: "Pythn Prgrmmng" },
  42: { java: "true", python: "True" },
  43: { java: "true", python: "True" },
  44: { java: "2", python: "2\n2" },
  45: { java: "[2, 4, 6]", python: "[2, 4, 6]" },
  46: { java: "olleh\nolleh\nolleh", python: "olleh\nolleh\nolleh" },
  47: {
    java: "[1, 2, Alpha, 4, Beta, Alpha, 7, 8, Alpha, Beta, 11, Alpha, 13, 14, AlphaBeta, 16, 17, Alpha, 19, Beta, Alpha, 22, 23, Alpha, Beta, 26, Alpha, 28, 29, AlphaBeta, 31, 32, Alpha, 34, Beta, Alpha, 37, 38, Alpha, Beta, 41, Alpha, 43, 44, AlphaBeta, 46, 47, Alpha, 49, Beta]",
    python: "['1', '2', 'Alpha', '4', 'Beta', 'Alpha', '7', '8', 'Alpha', 'Beta', '11', 'Alpha', '13', '14', 'AlphaBeta', '16', '17', 'Alpha', '19', 'Beta', 'Alpha', '22', '23', 'Alpha', 'Beta', '26', 'Alpha', '28', '29', 'AlphaBeta', '31', '32', 'Alpha', '34', 'Beta', 'Alpha', '37', '38', 'Alpha', 'Beta', '41', 'Alpha', '43', '44', 'AlphaBeta', '46', '47', 'Alpha', '49', 'Beta']",
  },
  48: { java: "w", python: "w" },
  49: { java: "4", python: "4" },
  50: { java: "[1, 2, 4, 5, 8]", python: "[1, 2, 4, 5, 8]" },
  51: { java: "[[1, 2, 3], [7, 8], [10]]", python: "[[1, 2, 3], [7, 8], [10]]" },
  52: { java: "1\n2\n3\n4\n5", python: "1\n2\n3\n4\n5" },
  54: { java: "10\n11", python: "10\n11" },
  55: { java: "true", python: "True" },
  56: { java: "6\n5\n4", python: "6\n5\n4" },
  57: { java: "[1, 3, 5]", python: "[1, 3, 5]" },
  58: { java: "7", python: "7" },
  59: { java: "awake", python: "awake" },
  60: { java: "cancelled", python: "No output (cancelled before the callback runs)" },
  61: { java: "tick\ntick\ntick (repeats until cancelled)", python: "tick\ntick\ntick (repeats until cancelled)" },
  62: { java: "done", python: "done" },
  63: { java: "1", python: "['first']" },
  64: { java: "7", python: "7" },
  65: { java: "5", python: "5\n5" },
  66: { java: "5\n120\n8", python: "5\n120\n8" },
};

const alternateSolutions = {
  1: {
    java: [
      `static Integer solutionEx2(int[] values) {
    return Arrays.stream(values).distinct().boxed()
            .sorted(Comparator.reverseOrder()).skip(1).findFirst().orElse(null);
}`,
      `static Integer solutionEx3(int[] values) {
    TreeSet<Integer> sorted = new TreeSet<>();
    for (int value : values) sorted.add(value);
    return sorted.size() < 2 ? null : sorted.lower(sorted.last());
}`,
      `static Integer solutionEx4(int[] values) {
    int[] sorted = Arrays.stream(values).distinct().sorted().toArray();
    return sorted.length < 2 ? null : sorted[sorted.length - 2];
}`,
    ],
    python: [
      `def solution_ex2(values):
    unique = sorted(set(values), reverse=True)
    return unique[1] if len(unique) > 1 else None`,
      `def solution_ex3(values):
    largest = max(values)
    smaller = [value for value in values if value < largest]
    return max(smaller) if smaller else None`,
      `def solution_ex4(values):
    first = second = None
    for value in values:
        if value != first and (first is None or value > first):
            second, first = first, value
        elif value != first and (second is None or value > second):
            second = value
    return second`,
    ],
  },
  2: {
    java: [
      `static <T> List<T> solutionEx2(List<T> values) {
    return values.stream().distinct().toList();
}`,
      `static <T> List<T> solutionEx3(List<T> values) {
    Set<T> seen = new LinkedHashSet<>();
    for (T value : values) seen.add(value);
    return new ArrayList<>(seen);
}`,
      `static <T> List<T> solutionEx4(List<T> values) {
    List<T> result = new ArrayList<>();
    for (T value : values) if (!result.contains(value)) result.add(value);
    return result;
}`,
    ],
    python: [
      `def solution_ex2(values):
    return list(dict.fromkeys(values))`,
      `def solution_ex3(values):
    seen, result = set(), []
    for value in values:
        if value not in seen:
            seen.add(value)
            result.append(value)
    return result`,
      `def solution_ex4(values):
    return [value for index, value in enumerate(values) if value not in values[:index]]`,
    ],
  },
  3: {
    java: [
      `static String solutionEx2(String text) {
    return text.replaceAll(Pattern.quote(":)"), Matcher.quoteReplacement(":("));
}`,
      `static String solutionEx3(String text) {
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < text.length(); i++) {
        if (text.startsWith(":)", i)) { result.append(":("); i++; }
        else result.append(text.charAt(i));
    }
    return result.toString();
}`,
      `static String solutionEx4(String text) {
    return String.join(":(", text.split(Pattern.quote(":)"), -1));
}`,
    ],
    python: [
      `import re
def solution_ex2(text):
    return re.sub(re.escape(":)"), ":(", text)`,
      `def solution_ex3(text):
    return "".join(":(" if text[i:i + 2] == ":)" else text[i]
                   for i in range(len(text)) if i == 0 or text[i - 1:i + 1] != ":)")`,
      `def solution_ex4(text):
    parts = text.split(":)")
    return ":(".join(parts)`,
    ],
  },
  4: {
    java: [
      `static List<Object> solutionEx2(List<?> values) {
    return IntStream.range(0, values.size())
            .mapToObj(i -> i % 3 == 2 ? "All" : values.get(i)).toList();
}`,
      `static List<Object> solutionEx3(List<?> values) {
    List<Object> result = new ArrayList<>();
    for (int i = 0; i < values.size(); i++) result.add(i % 3 == 2 ? "All" : values.get(i));
    return result;
}`,
      `static List<Object> solutionEx4(List<?> values) {
    List<Object> result = new ArrayList<>(values);
    for (int i = 2; i < result.size(); i += 3) result.set(i, "All");
    return result;
}`,
    ],
    python: [
      `def solution_ex2(values):
    return ["All" if index % 3 == 2 else value
            for index, value in enumerate(values)]`,
      `def solution_ex3(values):
    result = list(values)
    result[2::3] = ["All"] * len(result[2::3])
    return result`,
      `def solution_ex4(values):
    result = []
    for index, value in enumerate(values):
        result.append("All" if (index + 1) % 3 == 0 else value)
    return result`,
    ],
  },
  5: {
    java: [
      `static boolean solutionEx2(int number) {
    String digits = String.valueOf(number);
    return IntStream.range(0, digits.length())
            .map(i -> (int) Math.pow(digits.charAt(i) - '0', i + 1)).sum() == number;
}`,
      `static boolean solutionEx3(int number) {
    String digits = Integer.toString(number);
    int sum = 0;
    for (int i = 0; i < digits.length(); i++)
        sum += Math.pow(digits.charAt(i) - '0', i + 1);
    return sum == number;
}`,
      `static boolean solutionEx4(int number) {
    int[] digits = Integer.toString(number).chars().map(c -> c - '0').toArray();
    int sum = 0;
    for (int i = 0; i < digits.length; i++) sum += (int) Math.pow(digits[i], i + 1);
    return sum == number;
}`,
    ],
    python: [
      `def solution_ex2(number):
    digits = str(number)
    return sum(int(digit) ** position
               for position, digit in enumerate(digits, 1)) == number`,
      `def solution_ex3(number):
    total, digits = 0, str(number)
    for position, digit in enumerate(digits, 1):
        total += int(digit) ** position
    return total == number`,
      `def solution_ex4(number):
    digits = list(map(int, str(number)))
    return sum(digit ** (i + 1) for i, digit in enumerate(digits)) == number`,
    ],
  },
  6: {
    java: [
      `static int[] solutionEx2(int[] values) {
    return IntStream.concat(Arrays.stream(values).filter(v -> v != 0),
            Arrays.stream(values).filter(v -> v == 0)).toArray();
}`,
      `static int[] solutionEx3(int[] values) {
    int[] result = values.clone();
    int next = 0;
    for (int value : result) if (value != 0) result[next++] = value;
    Arrays.fill(result, next, result.length, 0);
    return result;
}`,
      `static int[] solutionEx4(int[] values) {
    List<Integer> result = new ArrayList<>();
    for (int value : values) if (value != 0) result.add(value);
    while (result.size() < values.length) result.add(0);
    return result.stream().mapToInt(Integer::intValue).toArray();
}`,
    ],
    python: [
      `def solution_ex2(values):
    return [v for v in values if v != 0] + [v for v in values if v == 0]`,
      `def solution_ex3(values):
    result = list(values)
    write = 0
    for value in result:
        if value != 0:
            result[write] = value
            write += 1
    result[write:] = [0] * (len(result) - write)
    return result`,
      `def solution_ex4(values):
    return sorted(values, key=lambda value: value == 0)`,
    ],
  },
  7: {
    java: [
      `static int[] solutionEx2(int[] values) {
    return IntStream.concat(Arrays.stream(values).filter(v -> v == 0),
            Arrays.stream(values).filter(v -> v != 0)).toArray();
}`,
      `static int[] solutionEx3(int[] values) {
    int[] result = values.clone();
    int zeros = (int) Arrays.stream(values).filter(v -> v == 0).count();
    int write = result.length - 1;
    for (int i = result.length - 1; i >= 0; i--)
        if (result[i] != 0) result[write--] = result[i];
    Arrays.fill(result, 0, zeros, 0);
    return result;
}`,
      `static int[] solutionEx4(int[] values) {
    List<Integer> result = new ArrayList<>();
    for (int value : values) if (value == 0) result.add(value);
    for (int value : values) if (value != 0) result.add(value);
    return result.stream().mapToInt(Integer::intValue).toArray();
}`,
    ],
    python: [
      `def solution_ex2(values):
    return [v for v in values if v == 0] + [v for v in values if v != 0]`,
      `def solution_ex3(values):
    return sorted(values, key=lambda value: value != 0)`,
      `def solution_ex4(values):
    result = [0] * values.count(0)
    result.extend(value for value in values if value != 0)
    return result`,
    ],
  },
  8: {
    java: [
      `static int[] solutionEx2(int[] values) {
    return IntStream.concat(Arrays.stream(values).filter(v -> v % 2 == 0),
            Arrays.stream(values).filter(v -> v % 2 != 0)).toArray();
}`,
      `static int[] solutionEx3(int[] values) {
    List<Integer> evens = new ArrayList<>(), odds = new ArrayList<>();
    for (int value : values) (value % 2 == 0 ? evens : odds).add(value);
    evens.addAll(odds);
    return evens.stream().mapToInt(Integer::intValue).toArray();
}`,
      `static int[] solutionEx4(int[] values) {
    int[] result = values.clone();
    int left = 0, right = result.length - 1;
    while (left < right) {
        if (result[left] % 2 == 0) left++;
        else if (result[right] % 2 != 0) right--;
        else { int t = result[left]; result[left++] = result[right]; result[right--] = t; }
    }
    return result;
}`,
    ],
    python: [
      `def solution_ex2(values):
    return [v for v in values if v % 2 == 0] + [v for v in values if v % 2 != 0]`,
      `def solution_ex3(values):
    return sorted(values, key=lambda value: value % 2)`,
      `def solution_ex4(values):
    evens, odds = [], []
    for value in values:
        (evens if value % 2 == 0 else odds).append(value)
    return evens + odds`,
    ],
  },
  9: {
    java: [
      `static int[] solutionEx2(int[] values) {
    return IntStream.concat(Arrays.stream(values).filter(v -> v < 0),
            Arrays.stream(values).filter(v -> v >= 0)).toArray();
}`,
      `static int[] solutionEx3(int[] values) {
    int[] result = values.clone();
    int left = 0, right = result.length - 1;
    while (left < right) {
        if (result[left] < 0) left++;
        else if (result[right] >= 0) right--;
        else { int t = result[left]; result[left++] = result[right]; result[right--] = t; }
    }
    return result;
}`,
      `static int[] solutionEx4(int[] values) {
    List<Integer> result = new ArrayList<>();
    for (int value : values) if (value < 0) result.add(value);
    for (int value : values) if (value >= 0) result.add(value);
    return result.stream().mapToInt(Integer::intValue).toArray();
}`,
    ],
    python: [
      `def solution_ex2(values):
    return [v for v in values if v < 0] + [v for v in values if v >= 0]`,
      `def solution_ex3(values):
    return sorted(values, key=lambda value: value >= 0)`,
      `def solution_ex4(values):
    negatives, non_negatives = [], []
    for value in values:
        (negatives if value < 0 else non_negatives).append(value)
    return negatives + non_negatives`,
    ],
  },
  10: {
    java: [
      `static String solutionEx2(String value) {
    Matcher matcher = Pattern.compile("(.)\\\\1*").matcher(value);
    StringBuilder result = new StringBuilder();
    while (matcher.find()) result.append(matcher.group()).append(matcher.group().length());
    return result.toString();
}`,
      `static String solutionEx3(String value) {
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < value.length();) {
        int end = i + 1;
        while (end < value.length() && value.charAt(end) == value.charAt(i)) end++;
        result.append(value.charAt(i)).append(end - i);
        i = end;
    }
    return result.toString();
}`,
      `static String solutionEx4(String value) {
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < value.length(); ) {
        int j = i + 1;
        while (j < value.length() && value.charAt(i) == value.charAt(j)) j++;
        result.append(value.charAt(i)).append(j - i);
        i = j;
    }
    return result.toString();
}`,
    ],
    python: [
      `from itertools import groupby
def solution_ex2(value):
    return "".join(char + str(len(list(group)))
                   for char, group in groupby(value))`,
      `import re
def solution_ex3(value):
    return "".join(char + str(len(run))
                   for run, char in ((match.group(), match.group(1))
                                     for match in re.finditer(r"(.)\\1*", value)))`,
      `def solution_ex4(value):
    pieces, start = [], 0
    while start < len(value):
        end = start + 1
        while end < len(value) and value[end] == value[start]:
            end += 1
        pieces.append("{}{}".format(value[start], end - start))
        start = end
    return "".join(pieces)`,
    ],
  },
  11: {
    java: [
      `static String solutionEx2(String text) {
    String quote = String.valueOf((char) 34);
    String[] parts = text.split(Pattern.quote(quote), -1);
    for (int i = 1; i < parts.length; i += 2) parts[i] = parts[i].replace(' ', '_');
    return String.join(quote, parts);
}`,
      `static String solutionEx3(String text) {
    StringBuilder result = new StringBuilder();
    boolean inside = false;
    for (char c : text.toCharArray()) {
        if (c == 34) inside = !inside;
        result.append(inside && c == ' ' ? '_' : c);
    }
    return result.toString();
}`,
      `static String solutionEx4(String text) {
    StringBuilder result = new StringBuilder();
    boolean inside = false;
    for (char c : text.toCharArray()) {
        if (c == '"') inside = !inside;
        result.append(inside && c == ' ' ? '_' : c);
    }
    return result.toString();
}`,
    ],
    python: [
      `import re
def solution_ex2(text):
    return re.sub(r'"([^"]*)"', lambda match: match.group(0).replace(" ", "_"), text)`,
      `def solution_ex3(text):
    result, inside = [], False
    for char in text:
        if char == '"':
            inside = not inside
        result.append("_" if inside and char == " " else char)
    return "".join(result)`,
      `def solution_ex4(text):
    parts = text.split('"')
    return '"'.join(part.replace(" ", "_") if i % 2 else part
                    for i, part in enumerate(parts))`,
    ],
  },
  12: {
    java: [
      `static int solutionEx2(int[] coins, int amount) {
    int[] distance = new int[amount + 1];
    Arrays.fill(distance, -1);
    Queue<Integer> queue = new ArrayDeque<>();
    queue.add(0); distance[0] = 0;
    while (!queue.isEmpty()) {
        int total = queue.remove();
        for (int coin : coins) if (total + coin <= amount && distance[total + coin] == -1) {
            distance[total + coin] = distance[total] + 1;
            queue.add(total + coin);
        }
    }
    return distance[amount];
}`,
      `static int solutionEx3(int[] coins, int amount, Map<Integer, Integer> memo) {
    if (amount == 0) return 0;
    if (amount < 0) return Integer.MAX_VALUE / 2;
    if (memo.containsKey(amount)) return memo.get(amount);
    int best = Integer.MAX_VALUE / 2;
    for (int coin : coins) best = Math.min(best, 1 + solutionEx3(coins, amount - coin, memo));
    memo.put(amount, best);
    return best >= Integer.MAX_VALUE / 2 ? -1 : best;
}`,
      `static int solutionEx4(int[] coins, int amount) {
    int[] best = new int[amount + 1];
    Arrays.fill(best, amount + 1); best[0] = 0;
    for (int coin : coins) for (int total = coin; total <= amount; total++)
        best[total] = Math.min(best[total], best[total - coin] + 1);
    return best[amount] > amount ? -1 : best[amount];
}`,
    ],
    python: [
      `from collections import deque
def solution_ex2(coins, amount):
    queue, seen = deque([(0, 0)]), {0}
    while queue:
        total, count = queue.popleft()
        if total == amount:
            return count
        for coin in coins:
            next_total = total + coin
            if next_total <= amount and next_total not in seen:
                seen.add(next_total)
                queue.append((next_total, count + 1))
    return -1`,
      `from functools import lru_cache
def solution_ex3(coins, amount):
    @lru_cache(None)
    def visit(remaining):
        if remaining == 0:
            return 0
        results = [visit(remaining - coin) for coin in coins if coin <= remaining]
        results = [result for result in results if result >= 0]
        return min(results) + 1 if results else -1
    return visit(amount)`,
      `def solution_ex4(coins, amount):
    best = [0] + [amount + 1] * amount
    for coin in coins:
        for total in range(coin, amount + 1):
            best[total] = min(best[total], best[total - coin] + 1)
    return best[amount] if best[amount] <= amount else -1`,
    ],
  },
  13: {
    java: [
      `static String solutionEx2(String value) {
    return value.chars().mapToObj(c -> (char) c)
            .sorted(Comparator.comparingInt((Character c) ->
                    Character.isLowerCase(c) ? 0 : Character.isUpperCase(c) ? 1 :
                    Character.isDigit(c) && (c - '0') % 2 == 1 ? 2 : 3)
                    .thenComparingInt(c -> c))
            .map(String::valueOf).collect(Collectors.joining());
}`,
      `static String solutionEx3(String value) {
    List<Character> chars = new ArrayList<>();
    for (char c : value.toCharArray()) chars.add(c);
    chars.sort(Comparator.comparingInt((Character c) ->
            Character.isLowerCase(c) ? 0 : Character.isUpperCase(c) ? 1 :
            Character.isDigit(c) && (c - '0') % 2 == 1 ? 2 : 3).thenComparingInt(c -> c));
    StringBuilder result = new StringBuilder();
    chars.forEach(result::append);
    return result.toString();
}`,
      `static String solutionEx4(String value) {
    StringBuilder result = new StringBuilder();
    for (int group = 0; group < 4; group++)
        for (char c : value.toCharArray()) {
            int kind = Character.isLowerCase(c) ? 0 : Character.isUpperCase(c) ? 1 :
                    Character.isDigit(c) && (c - '0') % 2 == 1 ? 2 : 3;
            if (kind == group) result.append(c);
        }
    return result.toString();
}`,
    ],
    python: [
      `def solution_ex2(value):
    return "".join(sorted(value, key=lambda c: (
        0 if c.islower() else 1 if c.isupper() else 2 if int(c) % 2 else 3, c)))`,
      `def solution_ex3(value):
    groups = [[], [], [], []]
    for char in value:
        group = 0 if char.islower() else 1 if char.isupper() else 2 if int(char) % 2 else 3
        groups[group].append(char)
    return "".join("".join(sorted(group)) for group in groups)`,
      `def solution_ex4(value):
    return "".join(char for group in range(4)
                   for char in sorted(value)
                   if (0 if char.islower() else 1 if char.isupper()
                       else 2 if int(char) % 2 else 3) == group)`,
    ],
  },
  14: {
    java: [
      `static long solutionEx2(String text, char brokenKey) {
    String key = String.valueOf(brokenKey).toLowerCase(Locale.ROOT);
    return Arrays.stream(text.trim().split("\\\\s+"))
            .filter(word -> !word.toLowerCase(Locale.ROOT).contains(key)).count();
}`,
      `static long solutionEx3(String text, char brokenKey) {
    long count = 0;
    for (String word : text.trim().split("\\\\s+"))
        if (word.toLowerCase(Locale.ROOT).indexOf(Character.toLowerCase(brokenKey)) < 0) count++;
    return count;
}`,
      `static long solutionEx4(String text, char brokenKey) {
    return Pattern.compile("\\\\b\\\\w+\\\\b").matcher(text).results()
            .filter(match -> !match.group().toLowerCase(Locale.ROOT)
                    .contains(String.valueOf(brokenKey).toLowerCase(Locale.ROOT))).count();
}`,
    ],
    python: [
      `def solution_ex2(text, broken_key):
    return sum(broken_key.lower() not in word.lower() for word in text.split())`,
      `def solution_ex3(text, broken_key):
    return len([word for word in text.split() if broken_key.casefold() not in word.casefold()])`,
      `import re
def solution_ex4(text, broken_key):
    words = re.findall(r"\\b\\w+\\b", text)
    return sum(broken_key.casefold() not in word.casefold() for word in words)`,
    ],
  },
  15: {
    java: [
      `static boolean solutionEx2(int value) {
    int n = (int) Math.sqrt(value);
    return n * (n + 1) == value;
}`,
      `static boolean solutionEx3(int value) {
    return IntStream.rangeClosed(0, Math.max(0, value))
            .anyMatch(n -> n * (n + 1) == value);
}`,
      `static boolean solutionEx4(int value) {
    int n = 0;
    while (n * (n + 1) < value) n++;
    return n * (n + 1) == value;
}`,
    ],
    python: [
      `import math
def solution_ex2(value):
    factor = math.isqrt(value)
    return factor * (factor + 1) == value`,
      `def solution_ex3(value):
    return any(n * (n + 1) == value for n in range(value + 1))`,
      `def solution_ex4(value):
    factor = 0
    while factor * (factor + 1) < value:
        factor += 1
    return factor * (factor + 1) == value`,
    ],
  },
  16: {
    java: [
      `static int solutionEx2() {
    int outer = 1;
    if (outer > 0) { int inner = 2; return inner; }
    return outer;
}`,
      `static int solutionEx3() {
    int result;
    if (true) { int scoped = 3; result = scoped; }
    else result = 0;
    return result;
}`,
      `static int solutionEx4() {
    return Optional.of(4).filter(value -> value > 0).orElse(0);
}`,
    ],
    python: [
      `def solution_ex2():
    if True:
        local_value = 2
    return local_value`,
      `def solution_ex3():
    value = 1
    def read_value():
        return value
    return read_value()`,
      `def solution_ex4():
    values = []
    if True:
        values.append(3)
    return values[0]`,
    ],
  },
  17: {
    java: [
      `static boolean solutionEx2(Object left, Object right) {
    return Objects.equals(left, right);
}`,
      `static boolean solutionEx3(Object left, Object right) {
    return left != null && left.getClass() == right.getClass() && left.equals(right);
}`,
      `static String solutionEx4(Object value) {
    return value == null ? "null" : value.getClass().getSimpleName();
}`,
    ],
    python: [
      `def solution_ex2(left, right):
    return type(left) is type(right) and left == right`,
      `def solution_ex3(left, right):
    return left is right`,
      `def solution_ex4(left, right):
    return (left == right, type(left) is type(right))`,
    ],
  },
  18: {
    java: [
      `static String solutionEx2(String text) {
    return Arrays.stream(text.trim().toLowerCase(Locale.ROOT).split("\\\\s+"))
            .map(word -> Character.toUpperCase(word.charAt(0)) + word.substring(1))
            .collect(Collectors.joining(" "));
}`,
      `static String solutionEx3(String text) {
    Matcher matcher = Pattern.compile("\\\\b\\\\w").matcher(text.toLowerCase(Locale.ROOT));
    StringBuffer result = new StringBuffer();
    while (matcher.find()) matcher.appendReplacement(result, matcher.group().toUpperCase(Locale.ROOT));
    return matcher.appendTail(result).toString();
}`,
      `static String solutionEx4(String text) {
    StringBuilder result = new StringBuilder();
    boolean start = true;
    for (char c : text.toLowerCase(Locale.ROOT).toCharArray()) {
        result.append(start ? Character.toUpperCase(c) : c);
        start = Character.isWhitespace(c);
    }
    return result.toString();
}`,
    ],
    python: [
      `def solution_ex2(text):
    return text.title()`,
      `import re
def solution_ex3(text):
    return re.sub(r"\\\\b\\\\w", lambda match: match.group().upper(), text.lower())`,
      `def solution_ex4(text):
    return " ".join(word[:1].upper() + word[1:].lower() for word in text.split())`,
    ],
  },
  19: {
    java: [
      `static String solutionEx2() {
    byte[] rgb = new byte[3];
    new SecureRandom().nextBytes(rgb);
    return String.format("#%02X%02X%02X", rgb[0] & 255, rgb[1] & 255, rgb[2] & 255);
}`,
      `static String solutionEx3() {
    return String.format("#%06X", ThreadLocalRandom.current().nextInt(1 << 24));
}`,
      `static String solutionEx4() {
    return "#" + Integer.toHexString(new Random().nextInt(1 << 24))
            .toUpperCase(Locale.ROOT);
}`,
    ],
    python: [
      `import random
def solution_ex2():
    return "#{:06x}".format(random.randrange(1 << 24))`,
      `import secrets
def solution_ex3():
    return "#" + secrets.token_hex(3)`,
      `def solution_ex4():
    return "#{:06x}".format(secrets.randbits(24))`,
    ],
  },
  20: {
    java: [
      `static String solutionEx2(Object value) {
    if (value == null) return "null";
    return value.getClass().isArray() ? "array" : value.getClass().getSimpleName();
}`,
      `static String solutionEx3(Object value) {
    if (value == null) return "null";
    if (value instanceof List<?>) return "array";
    return value.getClass().getSimpleName();
}`,
      `static String solutionEx4(Object value) {
    return value == null ? "null" :
            value instanceof Collection<?> ? "array" : value.getClass().getName();
}`,
    ],
    python: [
      `def solution_ex2(value):
    if value is None:
        return "null"
    return "array" if isinstance(value, (list, tuple)) else type(value).__name__`,
      `def solution_ex3(value):
    return "null" if value is None else type(value).__name__`,
      `def solution_ex4(value):
    if value is None:
        return "null"
    if isinstance(value, (list, tuple)):
        return "array"
    return value.__class__.__name__`,
    ],
  },
  22: {
    java: [
      `static int[] solutionEx2(int[] values, int target) {
    int first = IntStream.range(0, values.length).filter(i -> values[i] == target)
            .findFirst().orElse(-1);
    int last = IntStream.range(0, values.length).filter(i -> values[i] == target)
            .reduce((a, b) -> b).orElse(-1);
    return new int[]{first, last};
}`,
      `static int[] solutionEx3(int[] values, int target) {
    List<Integer> matches = new ArrayList<>();
    for (int i = 0; i < values.length; i++) if (values[i] == target) matches.add(i);
    return matches.isEmpty() ? new int[]{-1, -1} :
            new int[]{matches.get(0), matches.get(matches.size() - 1)};
}`,
      `static int[] solutionEx4(int[] values, int target) {
    int first = -1, last = -1;
    for (int i = 0; i < values.length; i++)
        if (values[i] == target) { if (first < 0) first = i; last = i; }
    return new int[]{first, last};
}`,
    ],
    python: [
      `def solution_ex2(values, target):
    matches = [index for index, value in enumerate(values) if value == target]
    return [matches[0], matches[-1]] if matches else [-1, -1]`,
      `def solution_ex3(values, target):
    first = next((i for i, value in enumerate(values) if value == target), -1)
    last = next((i for i in range(len(values) - 1, -1, -1)
                 if values[i] == target), -1)
    return [first, last]`,
      `def solution_ex4(values, target):
    try:
        first = values.index(target)
        return [first, len(values) - 1 - values[::-1].index(target)]
    except ValueError:
        return [-1, -1]`,
    ],
  },
  23: {
    java: [
      `static String solutionEx2(String value) {
    char[] digits = value.toCharArray();
    for (int i = 0; i < digits.length; i++) {
        int bestJ = -1;
        for (int j = i + 1; j < digits.length; j++)
            if (digits[j] > digits[i] &&
                    (bestJ < 0 || digits[j] > digits[bestJ] ||
                    digits[j] == digits[bestJ] && j > bestJ)) bestJ = j;
        if (bestJ >= 0) {
            char t = digits[i]; digits[i] = digits[bestJ]; digits[bestJ] = t;
            break;
        }
    }
    return new String(digits);
}`,
      `static String solutionEx3(String value) {
    char[] digits = value.toCharArray();
    for (int i = 0; i < digits.length; i++) {
        int bestJ = -1;
        for (int j = i + 1; j < digits.length; j++)
            if (digits[j] > digits[i] &&
                    (bestJ < 0 || digits[j] >= digits[bestJ])) bestJ = j;
        if (bestJ >= 0) {
            char t = digits[i]; digits[i] = digits[bestJ]; digits[bestJ] = t;
            break;
        }
    }
    return new String(digits);
}`,
      `static String solutionEx4(String value) {
    char[] original = value.toCharArray();
    char[] best = original.clone();
    for (int i = 0; i < original.length; i++)
        for (int j = i + 1; j < original.length; j++) {
            char[] copy = original.clone();
            char t = copy[i]; copy[i] = copy[j]; copy[j] = t;
            if (new String(copy).compareTo(new String(best)) > 0) best = copy;
        }
    return new String(best);
}`,
    ],
    python: [
      `def solution_ex2(value):
    digits = list(str(value))
    for left in range(len(digits)):
        right = max(range(left + 1, len(digits)),
                    key=lambda index: (digits[index], index), default=left)
        if digits[right] > digits[left]:
            digits[left], digits[right] = digits[right], digits[left]
            break
    return int("".join(digits))`,
      `def solution_ex3(value):
    digits = list(str(value))
    best = digits[:]
    for left in range(len(digits)):
        for right in range(left + 1, len(digits)):
            candidate = digits[:]
            candidate[left], candidate[right] = candidate[right], candidate[left]
            best = max(best, candidate)
    return int("".join(best))`,
      `def solution_ex4(value):
    digits = list(str(value))
    digits = list(str(value))
    for left in range(len(digits)):
        later = [i for i in range(left + 1, len(digits)) if digits[i] > digits[left]]
        if later:
            right = max(later, key=lambda i: digits[i])
            digits[left], digits[right] = digits[right], digits[left]
            break
    return int("".join(digits))`,
    ],
  },
  24: {
    java: [
      `static IntSupplier solutionEx2(Counter counter) {
    return counter::getValue;
}`,
      `static int solutionEx3(Counter counter) {
    ToIntFunction<Counter> getter = Counter::getValue;
    return getter.applyAsInt(counter);
}`,
      `static int solutionEx4(Counter counter) {
    IntSupplier value = counter::getValue;
    return value.getAsInt();
}`,
    ],
    python: [
      `def solution_ex2(counter):
    return lambda: counter.get_value()`,
      `def solution_ex3(counter):
    getter = counter.get_value
    return getter()`,
      `def solution_ex4(counter):
    return getattr(counter, "get_value")()`,
    ],
  },
  25: {
    java: [
      `static boolean solutionEx2(Object left, Object right) {
    return left == right;
}`,
      `static boolean solutionEx3(Object left, Object right) {
    return Objects.equals(left, right);
}`,
      `static boolean solutionEx4(Object left, Object right) {
    return left != null && right != null && left.getClass() == right.getClass()
            && left.equals(right);
}`,
    ],
    python: [
      `def solution_ex2(left, right):
    return left == right`,
      `def solution_ex3(left, right):
    return left is right`,
      `def solution_ex4(left, right):
    return (left is right, left == right)`,
    ],
  },
  26: {
    java: [
      `static boolean solutionEx2(String a, String b) {
    return Arrays.equals(a.chars().sorted().toArray(), b.chars().sorted().toArray());
}`,
      `static boolean solutionEx3(String a, String b) {
    a = a.toLowerCase(Locale.ROOT).replace(" ", "");
    b = b.toLowerCase(Locale.ROOT).replace(" ", "");
    return a.chars().boxed().collect(Collectors.groupingBy(
            c -> c, Collectors.counting())).equals(
            b.chars().boxed().collect(Collectors.groupingBy(
                    c -> c, Collectors.counting())));
}`,
      `static boolean solutionEx4(String a, String b) {
    int[] counts = new int[Character.MAX_VALUE + 1];
    for (char c : a.toCharArray()) counts[Character.toLowerCase(c)]++;
    for (char c : b.toCharArray()) counts[Character.toLowerCase(c)]--;
    return Arrays.stream(counts).allMatch(count -> count == 0);
}`,
    ],
    python: [
      `from collections import Counter
def solution_ex2(a, b):
    return Counter(a.lower().replace(" ", "")) == Counter(b.lower().replace(" ", ""))`,
      `def solution_ex3(a, b):
    return sorted(a.lower()) == sorted(b.lower())`,
      `def solution_ex4(a, b):
    counts = {}
    for char in a.lower():
        counts[char] = counts.get(char, 0) + 1
    for char in b.lower():
        counts[char] = counts.get(char, 0) - 1
    return all(count == 0 for count in counts.values())`,
    ],
  },
  29: {
    java: [
      `static double solutionEx2(double base, double height) {
    return Math.sqrt(base * base + height * height);
}`,
      `static double solutionEx3(double base, double height) {
    double scale = Math.max(Math.abs(base), Math.abs(height));
    if (scale == 0) return 0;
    return scale * Math.sqrt(Math.pow(base / scale, 2) + Math.pow(height / scale, 2));
}`,
      `static double solutionEx4(double base, double height) {
    return Math.pow(Math.pow(base, 2) + Math.pow(height, 2), 0.5);
}`,
    ],
    python: [
      `import math
def solution_ex2(base, height):
    return math.sqrt(base ** 2 + height ** 2)`,
      `def solution_ex3(base, height):
    return (base * base + height * height) ** 0.5`,
      `import math
def solution_ex4(base, height):
    return math.dist((0, 0), (base, height))`,
    ],
  },
  31: {
    java: [
      `static void solutionEx2(ScheduledExecutorService timer) {
    IntStream.rangeClosed(1, 5).forEach(value ->
            timer.schedule(() -> System.out.println(value), value, TimeUnit.SECONDS));
}`,
      `static void solutionEx3(ScheduledExecutorService timer) {
    for (int value = 1; value <= 5; value++) {
        int copy = value;
        CompletableFuture.delayedExecutor(value, TimeUnit.SECONDS)
                .execute(() -> System.out.println(copy));
    }
}`,
      `static void solutionEx4(ScheduledExecutorService timer) {
    for (int value = 1; value <= 5; value++) {
        int copy = value;
        timer.schedule(() -> System.out.println(copy), copy, TimeUnit.SECONDS);
    }
}`,
    ],
    python: [
      `from functools import partial
def solution_ex2():
    for value in range(1, 6):
        threading.Timer(value, partial(print, value)).start()`,
      `def solution_ex3():
    def schedule(value):
        threading.Timer(value, lambda: print(value)).start()
    for value in range(1, 6):
        schedule(value)`,
      `def solution_ex4():
    timers = [threading.Timer(n, print, args=(n,)) for n in range(1, 6)]
    for timer in timers:
        timer.start()`,
    ],
  },
  32: {
    java: [
      `static Map<String, String> solutionEx2() {
    Map<String, String> original = new HashMap<>(Map.of("key", "value"));
    Map<String, String> alias = original;
    alias.put("key", "updated");
    return original;
}`,
      `static String solutionEx3() {
    List<String> first = new ArrayList<>(List.of("a"));
    List<String> alias = first;
    first.add("b");
    return alias.toString();
}`,
      `static boolean solutionEx4() {
    StringBuilder first = new StringBuilder("a");
    StringBuilder alias = first;
    first.append("b");
    return first == alias;
}`,
    ],
    python: [
      `def solution_ex2():
    original = {"key": "value"}
    alias = original
    alias["key"] = "updated"
    return original`,
      `def solution_ex3():
    first = [1]
    alias = first
    first.append(2)
    return alias`,
      `def solution_ex4():
    first = {"key": "value"}
    alias = first
    first["key"] = "updated"
    return alias["key"]`,
    ],
  },
  33: {
    java: [
      `static int solutionEx2(Box box) {
    return Math.addExact(box.foo(), 1);
}`,
      `static int solutionEx3(Map<String, Integer> box) {
    return box.getOrDefault("foo", 0) + 1;
}`,
      `static int solutionEx4(Box box) {
    IntUnaryOperator increment = value -> value + 1;
    return increment.applyAsInt(box.foo());
}`,
    ],
    python: [
      `def solution_ex2(box):
    return box.get("foo", 0) + 1`,
      `def solution_ex3(box):
    return getattr(box, "foo", 0) + 1`,
      `def solution_ex4(box):
    value = box["foo"]
    return value + 1`,
    ],
  },
  34: {
    java: [
      `static void solutionEx2(ScheduledExecutorService timer) {
    IntStream.range(0, 5).forEach(index -> timer.schedule(
            () -> System.out.println(index), 1, TimeUnit.SECONDS));
}`,
      `static void solutionEx3(ScheduledExecutorService timer) {
    for (int i = 0; i < 5; i++) {
        final int captured = i;
        timer.schedule(() -> System.out.println(captured), 1, TimeUnit.SECONDS);
    }
}`,
      `static void solutionEx4(ScheduledExecutorService timer) {
    List<CompletableFuture<Void>> tasks = IntStream.range(0, 5).mapToObj(i ->
            CompletableFuture.runAsync(() -> System.out.println(i),
                    CompletableFuture.delayedExecutor(1, TimeUnit.SECONDS)))
            .toList();
}`,
    ],
    python: [
      `def solution_ex2():
    timers = [threading.Timer(1, lambda current=i: print(current)) for i in range(5)]
    for timer in timers:
        timer.start()`,
      `def solution_ex3():
    for index in range(5):
        threading.Timer(1, print, args=(index,)).start()`,
      `def solution_ex4():
    callbacks = [lambda value=i: print(value) for i in range(5)]
    for callback in callbacks:
        threading.Timer(1, callback).start()`,
    ],
  },
  35: {
    java: [
      `static List<Integer> solutionEx2() {
    AtomicInteger value = new AtomicInteger();
    List<Integer> snapshots = new ArrayList<>();
    for (int i = 0; i < 5; i++) snapshots.add(value.getAndIncrement());
    return snapshots;
}`,
      `static int solutionEx3() {
    int[] shared = {0};
    for (int i = 0; i < 5; i++) shared[0]++;
    return shared[0];
}`,
      `static int solutionEx4() {
    return IntStream.range(0, 5).reduce(0, (total, ignored) -> total + 1);
}`,
    ],
    python: [
      `def solution_ex2():
    value = [0]
    callbacks = [lambda: value[0] for _ in range(5)]
    for _ in range(5):
        value[0] += 1
    return [callback() for callback in callbacks]`,
      `def solution_ex3():
    value = 0
    snapshots = []
    for _ in range(5):
        snapshots.append(value)
        value += 1
    return snapshots`,
      `def solution_ex4():
    state = {"value": 0}
    for _ in range(5):
        state["value"] += 1
    return state["value"]`,
    ],
  },
  36: {
    java: [
      `static void solutionEx2(List<Item> items) {
    for (Item item : items) item.value += 1;
}`,
      `static void solutionEx3(List<Item> items) {
    items.stream().forEach(item -> item.value++);
}`,
      `static List<Integer> solutionEx4(List<Item> items) {
    return items.stream().map(item -> ++item.value).toList();
}`,
    ],
    python: [
      `def solution_ex2(items):
    for item in items:
        item["x"] += 1
    return items`,
      `def solution_ex3(items):
    for item in items:
        item["x"] += 1
    return items`,
      `def solution_ex4(items):
    for index, item in enumerate(items):
        items[index]["x"] = item["x"] + 1
    return items`,
    ],
  },
  37: {
    java: [
      `static Map<String, Object> solutionEx2(Map<String, Object> first, Map<String, Object> second) {
    Map<String, Object> result = new HashMap<>(first);
    result.putAll(second);
    return result;
}`,
      `static Map<String, Object> solutionEx3(Map<String, Object> first, Map<String, Object> second) {
    return Stream.of(first, second).flatMap(map -> map.entrySet().stream())
            .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (a, b) -> b));
}`,
      `static Map<String, Object> solutionEx4(Map<String, Object> first, Map<String, Object> second) {
    Map<String, Object> result = new LinkedHashMap<>();
    first.forEach(result::put);
    second.forEach(result::put);
    return result;
}`,
    ],
    python: [
      `def solution_ex2(first, second):
    result = first.copy()
    result.update(second)
    return result`,
      `def solution_ex3(first, second):
    result = first.copy()
    result.update(second)
    return result`,
      `def solution_ex4(first, second):
    return {**first, **second}`,
    ],
  },
  38: {
    java: [
      `static Map<String, Object> solutionEx2(String name, int age) {
    return Map.of("name", name, "age", age);
}`,
      `static Map<String, Object> solutionEx3(String name, int age) {
    Map<String, Object> user = new LinkedHashMap<>();
    user.put("name", name);
    user.put("age", age);
    return user;
}`,
      `static User solutionEx4(String name, int age) {
    return new User(name, age);
}`,
    ],
    python: [
      `def solution_ex2(name, age):
    return dict(name=name, age=age)`,
      `from dataclasses import make_dataclass
UserData = make_dataclass("UserData", [("name", str), ("age", int)])
def solution_ex3(name, age):
    return UserData(name, age)`,
      `from types import SimpleNamespace
def solution_ex4(name, age):
    return SimpleNamespace(name=name, age=age)`,
    ],
  },
  39: {
    java: [
      `static boolean solutionEx2(Map<String, Object> values, String key) {
    return values.containsKey(key) && values.get(key) == null;
}`,
      `static Optional<Object> solutionEx3(Object value) {
    return Optional.ofNullable(value);
}`,
      `static String solutionEx4(Object value) {
    return Objects.toString(value, "null");
}`,
    ],
    python: [
      `def solution_ex2(data, key):
    return key in data and data[key] is None`,
      `def solution_ex3(data, key):
    return data.get(key, object()) is None`,
      `def solution_ex4(value):
    return "null" if value is None else str(value)`,
    ],
  },
  40: {
    java: [
      `static int solutionEx2(int[] values) {
    return Arrays.stream(values).filter(value -> value > 0).sum();
}`,
      `static int solutionEx3(int[] values) {
    return IntStream.of(values).reduce(0, (sum, value) -> sum + Math.max(value, 0));
}`,
      `static int solutionEx4(int[] values) {
    int sum = 0;
    for (int value : values) if (value > 0) sum += value;
    return sum;
}`,
    ],
    python: [
      `def solution_ex2(values):
    return sum(filter(lambda value: value > 0, values))`,
      `def solution_ex3(values):
    total = 0
    for value in values:
        if value > 0:
            total += value
    return total`,
      `def solution_ex4(values):
    return sum(value if value > 0 else 0 for value in values)`,
    ],
  },
  41: {
    java: [
      `static String solutionEx2(String text) {
    return text.replaceAll("(?i)[aeiou]", "");
}`,
      `static String solutionEx3(String text) {
    return text.chars().filter(c -> "aeiouAEIOU".indexOf(c) < 0)
            .collect(StringBuilder::new, StringBuilder::appendCodePoint, StringBuilder::append)
            .toString();
}`,
      `static String solutionEx4(String text) {
    StringBuilder result = new StringBuilder();
    for (char c : text.toCharArray()) if ("aeiouAEIOU".indexOf(c) < 0) result.append(c);
    return result.toString();
}`,
    ],
    python: [
      `import re
def solution_ex2(text):
    return re.sub(r"[aeiou]", "", text, flags=re.IGNORECASE)`,
      `def solution_ex3(text):
    return text.translate(str.maketrans("", "", "aeiouAEIOU"))`,
      `def solution_ex4(text):
    return "".join(filter(lambda char: char.lower() not in "aeiou", text))`,
    ],
  },
  42: {
    java: [
      `static boolean solutionEx2(String value) {
    int left = 0, right = value.length() - 1;
    while (left < right) if (value.charAt(left++) != value.charAt(right--)) return false;
    return true;
}`,
      `static boolean solutionEx3(String value) {
    return IntStream.range(0, value.length() / 2)
            .allMatch(i -> value.charAt(i) == value.charAt(value.length() - 1 - i));
}`,
      `static boolean solutionEx4(String value) {
    return value.equals(value.codePoints().collect(StringBuilder::new,
            (builder, codePoint) -> builder.insert(0, Character.toChars(codePoint)),
            (left, right) -> left.insert(0, right)).toString());
}`,
    ],
    python: [
      `def solution_ex2(value):
    return value == "".join(reversed(value))`,
      `def solution_ex3(value):
    return all(value[i] == value[-1 - i] for i in range(len(value) // 2))`,
      `from collections import deque
def solution_ex4(value):
    chars = deque(value)
    while len(chars) > 1:
        if chars.popleft() != chars.pop():
            return False
    return True`,
    ],
  },
  43: {
    java: [
      `static boolean solutionEx2(String value) {
    return value.matches("(25[0-5]|2[0-4]\\\\d|1[0-9]{2}|[1-9]?[0-9])(\\\\.(25[0-5]|2[0-4]\\\\d|1[0-9]{2}|[1-9]?[0-9])){3}");
}`,
      `static boolean solutionEx3(String value) {
    try {
        String[] parts = value.split("\\\\.", -1);
        if (parts.length != 4) return false;
        for (String part : parts) {
            int number = Integer.parseInt(part);
            if (number < 0 || number > 255 || !String.valueOf(number).equals(part)) return false;
        }
        return true;
    } catch (NumberFormatException exception) { return false; }
}`,
      `static boolean solutionEx4(String value) {
    return Arrays.stream(value.split("\\\\.", -1)).count() == 4 &&
            Arrays.stream(value.split("\\\\.", -1)).allMatch(part ->
                    part.matches("0|[1-9]\\\\d{0,2}") && Integer.parseInt(part) <= 255);
}`,
    ],
    python: [
      `import ipaddress
def solution_ex2(value):
    try:
        return ipaddress.ip_address(value).version == 4
    except ValueError:
        return False`,
      `import re
def solution_ex3(value):
    return bool(re.fullmatch(r"(25[0-5]|2[0-4]\\d|1?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|1?\\d?\\d)){3}", value))`,
      `def solution_ex4(value):
    parts = value.split(".")
    return len(parts) == 4 and all(
        part.isdigit() and (part == "0" or not part.startswith("0"))
        and 0 <= int(part) <= 255 for part in parts
    )`,
    ],
  },
  44: {
    java: [
      `static int solutionEx2() {
    int value = 1;
    return value > 0 ? 2 : value;
}`,
      `static int solutionEx3() {
    int result = 0;
    for (int value : new int[]{1}) result = value + 1;
    return result;
}`,
      `static int solutionEx4() {
    return Optional.of(1).map(value -> value + 1).orElse(0);
}`,
    ],
    python: [
      `def solution_ex2():
    value = 1
    def inner():
        return value + 1
    return inner()`,
      `def solution_ex3():
    values = [1]
    if values:
        result = values[0] + 1
    return result`,
      `def solution_ex4():
    value = 1
    def inner():
        nonlocal value
        value += 1
        return value
    return inner()`,
    ],
  },
  45: {
    java: [
      `static List<Integer> solutionEx2(int[] values) {
    return Arrays.stream(values).filter(value -> value % 2 == 0).boxed().toList();
}`,
      `static List<Integer> solutionEx3(int[] values) {
    List<Integer> result = new ArrayList<>();
    for (int value : values) if (value % 2 == 0) result.add(value);
    return result;
}`,
      `static List<Integer> solutionEx4(int[] values, int index) {
    if (index == values.length) return new ArrayList<>();
    List<Integer> result = solutionEx4(values, index + 1);
    if (values[index] % 2 == 0) result.add(0, values[index]);
    return result;
}`,
    ],
    python: [
      `def solution_ex2(values):
    return list(filter(lambda value: value % 2 == 0, values))`,
      `def solution_ex3(values):
    result = []
    for value in values:
        if value % 2 == 0:
            result.append(value)
    return result`,
      `def solution_ex4(values):
    if not values:
        return []
    return ([values[0]] if values[0] % 2 == 0 else []) + solution_ex4(values[1:])`,
    ],
  },
  46: {
    java: [
      `static String solutionEx2(String value) {
    char[] chars = value.toCharArray();
    for (int left = 0, right = chars.length - 1; left < right; left++, right--) {
        char temp = chars[left]; chars[left] = chars[right]; chars[right] = temp;
    }
    return new String(chars);
}`,
      `static String solutionEx3(String value) {
    return value.codePoints().collect(StringBuilder::new,
            (builder, cp) -> builder.insert(0, Character.toChars(cp)),
            (left, right) -> left.insert(0, right)).toString();
}`,
      `static String solutionEx4(String value) {
    if (value.isEmpty()) return value;
    return solutionEx4(value.substring(1)) + value.charAt(0);
}`,
    ],
    python: [
      `def solution_ex2(value):
    return "".join(reversed(value))`,
      `def solution_ex3(value):
    result = []
    for char in value:
        result.insert(0, char)
    return "".join(result)`,
      `def solution_ex4(value):
    if not value:
        return value
    return solution_ex4(value[1:]) + value[0]`,
    ],
  },
  47: {
    java: [
      `static List<String> solutionEx2() {
    return IntStream.rangeClosed(1, 50).mapToObj(n ->
            n % 15 == 0 ? "AlphaBeta" : n % 3 == 0 ? "Alpha" :
            n % 5 == 0 ? "Beta" : String.valueOf(n)).toList();
}`,
      `static List<String> solutionEx3() {
    List<String> result = new ArrayList<>();
    for (int n = 1; n <= 50; n++) {
        String value = "";
        if (n % 3 == 0) value += "Alpha";
        if (n % 5 == 0) value += "Beta";
        result.add(value.isEmpty() ? String.valueOf(n) : value);
    }
    return result;
}`,
      `static List<String> solutionEx4() {
    List<String> result = new ArrayList<>();
    for (int n = 1; n <= 50; n++)
        result.add(n % 15 == 0 ? "AlphaBeta" : n % 3 == 0 ? "Alpha" :
                n % 5 == 0 ? "Beta" : Integer.toString(n));
    return result;
}`,
    ],
    python: [
      `def solution_ex2():
    return ["AlphaBeta" if n % 15 == 0 else "Alpha" if n % 3 == 0
            else "Beta" if n % 5 == 0 else str(n) for n in range(1, 51)]`,
      `def solution_ex3():
    result = []
    for number in range(1, 51):
        text = ("Alpha" if number % 3 == 0 else "")
        text += "Beta" if number % 5 == 0 else ""
        result.append(text or str(number))
    return result`,
      `def solution_ex4():
    return list(map(lambda n: "AlphaBeta" if n % 15 == 0 else
                    "Alpha" if n % 3 == 0 else "Beta" if n % 5 == 0 else str(n),
                    range(1, 51)))`,
    ],
  },
  48: {
    java: [
      `static Character solutionEx2(String value) {
    Map<Character, Long> counts = value.chars().mapToObj(c -> (char) c)
            .collect(Collectors.groupingBy(c -> c, LinkedHashMap::new, Collectors.counting()));
    return counts.entrySet().stream().filter(entry -> entry.getValue() == 1)
            .map(Map.Entry::getKey).findFirst().orElse(null);
}`,
      `static Character solutionEx3(String value) {
    for (char c : value.toCharArray())
        if (value.indexOf(c) == value.lastIndexOf(c)) return c;
    return null;
}`,
      `static Character solutionEx4(String value) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char c : value.toCharArray()) counts.merge(c, 1, Integer::sum);
    for (char c : value.toCharArray()) if (counts.get(c) == 1) return c;
    return null;
}`,
    ],
    python: [
      `from collections import Counter
def solution_ex2(value):
    counts = Counter(value)
    return next((char for char in value if counts[char] == 1), None)`,
      `def solution_ex3(value):
    return next((char for char in value
                 if value.count(char) == 1), None)`,
      `def solution_ex4(value):
    counts = {}
    for char in value:
        counts[char] = counts.get(char, 0) + 1
    for char in value:
        if counts[char] == 1:
            return char
    return None`,
    ],
  },
  49: {
    java: [
      `static int solutionEx2(int[] values, int n) {
    int expected = IntStream.rangeClosed(1, n).sum();
    return expected - Arrays.stream(values).sum();
}`,
      `static int solutionEx3(int[] values, int n) {
    int missing = 0;
    for (int value = 1; value <= n; value++) missing ^= value;
    for (int value : values) missing ^= value;
    return missing;
}`,
      `static int solutionEx4(int[] values, int n) {
    boolean[] present = new boolean[n + 1];
    for (int value : values) present[value] = true;
    for (int value = 1; value <= n; value++) if (!present[value]) return value;
    return -1;
}`,
    ],
    python: [
      `def solution_ex2(values, n):
    missing = 0
    for value in range(1, n + 1):
        missing ^= value
    for value in values:
        missing ^= value
    return missing`,
      `def solution_ex3(values, n):
    present = set(values)
    return next((value for value in range(1, n + 1) if value not in present), -1)`,
      `def solution_ex4(values, n):
    return n * (n + 1) // 2 - sum(values)`,
    ],
  },
  50: {
    java: [
      `static int[] solutionEx2(int[] values) {
    return Arrays.stream(values).sorted().toArray();
}`,
      `static int[] solutionEx3(int[] values) {
    int[] result = values.clone();
    for (int i = 0; i < result.length; i++) {
        int smallest = i;
        for (int j = i + 1; j < result.length; j++)
            if (result[j] < result[smallest]) smallest = j;
        int temp = result[i]; result[i] = result[smallest]; result[smallest] = temp;
    }
    return result;
}`,
      `static int[] solutionEx4(int[] values) {
    int[] result = values.clone();
    for (int i = 1; i < result.length; i++) {
        int current = result[i], j = i - 1;
        while (j >= 0 && result[j] > current) result[j + 1] = result[j--];
        result[j + 1] = current;
    }
    return result;
}`,
    ],
    python: [
      `def solution_ex2(values):
    return sorted(values)`,
      `def solution_ex3(values):
    result = list(values)
    for index in range(len(result)):
        smallest = min(range(index, len(result)), key=result.__getitem__)
        result[index], result[smallest] = result[smallest], result[index]
    return result`,
      `def solution_ex4(values):
    result = list(values)
    for index in range(1, len(result)):
        current, position = result[index], index - 1
        while position >= 0 and result[position] > current:
            result[position + 1] = result[position]
            position -= 1
        result[position + 1] = current
    return result`,
    ],
  },
  51: {
    java: [
      `static List<List<Integer>> solutionEx2(int[] values) {
    List<List<Integer>> groups = new ArrayList<>();
    for (int value : values) {
        if (groups.isEmpty() || value != groups.get(groups.size() - 1)
                .get(groups.get(groups.size() - 1).size() - 1) + 1) groups.add(new ArrayList<>());
        groups.get(groups.size() - 1).add(value);
    }
    return groups;
}`,
      `static List<List<Integer>> solutionEx3(int[] values) {
    return Arrays.stream(values).boxed().collect(ArrayList::new,
            (groups, value) -> {
                if (groups.isEmpty() || value != groups.get(groups.size() - 1)
                        .get(groups.get(groups.size() - 1).size() - 1) + 1) groups.add(new ArrayList<>());
                groups.get(groups.size() - 1).add(value);
            }, ArrayList::addAll);
}`,
      `static List<List<Integer>> solutionEx4(int[] values) {
    List<List<Integer>> result = new ArrayList<>();
    for (int value : values) {
        if (result.isEmpty() || result.get(result.size() - 1)
                .get(result.get(result.size() - 1).size() - 1) + 1 != value)
            result.add(new ArrayList<>());
        result.get(result.size() - 1).add(value);
    }
    return result;
}`,
    ],
    python: [
      `from itertools import groupby
def solution_ex2(values):
    groups = []
    for _, group in groupby(enumerate(values), lambda pair: pair[1] - pair[0]):
        groups.append([value for _, value in group])
    return groups`,
      `def solution_ex3(values):
    groups, start = [], 0
    for index in range(1, len(values) + 1):
        if index == len(values) or values[index] != values[index - 1] + 1:
            groups.append(values[start:index])
            start = index
    return groups`,
      `def solution_ex4(values):
    result = []
    for value in values:
        if not result or value != result[-1][-1] + 1:
            result.append([])
        result[-1].append(value)
    return result`,
    ],
  },
  52: {
    java: [
      `static void solutionEx2() throws InterruptedException {
    for (int value = 1; value <= 5; value++) {
        Thread.sleep(1000);
        System.out.println(value);
    }
}`,
      `static void solutionEx3(ScheduledExecutorService timer) {
    scheduleNext(timer, 1);
}
static void scheduleNext(ScheduledExecutorService timer, int value) {
    if (value <= 5) timer.schedule(() -> {
        System.out.println(value);
        scheduleNext(timer, value + 1);
    }, 1, TimeUnit.SECONDS);
}`,
      `static void solutionEx4() {
    IntStream.rangeClosed(1, 5).forEach(value -> {
        try { Thread.sleep(1000); } catch (InterruptedException e) {
            Thread.currentThread().interrupt(); return;
        }
        System.out.println(value);
    });
}`,
    ],
    python: [
      `import time
def solution_ex2():
    for value in range(1, 6):
        time.sleep(1)
        print(value)`,
      `import asyncio
async def solution_ex3():
    for value in range(1, 6):
        await asyncio.sleep(1)
        print(value)`,
      `def solution_ex4():
    for value in range(1, 6):
        threading.Timer(value, print, args=(value,)).start()`,
    ],
  },
  54: {
    java: [
      `static IntSupplier solutionEx2(int initial) {
    int[] current = {initial};
    return () -> current[0]++;
}`,
      `static IntSupplier solutionEx3(int initial) {
    AtomicInteger value = new AtomicInteger(initial);
    return () -> value.getAndUpdate(current -> current + 1);
}`,
      `static Iterator<Integer> solutionEx4(int initial) {
    AtomicInteger value = new AtomicInteger(initial);
    return new Iterator<>() {
        public boolean hasNext() { return true; }
        public Integer next() { return value.getAndIncrement(); }
    };
}`,
    ],
    python: [
      `def solution_ex2(initial):
    current = [initial]
    def next_value():
        value = current[0]
        current[0] += 1
        return value
    return next_value`,
      `def solution_ex3(initial):
    def values():
        value = initial
        while True:
            yield value
            value += 1
    counter = values()
    return lambda: next(counter)`,
      `class CounterIterator:
    def __init__(self, initial):
        self.value = initial
    def __iter__(self):
        return self
    def __next__(self):
        current = self.value
        self.value += 1
        return current
def solution_ex4(initial):
    return CounterIterator(initial).__next__`,
    ],
  },
  55: {
    java: [
      `static class ExpectEx2 {
    private final Object actual;
    ExpectEx2(Object actual) { this.actual = actual; }
    boolean toBe(Object expected) {
        if (!Objects.equals(actual, expected)) throw new AssertionError("Not Equal");
        return true;
    }
    boolean notToBe(Object expected) {
        if (Objects.equals(actual, expected)) throw new AssertionError("Equal");
        return true;
    }
}`,
      `static class ExpectEx3 {
    private final Object actual;
    ExpectEx3(Object actual) { this.actual = actual; }
          boolean toBe(Object expected) {
              if (!Objects.equals(actual, expected)) throw new AssertionError("Not Equal");
              return true;
          }
          boolean notToBe(Object expected) {
              if (Objects.equals(actual, expected)) throw new AssertionError("Equal");
              return true;
          }
}`,
      `static class ExpectEx4 {
    private final Object actual;
    ExpectEx4(Object actual) { this.actual = actual; }
    boolean check(Object expected, boolean negate) {
        boolean equal = Objects.equals(actual, expected);
        if (equal == negate) throw new AssertionError(negate ? "Equal" : "Not Equal");
        return true;
    }
}`,
    ],
    python: [
      `def solution_ex2(value):
    class Expect:
        def to_be(self, expected):
            if value != expected:
                raise AssertionError("Not Equal")
            return True
        def not_to_be(self, expected):
            if value == expected:
                raise AssertionError("Equal")
            return True
    return Expect()`,
      `def solution_ex3(value):
    def to_be(expected):
        if value != expected:
            raise AssertionError("Not Equal")
        return True
    def not_to_be(expected):
        if value == expected:
            raise AssertionError("Equal")
        return True
    return {"to_be": to_be, "not_to_be": not_to_be}`,
      `class ExpectEx4:
    def __init__(self, value):
        self.value = value
    def to_be(self, expected):
        return self._check(expected, should_match=True)
    def not_to_be(self, expected):
        return self._check(expected, should_match=False)
    def _check(self, expected, should_match):
        if (self.value == expected) != should_match:
            raise AssertionError("Not Equal" if should_match else "Equal")
        return True
def solution_ex4(value):
    return ExpectEx4(value)`,
    ],
  },
  56: {
    java: [
      `static class CounterEx2 {
    private final int initial;
    private final AtomicInteger value;
    CounterEx2(int initial) { this.initial = initial; value = new AtomicInteger(initial); }
    int increment() { return value.incrementAndGet(); }
    int decrement() { return value.decrementAndGet(); }
    int reset() { value.set(initial); return initial; }
}`,
      `static class CounterEx3 {
    int initial, value;
    CounterEx3(int initial) { this.initial = this.value = initial; }
    int apply(String action) {
        if (action.equals("increment")) return ++value;
        if (action.equals("decrement")) return --value;
        value = initial; return value;
    }
}`,
      `static class CounterEx4 {
    private int value;
    CounterEx4(int initial) { value = initial; }
    int increment() { value += 1; return value; }
    int decrement() { value -= 1; return value; }
    int reset(int initial) { value = initial; return value; }
}`,
    ],
    python: [
      `def solution_ex2(initial):
    value = [initial]
    return {
        "increment": lambda: (value.__setitem__(0, value[0] + 1) or value[0]),
        "decrement": lambda: (value.__setitem__(0, value[0] - 1) or value[0]),
        "reset": lambda: (value.__setitem__(0, initial) or value[0]),
    }`,
      `def solution_ex3(initial):
    class State:
        def __init__(self):
            self.initial = self.value = initial
        def increment(self):
            self.value += 1
            return self.value
        def decrement(self):
            self.value -= 1
            return self.value
        def reset(self):
            self.value = self.initial
            return self.value
    return State()`,
      `def solution_ex4(initial):
    value = initial
    def apply(action):
        nonlocal value
        value = value + 1 if action == "increment" else value - 1 if action == "decrement" else initial
        return value
    return apply`,
    ],
  },
  57: {
    java: [
      `static <T, R> List<R> solutionEx2(List<T> values, BiFunction<T, Integer, R> function) {
    return IntStream.range(0, values.size()).mapToObj(i -> function.apply(values.get(i), i)).toList();
}`,
      `static <T, R> List<R> solutionEx3(List<T> values, BiFunction<T, Integer, R> function) {
    List<R> result = new ArrayList<>();
    for (int i = 0; i < values.size(); i++) result.add(function.apply(values.get(i), i));
    return result;
}`,
      `static <T, R> List<R> solutionEx4(List<T> values, BiFunction<T, Integer, R> function) {
    return IntStream.range(0, values.size())
            .mapToObj(index -> function.apply(values.get(index), index)).toList();
}`,
    ],
    python: [
      `def solution_ex2(values, function):
    return list(map(lambda pair: function(*pair), enumerate(values)))`,
      `def solution_ex3(values, function):
    result = []
    for index, value in enumerate(values):
        result.append(function(value, index))
    return result`,
      `def solution_ex4(values, function):
    return [function(value, index) for index, value in enumerate(values)]`,
    ],
  },
  58: {
    java: [
      `static CompletableFuture<Integer> solutionEx2(
        CompletableFuture<Integer> first, CompletableFuture<Integer> second) {
    return first.thenCombine(second, Integer::sum);
}`,
      `static CompletableFuture<Integer> solutionEx3(
        CompletableFuture<Integer> first, CompletableFuture<Integer> second) {
    return first.thenCompose(a -> second.thenApply(b -> a + b));
}`,
      `static CompletableFuture<Integer> solutionEx4(
        CompletableFuture<Integer> first, CompletableFuture<Integer> second) {
    return CompletableFuture.allOf(first, second)
            .thenApply(ignored -> first.join() + second.join());
}`,
    ],
    python: [
      `async def solution_ex2(first, second):
    return sum(await asyncio.gather(first, second))`,
      `async def solution_ex3(first, second):
    first_value = await first
    second_value = await second
    return first_value + second_value`,
      `async def solution_ex4(first, second):
    tasks = [asyncio.create_task(first), asyncio.create_task(second)]
    left, right = await asyncio.gather(*tasks)
    return left + right`,
    ],
  },
  59: {
    java: [
      `static CompletableFuture<Void> solutionEx2(long millis) {
    return CompletableFuture.runAsync(() -> {},
            CompletableFuture.delayedExecutor(millis, TimeUnit.MILLISECONDS));
}`,
      `static CompletableFuture<Void> solutionEx3(long millis, ScheduledExecutorService timer) {
    return CompletableFuture.runAsync(() -> {
        try { Thread.sleep(millis); } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    });
}`,
      `static void solutionEx4(long millis) throws InterruptedException {
    TimeUnit.MILLISECONDS.sleep(millis);
}`,
    ],
    python: [
      `async def solution_ex2(millis):
    await asyncio.sleep(millis / 1000)`,
      `import time
def solution_ex3(millis):
    time.sleep(millis / 1000)`,
      `import threading
def solution_ex4(millis):
    threading.Event().wait(millis / 1000)`,
    ],
  },
  60: {
    java: [
      `static ScheduledFuture<?> solutionEx2(
        ScheduledExecutorService timer, Runnable function, long delay) {
    return timer.schedule(function, delay, TimeUnit.MILLISECONDS);
}`,
      `static TimerTask solutionEx3(Timer timer, Runnable function, long delay) {
    TimerTask task = new TimerTask() {
        @Override public void run() { function.run(); }
    };
    timer.schedule(task, delay);
    return task;
}`,
      `static Runnable solutionEx4(Timer timer, Runnable function, long delay) {
    TimerTask task = new TimerTask() {
        @Override public void run() { function.run(); }
    };
    timer.schedule(task, delay);
    return task::cancel;
}`,
    ],
    python: [
      `def solution_ex2(function, args, delay_seconds):
    timer = threading.Timer(delay_seconds, function, args=args)
    timer.start()
    return timer.cancel`,
      `def solution_ex3(function, delay_seconds):
    handle = threading.Timer(delay_seconds, function)
    handle.start()
    return handle.cancel`,
      `def solution_ex4(function, args, delay_seconds):
    timer = threading.Timer(delay_seconds, function, args=args)
    timer.start()
    return timer.cancel`,
    ],
  },
  61: {
    java: [
      `static ScheduledFuture<?> solutionEx2(
        ScheduledExecutorService timer, Runnable function, long interval) {
    return timer.scheduleAtFixedRate(function, 0, interval, TimeUnit.MILLISECONDS);
}`,
      `static ScheduledFuture<?> solutionEx3(
        ScheduledExecutorService timer, Runnable function, long interval) {
    return timer.scheduleWithFixedDelay(function, 0, interval, TimeUnit.MILLISECONDS);
}`,
      `static ScheduledFuture<?> solutionEx4(
        ScheduledExecutorService timer, Runnable function, long interval) {
    return timer.scheduleAtFixedRate(function, interval, interval, TimeUnit.MILLISECONDS);
}`,
    ],
    python: [
      `def solution_ex2(function, interval):
    stop = threading.Event()
    def run():
        while not stop.wait(interval):
            function()
    threading.Thread(target=run, daemon=True).start()
    return stop.set`,
      `async def solution_ex3(function, interval):
    while True:
        function()
        await asyncio.sleep(interval)`,
      `def solution_ex4(function, interval, count):
    for _ in range(count):
        function()
        time.sleep(interval)`,
    ],
  },
  62: {
    java: [
      `static <T> CompletableFuture<T> solutionEx2(
        CompletableFuture<T> task, long timeout, ScheduledExecutorService timer) {
    CompletableFuture<T> result = new CompletableFuture<>();
    ScheduledFuture<?> timeoutTask = timer.schedule(
            () -> result.completeExceptionally(new TimeoutException()),
            timeout, TimeUnit.MILLISECONDS);
    task.whenComplete((value, error) -> {
        timeoutTask.cancel(false);
        if (error == null) result.complete(value);
        else result.completeExceptionally(error);
    });
    return result;
}`,
      `static <T> CompletableFuture<T> solutionEx3(CompletableFuture<T> task, long timeout) {
    return task.orTimeout(timeout, TimeUnit.MILLISECONDS);
}`,
      `static <T> CompletableFuture<T> solutionEx4(
        CompletableFuture<T> task, long timeout, T fallback) {
    return task.completeOnTimeout(fallback, timeout, TimeUnit.MILLISECONDS);
}`,
    ],
    python: [
      `async def solution_ex2(task, timeout_seconds):
    return await asyncio.wait_for(task, timeout_seconds)`,
      `async def solution_ex3(task, timeout_seconds):
    return await asyncio.wait_for(task, timeout_seconds)`,
      `async def solution_ex4(task, timeout_seconds):
    done, pending = await asyncio.wait({asyncio.create_task(task)},
                                       timeout=timeout_seconds)
    for item in pending:
        item.cancel()
    if not done:
        raise TimeoutError()
    return next(iter(done)).result()`,
    ],
  },
  63: {
    java: [
      `static Runnable solutionEx2(Runnable function) {
    AtomicBoolean called = new AtomicBoolean();
    return () -> { if (!called.getAndSet(true)) function.run(); };
}`,
      `static synchronized Runnable solutionEx3(Runnable function) {
    return new Runnable() {
        private boolean called;
        public synchronized void run() {
            if (!called) { called = true; function.run(); }
        }
    };
}`,
      `static Runnable solutionEx4(Runnable function) {
    AtomicReference<Runnable> reference = new AtomicReference<>(function);
    return () -> {
        Runnable first = reference.getAndSet(() -> {});
        first.run();
    };
}`,
    ],
    python: [
      `def solution_ex2(function):
    called = [False]
    def wrapper(*args, **kwargs):
        if called[0]:
            return None
        called[0] = True
        return function(*args, **kwargs)
    return wrapper`,
      `def solution_ex3(function):
    class Once:
        called = False
        def __call__(self, *args, **kwargs):
            if self.called:
                return None
            self.called = True
            return function(*args, **kwargs)
    return Once()`,
      `def solution_ex4(function):
    called = False
    def wrapper(*args, **kwargs):
        nonlocal called
        if called:
            return None
        called = True
        return function(*args, **kwargs)
    return wrapper`,
    ],
  },
  64: {
    java: [
      `static <T> Function<T, T> solutionEx2(List<Function<T, T>> functions) {
    return functions.stream().reduce(Function.identity(),
            (combined, function) -> combined.compose(function));
}`,
      `static <T> Function<T, T> solutionEx3(List<Function<T, T>> functions) {
    Function<T, T> result = Function.identity();
    for (int i = functions.size() - 1; i >= 0; i--) result = result.andThen(functions.get(i));
    return result;
}`,
      `static <T> Function<T, T> solutionEx4(List<Function<T, T>> functions) {
    return value -> {
        T current = value;
        for (int i = functions.size() - 1; i >= 0; i--) current = functions.get(i).apply(current);
        return current;
    };
}`,
    ],
    python: [
      `from functools import reduce
def solution_ex2(functions):
    return reduce(lambda composed, function:
                  lambda value: composed(function(value)), functions,
                  lambda value: value)`,
      `def solution_ex3(functions):
    def composed(value):
        for function in reversed(functions):
            value = function(value)
        return value
    return composed`,
      `def solution_ex4(functions):
    return lambda value: __import__("functools").reduce(
        lambda current, function: function(current), reversed(functions), value)`,
    ],
  },
  65: {
    java: [
      `static <R> Function<List<Object>, R> solutionEx2(Function<List<Object>, R> function) {
    Map<List<Object>, R> cache = new ConcurrentHashMap<>();
    return args -> cache.computeIfAbsent(List.copyOf(args), function);
}`,
      `static <R> Function<List<Object>, R> solutionEx3(Function<List<Object>, R> function) {
    Map<List<Object>, R> cache = new HashMap<>();
    return args -> {
        List<Object> key = List.copyOf(args);
        if (!cache.containsKey(key)) cache.put(key, function.apply(args));
        return cache.get(key);
    };
}`,
      `static <R> Function<List<Object>, R> solutionEx4(Function<List<Object>, R> function) {
    Map<String, R> cache = new HashMap<>();
    return args -> cache.computeIfAbsent(args.toString(), ignored -> function.apply(args));
}`,
    ],
    python: [
      `from functools import lru_cache
def solution_ex2(function):
    return lru_cache(maxsize=None)(function)`,
      `def solution_ex3(function):
    cache = {}
    def wrapped(*args):
        key = tuple(args)
        if key not in cache:
            cache[key] = function(*args)
        return cache[key]
    return wrapped`,
      `def solution_ex4(function):
    cache = {}
    def wrapped(*args, **kwargs):
        key = (args, tuple(sorted(kwargs.items())))
        if key not in cache:
            cache[key] = function(*args, **kwargs)
        return cache[key]
    return wrapped`,
    ],
  },
  66: {
    java: [
      `static long solutionEx2Sum(int a, int b, Map<List<Integer>, Long> cache) {
    return cache.computeIfAbsent(List.of(a, b), key -> (long) key.get(0) + key.get(1));
}
static long solutionEx2Factorial(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (cache.containsKey(n)) return cache.get(n);
    long result = n * solutionEx2Factorial(n - 1, cache);
    cache.put(n, result);
    return result;
}
static long solutionEx2Fib(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (cache.containsKey(n)) return cache.get(n);
    long result = solutionEx2Fib(n - 1, cache) + solutionEx2Fib(n - 2, cache);
    cache.put(n, result);
    return result;
}`,
      `static long solutionEx3Sum(int a, int b, Map<List<Integer>, Long> cache) {
    return cache.computeIfAbsent(List.of(a, b), key -> (long) a + b);
}
static long solutionEx3Factorial(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (!cache.containsKey(n))
        cache.put(n, n * solutionEx3Factorial(n - 1, cache));
    return cache.get(n);
}
static long solutionEx3Fib(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (!cache.containsKey(n))
        cache.put(n, solutionEx3Fib(n - 1, cache) + solutionEx3Fib(n - 2, cache));
    return cache.get(n);
}`,
      `static long solutionEx4Sum(int a, int b, Map<List<Integer>, Long> cache) {
    return cache.computeIfAbsent(List.of(a, b), key -> (long) a + b);
}
static long solutionEx4Factorial(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (cache.containsKey(n)) return cache.get(n);
    long result = n * solutionEx4Factorial(n - 1, cache);
    cache.put(n, result);
    return result;
}
static long solutionEx4Fib(int n, Map<Integer, Long> cache) {
    if (n <= 1) return 1;
    if (cache.containsKey(n)) return cache.get(n);
    long result = solutionEx4Fib(n - 1, cache) + solutionEx4Fib(n - 2, cache);
    cache.put(n, result);
    return result;
}`,
    ],
    python: [
      `from functools import lru_cache
@lru_cache(None)
def solution_ex2_sum(a, b):
    return a + b
@lru_cache(None)
def solution_ex2_factorial(n):
    return 1 if n <= 1 else n * solution_ex2_factorial(n - 1)
@lru_cache(None)
def solution_ex2_fib(n):
    return 1 if n <= 1 else solution_ex2_fib(n - 1) + solution_ex2_fib(n - 2)`,
      `def solution_ex3_sum(a, b, cache=None):
    cache = {} if cache is None else cache
    return cache.setdefault((a, b), a + b)
def solution_ex3_factorial(n, cache=None):
    cache = {} if cache is None else cache
    if n not in cache:
        cache[n] = 1 if n <= 1 else n * solution_ex3_factorial(n - 1, cache)
    return cache[n]
def solution_ex3_fib(n, cache=None):
    cache = {} if cache is None else cache
    if n not in cache:
        cache[n] = 1 if n <= 1 else solution_ex3_fib(n - 1, cache) + solution_ex3_fib(n - 2, cache)
    return cache[n]`,
      `def solution_ex4_sum(a, b, cache=None):
    cache = {} if cache is None else cache
    return cache.setdefault((a, b), a + b)
def solution_ex4_factorial(n, cache=None):
    cache = {} if cache is None else cache
    if n not in cache:
        cache[n] = 1 if n <= 1 else n * solution_ex4_factorial(n - 1, cache)
    return cache[n]
def solution_ex4_fib(n, cache=None):
    cache = {} if cache is None else cache
    if n <= 1:
        return 1
    if n not in cache:
        cache[n] = solution_ex4_fib(n - 1, cache) + solution_ex4_fib(n - 2, cache)
    return cache[n]`,
    ],
  },
};

const javaInlineMainIndexes = new Set([16, 17, 25, 31, 32, 34, 35, 37, 39]);
const javaImports = `import java.util.*;
import java.util.regex.*;
import java.security.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;`;

const indent = (value, spaces = 4) =>
  value
    .split("\n")
    .map((line) => `${" ".repeat(spaces)}${line}`)
    .join("\n");

const makeOutputComment = (output, marker) =>
  `${marker} Expected output:\n${output
    .split("\n")
    .map((line) => `${marker} ${line}`)
    .join("\n")}`;

const makeJavaProgram = (sourceCode, sourceIndex, alternatives) => {
  const snippet = sourceCode.trim();
  const example = javaExamples[sourceIndex] ?? "";
  const output = exampleOutputs[sourceIndex]?.java ?? "See the sample output in main().";
  const outputComment = makeOutputComment(output, "//");
  const inlineMain = javaInlineMainIndexes.has(sourceIndex);
  const alternativeMethods = alternatives.java
    .map((method, index) =>
      `    // ------------- Ex : ${index + 2} -------------\n${indent(outputComment)}\n${indent(method)}`,
    )
    .join("\n\n");
  const classBody = [
    inlineMain
      ? ""
      : `    // ------------- Ex : 1 -------------\n${indent(outputComment)}\n${indent(snippet)}`,
    alternativeMethods,
  ]
    .filter(Boolean)
    .join("\n\n");
  const mainBody = [
    inlineMain
      ? `// ------------- Ex : 1 -------------\n${outputComment}\n${snippet}`
      : "",
    example,
  ]
    .filter(Boolean)
    .map((part) => indent(part))
    .join("\n");

  return `${javaImports}

class Main {
${classBody}
    public static void main(String[] args) throws Exception {
${mainBody}
    }
}`;
};

const makePythonProgram = (sourceCode, sourceIndex, alternatives) => {
  const example = pythonExamples[sourceIndex] ?? "pass";
  const output = exampleOutputs[sourceIndex]?.python ?? "See the sample output below.";
  const outputComment = makeOutputComment(output, "#");
  const extraSolutions = alternatives.python
    .map((solution, index) =>
      `# ------------- Ex : ${index + 2} -------------\n${outputComment}\n${solution}`,
    )
    .join("\n\n");
  return `# ------------- Ex : 1 -------------
${outputComment}
${sourceCode.trim()}

${extraSolutions}

if __name__ == "__main__":
${indent(example, 4)}`;
};

const seenChallenges = new Set();
const challengePractice = jScodeChallengeData.jScodeChallengeNote.flatMap(
  (challenge, sourceIndex) => {
    const title = cleanMarkup(challenge.title ?? "");
    if (!title || title.toLowerCase() === "links" || title.toLowerCase() === "topic") {
      return [];
    }

    const notes = (challenge.note ?? []).filter(
      (note) => note.text1?.trim() || note.code1?.trim(),
    );
    if (!notes.length) return [];

    const signature = JSON.stringify(
      notes.map((note) => [note.text1?.trim() ?? "", note.code1?.trim() ?? ""]),
    );
    if (seenChallenges.has(signature)) return [];
    seenChallenges.add(signature);

    const solution = challengeSolutions[sourceIndex];
    if (!solution) {
      throw new Error(`Missing Polyglot implementations for challenge at index ${sourceIndex}`);
    }
    const alternatives = alternateSolutions[sourceIndex];
    if (
      !alternatives ||
      alternatives.java.length !== 3 ||
      alternatives.python.length !== 3
    ) {
      throw new Error(`Missing Ex2-Ex4 implementations for challenge at index ${sourceIndex}`);
    }

    const javascriptCode = notes
      .map((note) => note.code1?.trim())
      .filter(Boolean)
      .join("\n\n");
    const resolvedJavascriptCode = javascriptCode || solution.javascriptCode;
    if (!resolvedJavascriptCode) {
      throw new Error(`Missing JavaScript solution for challenge at index ${sourceIndex}`);
    }
    const javascriptOutput =
      exampleOutputs[sourceIndex]?.javascript ?? exampleOutputs[sourceIndex]?.java;
    const javascriptCodeWithOutput = javascriptOutput
      ? `${resolvedJavascriptCode}\n\n${makeOutputComment(javascriptOutput, "//")}`
      : resolvedJavascriptCode;
    const text1 = notes
      .map((note) => note.text1?.trim())
      .filter(Boolean)
      .join("\n\n");

    return [{
      sourceIndex,
      question: title,
      text1,
      difficulty: solution.difficulty,
      javascript: {
        approach: "Use the supplied JavaScript challenge solution.",
        code: javascriptCodeWithOutput,
      },
      java: {
        ...solution.java,
        code: makeJavaProgram(solution.java.code, sourceIndex, alternatives),
      },
      python: {
        ...solution.python,
        code: makePythonProgram(solution.python.code, sourceIndex, alternatives),
      },
    }];
  },
);

export const polyglotInterviewPractice = challengePractice;

export default polyglotInterviewPractice;
