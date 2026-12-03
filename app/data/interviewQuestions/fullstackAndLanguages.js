/**
 * Unique, uncommon, scenario-based technical interview questions & answers
 * for Programming Languages, Full Stack Development, and App Development courses.
 * 10 bespoke questions per course.
 */

export const FULLSTACK_AND_LANGUAGES_INTERVIEW_QA = {
  "sap-abap": [
    {
      q: "Why does FOR ALL ENTRIES IN fail silently and return every row from the database table if the driver internal table is empty?",
      a: "In Open SQL, when the driver internal table in `FOR ALL ENTRIES IN itab` is empty, the WHERE condition evaluates as unrestricted and selects the entire target table. Always wrap it in `IF itab IS NOT INITIAL`, sort the driver table by join keys, and `DELETE ADJACENT DUPLICATES` beforehand to prevent duplicate rows and full-table scans.",
    },
    {
      q: "What subtle bug occurs if you forget that FOR ALL ENTRIES IN automatically removes duplicate rows in the result set?",
      a: "`FOR ALL ENTRIES IN` implicitly behaves like `SELECT DISTINCT` across the selected fields. If you omit primary key fields from the SELECT list (such as item number `POSNR` or line sequence), distinct business rows with identical non-key field values get silently collapsed. Always include all primary key fields in the projection.",
    },
    {
      q: "When would you use a Hashed Table instead of a Sorted Table inside high-volume ABAP reports?",
      a: "Use a `HASHED TABLE` for single-key exact lookups (`READ TABLE ... WITH TABLE KEY`) where O(1) constant time stays flat even at 500k+ rows. Use a `SORTED TABLE` when you need range loops (`LOOP AT itab WHERE key BETWEEN ...`) or non-unique secondary access paths.",
    },
    {
      q: "How do Implicit Enhancement Points differ from explicit BAdIs during an S/4HANA upgrade?",
      a: "Explicit BAdIs follow a SAP-guaranteed interface contract and rarely break across support packs. Implicit Enhancement Options exist at the start/end of standard routines/methods; because SAP can refactor internal variables or split subroutines during upgrades, you must run `SPAU_ENH` carefully and avoid modifying undocumented SAP globals.",
    },
    {
      q: "Why should you prefer Field Symbols (<fs>) over Work Areas inside nested LOOP AT statements?",
      a: "Looping `INTO wa` copies the entire row structure on every iteration and requires an explicit `MODIFY` back to the internal table. `ASSIGNING <fs>` points directly to the memory address in the table—eliminating structure copy overhead and avoiding stale work-area bugs on updates.",
    },
    {
      q: "What happens during a LUW if you call COMMIT WORK inside a User Exit or BAdI executed in update task?",
      a: "Calling `COMMIT WORK` inside an update module, BAdI, or User Exit corrupts SAP's Logical Unit of Work, triggers premature database commits before validation finishes, or causes runtime dump `COMMIT_IN_POSTING`. Persistence should always remain with the caller or via `BAPI_TRANSACTION_COMMIT` at orchestration level.",
    },
    {
      q: "In ABAP CDS Views, why can combining @Analytics.dataCategory and association path expressions cause Cartesian inflation?",
      a: "Exposing a to-many (`0..*`) association without specifying cardinality or filtering triggers an outer join expansion on every access path used in the projection list, inflating aggregated sums. Explicitly declare `[1..1]` or `[0..1]` where valid and push aggregations inside dedicated lower-layer CDS views.",
    },
    {
      q: "How does Secondary Database Connection (`CONNECTION`) behave differently from RFC async calls regarding rollback?",
      a: "A secondary DB connection opens an independent transaction context separate from the primary SAP LUW. A rollback on the primary work process does NOT automatically roll back uncommitted writes already committed on the secondary connection—requiring explicit compensating logic.",
    },
    {
      q: "Why does `SELECT SINGLE` without specifying the full primary key generate a Code Inspector warning?",
      a: "Without all key fields, `SELECT SINGLE` returns an arbitrary first row matching the partial condition, making results non-deterministic across DB optimizers or table reorganizations. Use `SELECT ... UP TO 1 ROWS` with an `ORDER BY` when only partial keys are known.",
    },
    {
      q: "When debugging an IDoc failure in production, why might status 51 not show the actual BAPI error inside WE02?",
      a: "Custom inbound function modules sometimes overwrite `IDOC_STATUS` with a generic wrapper message or raise an unhandled exception before populating `BAPIRET2`. Tracing via `WE19` in foreground debugging or checking the `CALL TRANSACTION ... MODE 'E'` BDC log reveals the exact screen/field rejection.",
    },
  ],
  "core-java": [
    {
      q: "Why does `Integer a = 127; Integer b = 127; a == b` return true, while `128 == 128` returns false?",
      a: "Java caches boxed `Integer` objects in `IntegerCache` for values `-128` to `127` by default. Thus `127` reuses the same cached reference, whereas `128` autoboxes two distinct heap objects, making `==` compare references instead of numeric values.",
    },
    {
      q: "Why can modifying an object's field after inserting it into a `HashSet` make the element impossible to remove or find?",
      a: "`HashSet` stores entries in buckets indexed by `hashCode()` at insertion time. Mutating a field included in `hashCode()` changes the runtime hash, so future `contains()` or `remove()` calls check the wrong bucket while the object stays orphaned in the old bucket—causing a subtle memory leak.",
    },
    {
      q: "What happens if a `finally` block executes a `return` statement while an exception was thrown inside `try`?",
      a: "A `return` inside `finally` silently suppresses and discards both the `try` return value and any unhandled exception thrown inside `try` or `catch`—making debugging nearly impossible. Never put `return` statements inside `finally`.",
    },
    {
      q: "Why is `String` safe for HashMap keys and multithreading without synchronization, while `StringBuilder` is not?",
      a: "`String` is immutable with a `final` backing byte/char array and caches its `hashCode()` once computed. Because no thread can mutate its contents after creation, references can be shared safely without locks and bucket hashes never drift.",
    },
    {
      q: "What is the subtle trap with `Arrays.asList(intArray)` when passing a primitive `int[]`?",
      a: "`Arrays.asList` expects `T...`. Because primitives cannot bind to generics, Java treats the entire `int[]` array as a single element (`List<int[]>`) of size `1` instead of `List<Integer>`. Box the array (`Integer[]`) or use `Arrays.stream(intArray).boxed().toList()`.",
    },
    {
      q: "Why does `ConcurrentModificationException` sometimes NOT trigger when removing the second-to-last element of an `ArrayList` in a for-each loop?",
      a: "The `ArrayList` iterator checks `hasNext()` (`cursor != size`) before calling `next()`. Removing the second-to-last element shifts size down to match `cursor`, so `hasNext()` returns `false` and the loop exits cleanly without reaching `checkForComodification()`—hiding an intermittent bug.",
    },
    {
      q: "How can a Java `enum` singleton still be broken if you aren't careful—and why is it safer against Reflection/Serialization than double-checked locking?",
      a: "Unlike class-based singletons, the JVM blocks `Constructor.newInstance()` on `enum` types against reflection attacks and handles enum serialization by name identity without invoking `readResolve()`. Using an `enum` is the cleanest singleton pattern in Java.",
    },
    {
      q: "What happens to the Java heap if a static `ThreadLocal` is used inside a servlet thread pool without calling `.remove()`?",
      a: "Each worker thread holds a `ThreadLocalMap` whose entries use `WeakReference` keys, NOT weak values. While pooled threads live indefinitely, values remain strongly reachable even after the request ends—causing severe classloader/heap memory leaks.",
    },
    {
      q: "Why does method overloading resolve at compile time while method overriding resolves at runtime?",
      a: "Overload selection depends on the declared reference types of arguments (`javac` embeds the exact method descriptor in bytecode). Overriding (`invokevirtual`) inspects the actual runtime object class in the JVM vtable when executing.",
    },
    {
      q: "Why can `try-with-resources` still report suppressed exceptions you wouldn't see with a plain `try/finally`?",
      a: "If both the `try` body and `close()` throw exceptions, `try-with-resources` preserves the primary `try` exception and attaches the `close()` exception via `Throwable.addSuppressed()`, readable with `getSuppressed()`, whereas a manual `finally` close overwrites and hides the original root failure.",
    },
  ],
  "advanced-java": [
    {
      q: "Why can double-checked locking fail in Java without the `volatile` keyword on the singleton reference?",
      a: "Without `volatile`, the JVM/CPU can reorder object allocation, reference assignment, and constructor initialization. Thread B may see a non-null reference whose constructor fields are still default-zeroed, causing sporadic null/corrupt state crashes.",
    },
    {
      q: "Why does `CompletableFuture.supplyAsync()` without an explicit Executor pose a risk in server applications?",
      a: "By default it uses `ForkJoinPool.commonPool()`, which shares CPU-sized worker threads across the entire JVM. Blocking I/O inside `commonPool()` starves unrelated parallel streams and framework tasks across the whole application.",
    },
    {
      q: "What happens in Java NIO / JDBC if a PreparedStatement batch inserts 100k rows inside a single transaction without periodic flushes?",
      a: "The JDBC driver buffers batch parameters and DB undo/redo logs grow unbounded, causing `OutOfMemoryError` on the JVM client or transaction log exhaustion on the server. Chunk batches (e.g., every 1,000–5,000 rows) and commit/clear explicitly.",
    },
    {
      q: "Why does `HashMap` convert a bucket linked list into a balanced red-black tree at threshold 8, and revert at 6?",
      a: "Converting at 8 (`TREEIFY_THRESHOLD`) turns worst-case O(n) hash-collision lookups into O(log n). Leaving hysteresis down to 6 (`UNTREEIFY_THRESHOLD`) avoids expensive repeated treeify/untreeify thrashing when keys bounce around size 8.",
    },
    {
      q: "How can `ReentrantLock.lockInterruptibly()` prevent permanent thread deadlocks that `synchronized` cannot?",
      a: "A thread blocked waiting to enter a `synchronized` monitor cannot respond to `Thread.interrupt()`. `lockInterruptibly()` lets a waiting thread abort cleanly on timeout or cancellation signal, enabling deadlock recovery.",
    },
    {
      q: "Why might JDBC `ResultSet` with `TYPE_SCROLL_INSENSITIVE` degrade memory on large exports?",
      a: "Scrollable drivers cache fetched rows in client or server memory to support backwards navigation (`previous()`, `last()`). For large sequential exports, always use `TYPE_FORWARD_ONLY` with `CONCUR_READ_ONLY` and an explicit `setFetchSize()`.",
    },
    {
      q: "In multithreaded Java, why is `AtomicInteger` faster under low-to-medium contention than `synchronized`, and when does `LongAdder` beat both?",
      a: "`AtomicInteger` uses hardware CAS loops without OS thread blocking, whereas `LongAdder` stripes increments across a dynamic cell array per thread—dramatically reducing cache-line bouncing under heavy write contention.",
    },
    {
      q: "What subtle serialization vulnerability arises if a class implements `Serializable` without validating invariants in `readObject()`?",
      a: "Deserialization bypasses constructors entirely and reconstructs raw byte state. Attackers can forge illegal field combinations or gadget chains unless defensive validation is enforced in `readObject()` or deserialization filters (`ObjectInputFilter`) are configured.",
    },
    {
      q: "Why does Tomcat/Servlet filter order behave symmetrically on request and response?",
      a: "Servlet filters wrap `chain.doFilter(req, res)` like a call stack. Code before `doFilter` runs top-down on the inbound request, while code after `doFilter` unwinds bottom-up on the outbound response—crucial for timing, compression, and security headers.",
    },
    {
      q: "What happens when a daemon thread holds a file handle or DB connection during JVM shutdown?",
      a: "The JVM terminates immediately once all non-daemon user threads finish—WITHOUT running `finally` blocks inside daemon threads—potentially leaving half-written files or unclosed external locks.",
    },
  ],
  "core-python": [
    {
      q: "Why does `def add_item(item, bucket=[]): bucket.append(item)` retain items across separate function calls?",
      a: "Default argument values in Python are evaluated ONCE when `def` executes at import/definition time, not on each function call. Mutating `bucket` mutates that single shared list object. Always default to `bucket=None` and initialize `[]` inside the function body.",
    },
    {
      q: "Why does `a = [[]]*3; a[0].append(1)` modify all three sublists, while `[[] for _ in range(3)]` does not?",
      a: "List multiplication `[[]] * 3` copies the *reference* to the exact same inner list three times. A list comprehension evaluates `[]` three separate times, creating three distinct list objects in memory.",
    },
    {
      q: "What is Python's late-binding closure trap inside `funcs = [lambda: i for i in range(3)]`?",
      a: "All three lambdas capture the loop variable `i` by reference rather than its value during each iteration. When called after the loop finishes, every lambda resolves `i` to `2`. Bind eagerly using default arguments: `lambda i=i: i`.",
    },
    {
      q: "Why does `is` return `True` for `256 is 256` and `False` for `257 is 257` in interactive Python shells?",
      a: "CPython interns small integers from `-5` to `256` at startup (`is` checks object memory identity, whereas `==` checks value equality). Always use `==` for values and reserve `is` strictly for `None`, `True`, `False`, or sentinel objects.",
    },
    {
      q: "What happens if you mutate a dictionary's keys while iterating over `for k in d:` vs `for k in list(d):`?",
      a: "Adding or deleting keys during iteration raises `RuntimeError: dictionary changed size during iteration` because CPython tracks the dict version/size counter. Iterating over `list(d)` snapshots keys safely beforehand.",
    },
    {
      q: "Why does `+=` behave differently on a tuple containing a list: `t = ([1],); t[0] += [2]`?",
      a: "The expression mutates the inner list (`__iadd__`) successfully, THEN attempts to rebind `t[0] = ...` back into the immutable tuple—raising `TypeError: 'tuple' object does not support item assignment` EVEN THOUGH `t[0]` now actually contains `[1, 2]`!",
    },
    {
      q: "Why can catching bare `except:` break Ctrl+C (`KeyboardInterrupt`) and `sys.exit()`?",
      a: "Both `KeyboardInterrupt` and `SystemExit` inherit from `BaseException`, NOT `Exception`. A bare `except:` swallows termination signals and locks CLI scripts; always use `except Exception as exc:`.",
    },
    {
      q: "How does `yield` save memory compared to returning a list when parsing a 10 GB CSV file?",
      a: "A generator function yields one record at a time without materializing all rows in RAM—keeping memory usage O(1) while chaining transformations lazily through pipelines.",
    },
    {
      q: "Why does `copy.copy()` fail to isolate nested lists inside dictionaries while `copy.deepcopy()` succeeds?",
      a: "`copy.copy()` duplicates only the outer container, keeping shared references to nested mutable values. `deepcopy()` recursively clones every nested mutable object while maintaining a `memo` dict to handle circular references.",
    },
    {
      q: "What does `else` on a Python `for` or `while` loop actually mean?",
      a: "A loop's `else` clause runs ONLY if the loop completed normally without hitting a `break` statement—ideal for search loops without needing an awkward `found = False` boolean flag.",
    },
  ],
  "advanced-python": [
    {
      q: "When does Python's Global Interpreter Lock (GIL) NOT block parallel execution across CPU cores?",
      a: "C-extension libraries like NumPy, PyTorch, zlib, and blocking I/O syscalls release the GIL while running native C code or OS waits. Pure Python CPU loops still require `multiprocessing` to utilize multiple cores.",
    },
    {
      q: "Why should custom decorators always apply `@functools.wraps(func)`?",
      a: "Without `@wraps(func)`, the wrapper replaces the original function's `__name__`, `__doc__`, type annotations, and `__wrapped__` metadata—breaking FastAPI dependency inspection, pytest fixtures, and Sphinx documentation.",
    },
    {
      q: "Why does putting `__slots__ = ('x', 'y')` on classes with millions of instances dramatically reduce RAM?",
      a: "Normal Python instances store attributes inside a per-object `__dict__` hash table (~104+ bytes overhead each). `__slots__` allocates a fixed-offset C-like slot array on the object header, skipping `__dict__` entirely.",
    },
    {
      q: "What subtle bug happens if an `async def` function calls `time.sleep()` or `requests.get()` inside an `asyncio` event loop?",
      a: "Synchronous blocking calls freeze the single-threaded event loop across ALL concurrent coroutines. Use `await asyncio.sleep()` / `httpx.AsyncClient`, or offload blocking SDKs to `await asyncio.to_thread(...)`.",
    },
    {
      q: "Why do dataclasses forbid mutable defaults like `tags: list[str] = []` and require `field(default_factory=list)`?",
      a: "`@dataclass` enforces Python safety at class creation time by raising `ValueError: mutable default` so separate instances never accidentally share the exact same default list or dict.",
    },
    {
      q: "How does Python's MRO (C3 Linearization) resolve diamond multiple inheritance cleanly?",
      a: "C3 linearization builds a deterministic left-to-right, depth-first-before-shared-ancestor lookup order (`Class.__mro__`). Using `super()` consistently passes control along the full MRO chain instead of calling a single parent twice.",
    },
    {
      q: "Why can `weakref` caches prevent Out-Of-Memory leaks inside long-running Python services?",
      a: "`WeakValueDictionary` or `weakref.ref` holds object references without incrementing CPython's reference count—allowing garbage collection to reclaim cached objects automatically once active callers drop them.",
    },
    {
      q: "What is the performance difference between `''.join(chunks)` vs `s += chunk` inside a tight loop?",
      a: "While CPython tries an in-place optimization when refcount is 1, any second reference forces quadratic O(n^2) string reallocation on every `+=`. `''.join(chunks)` pre-calculates total byte length in one pass for guaranteed O(n) speed.",
    },
    {
      q: "How do context managers created via `@contextlib.contextmanager` handle exceptions raised inside the `with` block?",
      a: "The exception gets injected right at the `yield` point inside the generator. Wrapping `yield` in `try ... finally` guarantees DB locks, temp files, or sessions close reliably even on failure.",
    },
    {
      q: "Why does `multiprocessing` require an `if __name__ == '__main__':` guard on Windows?",
      a: "Windows lacks POSIX `fork()` and spawns fresh Python interpreters that re-import the main script module. Without `__main__`, each child recursively spawns new children indefinitely until the OS crashes.",
    },
  ],
  "c-and-cpp-programming": [
    {
      q: "Why is `sizeof(arr)` different inside `main()` vs inside a function `void fn(int arr[])`?",
      a: "Inside `main()`, `arr` retains its full array type (`sizeof` gives total bytes, e.g. `40`). When passed to a function, arrays decay into a pointer (`int*`), so `sizeof(arr)` inside `fn()` returns only the pointer size (`8` bytes on 64-bit)—always pass length explicitly.",
    },
    {
      q: "What causes Undefined Behavior in `int *p; *p = 10;` or returning the address of a local stack variable?",
      a: "An uninitialized pointer points to arbitrary garbage memory, and local stack frames are reclaimed the moment a function returns. Writing through wild or dangling pointers corrupts adjacent stack variables or triggers segmentation faults.",
    },
    {
      q: "What is C++'s Rule of Three / Rule of Five—and why can omitting a custom copy constructor crash on `delete`?",
      a: "If a class manages raw heap memory via a pointer, the compiler-generated shallow copy copies the pointer address. Both objects call `delete` in their destructors on the same address—triggering a double-free crash unless you implement deep copy/move semantics or use `std::unique_ptr`.",
    },
    {
      q: "Why must a C++ base class with `virtual` methods ALWAYS declare a `virtual` destructor?",
      a: "Deleting a derived object through a `Base*` pointer without a `virtual` base destructor calls only `~Base()`, skipping `~Derived()` and leaking every derived resource.",
    },
    {
      q: "What happens when `std::vector::push_back()` exceeds capacity while an iterator or pointer references an element?",
      a: "`std::vector` allocates a larger contiguous buffer, moves/copies elements, and frees the old array—silently invalidating ALL existing iterators, pointers, and references to elements inside that vector.",
    },
    {
      q: "Why does `std::move(x)` NOT actually move anything at runtime by itself?",
      a: "`std::move` is purely a compile-time `static_cast<T&&>` converting an lvalue into an rvalue reference. Actual moving only occurs if the target type defines a move constructor or move assignment operator.",
    },
    {
      q: "What subtle infinite loop happens in C/C++ if you iterate backwards using `for (size_t i = n - 1; i >= 0; i--)`?",
      a: "`size_t` is unsigned. When `i` reaches `0` and `i--` executes, it underflows to `SIZE_MAX` (`~1.8e19`), so `i >= 0` stays `true` forever! Use `for (size_t i = n; i-- > 0; )` instead.",
    },
    {
      q: "Why does `struct` padding increase `sizeof(struct)` even when fields are smaller?",
      a: "CPUs read aligned words efficiently, so compilers insert hidden alignment padding bytes between members (e.g., `char` followed by `int` pads 3 bytes). Ordering struct members from largest alignment to smallest cuts wasted memory.",
    },
    {
      q: "What is the difference between `const int* p`, `int* const p`, and `const int* const p`?",
      a: "`const int* p` is a mutable pointer to read-only data; `int* const p` is a fixed pointer to mutable data; `const int* const p` freezes both the pointer address and the target value.",
    },
    {
      q: "Why can `std::shared_ptr` cyclic references (`A -> B -> A`) still leak memory?",
      a: "If `A` holds a `shared_ptr` to `B` and `B` holds a `shared_ptr` back to `A`, neither reference count ever reaches `0`. Break parent/back-pointer cycles using `std::weak_ptr`.",
    },
  ],
  "data-structures-and-algorithms": [
    {
      q: "Why does computing `mid = (left + right) / 2` fail in binary search on huge arrays, and how do you fix it?",
      a: "When `left + right` exceeds `INT_MAX` (~2.14 billion), signed 32-bit integer overflow wraps `mid` negative and causes out-of-bounds crashes. Always compute `mid = left + (right - left) / 2`.",
    },
    {
      q: "Why can QuickSort degrade to O(n^2) on already-sorted arrays, and how does randomized/median-of-three pivot fix it?",
      a: "Picking the first or last element on sorted/nearly-sorted inputs splits partitions `0` vs `n-1` every recursion level. Random pivot selection or median-of-three guarantees expected O(n log n) performance.",
    },
    {
      q: "When does Dijkstra's shortest-path algorithm fail silently—even when you don't have a negative cycle?",
      a: "Dijkstra greedily finalizes the closest unvisited vertex assuming path weights never decrease later. Even ONE negative-weight edge breaks this greedy invariant; use Bellman-Ford when negative weights exist.",
    },
    {
      q: "Why is BFS preferred over DFS for unweighted shortest paths in graphs and grids?",
      a: "BFS explores vertices strictly in increasing order of edge distance (`level 1, 2, 3...`), so the first time a node is visited guarantees the minimum hop count—whereas DFS can wander down deep detours first.",
    },
    {
      q: "How do Union-Find (Disjoint Set Union) optimizations reduce cycle-detection time to nearly O(1)?",
      a: "Combining Path Compression (flattening parent pointers during `find()`) with Union by Rank/Size bounds amortized operation complexity to inverse Ackermann `O(alpha(n))`, virtually constant time.",
    },
    {
      q: "Why does topological sorting require a DAG—and how does Kahn's algorithm detect cycles automatically?",
      a: "Cycles create mutual circular dependencies with no valid starting task. Kahn's BFS tracks node in-degrees: if the output list contains fewer than `V` vertices once the zero-in-degree queue empties, a cycle exists.",
    },
    {
      q: "In dynamic programming, when can you optimize a 2D `dp[i][j]` table down to 1D `dp[j]`—and which loop direction flips for 0/1 vs Unbounded Knapsack?",
      a: "When `dp[i][w]` only depends on row `i-1`, collapse to 1D. Iterate capacity `w` backwards (`W -> wt`) for 0/1 Knapsack so each item is used at most once, and forwards (`wt -> W`) for Unbounded Knapsack to allow reuse.",
    },
    {
      q: "Why can recursive DFS cause a StackOverflowError at depth 20,000 even when space complexity is 'only' O(V)?",
      a: "Call stacks in JVM/OS threads default to ~1 MB (`~5,000–10,000` frames). Deep skewed trees or long graph paths exhaust the stack limit; convert deep traversals to an explicit heap `Stack`/`Deque`.",
    },
    {
      q: "How does a Monotonic Stack solve 'Next Greater Element' or 'Largest Rectangle in Histogram' in O(n) instead of O(n^2)?",
      a: "Each element is pushed onto the stack once and popped at most once when a constraint breaks, guaranteeing linear `2n` total operations instead of nested inner scans.",
    },
    {
      q: "Why is a Trie faster than a HashSet for autocomplete prefix queries (`startsWith`), despite higher memory use?",
      a: "HashSets hash full strings and must scan all entries for prefix matching (`O(N * L)`). A Trie navigates shared character nodes directly by prefix length `O(P)` regardless of how many million words are stored.",
    },
  ],
  "html-and-css": [
    {
      q: "Why does setting `width: 100%; padding: 20px` cause horizontal scrollbar overflow without `box-sizing: border-box`?",
      a: "Under default `content-box`, `width: 100%` sizes only the inner content box—padding and borders get added *on top* (`100% + 40px`), overflowing the viewport. `box-sizing: border-box` keeps total width locked to `100%`.",
    },
    {
      q: "Why does `z-index: 9999` still fail to bring a dropdown above a sibling card sometimes?",
      a: "`z-index` only competes inside its nearest **Stacking Context**. Parents with `transform`, `opacity < 1`, `filter`, or `position: relative; z-index: 1` trap child layers inside their own local stacking context.",
    },
    {
      q: "What causes margin collapsing between two vertical block siblings—and how do Flex/Grid containers change it?",
      a: "Adjacent vertical margins in normal block flow collapse to `max(m1, m2)` instead of adding. Flex and Grid items establish new formatting contexts where vertical margins do NOT collapse.",
    },
    {
      q: "Why does `position: sticky; top: 0` silently fail when an ancestor has `overflow: hidden`?",
      a: "Sticky positioning binds relative to the nearest scrolling ancestor. Setting `overflow: hidden` (instead of `overflow: clip`) creates a scroll box that locks sticky travel inside that container.",
    },
    {
      q: "What is the key layout difference between `flex: 1` (`flex: 1 1 0%`) and `flex-grow: 1` (`flex: 1 1 auto`)?",
      a: "`flex: 1` sets `flex-basis: 0%` so items divide free space equally regardless of text length, whereas `flex-grow: 1` starts from `auto` content size first—making short buttons narrower than long-text buttons.",
    },
    {
      q: "Why does `<button>` without an explicit `type='button'` unexpectedly reload pages inside `<form>`?",
      a: "The HTML specification defaults `<button>` inside a `<form>` to `type='submit'`. Always specify `type='button'` on modal toggles, close icons, and non-submit controls.",
    },
    {
      q: "How does `repeat(auto-fit, minmax(260px, 1fr))` differ from `auto-fill` when a grid has only 2 items on a wide screen?",
      a: "`auto-fit` collapses empty phantom tracks to `0px`, stretching the 2 real items across the full row. `auto-fill` keeps the empty column tracks reserved, leaving whitespace on the right.",
    },
    {
      q: "Why do `margin-top` or `height` have no effect on `<span>` (`display: inline`) elements?",
      a: "Inline boxes ignore vertical `margin-top`/`margin-bottom` and explicit `width`/`height`. Switch to `inline-block`, `flex`, or `block` when vertical sizing is needed.",
    },
    {
      q: "Why is `prefers-reduced-motion` media query important in modern UI engineering?",
      a: "It respects OS accessibility settings for users with vestibular disorders by disabling or softening heavy parallax/slide animations automatically in CSS.",
    },
    {
      q: "Why should hero images set explicit `width` and `height` attributes alongside CSS `height: auto`?",
      a: "HTML `width`/`height` lets browsers compute the aspect ratio before the image downloads, reserving exact vertical space and preventing Cumulative Layout Shift (CLS) penalties in Core Web Vitals.",
    },
  ],
  "ai-software-engineering": [
    {
      q: "When designing a full-stack + mobile AI application, why should LLM API calls stay on the Node.js backend rather than directly in React or React Native?",
      a: "Embedding provider API keys in client JS or mobile APKs allows trivial reverse-engineering and quota theft. Routing through Node/Express lets you guard secrets, enforce per-user rate limits, stream SSE tokens safely, and log usage.",
    },
    {
      q: "How do you prevent long-running LLM generation requests from hitting API gateway 30s timeouts?",
      a: "Stream partial responses incrementally via Server-Sent Events (SSE) or WebSockets, or offload multi-step tasks to an async job queue (BullMQ/SQS) returning an immediate `202 Accepted` job ID.",
    },
    {
      q: "Why can React Native apps freeze on Android during heavy JSON parsing or flatlist scrolling—and how do you fix it?",
      a: "Running expensive work on the JS thread drops animation frames. Use `FlatList`/`FlashList` with `keyExtractor` and memoized rows, paginate API responses cleanly, and keep animations on the native UI driver (`useNativeDriver: true`).",
    },
    {
      q: "In AWS full-stack deployment, why does storing uploaded user files inside EC2 local disk fail when Auto Scaling launches a second instance?",
      a: "Local EBS storage belongs only to one EC2 instance, breaking uploads across load-balanced servers and wiped autoscaled nodes. Always store user media in shared S3 buckets via pre-signed URLs.",
    },
    {
      q: "How do JWT Access Tokens + Refresh Tokens balance stateless speed with instant session revocation?",
      a: "Keep Access Tokens short-lived (`5–15 min`) verified statelessly, while storing Refresh Tokens hashed inside MongoDB/Redis so compromised sessions can be revoked immediately at refresh time.",
    },
    {
      q: "Why does `CORS` succeed in Postman while failing in Chrome when calling your Express API from React?",
      a: "CORS is enforced exclusively by browsers (`Origin` headers and `OPTIONS` preflight checks), never by non-browser tools like Postman/curl. Explicitly whitelist allowed origins, methods, and headers (`Authorization`, `Content-Type`) in Express.",
    },
    {
      q: "What causes N+1 query bottlenecks in MongoDB REST APIs—and how do `.populate()` vs `$lookup` compare?",
      a: "Querying parent records then issuing an individual DB query inside a `.map()` loop per item kills latency. Batch fetch with `$in`, use Mongoose `.populate()`, or aggregate server-side via `$lookup`.",
    },
    {
      q: "Why should MongoDB ObjectId validation (`mongoose.Types.ObjectId.isValid`) happen before querying `/api/users/:id`?",
      a: "Passing a malformed string directly to `findById()` throws an unhandled `CastError` 500 response. Validating IDs upfront cleanly returns a `400 Bad Request` without polluting error logs.",
    },
    {
      q: "How do you secure MongoDB and Express against NoSQL operator injection (`{ $ne: null }` inside `req.body`)?",
      a: "Sanitize keys starting with `$` or `.`, enforce strict Zod/Joi schemas rejecting unexpected objects where strings are expected, and never pass raw `req.body` into `.findOne()`.",
    },
    {
      q: "Why is idempotency crucial when a mobile client retries failed checkout or booking API requests on spotty 4G?",
      a: "Network drops can cause the client to retry an already-processed `POST`. Require a client-generated `Idempotency-Key` header persisted in DB/Redis so retries return the original outcome without double-charging.",
    },
  ],
  "ai-powered-fullstack": [
    {
      q: "Why can blind copy-pasting AI-generated Copilot/Cursor code introduce subtle React infinite re-render loops?",
      a: "AI assistants often omit memoized callbacks inside `useEffect` dependencies or recreate inline objects/arrays passed to hooks, triggering `setState -> render -> effect -> setState` loops unless developers inspect dependency identity carefully.",
    },
    {
      q: "How do you validate unreliable LLM JSON outputs reliably inside a Node.js backend?",
      a: "Use structured output / JSON Schema mode on the OpenAI/Gemini API AND run the parsed payload through `Zod` runtime validation with fallback retry handling before touching the database.",
    },
    {
      q: "What is the security risk of letting an AI feature dynamically build MongoDB queries from natural language?",
      a: "Prompt injection can trick an LLM into emitting `$where`, unauthorized tenant IDs, or broad `$regex` scans. Restrict AI to outputting strictly typed filter enums/JSON parsed server-side with injected authenticated `userId` scope.",
    },
    {
      q: "Why does `useEffect` run twice in React 18 development StrictMode—and why is fixing it critical rather than disabling StrictMode?",
      a: "React 18 mounts -> unmounts -> remounts components in dev specifically to expose missing cleanup (`AbortController` cancellation, WebSocket teardown, duplicate timers) that cause real race conditions in production.",
    },
    {
      q: "Why should Vercel/Netlify serverless API routes avoid keeping in-memory rate-limit counters or database pools per request without reuse?",
      a: "Serverless functions spin up isolated ephemeral containers and cold-start frequently. Use edge Redis (Upstash) for shared rate limits and cache MongoDB `mongoose.connect()` promises across warm invocations.",
    },
    {
      q: "How does `AbortController` fix race conditions in live React search bars?",
      a: "When slow earlier requests resolve *after* newer fast keystrokes, older responses overwrite fresh results. Aborting the previous fetch inside `useEffect` cleanup discards stale responses cleanly.",
    },
    {
      q: "Why should Express middleware wrap `async` route handlers or use Express 5 async error handling?",
      a: "In Express 4, an uncaught rejected promise inside an `async` route crashes Node or hangs the HTTP request forever instead of reaching `app.use((err, req, res, next) => ...)`. Always forward errors with `next(err)`.",
    },
    {
      q: "How do you stream ChatGPT/Gemini tokens into a React UI smoothly without choking state renders?",
      a: "Consume `ReadableStream` chunks via `TextDecoder`, batch or append into an accumulated message buffer cleanly, and sanitize Markdown/HTML output (e.g., DOMPurify / safe React Markdown) to block XSS from prompt injection.",
    },
    {
      q: "What breaks when storing JWT auth tokens in `localStorage` vs `HttpOnly; SameSite=Lax; Secure` cookies?",
      a: "`localStorage` is readable by any XSS script or third-party tracker injected on the page. `HttpOnly` cookies cannot be accessed via `document.cookie` JS while pairing with CSRF protections.",
    },
    {
      q: "Why does Mongoose `.lean()` speed up read-heavy REST endpoints dramatically?",
      a: "By default Mongoose hydrates full heavy Document instances with change tracking, getters, and `.save()` methods. `.lean()` returns plain JavaScript objects, cutting memory allocation and serialization CPU cost.",
    },
  ],
  "java-full-stack-development": [
    {
      q: "Why does Spring `@Transactional` silently fail to roll back when calling another `@Transactional` method inside the same class (`this.saveChild()`)?",
      a: "Spring implements `@Transactional` via dynamic AOP proxies wrapping the bean externally. Internal `this.method()` calls bypass the proxy completely—no transaction boundary or rollback interceptor executes!",
    },
    {
      q: "Why does Spring `@Transactional` NOT roll back on checked exceptions (`IOException`) by default?",
      a: "Spring rolls back automatically only on unchecked `RuntimeException` and `Error`. Checked exceptions commit the partial transaction unless you explicitly add `@Transactional(rollbackFor = Exception.class)`.",
    },
    {
      q: "What causes Hibernate's `LazyInitializationException` in REST controllers when returning JPA entities directly?",
      a: "Once the service transaction ends, the Hibernate Session closes before Jackson serializes lazy `@OneToMany` collections—throwing an exception. Always map entities into explicit response DTOs inside the service transaction or use `JOIN FETCH`.",
    },
    {
      q: "How do you resolve the JPA N+1 query problem without causing Cartesian multiplication across multiple collections?",
      a: "Fetching two `@OneToMany` bags in one `JOIN FETCH` throws `MultipleBagFetchException` or explodes row counts. Use `@EntityGraph` / batch size (`@BatchSize`), separate queries inside one transaction, or projection DTOs.",
    },
    {
      q: "What happens if an `@Entity` uses Lombok `@Data` with bidirectional `@OneToMany` relationships?",
      a: "`@Data` generates `equals`, `hashCode`, and `toString` across lazy associations—causing infinite mutual recursion (`StackOverflowError`) or broken `HashSet` behavior when JPA mutates generated IDs after persist.",
    },
    {
      q: "Why is constructor injection preferred over `@Autowired` field injection in Spring Boot?",
      a: "Constructor injection allows `final` immutable dependencies, makes missing dependencies fail visibly in unit tests without needing Spring context reflection, and exposes circular dependencies immediately.",
    },
    {
      q: "What happens in Spring Security when custom JWT filters forget `SecurityContextHolder.clearContext()` or fail cleanly?",
      a: "If thread-local security context leaks across pooled servlet threads or skips stateless session policy (`SessionCreationPolicy.STATELESS`), users can inherit wrong session state or unnecessary `JSESSIONID` cookies.",
    },
    {
      q: "Why does `@SpringBootTest` slow down CI suites, and what lighter slice annotations should replace it?",
      a: "`@SpringBootTest` boots the entire application context, DB, and beans. Use `@WebMvcTest` for controller/validation tests and `@DataJpaTest` for repository query checks.",
    },
    {
      q: "How does `ResponseEntityExceptionHandler` + `@RestControllerAdvice` centralize clean API validation responses?",
      a: "Instead of scattering try/catch blocks across controllers, `@RestControllerAdvice` intercepts `MethodArgumentNotValidException` and domain exceptions globally into consistent HTTP status codes and RFC error payloads.",
    },
    {
      q: "When deploying Spring Boot inside Docker, why can JVM memory exceed the container limit and trigger OOMKill (`Exit Code 137`)?",
      a: "Heap (`-Xmx`) is only part of JVM memory—Metaspace, thread stacks, and direct off-heap buffers add overhead. Configure `-XX:MaxRAMPercentage=75.0` rather than assuming heap equals container RAM.",
    },
  ],
  angular: [
    {
      q: "Why does RxJS `switchMap` fix race conditions in Angular typeahead search, while `mergeMap` can corrupt order?",
      a: "`switchMap` automatically cancels the previous in-flight HTTP Observable whenever a new search keystroke arrives. `mergeMap` runs all requests concurrently and emits whichever responds last—overwriting newer queries.",
    },
    {
      q: "Why can mutating an array item in-place (`items.push(x)`) fail to update an Angular component using `ChangeDetectionStrategy.OnPush`?",
      a: "`OnPush` only triggers view checks when `@Input()` object *references* change, `async` pipes emit, or DOM events fire inside the component. Always emit immutable array/object copies (`[...items, x]`).",
    },
    {
      q: "What causes memory leaks in Angular components if you subscribe inside `ngOnInit`, and how do `async` pipe or `takeUntilDestroyed` prevent them?",
      a: "Long-lived streams (router events, timers, subjects) stay subscribed after the component is destroyed, holding closed-over DOM references in RAM. Using the `async` pipe or Angular's `takeUntilDestroyed()` auto-unsubscribes cleanly.",
    },
    {
      q: "What is the key behavioral difference between `Subject`, `BehaviorSubject`, and `ReplaySubject` in Angular state services?",
      a: "`Subject` only emits values pushed *after* subscribing; `BehaviorSubject` stores an initial value and emits the latest value immediately to new subscribers; `ReplaySubject(n)` replays the last `n` emissions.",
    },
    {
      q: "Why must Angular `HttpInterceptor` clone the `HttpRequest` (`req.clone(...)`) instead of mutating headers directly?",
      a: "Angular treats `HttpRequest` instances as immutable so retries or error interceptors can safely replay the exact original request without side-effect corruption.",
    },
    {
      q: "When should you use `CanActivate` vs `CanMatch` route guards in modern Angular?",
      a: "`CanActivate` decides access *after* loading lazy bundles, whereas `CanMatch` evaluates *before* downloading a lazy chunk or choosing between same-path role routes—saving bundle bandwidth and enabling clean fallback routing.",
    },
    {
      q: "Why does `ngOnChanges` NOT trigger when an `@Input()` object's nested property changes?",
      a: "Angular performs shallow `===` reference equality checks on `@Input()` bindings. Mutating `user.name` leaves the `user` reference unchanged, so `ngOnChanges` won't fire unless a new object reference is passed.",
    },
    {
      q: "How do Angular Signals improve granular reactivity compared to Zone.js dirty-checking?",
      a: "Zone.js triggers broad component-tree checks on async events. Signals track exact template signal reads, allowing fine-grained dependency updates and paving the way for zoneless Angular apps.",
    },
    {
      q: "Why is omitting `trackBy` (or `@for ... track`) on large `*ngFor` lists a major performance killer?",
      a: "Without a stable `track` key, replacing an array destroys and recreates every DOM node from scratch, losing focus, scroll position, and CSS transition states.",
    },
    {
      q: "What is the difference between `ViewEncapsulation.Emulated` and `None` regarding component CSS leaks?",
      a: "`Emulated` (default) scopes CSS rules with generated `_ngcontent-*` attributes so styles stay local. `None` injects rules globally into `<head>`, potentially overriding unrelated routes.",
    },
  ],
  "mean-stack": [
    {
      q: "In MEAN Stack, how do you prevent double CORS preflight issues when Angular sends JWT `Authorization` headers to Express?",
      a: "Ensure Express enables `cors()` with explicit `allowedHeaders: ['Content-Type', 'Authorization']` and responds `204` immediately to `OPTIONS` preflight requests before auth middleware rejects unauthenticated headers.",
    },
    {
      q: "Why does `angular-cli` proxy (`proxy.conf.json`) work in `ng serve` dev mode yet break after building `dist/` onto Node?",
      a: "`proxy.conf.json` belongs strictly to the webpack dev server. In production, either serve Angular static assets behind Nginx/Express on the same origin or point Angular `environment.prod.ts` to the full HTTPS API domain.",
    },
    {
      q: "How do Angular `HttpInterceptor` + Express Refresh Token cookies coordinate seamlessly when concurrent API calls receive `401`?",
      a: "Without coordination, 5 parallel dashboard calls getting `401` fire 5 simultaneous refresh calls. Queue concurrent failed requests behind a single shared `BehaviorSubject` refresh lock so refresh runs once and replays all 5 cleanly.",
    },
    {
      q: "Why should MongoDB aggregation `$match` always appear BEFORE `$lookup` and `$unwind` in Express analytics endpoints?",
      a: "Filtering early (`$match`) utilizes collection indexes and shrinks intermediate document counts drastically before memory-heavy joins (`$lookup`) and array expansion (`$unwind`) execute.",
    },
    {
      q: "What breaks when Angular Reactive Forms send optional empty string `''` fields into Mongoose schemas expecting `Number` or `enum`?",
      a: "Empty HTML inputs submit `''` instead of `undefined`, failing Mongoose casting or enum validators. Normalize empty strings in form submission DTOs or Mongoose pre-validate middleware.",
    },
    {
      q: "Why does deep-linking `/dashboard/orders/42` return `404` when Angular static assets are served by Express without a catch-all?",
      a: "Browser refreshes send `/dashboard/orders/42` to the Express server rather than Angular's client router. Add an Express fallback (`app.get('*', ...)` after `/api/*` routes) returning `index.html`.",
    },
    {
      q: "How does Mongoose `select: false` on password fields interact with `findOne()` during Express login?",
      a: "Setting `select: false` protects passwords across normal `GET` endpoints automatically. During login only, explicitly append `.select('+password')` so `bcrypt.compare()` can verify credentials.",
    },
    {
      q: "Why is `express.json({ limit: '10kb' })` important in production MEAN APIs?",
      a: "Unbounded JSON body parsing allows attackers to send multi-megabyte payloads that freeze Node's single-threaded parser or crash heap memory.",
    },
    {
      q: "What causes MongoDB `16MB` BSON document size crashes in social or order MEAN apps?",
      a: "Embedding unbounded growing arrays (e.g. comments, logs, click events) inside a single document eventually hits MongoDB's hard `16MB` limit. Model unbounded relations in separate referenced collections.",
    },
    {
      q: "Why should RxJS errors inside Angular services be caught inside inner `pipe(catchError(...))` rather than only top-level streams?",
      a: "An unhandled error terminates the parent Observable stream permanently (breaking button clicks/search streams). Catching errors inside the inner `switchMap(() => http.pipe(catchError(...)))` keeps the outer UI stream alive.",
    },
  ],
  "mern-stack": [
    {
      q: "Why can React stale closures inside `useEffect(() => setInterval(...), [])` keep reading initial `count = 0` forever?",
      a: "An empty `[]` dependency array runs the callback once and captures initial render state in its lexical closure. Either pass functional updates (`setCount(c => c + 1)`) or store latest mutable values in a `useRef`.",
    },
    {
      q: "What happens in MongoDB if you create a compound index `{ status: 1, createdAt: -1 }` and query ONLY by `createdAt`?",
      a: "MongoDB B-tree indexes follow the **leftmost prefix rule**. Filtering solely on `createdAt` without `status` skips the compound index and triggers a full collection scan (`COLLSCAN`).",
    },
    {
      q: "Why is offset pagination (`skip(page * limit)`) slow at page 5,000 in MongoDB, and how does cursor pagination fix it?",
      a: "`skip(100000)` still scans and discards 100,000 index keys on every request. Cursor pagination (`find({ _id: { $lt: lastId } }).sort({ _id: -1 }).limit(20)`) jumps directly via index in constant O(log n) time.",
    },
    {
      q: "How can synchronous `JSON.parse` or catastrophic Regex (ReDoS) freeze an entire Express server for all concurrent users?",
      a: "Node runs JavaScript on a single event-loop thread. A CPU-heavy regex backtracking attack or multi-MB synchronous parse blocks every other user's HTTP request until completion.",
    },
    {
      q: "Why does `Promise.all([p1, p2, p3])` drop results from `p1` and `p2` if `p3` rejects—and when do you use `Promise.allSettled`?",
      a: "`Promise.all` fails fast on the first rejection. For dashboards fetching independent microservices where partial failure is acceptable, `Promise.allSettled` returns all statuses cleanly.",
    },
    {
      q: "Why does storing React modal/filter state in `useState` lose context on browser Back navigation—and why does URL query state often work better?",
      a: "Local `useState` disappears on reload or Back clicks and cannot be bookmarked or shared. Syncing search filters/pagination with `URLSearchParams` makes browser navigation seamless.",
    },
    {
      q: "What subtle race condition occurs during inventory checkout in MongoDB without atomic operators or transactions?",
      a: "Two concurrent checkouts reading `stock = 1` in Node and both saving `stock = 0` oversell inventory. Use atomic `findOneAndUpdate({ _id, stock: { $gte: qty } }, { $inc: { stock: -qty } })` or multi-document ACID transactions.",
    },
    {
      q: "Why must Express `helmet()` and `trust proxy` be configured behind Nginx or cloud load balancers?",
      a: "Without `app.set('trust proxy', 1)`, Express sees the load balancer's local IP instead of real client IPs—breaking `express-rate-limit` (blocking ALL users as one IP) and `req.secure` cookie checks.",
    },
    {
      q: "How does React key prop `key={index}` corrupt input fields when items are filtered or reordered?",
      a: "React matches component state by `key`. Using array index causes removed items to shift state/uncontrolled input values onto the wrong row. Always use stable database `_id` keys.",
    },
    {
      q: "Why does Node.js `uncaughtException` require graceful process restart rather than continuing?",
      a: "After an uncaught exception, streams, locks, and in-memory closures remain in an undefined corrupted state. Log diagnostics, stop accepting new HTTP requests (`server.close()`), and let PM2/Docker restart cleanly.",
    },
  ],
  "microsoft-sharepoint": [
    {
      q: "Why does hitting SharePoint's 5,000-item List View Threshold break filtered views—and how do indexed columns resolve it?",
      a: "SQL Server locks table scans above 5,000 items to protect multi-tenant farm performance. Creating **indexed columns** on every `Filter`/`Sort` column and ensuring the first filter clause returns fewer than 5,000 rows restores view execution.",
    },
    {
      q: "What breaks governance when administrators grant Unique Permissions to thousands of individual files instead of folders/libraries?",
      a: "SharePoint caps unique permission scopes per list (`50,000` limit, recommended `< 5,000`). Excessive item-level ACL breaks cause severe query slowdown and fragile permission audits. Group access cleanly via libraries and SharePoint/Entra groups.",
    },
    {
      q: "How do Site Columns and Content Types make enterprise migrations drastically cleaner than local list columns?",
      a: "Local list columns duplicate metadata independently and fragment search managed properties. Site Columns & Content Types enforce centralized schema inheritance, consistent search crawls, and reusable Retention/Power Automate bindings.",
    },
    {
      q: "Why does a SharePoint Lookup column fail in Power Automate OData filters without the `Id` suffix or proper internal name?",
      a: "SharePoint displays friendly column names (with spaces `_x0020_`), while REST/OData requires exact static **Internal Names** and `ColumnName/Id eq 12` syntax for lookups.",
    },
    {
      q: "What causes Power Automate infinite update loops on SharePoint (`When an item is created or modified`)?",
      a: "If a flow triggered by `item modified` executes `Update item` on the same list item, SharePoint fires the trigger again recursively! Add a Trigger Condition (`@not(equals(...))`) or update only when a flag/status legitimately changed.",
    },
    {
      q: "How does Major/Minor Document Versioning interact with external guest sharing and storage quotas?",
      a: "Unbounded major versions store full file deltas/snapshots in site storage, eating tenant GB quotas quickly (`500` versions default on large Office docs). Cap major/minor version counts appropriately at library level.",
    },
    {
      q: "When building SPFx Web Parts, why should developers avoid querying `/_api/web/lists` inside `render()`?",
      a: "Calling REST APIs inside `render()` fires duplicate network requests on every React state change. Fetch data in `onInit()` / `componentDidMount()` / `useEffect()` using `@pnp/sp` or `SPHttpClient`.",
    },
    {
      q: "What is the key difference between a SharePoint Communication Site and a Team Site connected to Microsoft 365 Groups?",
      a: "Team Sites create an underlying M365 Group (Teams channel, shared mailbox, Planner) suited for internal collaboration, whereas Communication Sites are standalone portals optimized for broad read-only intranet publishing.",
    },
    {
      q: "Why can deleting a user's Microsoft 365 account break SharePoint workflows or site ownership?",
      a: "Orphaned personal flows or single-owner sites lose operational access when an employee leaves. Always assign multiple Site Collection Admins and use Service Accounts / Managed Identities for production SharePoint automation.",
    },
    {
      q: "How does SharePoint Managed Metadata differ from plain Choice columns across hub sites?",
      a: "Term Store Managed Metadata shares centralized hierarchies and synonyms globally across hub sites and search refiners, whereas Choice columns live isolated inside a single list.",
    },
  ],
  "react-native": [
    {
      q: "Why does `FlatList` start dropping frames on Android above 200 items, and how do `getItemLayout` / FlashList solve it?",
      a: "Without fixed heights, `FlatList` measures rows asynchronously during fast scrolling, causing blank frames. Defining `getItemLayout` (for fixed heights), memoizing items, or migrating to Shopify `FlashList` recycles views cleanly at 60fps.",
    },
    {
      q: "Why can React Native `Animated` stutter during heavy JS state updates unless `useNativeDriver: true` is enabled?",
      a: "Without `useNativeDriver`, every frame tick crosses the JS-to-Native bridge; heavy API parsing pauses animations. `useNativeDriver: true` (or Reanimated worklets) runs transforms and opacity directly on the native UI thread.",
    },
    {
      q: "Why does storing JWT tokens inside plain `AsyncStorage` fail security audits on iOS and Android?",
      a: "`AsyncStorage` stores unencrypted plaintext SQLite/JSON files accessible on rooted devices or backups. Always store auth tokens in OS Keychain / EncryptedSharedPreferences via `expo-secure-store` or `react-native-keychain`.",
    },
    {
      q: "What causes `KeyboardAvoidingView` to behave completely differently on Android vs iOS?",
      a: "iOS requires `behavior='padding'` on modals/screens, whereas Android already resizes the window via `windowSoftInputMode='adjustResize'`—applying `'padding'` on both platforms often double-pushes or clips buttons on Android.",
    },
    {
      q: "Why do `http://localhost:5000` API calls work in the iOS Simulator yet fail with Network Error on Android Emulator?",
      a: "Inside the Android Emulator, `localhost` refers to the emulator VM itself, not your host laptop! Use `10.0.2.2:5000` (or `adb reverse tcp:5000 tcp:5000`) during local Android debugging.",
    },
    {
      q: "What breaks when rendering dynamic `<Image source={{ uri }} />` without explicit `width` and `height`?",
      a: "Unlike local `require()` static images, remote URIs lack intrinsic dimensions before downloading—rendering at `0x0` invisible pixels unless explicit styles or `aspectRatio` are set.",
    },
    {
      q: "How does React Navigation `useFocusEffect` differ from `useEffect` on stack screens?",
      a: "In Stack Navigation, navigating forward keeps previous screens mounted in memory, so `useEffect([], [])` does NOT re-run when pressing Back. `useFocusEffect` runs every time the screen gains focus.",
    },
    {
      q: "Why does `console.log` inside release builds noticeably degrade React Native performance?",
      a: "Each `console.log` serializes objects across native bridges synchronously unless stripped in production via `babel-plugin-transform-remove-console`.",
    },
    {
      q: "What happens if an Android release APK fails to connect to HTTPS APIs on older Android devices?",
      a: "Missing intermediate TLS certificates on the server, strict `cleartextTrafficPermitted` rules for non-HTTPS staging URLs, or untrusted self-signed dev certificates cause native OkHttp handshakes to fail silently.",
    },
    {
      q: "How does React Native's New Architecture (JSI + Fabric + TurboModules) eliminate historical bridge bottlenecks?",
      a: "Instead of serializing asynchronous JSON messages over the old bridge, JSI exposes synchronous C++ host-object bindings directly to JavaScript—enabling instant layout reads and zero-copy native calls.",
    },
  ],
  "dotnet-angular": [
    {
      q: "In ASP.NET Core DI, what catastrophic runtime bug occurs if a `Singleton` service injects a `Scoped` DbContext?",
      a: "A `Scoped` DbContext should live only for one HTTP request, whereas a `Singleton` lives for the entire app lifetime—causing thread-safety crashes and stale EF tracking caches. ASP.NET Core blocks this at startup (`ValidateScopes`) unless bypassed.",
    },
    {
      q: "Why does `.ToList()` BEFORE `.Where()` on an EF Core `IQueryable` destroy database performance?",
      a: "Calling `.ToList()` executes `SELECT *` across the whole table into C# memory (`IEnumerable`) and filters in RAM instead of compiling SQL `WHERE` clauses (`IQueryable`) on SQL Server.",
    },
    {
      q: "Why can missing `.AsNoTracking()` on read-only EF Core queries double RAM and CPU overhead?",
      a: "By default, EF Core creates change-tracker snapshots of every fetched entity to detect `.SaveChanges()` edits. Adding `.AsNoTracking()` on `GET` queries skips snapshot overhead entirely.",
    },
    {
      q: "What is the subtle trap with `async void` methods in ASP.NET Core controllers or services?",
      a: "`async void` returns immediately to the caller and any exception thrown cannot be caught by `try/catch` or global exception middleware—crashing the entire Kestrel worker process! Always return `async Task`.",
    },
    {
      q: "How do `IOptions<T>`, `IOptionsSnapshot<T>`, and `IOptionsMonitor<T>` behave when `appsettings.json` changes at runtime?",
      a: "`IOptions<T>` reads once as a singleton (ignores live reloads); `IOptionsSnapshot<T>` reloads per scoped HTTP request; `IOptionsMonitor<T>` reloads dynamically for singletons via `OnChange` callbacks.",
    },
    {
      q: "Why does passing `CancellationToken` from ASP.NET Core controllers into EF Core (`ToListAsync(ct)`) save SQL Server resources?",
      a: "If a user closes the browser tab or cancels an Angular `switchMap` search halfway, Kestrel cancels the token and aborts the long-running SQL query immediately instead of wasting DB CPU.",
    },
    {
      q: "What causes SQL Server parameter sniffing slowdowns in Entity Framework or stored procedures—and how do you diagnose it?",
      a: "SQL Server caches an execution plan compiled for the first rare parameter value (e.g., an edge tenant with 5 rows), which performs horribly when reused for a giant tenant with 500k rows. Inspect actual vs estimated rows in execution plans.",
    },
    {
      q: "In Angular + .NET Core, why can Date/Time values shift by 5.5 hours (IST) across JSON serialization?",
      a: "Sending `DateTime` with `DateTimeKind.Unspecified` vs UTC causes browsers or `System.Text.Json` to interpret local offsets inconsistently. Store and emit strictly UTC (`DateTimeOffset` / ISO `Z`) and format locally in Angular.",
    },
    {
      q: "Why should EF Core `SaveChangesAsync()` NOT be called inside a `foreach` loop?",
      a: "Calling `SaveChangesAsync()` per item triggers separate database round-trips and partial commits on failure. Stage all inserts/updates via ChangeTracker and call `SaveChangesAsync()` once atomically.",
    },
    {
      q: "How does `Include()` + `ThenInclude()` in EF Core cause Cartesian Explosion—and how does `.AsSplitQuery()` fix it?",
      a: "Joining multiple 1-to-many collections multiplies returned row count (`A * B * C`). `.AsSplitQuery()` splits collection includes into clean sequential SQL queries without multiplying parent columns.",
    },
  ],
  reactjs: [
    {
      q: "Why does updating an object property directly (`user.name = 'A'; setUser(user)`) fail to re-render a React component?",
      a: "React compares state via `Object.is(prev, next)`. Since the mutated `user` reference is still identical to `prev`, React assumes nothing changed and bails out of rendering. Always spread a new reference (`{ ...user, name: 'A' }`).",
    },
    {
      q: "When is `useMemo` or `React.memo` actually harmful to performance?",
      a: "Memoizing trivial primitives or un-memoized inline prop callbacks adds comparison and memory allocation overhead on *every* render while still failing shallow equality checks.",
    },
    {
      q: "What is the critical difference between `useEffect` and `useLayoutEffect` when measuring DOM node dimensions?",
      a: "`useEffect` runs *after* browser paint (causing visible flicker if positioning tooltips/modals). `useLayoutEffect` runs synchronously *after* DOM mutations but *before* paint, preventing layout jumps.",
    },
    {
      q: "Why can React Context cause unexpected full-subtree re-renders—and how do you split Context cleanly?",
      a: "Passing a fresh `{ user, setUser }` object into `<Ctx.Provider value={{ user, setUser }}>` triggers every `useContext` consumer whenever the provider re-renders. Memoize the value object or separate state and dispatch contexts.",
    },
    {
      q: "What happens if you call Hooks conditionally (`if (isOpen) useEffect(...)`)?",
      a: "React stores hook state in a fixed per-component linked array indexed by call order. Skipping a hook shifts every subsequent hook slot, causing state mismatch crashes.",
    },
    {
      q: "How do Controlled vs Uncontrolled inputs behave when resetting a large multi-field form?",
      a: "Controlled inputs mirror React state (`value` + `onChange`) for live validation, whereas uncontrolled refs (`defaultValue`) rely on DOM state. Mixing `value={undefined}` then `'text'` throws React controlled/uncontrolled warnings.",
    },
    {
      q: "Why does `useRef` NOT trigger a component re-render when `ref.current` changes?",
      a: "`useRef` returns a persistent mutable box (`{ current }`) outside React's state scheduler—making it ideal for DOM elements, timer IDs, and previous-value tracking without render overhead.",
    },
    {
      q: "What causes React hydration mismatch warnings if SSR renders `Date.now()` or `window.innerWidth` directly?",
      a: "Server HTML differs from the browser's first client render pass, forcing React to discard SSR nodes or warn. Gate browser-only values inside `useEffect` so initial hydration matches 100%.",
    },
    {
      q: "How does React Error Boundary work—and which errors does it NOT catch automatically?",
      a: "Error Boundaries catch render, lifecycle, and constructor errors in child trees, but they do NOT catch errors inside async callbacks, `setTimeout`, or `onClick` event handlers (use `try/catch` there).",
    },
    {
      q: "Why should heavy derived totals (e.g., `cart.reduce(...)`) be computed inline during render rather than duplicated into separate `useState` + `useEffect`?",
      a: "Mirroring derived values in extra `useState` adds stale intermediate render frames and synchronization bugs. Compute derived values directly during render (memoized with `useMemo` only if expensive).",
    },
  ],
  "python-full-stack": [
    {
      q: "In Django ORM, why does `len(User.objects.all())` burn memory compared to `User.objects.count()`?",
      a: "`len(qs)` evaluates the entire QuerySet, fetching every row and instantiating Python model objects in RAM just to count them. `.count()` executes a lightweight `SELECT COUNT(*)` directly in MySQL/PostgreSQL.",
    },
    {
      q: "How do `select_related` and `prefetch_related` eliminate Django N+1 query disasters differently?",
      a: "`select_related` performs a SQL `INNER/LEFT JOIN` in one query for `ForeignKey` / `OneToOneField`. `prefetch_related` issues a second `WHERE id IN (...)` query and joins in Python for `ManyToMany` and reverse FK relations.",
    },
    {
      q: "Why can Django `F()` expressions prevent race conditions during concurrent counter increments (`views += 1`)?",
      a: "Standard `obj.views += 1; obj.save()` reads stale values into Python and overwrites concurrent updates. `F('views') + 1` pushes atomic arithmetic (`SET views = views + 1`) directly inside SQL.",
    },
    {
      q: "What breaks when forgetting `transaction.atomic()` around multi-step Django REST Framework payments or orders?",
      a: "Without `@transaction.atomic`, if step 2 fails after step 1 saved an order row, Django commits step 1 automatically (`autocommit` is on by default), leaving corrupted half-created database records.",
    },
    {
      q: "Why should DRF `ModelViewSet` validate query params and permissions per object (`has_object_permission`) rather than only `IsAuthenticated`?",
      a: "`IsAuthenticated` proves *who* you are, not *what* you own. Without object-level checks or queryset filtering (`queryset.filter(owner=request.user)`), any logged-in user can read or delete another user's ID (IDOR vulnerability).",
    },
    {
      q: "What happens if Django `DEBUG = True` stays enabled in production?",
      a: "Any unhandled `500` error prints local variables, settings keys, SQL queries, and file paths publicly in the browser, while Django also caches every SQL query in RAM until the worker leaks out of memory.",
    },
    {
      q: "In React + Django REST Framework, why does Axios `withCredentials: true` require specific CORS origins instead of `*`?",
      a: "Browsers reject `Access-Control-Allow-Origin: *` whenever `Allow-Credentials: true` is present. Specify exact frontend domains inside `CORS_ALLOWED_ORIGINS` alongside CSRF trusted origins.",
    },
    {
      q: "Why is Django `get_or_create()` still prone to `IntegrityError` under simultaneous duplicate API requests?",
      a: "Two concurrent requests can both see no matching row, then both run `INSERT`, colliding on the `UNIQUE` index. Wrap or catch `IntegrityError` cleanly with a retry lookup.",
    },
    {
      q: "How do DRF Serializer `validate_<field>` vs `validate()` methods differ in execution order?",
      a: "Field-level `validate_email()` runs per field first (only if type validation passes), while object-level `validate(attrs)` runs afterward for cross-field rules like `password === confirm_password`.",
    },
    {
      q: "Why does serving Django media uploads via `static()` fail once `DEBUG = False` with Gunicorn?",
      a: "Django refuses to serve static/media routes efficiently in production. Always route `/static/` (collected via `collectstatic`) and `/media/` through Nginx, WhiteNoise, or S3 storage.",
    },
  ],
  "nextjs-development": [
    {
      q: "In Next.js App Router, why does importing a Client Component inside a Server Component work—yet importing a Server Component directly inside a `'use client'` file turn it into a Client Component?",
      a: "Adding `'use client'` creates a module boundary: anything imported directly into a Client module gets bundled into browser JS. To nest Server Components inside Client wrappers (like modals/tabs), pass them via `children` props.",
    },
    {
      q: "Why can Next.js `generateStaticParams` + dynamic `headers()` or `cookies()` crash a static build?",
      a: "Reading per-request headers/cookies opts a route into dynamic runtime rendering, conflicting with static export assumptions. Isolate authenticated user reads inside dynamic segments or Client hooks while keeping SEO landing pages static.",
    },
    {
      q: "What causes `'Hydration failed because the initial UI does not match'` when rendering user timezone dates or browser storage?",
      a: "Server Node processes render in UTC/server locale without `localStorage` or `window`. Delay client-only formatting until after mount (`useEffect`) or pass server timestamps cleanly.",
    },
    {
      q: "How do `revalidatePath`, `revalidateTag`, and `cache: 'no-store'` differ for CMS-driven Next.js pages?",
      a: "`no-store` bypasses cache on every request (higher DB load); `revalidatePath`/`revalidateTag` serve fast cached HTML while purging stale entries on-demand the instant an admin saves CMS changes.",
    },
    {
      q: "Why does `next/link` prefetching sometimes trigger unexpected API hits or slow dev navigation?",
      a: "In production, `<Link>` prefetches visible viewport route RSC payloads automatically unless `prefetch={false}` is set—helpful for instant page switches, but costly on pages with hundreds of dynamic links if uncached.",
    },
    {
      q: "Why should Next.js Route Handlers validate `params` with `await params` in Next.js 15?",
      a: "Next.js 15 transitioned `params` and `searchParams` to asynchronous Promises across pages, metadata, and route handlers so partial/streaming rendering doesn't block synchronously on route parameters.",
    },
    {
      q: "Why does placing secrets inside `NEXT_PUBLIC_*` environment variables expose them publicly?",
      a: "Next.js inlines every `NEXT_PUBLIC_` variable literally into client JS chunks during build. Only prefix public endpoints/analytics IDs; keep DB URLs, SMTP keys, and API tokens strictly un-prefixed on the server.",
    },
    {
      q: "What happens if Next.js Middleware matches static `_next/static` or image paths accidentally?",
      a: "Running auth redirects or heavy checks on `_next/static`, `/images`, or `/favicon.ico` breaks stylesheets, chunks, and assets. Always exclude static asset paths in `export const config = { matcher: [...] }`.",
    },
    {
      q: "Why is `next/image` rejecting external image URLs with `Invalid src prop`—and why avoid wildcard hostnames blindly?",
      a: "Next.js requires explicit `remotePatterns` inside `next.config` to prevent SSRF proxy abuse where attackers fetch arbitrary internal network URLs through `/_next/image`.",
    },
    {
      q: "How does `permanentRedirect()` (HTTP 308/301) preserve SEO equity differently from client `router.push()`?",
      a: "Search crawlers follow server-side `301`/`308` permanent redirects immediately and consolidate old link equity to the new canonical URL, whereas `router.push()` only runs in JS after returning HTTP `200` on the stale URL.",
    },
  ],
  "react-native-app-development": [
    {
      q: "Why does enabling the **Hermes** JavaScript engine dramatically slash React Native Android startup time (TTI) and memory usage?",
      a: "Hermes precompiles JavaScript into lightweight bytecode at build time rather than parsing multi-megabyte raw JS bundles on device launch—cutting cold-start latency and reducing heap footprint significantly.",
    },
    {
      q: "Why do `myapp://` custom scheme Deep Links fail smoothly when the app isn't installed—and how do **Universal Links (iOS) / App Links (Android)** solve it?",
      a: "Custom URI schemes trigger broken browser errors if uninstalled. Verified HTTPS App Links/Universal Links (`apple-app-site-association` & `assetlinks.json`) open the installed app seamlessly or fall back cleanly to the live web URL / Store page.",
    },
    {
      q: "How do **React Native Reanimated Worklets** avoid frame drops during swipe-to-dismiss gestures compared to standard JS pan responders?",
      a: "Reanimated executes `worklet` gesture callbacks synchronously right on the **Native UI Thread** at 60–120fps without waiting for asynchronous JS event-loop ticks across the bridge.",
    },
    {
      q: "Why does replacing `AsyncStorage` with **MMKV** boost app boot speeds for persisted user preferences and Redux hydration?",
      a: "MMKV uses memory-mapped C++ JSI bindings (~30x faster synchronous read/write) instead of asynchronous serialized JSON disk bridges.",
    },
    {
      q: "What breaks iOS **Push Notifications (FCM + APNs)** on real iPhones even when Android notifications work flawlessly?",
      a: "Simulators lack APNs hardware tokens, and production iOS builds fail silently unless APNs Auth Key (`.p8`) is uploaded to Firebase, Push Notifications capability is enabled in Xcode, and `UNUserNotificationCenter` permissions are requested properly.",
    },
    {
      q: "How do **EAS Update / OTA JS Bundles** ship urgent UI bug fixes instantly without App Store review—and when do they STILL require a full native Store binary build?",
      a: "OTA pushes updated JS/assets cleanly for UI & API fixes, but ANY change touching `Info.plist`, `AndroidManifest.xml`, permissions, or adding native C++/Swift/Kotlin SDK modules MUST compile a fresh native Store binary!",
    },
    {
      q: "Why can React Native **Offline-First Apps** lose user edits on flaky commutes unless queueing optimistic mutations reliably?",
      a: "Failing `fetch` calls discard form work unless queued persistently with NetInfo connectivity listeners, retry backoff, and conflict-safe `updatedAt` timestamps.",
    },
    {
      q: "Why does storing huge unresized camera photos directly in React Native JS state crash Android apps with OOM?",
      a: "Modern phone cameras capture 12–48 MP bitmaps consuming tens of megabytes in memory; compress/resize photos via native image compressors to upload dimensions (`e.g. 1200px`) before Base64 or multipart upload.",
    },
    {
      q: "What causes Apple **App Store Review Rejections** on mobile apps linking external web payment pages or requesting unused Camera permissions?",
      a: "Guideline 3.1.1 enforces IAP for digital content sold inside iOS apps, and leaving unused permissions (`NSPhotoLibraryUsageDescription` / background location) in native configs triggers immediate automated/manual rejections.",
    },
    {
      q: "How does testing **Biometric Authentication (FaceID / TouchID)** prevent trivial bypasses where client JS checks `if (biometricSuccess) login()`?",
      a: "A rooted device can hook simple JS boolean flags! Bind biometrics to OS Keystore/Keychain hardware-backed keys that only unlock a cryptographic refresh token or signed nonce upon genuine OS biometric success.",
    },
  ],
};
