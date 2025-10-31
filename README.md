# Jump Search Algorithm

Jump Search is a searching algorithm for sorted arrays that improves upon linear search by checking fewer elements. It creates a balance between Binary Search and Linear Search by jumping ahead by fixed steps rather than checking every element.

## How Jump Search Works

1. It divides the sorted array into blocks of size √n
2. It jumps through blocks to find the block containing the target element
3. Once the block is found, it performs a linear search within that block
4. Time complexity: O(√n), which is better than linear search O(n) but not as good as binary search O(log n)

The algorithm works best on sorted arrays and provides a good balance between the number of comparisons and cache performance.

## Getting Started

### Prerequisites
- Node.js installed on your system
- Git (for cloning the repository)

### Installation & Running Locally

1. Clone the repository:
```bash
git clone <repository-url>
cd <repository-name>
```

2. Create a file named `jumpSearch.js` and copy the implementation code into it

3. Run the program:
```bash
node jumpSearch.js
```

### Expected Output
```
Number 55 is at index 10
```

## When to Use Jump Search

Jump Search is particularly useful when:
- You have a sorted array
- Binary Search is too complex to implement
- You want better performance than Linear Search
- The array is stored in a way where random access is costly (e.g., linked lists stored as arrays)

### I love you all! Happy coding!