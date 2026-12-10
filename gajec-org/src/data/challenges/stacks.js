import { c, define } from "./helpers";

export default {
  id: "stacks",
  theme: "Stacks & Logic",
  blurb: "Stacks, lookup tables and careful rule-following: logic puzzles in disguise.",
  problems: [
    define({
      id: "stk-1",
      title: "Balanced Brackets",
      difficulty: "Easy",
      topics: ["Stack", "Strings"],
      description:
        "A string made only of the characters ( ) [ ] { } is balanced when every opening bracket is closed by the same type of bracket, and brackets are closed in the correct order. Decide whether the string is balanced.",
      input: "One line containing the bracket string.",
      output: "Print true if the string is balanced, otherwise print false.",
      constraints: ["1 ≤ length ≤ 100,000", "Aim for O(n) time"],
      examples: [
        { input: "()[]{}", output: "true" },
        { input: "(]", output: "false" },
        { input: "([{}])", output: "true" },
        { input: "((", output: "false", note: "Two brackets are never closed." },
      ],
      hints: [
        "Push every opening bracket onto a stack.",
        "When you see a closing bracket, the top of the stack must be its matching opener. At the end the stack must be empty.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static boolean solve(String s) {
`,
          stub: c`
        // TODO: push openers on a stack; each closer must match the top of the stack
        return false;
`,
          body: c`
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);
            } else {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        System.out.println(solve(s) ? "true" : "false");
    }
}
`,
        },
        python: {
          head: c`
def solve(s):
`,
          stub: c`
    # TODO: push openers on a stack; each closer must match the top of the stack
    return False
`,
          body: c`
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        else:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack
`,
          tail: c`


if __name__ == "__main__":
    s = input().strip()
    print("true" if solve(s) else "false")
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

bool solve(const string& s) {
`,
          stub: c`
    // TODO: push openers on a stack; each closer must match the top of the stack
    return false;
`,
          body: c`
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push(ch);
        } else {
            if (st.empty()) return false;
            char open = st.top();
            st.pop();
            if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) {
                return false;
            }
        }
    }
    return st.empty();
`,
          tail: c`
}

int main() {
    string s;
    getline(cin, s);
    while (!s.empty() && isspace((unsigned char)s.back())) s.pop_back();
    cout << (solve(s) ? "true" : "false") << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "stk-2",
      title: "Roman to Integer",
      difficulty: "Easy",
      topics: ["Strings", "Lookup Table"],
      description:
        "Convert a Roman numeral to an integer. The symbols are I = 1, V = 5, X = 10, L = 50, C = 100, D = 500 and M = 1000. Symbols are normally written from largest to smallest and added together, but when a smaller symbol comes right before a larger one it is subtracted instead (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900).",
      input: "One line containing a valid Roman numeral.",
      output: "Print its integer value.",
      constraints: ["The numeral is valid and represents a number from 1 to 3999"],
      examples: [
        { input: "III", output: "3" },
        { input: "LVIII", output: "58", note: "L = 50, V = 5, III = 3." },
        { input: "MCMXCIV", output: "1994", note: "M = 1000, CM = 900, XC = 90, IV = 4." },
      ],
      hints: [
        "Store the value of each symbol in a map.",
        "Walk left to right. If the current symbol is smaller than the next one, subtract it, otherwise add it.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(String s) {
`,
          stub: c`
        // TODO: map each symbol to a value; subtract it when the next symbol is larger
        return 0;
`,
          body: c`
        Map<Character, Integer> value = Map.of(
            'I', 1, 'V', 5, 'X', 10, 'L', 50, 'C', 100, 'D', 500, 'M', 1000);
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int cur = value.get(s.charAt(i));
            if (i + 1 < s.length() && cur < value.get(s.charAt(i + 1))) {
                total -= cur;
            } else {
                total += cur;
            }
        }
        return total;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        System.out.println(solve(s));
    }
}
`,
        },
        python: {
          head: c`
def solve(s):
`,
          stub: c`
    # TODO: map each symbol to a value; subtract it when the next symbol is larger
    return 0
`,
          body: c`
    value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, ch in enumerate(s):
        cur = value[ch]
        if i + 1 < len(s) and cur < value[s[i + 1]]:
            total -= cur
        else:
            total += cur
    return total
`,
          tail: c`


if __name__ == "__main__":
    s = input().strip()
    print(solve(s))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

int solve(const string& s) {
`,
          stub: c`
    // TODO: map each symbol to a value; subtract it when the next symbol is larger
    return 0;
`,
          body: c`
    unordered_map<char, int> value = {
        {'I', 1}, {'V', 5}, {'X', 10}, {'L', 50}, {'C', 100}, {'D', 500}, {'M', 1000}};
    int total = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        int cur = value[s[i]];
        if (i + 1 < (int)s.size() && cur < value[s[i + 1]]) {
            total -= cur;
        } else {
            total += cur;
        }
    }
    return total;
`,
          tail: c`
}

int main() {
    string s;
    cin >> s;
    cout << solve(s) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "stk-3",
      title: "Daily Temperatures",
      difficulty: "Medium",
      topics: ["Stack", "Monotonic Stack"],
      description:
        "Given the temperature for each day, print for every day how many days you have to wait until a warmer temperature. If there is no warmer day in the future, print 0 for that day. A double loop is easy to write, but try to finish in O(n).",
      input: "The first line has n. The second line has n space-separated integers (the temperatures).",
      output: "Print n integers separated by spaces: the number of days to wait for each day.",
      constraints: ["1 ≤ n ≤ 100,000", "30 ≤ temperature ≤ 100"],
      examples: [
        { input: "8\n73 74 75 71 69 72 76 73", output: "1 1 4 2 1 1 0 0" },
        { input: "4\n30 40 50 60", output: "1 1 1 0" },
      ],
      hints: [
        "Keep a stack of day indices that are still waiting for a warmer day.",
        "For each new day, pop every waiting day with a lower temperature. Each popped day's answer is (today - that day).",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int[] solve(int[] t) {
`,
          stub: c`
        // TODO: use a stack of indices that are waiting for a warmer day
        return new int[t.length];
`,
          body: c`
        int n = t.length;
        int[] answer = new int[n];
        Deque<Integer> stack = new ArrayDeque<>(); // days still waiting for a warmer day
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && t[stack.peek()] < t[i]) {
                int j = stack.pop();
                answer[j] = i - j;
            }
            stack.push(i);
        }
        return answer;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = sc.nextInt();
        int[] r = solve(t);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < r.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(r[i]);
        }
        System.out.println(sb);
    }
}
`,
        },
        python: {
          head: c`
def solve(t):
`,
          stub: c`
    # TODO: use a stack of indices that are waiting for a warmer day
    return [0] * len(t)
`,
          body: c`
    n = len(t)
    answer = [0] * n
    stack = []  # days still waiting for a warmer day
    for i in range(n):
        while stack and t[stack[-1]] < t[i]:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    t = list(map(int, input().split()))
    print(*solve(t))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

vector<int> solve(const vector<int>& t) {
`,
          stub: c`
    // TODO: use a stack of indices that are waiting for a warmer day
    return vector<int>(t.size(), 0);
`,
          body: c`
    int n = t.size();
    vector<int> answer(n, 0);
    vector<int> st;  // days still waiting for a warmer day
    for (int i = 0; i < n; i++) {
        while (!st.empty() && t[st.back()] < t[i]) {
            int j = st.back();
            st.pop_back();
            answer[j] = i - j;
        }
        st.push_back(i);
    }
    return answer;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    vector<int> r = solve(t);
    for (int i = 0; i < (int)r.size(); i++) {
        if (i > 0) cout << ' ';
        cout << r[i];
    }
    cout << endl;
    return 0;
}
`,
        },
      },
    }),
  ],
};
