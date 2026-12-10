import { c, define } from "./helpers";

export default {
  day: "Saturday",
  theme: "Matrices & 2D Grids",
  blurb: "Rows, columns and boundaries: get comfortable moving around a grid.",
  problems: [
    define({
      id: "sat-1",
      title: "Diagonal Sum",
      difficulty: "Easy",
      topics: ["2D Arrays", "Loops"],
      description:
        "Given a square matrix, add up the numbers on both diagonals: the main one (top-left to bottom-right) and the anti-diagonal (top-right to bottom-left). If a number sits on both diagonals (the centre of an odd-sized matrix), count it only once.",
      input: "The first line has n. The next n lines each have n space-separated integers.",
      output: "Print the sum of both diagonals.",
      constraints: ["1 ≤ n ≤ 500", "-1,000 ≤ value ≤ 1,000"],
      examples: [
        { input: "3\n1 2 3\n4 5 6\n7 8 9", output: "25", note: "1 + 5 + 9 + 3 + 7 = 25. The centre 5 is counted once." },
        { input: "2\n1 2\n3 4", output: "10" },
      ],
      hints: [
        "In row i, the main diagonal is at column i and the anti-diagonal is at column n - 1 - i.",
        "If i == n - 1 - i you are on the centre cell, so add it only once.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static long solve(int[][] m) {
`,
          stub: c`
        // TODO: add m[i][i] and m[i][n - 1 - i] for every row (watch the centre cell)
        return 0;
`,
          body: c`
        int n = m.length;
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += m[i][i];
            if (i != n - 1 - i) sum += m[i][n - 1 - i];
        }
        return sum;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) m[i][j] = sc.nextInt();
        System.out.println(solve(m));
    }
}
`,
        },
        python: {
          head: c`
def solve(m):
`,
          stub: c`
    # TODO: add m[i][i] and m[i][n - 1 - i] for every row (watch the centre cell)
    return 0
`,
          body: c`
    n = len(m)
    total = 0
    for i in range(n):
        total += m[i][i]
        if i != n - 1 - i:
            total += m[i][n - 1 - i]
    return total
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    m = [list(map(int, input().split())) for _ in range(n)]
    print(solve(m))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

long long solve(const vector<vector<int>>& m) {
`,
          stub: c`
    // TODO: add m[i][i] and m[i][n - 1 - i] for every row (watch the centre cell)
    return 0;
`,
          body: c`
    int n = m.size();
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += m[i][i];
        if (i != n - 1 - i) sum += m[i][n - 1 - i];
    }
    return sum;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> m(n, vector<int>(n));
    for (auto& row : m)
        for (int& x : row) cin >> x;
    cout << solve(m) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "sat-2",
      title: "Spiral Order",
      difficulty: "Medium",
      topics: ["2D Arrays", "Simulation"],
      description:
        "Read the numbers of a matrix in spiral order: start at the top-left, go right across the top row, down the last column, left along the bottom row, up the first column, and then keep spiralling inwards until every number has been visited once.",
      input: "The first line has r and c (rows and columns). The next r lines each have c space-separated integers.",
      output: "Print all r × c numbers in spiral order on one line, separated by spaces.",
      constraints: ["1 ≤ r, c ≤ 200", "-1,000 ≤ value ≤ 1,000"],
      examples: [
        { input: "3 3\n1 2 3\n4 5 6\n7 8 9", output: "1 2 3 6 9 8 7 4 5" },
        { input: "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", output: "1 2 3 4 8 12 11 10 9 5 6 7" },
      ],
      hints: [
        "Keep four boundaries: top, bottom, left and right. Walk one side, then shrink that boundary.",
        "After walking the top row and the right column, check that rows/columns remain before walking back along the bottom row and the left column. Otherwise you will visit cells twice.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static List<Integer> solve(int[][] m) {
`,
          stub: c`
        // TODO: walk the top row, right column, bottom row and left column, shrinking the boundaries
        return new ArrayList<>();
`,
          body: c`
        List<Integer> out = new ArrayList<>();
        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) out.add(m[top][j]);
            top++;
            for (int i = top; i <= bottom; i++) out.add(m[i][right]);
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) out.add(m[bottom][j]);
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) out.add(m[i][left]);
                left++;
            }
        }
        return out;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int cols = sc.nextInt();
        int[][] m = new int[r][cols];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < cols; j++) m[i][j] = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : solve(m)) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(x);
        }
        System.out.println(sb);
    }
}
`,
        },
        python: {
          head: c`
def solve(m):
`,
          stub: c`
    # TODO: walk the top row, right column, bottom row and left column, shrinking the boundaries
    return []
`,
          body: c`
    out = []
    top, bottom = 0, len(m) - 1
    left, right = 0, len(m[0]) - 1
    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            out.append(m[top][j])
        top += 1
        for i in range(top, bottom + 1):
            out.append(m[i][right])
        right -= 1
        if top <= bottom:
            for j in range(right, left - 1, -1):
                out.append(m[bottom][j])
            bottom -= 1
        if left <= right:
            for i in range(bottom, top - 1, -1):
                out.append(m[i][left])
            left += 1
    return out
`,
          tail: c`


if __name__ == "__main__":
    r, cols = map(int, input().split())
    m = [list(map(int, input().split())) for _ in range(r)]
    print(*solve(m))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

vector<int> solve(const vector<vector<int>>& m) {
`,
          stub: c`
    // TODO: walk the top row, right column, bottom row and left column, shrinking the boundaries
    return {};
`,
          body: c`
    vector<int> out;
    int top = 0, bottom = (int)m.size() - 1;
    int left = 0, right = (int)m[0].size() - 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) out.push_back(m[top][j]);
        top++;
        for (int i = top; i <= bottom; i++) out.push_back(m[i][right]);
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--) out.push_back(m[bottom][j]);
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--) out.push_back(m[i][left]);
            left++;
        }
    }
    return out;
`,
          tail: c`
}

int main() {
    int r, cols;
    cin >> r >> cols;
    vector<vector<int>> m(r, vector<int>(cols));
    for (auto& row : m)
        for (int& x : row) cin >> x;
    vector<int> out = solve(m);
    for (int i = 0; i < (int)out.size(); i++) {
        if (i > 0) cout << ' ';
        cout << out[i];
    }
    cout << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "sat-3",
      title: "Rotate the Matrix",
      difficulty: "Medium",
      topics: ["2D Arrays", "Index Mapping"],
      description:
        "Rotate a square matrix 90 degrees clockwise and print the result. The first column, read from bottom to top, becomes the first row.",
      input: "The first line has n. The next n lines each have n space-separated integers.",
      output: "Print the rotated matrix: n lines, each with n space-separated integers.",
      constraints: ["1 ≤ n ≤ 500", "-1,000 ≤ value ≤ 1,000"],
      examples: [
        { input: "3\n1 2 3\n4 5 6\n7 8 9", output: "7 4 1\n8 5 2\n9 6 3" },
        { input: "2\n1 2\n3 4", output: "3 1\n4 2" },
      ],
      hints: [
        "Work out where one cell lands. The top-left value 1 ends up in the top-right corner.",
        "The value at row i, column j moves to row j, column n - 1 - i.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int[][] solve(int[][] m) {
`,
          stub: c`
        // TODO: the value at (i, j) moves to (j, n - 1 - i)
        return m;
`,
          body: c`
        int n = m.length;
        int[][] r = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                r[j][n - 1 - i] = m[i][j];
            }
        }
        return r;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) m[i][j] = sc.nextInt();
        int[][] r = solve(m);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) sb.append(' ');
                sb.append(r[i][j]);
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
`,
        },
        python: {
          head: c`
def solve(m):
`,
          stub: c`
    # TODO: the value at (i, j) moves to (j, n - 1 - i)
    return m
`,
          body: c`
    n = len(m)
    r = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            r[j][n - 1 - i] = m[i][j]
    return r
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    m = [list(map(int, input().split())) for _ in range(n)]
    for row in solve(m):
        print(*row)
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> solve(const vector<vector<int>>& m) {
`,
          stub: c`
    // TODO: the value at (i, j) moves to (j, n - 1 - i)
    return m;
`,
          body: c`
    int n = m.size();
    vector<vector<int>> r(n, vector<int>(n));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            r[j][n - 1 - i] = m[i][j];
        }
    }
    return r;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> m(n, vector<int>(n));
    for (auto& row : m)
        for (int& x : row) cin >> x;
    auto r = solve(m);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (j > 0) cout << ' ';
            cout << r[i][j];
        }
        cout << "\n";
    }
    return 0;
}
`,
        },
      },
    }),
  ],
};
