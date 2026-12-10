import { c, define } from "./helpers";

export default {
  day: "Wednesday",
  theme: "Math & Numbers",
  blurb: "Primes, divisors and powers: tricks that turn slow loops into fast ones.",
  problems: [
    define({
      id: "wed-1",
      title: "Count the Primes",
      difficulty: "Easy",
      topics: ["Math", "Sieve of Eratosthenes"],
      description:
        "A prime number is greater than 1 and has no divisors other than 1 and itself. Count how many prime numbers are less than or equal to n.",
      input: "A single integer n.",
      output: "Print how many primes are between 1 and n (inclusive).",
      constraints: ["0 ≤ n ≤ 1,000,000", "Checking every number one by one is too slow. Try a sieve"],
      examples: [
        { input: "10", output: "4", note: "The primes are 2, 3, 5 and 7." },
        { input: "30", output: "10" },
        { input: "1", output: "0" },
      ],
      hints: [
        "Create a boolean list where index i says whether i is still a prime candidate.",
        "For each prime p, mark p·p, p·p + p, p·p + 2p, … as not prime.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(int n) {
`,
          stub: c`
        // TODO: build a sieve of Eratosthenes up to n and count the primes
        return 0;
`,
          body: c`
        if (n < 2) return 0;
        boolean[] composite = new boolean[n + 1];
        int count = 0;
        for (int i = 2; i <= n; i++) {
            if (composite[i]) continue;
            count++;
            for (long j = (long) i * i; j <= n; j += i) {
                composite[(int) j] = true;
            }
        }
        return count;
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
    # TODO: build a sieve of Eratosthenes up to n and count the primes
    return 0
`,
          body: c`
    if n < 2:
        return 0
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, n + 1, i):
                is_prime[j] = False
    return sum(is_prime)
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
    // TODO: build a sieve of Eratosthenes up to n and count the primes
    return 0;
`,
          body: c`
    if (n < 2) return 0;
    vector<bool> composite(n + 1, false);
    int count = 0;
    for (int i = 2; i <= n; i++) {
        if (composite[i]) continue;
        count++;
        for (long long j = (long long)i * i; j <= n; j += i) {
            composite[j] = true;
        }
    }
    return count;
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
      id: "wed-2",
      title: "GCD and LCM",
      difficulty: "Easy",
      topics: ["Math", "Euclid's Algorithm"],
      description:
        "The greatest common divisor (GCD) of two numbers is the largest number that divides both. The least common multiple (LCM) is the smallest positive number that both divide. Compute both for a pair of numbers.",
      input: "One line with two integers a and b.",
      output: "Print the GCD and the LCM separated by a space.",
      constraints: ["1 ≤ a, b ≤ 1,000,000,000", "The LCM can be as large as 10^18, so use 64-bit integers"],
      examples: [
        { input: "12 18", output: "6 36" },
        { input: "7 13", output: "1 91", note: "Two different primes share no divisor other than 1." },
      ],
      hints: [
        "Euclid's algorithm: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.",
        "lcm(a, b) = a / gcd(a, b) * b. Divide first so the intermediate value stays small.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static long[] solve(long a, long b) {
`,
          stub: c`
        // TODO: use Euclid's algorithm for the GCD, then derive the LCM from it
        return new long[] {0, 0};
`,
          body: c`
        long x = a, y = b;
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return new long[] {x, a / x * b};
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long[] r = solve(a, b);
        System.out.println(r[0] + " " + r[1]);
    }
}
`,
        },
        python: {
          head: c`
def solve(a, b):
`,
          stub: c`
    # TODO: use Euclid's algorithm for the GCD, then derive the LCM from it
    return (0, 0)
`,
          body: c`
    x, y = a, b
    while y != 0:
        x, y = y, x % y
    return (x, a // x * b)
`,
          tail: c`


if __name__ == "__main__":
    a, b = map(int, input().split())
    print(*solve(a, b))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> solve(long long a, long long b) {
`,
          stub: c`
    // TODO: use Euclid's algorithm for the GCD, then derive the LCM from it
    return {0, 0};
`,
          body: c`
    long long x = a, y = b;
    while (y != 0) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return {x, a / x * b};
`,
          tail: c`
}

int main() {
    long long a, b;
    cin >> a >> b;
    auto r = solve(a, b);
    cout << r.first << " " << r.second << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "wed-3",
      title: "Fast Power with Modulo",
      difficulty: "Medium",
      topics: ["Math", "Binary Exponentiation"],
      description:
        "Compute (a to the power b) mod m. The exponent b can be huge, so multiplying a by itself b times is far too slow. Use repeated squaring to finish in about log₂(b) steps.",
      input: "One line with three integers a, b and m.",
      output: "Print (a^b) mod m.",
      constraints: ["0 ≤ a, b ≤ 1,000,000,000", "1 ≤ m ≤ 1,000,000,000", "Intermediate products need 64-bit integers"],
      examples: [
        { input: "2 10 1000", output: "24", note: "2^10 = 1024, and 1024 mod 1000 = 24." },
        { input: "3 200 13", output: "9" },
      ],
      hints: [
        "Write b in binary. a^b is the product of a^(2^i) for every bit i that is set in b.",
        "Square a and halve b each round, and multiply the answer by a whenever b is odd. Take % m after every multiplication.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static long solve(long a, long b, long m) {
`,
          stub: c`
        // TODO: repeated squaring, reducing modulo m after every multiplication
        return 0;
`,
          body: c`
        long result = 1 % m;
        a %= m;
        while (b > 0) {
            if ((b & 1) == 1) result = result * a % m;
            a = a * a % m;
            b >>= 1;
        }
        return result;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long m = sc.nextLong();
        System.out.println(solve(a, b, m));
    }
}
`,
        },
        python: {
          head: c`
def solve(a, b, m):
`,
          stub: c`
    # TODO: repeated squaring, reducing modulo m after every multiplication
    return 0
`,
          body: c`
    result = 1 % m
    a %= m
    while b > 0:
        if b & 1:
            result = result * a % m
        a = a * a % m
        b >>= 1
    return result
`,
          tail: c`


if __name__ == "__main__":
    a, b, m = map(int, input().split())
    print(solve(a, b, m))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

long long solve(long long a, long long b, long long m) {
`,
          stub: c`
    // TODO: repeated squaring, reducing modulo m after every multiplication
    return 0;
`,
          body: c`
    long long result = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1) result = result * a % m;
        a = a * a % m;
        b >>= 1;
    }
    return result;
`,
          tail: c`
}

int main() {
    long long a, b, m;
    cin >> a >> b >> m;
    cout << solve(a, b, m) << endl;
    return 0;
}
`,
        },
      },
    }),
  ],
};
