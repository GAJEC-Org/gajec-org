import { c, define } from "./helpers";

export default {
  id: "recursion",
  theme: "Searching & Recursion",
  blurb: "Cut the search space in half, then let recursion do the heavy lifting.",
  problems: [
    define({
      id: "rec-1",
      title: "Trailing Zeroes in a Factorial",
      difficulty: "Easy",
      topics: ["Math", "Loops"],
      description:
        "Given n, count the zeroes at the end of n! (n factorial). For example 5! = 120 has one trailing zero. n can be far too large to compute the factorial itself, so think about where a trailing zero comes from.",
      input: "A single integer n.",
      output: "Print the number of trailing zeroes in n!.",
      constraints: ["0 ≤ n ≤ 1,000,000,000", "Do not calculate the factorial"],
      examples: [
        { input: "5", output: "1", note: "5! = 120" },
        { input: "25", output: "6" },
        { input: "100", output: "24" },
      ],
      hints: [
        "Each trailing zero comes from a factor of 10 = 2 × 5, and there are always more 2s than 5s.",
        "Count the factors of 5: n/5 + n/25 + n/125 + …",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(int n) {
`,
          stub: c`
        // TODO: count how many factors of 5 appear in 1..n
        return 0;
`,
          body: c`
        int zeros = 0;
        while (n > 0) {
            n /= 5;
            zeros += n;
        }
        return zeros;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(solve(n));
    }
}
`,
        },
        python: {
          head: c`
def solve(n):
`,
          stub: c`
    # TODO: count how many factors of 5 appear in 1..n
    return 0
`,
          body: c`
    zeros = 0
    while n > 0:
        n //= 5
        zeros += n
    return zeros
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    print(solve(n))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

int solve(int n) {
`,
          stub: c`
    // TODO: count how many factors of 5 appear in 1..n
    return 0;
`,
          body: c`
    int zeros = 0;
    while (n > 0) {
        n /= 5;
        zeros += n;
    }
    return zeros;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    cout << solve(n) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "rec-2",
      title: "First Occurrence (Binary Search)",
      difficulty: "Medium",
      topics: ["Binary Search", "Arrays"],
      description:
        "You are given a sorted array (smallest to largest) that may contain duplicates. Find the index of the first occurrence of a target value, or -1 if the target is not in the array. A linear scan is too slow: use binary search.",
      input: "The first line has n. The second line has n sorted integers. The third line has the target.",
      output: "Print the 0-based index of the first occurrence of the target, or -1.",
      constraints: ["1 ≤ n ≤ 1,000,000", "-1,000,000,000 ≤ a[i], target ≤ 1,000,000,000", "Aim for O(log n) time"],
      examples: [
        { input: "6\n1 2 2 2 5 9\n2", output: "1" },
        { input: "4\n1 3 5 7\n4", output: "-1" },
      ],
      hints: [
        "Keep a range [lo, hi] and check the middle element each round.",
        "When you find the target, remember the index but keep searching on the left half in case there is an earlier match.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(int[] a, int target) {
`,
          stub: c`
        // TODO: binary search, but keep going left after a match
        return -1;
`,
          body: c`
        int lo = 0, hi = a.length - 1, answer = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) {
                answer = mid;
                hi = mid - 1;
            } else if (a[mid] < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return answer;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int target = sc.nextInt();
        System.out.println(solve(a, target));
    }
}
`,
        },
        python: {
          head: c`
def solve(a, target):
`,
          stub: c`
    # TODO: binary search, but keep going left after a match
    return -1
`,
          body: c`
    lo, hi, answer = 0, len(a) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            answer = mid
            hi = mid - 1
        elif a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return answer
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    a = list(map(int, input().split()))
    target = int(input())
    print(solve(a, target))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

int solve(const vector<int>& a, int target) {
`,
          stub: c`
    // TODO: binary search, but keep going left after a match
    return -1;
`,
          body: c`
    int lo = 0, hi = (int)a.size() - 1, answer = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) {
            answer = mid;
            hi = mid - 1;
        } else if (a[mid] < target) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return answer;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int target;
    cin >> target;
    cout << solve(a, target) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "rec-3",
      title: "Generate Parentheses",
      difficulty: "Medium",
      topics: ["Recursion", "Backtracking"],
      description:
        "Given n pairs of parentheses, generate every well-formed combination. For example, with n = 2 the valid strings are \"(())\" and \"()()\". Print them in dictionary order (where '(' comes before ')').",
      input: "A single integer n.",
      output: "Print each combination on its own line, in dictionary order.",
      constraints: ["1 ≤ n ≤ 8"],
      examples: [
        { input: "1", output: "()" },
        { input: "3", output: "((()))\n(()())\n(())()\n()(())\n()()()" },
      ],
      hints: [
        "Build the string one character at a time. Track how many '(' and ')' you have used.",
        "You may add '(' while open < n, and you may add ')' only while close < open. Try '(' first and the output comes out in order.",
      ],
      code: {
        java: {
          starter: c`
import java.util.*;

public class Main {
    // Hint: track how many '(' and ')' are already in 'cur'
    static void build(List<String> out, StringBuilder cur, int open, int close, int n) {
        // TODO: add cur to out when it is complete, otherwise try '(' and then ')'
    }

    static List<String> solve(int n) {
        List<String> out = new ArrayList<>();
        build(out, new StringBuilder(), 0, 0, n);
        return out;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (String s : solve(n)) System.out.println(s);
    }
}
`,
          solution: c`
import java.util.*;

public class Main {
    static void build(List<String> out, StringBuilder cur, int open, int close, int n) {
        if (cur.length() == 2 * n) {
            out.add(cur.toString());
            return;
        }
        if (open < n) {
            cur.append('(');
            build(out, cur, open + 1, close, n);
            cur.deleteCharAt(cur.length() - 1);
        }
        if (close < open) {
            cur.append(')');
            build(out, cur, open, close + 1, n);
            cur.deleteCharAt(cur.length() - 1);
        }
    }

    static List<String> solve(int n) {
        List<String> out = new ArrayList<>();
        build(out, new StringBuilder(), 0, 0, n);
        return out;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (String s : solve(n)) System.out.println(s);
    }
}
`,
        },
        python: {
          starter: c`
# Hint: track how many "(" and ")" are already in cur
def build(out, cur, open_count, close_count, n):
    # TODO: add cur to out when it is complete, otherwise try "(" and then ")"
    pass


def solve(n):
    out = []
    build(out, [], 0, 0, n)
    return out


if __name__ == "__main__":
    n = int(input())
    print("\n".join(solve(n)))
`,
          solution: c`
def build(out, cur, open_count, close_count, n):
    if len(cur) == 2 * n:
        out.append("".join(cur))
        return
    if open_count < n:
        cur.append("(")
        build(out, cur, open_count + 1, close_count, n)
        cur.pop()
    if close_count < open_count:
        cur.append(")")
        build(out, cur, open_count, close_count + 1, n)
        cur.pop()


def solve(n):
    out = []
    build(out, [], 0, 0, n)
    return out


if __name__ == "__main__":
    n = int(input())
    print("\n".join(solve(n)))
`,
        },
        cpp: {
          starter: c`
#include <bits/stdc++.h>
using namespace std;

// Hint: track how many '(' and ')' are already in cur
void build(vector<string>& out, string& cur, int open, int close, int n) {
    // TODO: add cur to out when it is complete, otherwise try '(' and then ')'
}

vector<string> solve(int n) {
    vector<string> out;
    string cur;
    build(out, cur, 0, 0, n);
    return out;
}

int main() {
    int n;
    cin >> n;
    for (const string& s : solve(n)) cout << s << "\n";
    return 0;
}
`,
          solution: c`
#include <bits/stdc++.h>
using namespace std;

void build(vector<string>& out, string& cur, int open, int close, int n) {
    if ((int)cur.size() == 2 * n) {
        out.push_back(cur);
        return;
    }
    if (open < n) {
        cur.push_back('(');
        build(out, cur, open + 1, close, n);
        cur.pop_back();
    }
    if (close < open) {
        cur.push_back(')');
        build(out, cur, open, close + 1, n);
        cur.pop_back();
    }
}

vector<string> solve(int n) {
    vector<string> out;
    string cur;
    build(out, cur, 0, 0, n);
    return out;
}

int main() {
    int n;
    cin >> n;
    for (const string& s : solve(n)) cout << s << "\n";
    return 0;
}
`,
        },
      },
    }),
  ],
};
