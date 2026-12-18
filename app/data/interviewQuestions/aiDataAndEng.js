/**
 * Unique, uncommon, scenario-based technical interview questions & answers
 * for AI, Data Science, Data Analytics, Data Engineering & Database courses.
 * 10 bespoke questions per course.
 */

export const AI_DATA_AND_ENG_INTERVIEW_QA = {
  "data-analytics": [
    {
      q: "Why does `SELECT COUNT(*)` return a higher number than `SELECT COUNT(discount)` after a `LEFT JOIN`, and when does putting a filter on the right table silently convert it into an `INNER JOIN`?",
      a: "`COUNT(*)` counts every row including `NULL` right-side matches, whereas `COUNT(col)` ignores `NULL`s. Furthermore, placing `WHERE right.status = 'Active'` filters out unmatched `NULL` rows—silently turning your `LEFT JOIN` into an `INNER JOIN`. Move right-table conditions inside the `ON` clause instead.",
    },
    {
      q: "What is the trap when comparing `RANK()`, `DENSE_RANK()`, and `ROW_NUMBER()` on tied revenue figures inside executive KPI dashboards?",
      a: "If two regions tie at #2: `ROW_NUMBER()` arbitrarily assigns `2` and `3`, `RANK()` assigns both `2` and skips to `4`, while `DENSE_RANK()` assigns both `2` and next `3`. Choosing the wrong function causes top-N filters (`<= 3`) to drop or skip tied business leaders.",
    },
    {
      q: "Why can `AVERAGE` of monthly averages give a completely wrong annual KPI in Excel or SQL (Simpson's Paradox / unweighted mean trap)?",
      a: "Averaging pre-computed percentages or monthly averages ignores sample sizes—giving a quiet 10-order month the same weight as a 10,000-order festive month. Always compute `SUM(revenue) / SUM(orders)` across raw granularity.",
    },
    {
      q: "In Excel, why does `VLOOKUP` break silently when columns are inserted—and how can `XLOOKUP`'s binary search mode (`search_mode = 2`) fail silently if data isn't sorted?",
      a: "`VLOOKUP` hardcodes column index integers (`3`), returning wrong columns when tables change. While `XLOOKUP` solves column shifts, enabling binary search on unsorted keys skips valid rows and returns wrong matches.",
    },
    {
      q: "Why does `df['col'] = df['col'].fillna(...)` or chained indexing `df[df.a > 0]['b'] = 1` trigger Pandas `SettingWithCopyWarning` and silently drop edits?",
      a: "Chained brackets first slice a temporary copy or view unpredictably, writing edits into garbage memory instead of the original DataFrame. Always use `.loc[row_mask, col_name] = value` in one step.",
    },
    {
      q: "How do you diagnose why a Power BI dashboard visual looks different from your SQL query totals?",
      a: "Check for implicit many-to-many or bi-directional relationships causing duplicate row counting, hidden report/page filters, non-matching date granularities, or `DISTINCTCOUNT` vs `COUNT` mismatches.",
    },
    {
      q: "When cleaning messy CSV datasets, why can mean imputation distort skewed salary or house-price metrics?",
      a: "Outliers pull the arithmetic mean far above typical values, biasing downstream dashboards and regressions. Inspect distribution skewness and prefer median imputation or domain-segmented grouping.",
    },
    {
      q: "Why does grouping by `MONTH(order_date)` instead of `DATE_TRUNC('month', order_date)` corrupt multi-year trend charts?",
      a: "`MONTH(order_date)` merges Jan 2024, Jan 2025, and Jan 2026 into a single 'January' bucket! Always truncate or format with year (`YYYY-MM`) before aggregating multi-year time series.",
    },
    {
      q: "What is data leakage during an analytics churn retrospective—and why do post-event timestamps break insights?",
      a: "Including fields populated *after* churn occurred (e.g. `cancellation_reason`, `refund_processed_date`) falsely predicts 99% accuracy while holding zero value for proactive retention ahead of churn.",
    },
    {
      q: "Why should Power Query transformations happen as far upstream as possible (Query Folding)?",
      a: "When Power Query folds steps (`Filter`, `Group By`, `Remove Columns`) back into native SQL on the database server, Power BI downloads tiny aggregated results instead of dragging millions of raw rows across RAM.",
    },
  ],
  "ai-and-machine-learning": [
    {
      q: "Why can a fraud detection model score 99.2% accuracy while catching ZERO actual fraud cases?",
      a: "On a 99.2% legitimate / 0.8% fraud imbalanced dataset, predicting 'Not Fraud' every time hits 99.2% accuracy! Evaluate Precision-Recall AUC (`PR-AUC`), F1, and cost-weighted recall thresholds rather than raw accuracy.",
    },
    {
      q: "What causes subtle data leakage if you apply `StandardScaler().fit_transform(X)` BEFORE `train_test_split`?",
      a: "Fitting normalization on the full dataset leaks test-set mean and variance into training scaling parameters—artificially inflating validation scores. Always call `.fit()` strictly on `X_train`, then `.transform()` on validation/test sets.",
    },
    {
      q: "Why does L1 (Lasso) regularization zero out feature weights cleanly while L2 (Ridge) shrinks them toward zero without sparsity?",
      a: "L1's diamond-shaped constraint corners intersect error contours along coordinate axes, driving irrelevant weights to exact zero; L2's circular constraint smoothly shrinks correlated coefficients proportionally.",
    },
    {
      q: "Why do tree-based models (Random Forest, XGBoost) NOT require feature scaling, while SVM, KNN, and Logistic Regression degrade heavily without it?",
      a: "Decision trees split features along monotonic thresholds independently per variable, unaffected by scale. Distance and gradient-step models (`KNN`, `SVM`, neural nets) get dominated by large-magnitude numeric columns unless scaled.",
    },
    {
      q: "What happens in Random Forest if `max_features` is set equal to all features (`n_features`)?",
      a: "Every tree splits on the exact same strongest predictors at the root, making trees highly correlated (essentially Bagged Trees) and losing the variance-reduction power of feature subsampling.",
    },
    {
      q: "Why can Random `KFold` cross-validation leak future information on stock, energy, or sales forecasting data?",
      a: "Random shuffling lets models train on Tuesday/Thursday data to 'predict' Wednesday, exploiting temporal autocorrelation. Always evaluate time series via walk-forward / expanding-window `TimeSeriesSplit`.",
    },
    {
      q: "In deep neural networks, why do Batch Normalization and Dropout behave completely differently during `.eval()` inference vs `.train()`?",
      a: "During training, BatchNorm normalizes using current mini-batch stats and Dropout randomly zeroes activations. During `.eval()`, Dropout turns off and BatchNorm uses frozen running mean/variance estimates—forgetting `model.eval()` ruins deterministic inference.",
    },
    {
      q: "Why does gradient descent stall when feeding unscaled features or poorly initialized weights into `sigmoid` / `tanh` networks?",
      a: "Large pre-activations saturate sigmoid/tanh tails where derivatives approach `0` (vanishing gradients). ReLU/GELU activations paired with He/Xavier initialization and residual connections preserve healthy gradient flow.",
    },
    {
      q: "What is the bias-variance trade-off when boosting depth (`max_depth`) too high in XGBoost without tuning `learning_rate` or `subsample`?",
      a: "Overly deep boosted trees memorize training noise sequentially, dropping training loss near zero while spiking validation error. Lower tree depth (`3–6`), shrink `learning_rate`, add `subsample`/`colsample_bytree`, and use early stopping.",
    },
    {
      q: "Why does high R-squared (`R^2`) alone fail to prove a linear regression model is valid or causal?",
      a: "Adding irrelevant predictors monotonically increases `R^2` (even random noise!), and non-linear curves can score high `R^2` while failing residual homoscedasticity/normality checks. Inspect Adjusted `R^2`, residual plots, and RMSE on holdout sets.",
    },
  ],
  "generative-ai": [
    {
      q: "Why does fixed-size character chunking break RAG accuracy on financial PDFs, and how do layout-aware / semantic chunking and parent-document retrieval fix it?",
      a: "Blind 500-character cuts slice tables, headers, and numbers mid-row, destroying context. Extracting markdown/table structures cleanly, embedding concise child chunks, and returning wider parent window sections preserves factual integrity.",
    },
    {
      q: "Why can pure dense vector cosine similarity miss exact product SKUs, error codes (`ERR_409`), or person names—and how does Hybrid Search fix it?",
      a: "Dense embeddings capture semantic paraphrases well but blur exact alphanumeric tokens. Combining BM25 lexical keyword matching with dense embeddings via Reciprocal Rank Fusion (RRF) captures both semantic meaning and exact identifiers.",
    },
    {
      q: "What is 'Lost in the Middle' inside long-context LLMs—and why shouldn't you blindly stuff 50 retrieved chunks into a 128k prompt?",
      a: "Attention quality degrades for facts buried in the middle of huge prompts while inflating latency and token bills. Retrieve top 20 candidates quickly, apply a Cross-Encoder reranker (`Cohere` / `BGE-Reranker`), and pass only the crisp top 4–6 chunks.",
    },
    {
      q: "How does KV-Cache grow during autoregressive Transformer decoding—and why does PagedAttention (vLLM) boost serving throughput?",
      a: "Each generated token attends to all prior Key/Value tensors; contiguous pre-allocation wastes huge GPU VRAM on variable-length prompts. PagedAttention manages KV-Cache in non-contiguous memory blocks like OS virtual memory, enabling higher concurrent batch sizes.",
    },
    {
      q: "Why does prompting 'Return ONLY valid JSON without markdown' still break in production ~2% of the time—and what guarantees 100% schema compliance?",
      a: "Prompt instructions are soft probabilities. Enforce Constrained Decoding / Structured Outputs (JSON Schema finite-state-machine token masking at logit sampling time) so illegal non-schema tokens have probability zero.",
    },
    {
      q: "How do you defend an enterprise RAG chatbot against Indirect Prompt Injection hidden inside retrieved web pages or resumes?",
      a: "Never mix untrusted retrieved documents into `system` instructions, constrain tool permissions strictly to the user's RBAC scope, validate outbound URLs/arguments programmatically, and require human confirmation for destructive tool actions.",
    },
    {
      q: "When building multi-agent systems (CrewAI / LangGraph), why can naive cyclic agent loops burn thousands of tokens infinitely?",
      a: "Two agents passing unresolved critiques back and forth loop forever without explicit max-step guards (`recursion_limit`), state termination predicates, and deterministic tool retry caps.",
    },
    {
      q: "How do you evaluate a RAG pipeline objectively beyond 'looks good' vibes (RAGAS / LLM-as-a-Judge)?",
      a: "Measure **Retrieval Recall / Precision** separately from **Faithfulness** (grounded strictly in retrieved chunks, zero hallucinated claims) and **Answer Relevance** against a curated golden Q&A benchmark.",
    },
    {
      q: "When should you choose Fine-Tuning (LoRA/QLoRA) vs RAG vs Prompt Engineering?",
      a: "Use **Prompting** for logic/formatting, **RAG** for dynamic/proprietary/citable knowledge that updates frequently, and **LoRA Fine-Tuning** when teaching specialized domain tone, strict compact behavior, or distilling smaller fast models.",
    },
    {
      q: "Why does setting `temperature = 0` still occasionally produce slightly non-deterministic outputs across API calls?",
      a: "Floating-point non-associativity in GPU parallel reductions and Mixture-of-Experts (MoE) routing batch dynamics across concurrent server requests can still flip near-tied top logits slightly.",
    },
  ],
  "python-for-data-analytics": [
    {
      q: "Why is vectorized NumPy/Pandas arithmetic 50x–100x faster than `.iterrows()` when processing 1 million rows?",
      a: "`.iterrows()` converts each row into a fresh Python `Series` with dynamic Python loop dispatch on every iteration. Vectorized column operations execute tight contiguous C/SIMD loops without Python interpreter overhead.",
    },
    {
      q: "What hidden trap happens when merging two DataFrames (`pd.merge`) that share duplicate non-unique keys?",
      a: "If `left` has 3 rows for `cust_id=10` and `right` has 4 rows, `pd.merge` silently emits a `3 x 4 = 12` row Cartesian explosion—inflating `SUM(revenue)` wildly! Validate key uniqueness via `validate='many_to_one'`.",
    },
    {
      q: "Why does `df['amount'].sum()` ignore `NaN` safely while `df['col1'] + df['col2']` turns valid numbers into `NaN`?",
      a: "Reduction methods like `.sum()` default to `skipna=True`, whereas binary element-wise operators (`+`, `-`) propagate `NaN` unless you write `df['col1'].add(df['col2'], fill_value=0)`.",
    },
    {
      q: "How does `np.nan == np.nan` evaluate in Python/Pandas—and why do `groupby()` operations drop `NaN` groups by default?",
      a: "Under IEEE-754 floating point rules, `NaN != NaN` is always true (`float('nan') == float('nan')` is `False`). And `df.groupby('region')` drops `NaN` keys unless `dropna=False` is passed—hiding missing-region revenue.",
    },
    {
      q: "Why should categorical string columns with low cardinality (e.g., `city`, `status` across 2M rows) be cast to `category` dtype?",
      a: "Storing repeated Python string objects per row consumes massive RAM; Pandas `category` stores integer codes pointing to a tiny lookup array, cutting memory up to 90% and speeding up `groupby`.",
    },
    {
      q: "What breaks when reading CSV phone numbers or postal codes (`00124`) with `pd.read_csv()` defaults?",
      a: "Pandas auto-infers numeric types, stripping leading zeroes (`124`) or turning 16-digit IDs into imprecise float64 scientific notation. Force `dtype={'pincode': str, 'account_id': str}` at load time.",
    },
    {
      q: "How do `groupby().transform('mean')` vs `groupby().agg('mean')` behave differently?",
      a: "`.agg()` collapses each group down to one summary row (smaller index), whereas `.transform()` broadcasts the group summary back to EVERY original row's index—ideal for computing `sales - group_avg` directly.",
    },
    {
      q: "Why can `pd.to_datetime('04/05/2026')` silently swap day and month across Indian vs US exports?",
      a: "Ambiguous `DD/MM/YYYY` vs `MM/DD/YYYY` strings parse inconsistently unless you pass explicit `format='%d/%m/%Y'` or `dayfirst=True`.",
    },
    {
      q: "When memory-mapping huge JSON/CSV analytics files, how does `chunksize=` in `read_csv()` prevent RAM crashes?",
      a: "Reading `pd.read_csv(path, chunksize=100_000)` streams manageable slices iteratively so you can filter/aggregate each chunk and concatenate tiny results without loading 8 GB into memory at once.",
    },
    {
      q: "Why does `df.sort_values()` preserve or break index numbers, and when should you chain `.reset_index(drop=True)`?",
      a: "Sorting keeps original row index labels attached, which causes weird alignment bugs when assigning unindexed NumPy arrays or slicing with `.loc` vs `.iloc`. Resetting with `drop=True` avoids adding an unwanted `'index'` column.",
    },
  ],
  "power-bi": [
    {
      q: "Why does `CALCULATE(SUM(Sales[Amount]), Sales[Category] = 'Tech')` overwrite existing Category slicers, and how does `KEEPFILTERS()` change it?",
      a: "`CALCULATE` filter arguments replace any conflicting filter on the same column by default—causing every bar in a Category chart to show the exact same `'Tech'` total! Wrapping in `KEEPFILTERS(...)` intersects instead of overwriting.",
    },
    {
      q: "What is Context Transition inside a DAX Calculated Column—and why can calling a Measure inside `SUMX` change results subtly?",
      a: "Measures wrap their expression in an implicit `CALCULATE`, converting current row context into filter context during iteration. Without careful awareness (or duplicate rows lacking primary keys), row-to-filter conversion aggregates unexpected subsets.",
    },
    {
      q: "Why does `SUM(Sales[Qty] * Sales[Price])` fail in DAX—requiring `SUMX` instead?",
      a: "`SUM()` accepts only a single column reference and cannot multiply row-by-row across two columns. Iterator `SUMX(Sales, Sales[Qty] * Sales[Price])` steps row-by-row over the table and sums the evaluated products.",
    },
    {
      q: "Why should you NEVER build Star Schema models with bi-directional cross-filtering enabled everywhere?",
      a: "Bi-directional relationships introduce ambiguous filter propagation paths, cause circular dependency errors across multiple fact tables, and hurt DAX engine performance. Keep relationships single-direction from Dimensions (`1`) -> Facts (`*`) and invoke `CROSSFILTER()` inside specific measures only when needed.",
    },
    {
      q: "How do `ALL()`, `ALLSELECTED()`, and `ALLEXCEPT()` behave differently inside `% of Total` DAX measures?",
      a: "`ALL(Table)` clears every filter including external page/report slicers (`Grand Total`); `ALLSELECTED()` respects user slicers while ignoring only the visual's internal row/axis splits; `ALLEXCEPT()` strips all columns except the listed grouping keys.",
    },
    {
      q: "Why do Time Intelligence functions (`TOTALYTD`, `SAMEPERIODLASTYEAR`) silently return blanks if your Date table has gaps or datetime timestamps?",
      a: "DAX Time Intelligence requires a dedicated contiguous **Date Dimension** covering complete Jan 1–Dec 31 calendar spans with zero missing dates and pure `Date` data type (marked as Date Table).",
    },
    {
      q: "When connecting Power BI to large enterprise databases, what trade-offs decide Import vs DirectQuery vs Composite modes?",
      a: "Import caches compressed VertiPaq columns in RAM for sub-second visuals and full DAX support; DirectQuery hits live SQL tables for real-time freshness or massive TB scale at the cost of slower visuals and restricted Power Query/DAX steps.",
    },
    {
      q: "How does `DIVIDE(Numerator, Denominator, 0)` differ from `Numerator / Denominator` on sparse matrices?",
      a: "`DIVIDE()` handles zero/blank denominators gracefully without throwing `Infinity`, and—critically—only materializes non-blank rows cleanly without forcing the storage engine to render millions of empty `0` matrix cells.",
    },
    {
      q: "Why does Row-Level Security (RLS) configured on a Dimension table NOT secure direct users if relationships point the wrong way or users hold Workspace Contributor/Member roles?",
      a: "RLS rules ONLY restrict Workspace **Viewers**—Admins, Members, and Contributors bypass RLS completely! Also ensure single-direction filtering propagates cleanly from the secured dimension down to fact tables.",
    },
    {
      q: "Why does reducing high-cardinality timestamps into separate `Date` and `Time` columns shrink a `.pbix` file dramatically?",
      a: "VertiPaq uses dictionary/run-length columnar compression. Splitting `1,000,000` unique `datetime` values into `1,095` distinct dates + `1,440` distinct minutes drops dictionary cardinality by orders of magnitude.",
    },
  ],
  tableau: [
    {
      q: "In Tableau's Order of Operations, why do Dimension Filters get ignored by `FIXED` LOD expressions—and how do Context Filters change it?",
      a: "`FIXED` Level-of-Detail expressions evaluate BEFORE regular Dimension Filters! If you filter by Region on the shelf, `FIXED [Category]` still computes nationwide totals unless you promote the Region filter to a **Context Filter** (gray pill).",
    },
    {
      q: "How do `FIXED`, `INCLUDE`, and `EXCLUDE` LOD expressions solve granularity mismatches cleanly?",
      a: "`FIXED` locks aggregation to exact named dimensions independent of visual pills; `INCLUDE` computes finer detail below visual pills before rolling up; `EXCLUDE` omits dimensions currently in the view (e.g. comparing bar vs pane average).",
    },
    {
      q: "Why do Data Blends in Tableau turn secondary-source dimensions into `*` asterisks?",
      a: "Data Blending executes a post-aggregation left join at the sheet level. Whenever a secondary blended table contains multiple distinct child values matching one primary row, Tableau cannot pick one and displays `*`—use **Relationships (Noodles)** or Joins instead.",
    },
    {
      q: "What is the key difference between Tableau Joins vs Relationships (the orange 'Noodle' layer)?",
      a: "Classic Joins flatten tables upfront at a fixed grain (often inflating measures via many-to-many rows). Relationships preserve each table's native granularity and issue smart context-aware joins dynamically per worksheet.",
    },
    {
      q: "Why does a Top 10 Customer filter show fewer than 10 bars when combined with a Year filter?",
      a: "Top-N filters execute BEFORE normal Dimension filters in Tableau's Order of Operations—so Tableau finds Top 10 customers all-time first, then drops those who bought nothing in the filtered Year! Right-click the Year filter -> **Add to Context**.",
    },
    {
      q: "Why can Table Calculations (`INDEX()`, `WINDOW_SUM()`, `RUNNING_TOTAL()`) break mysteriously when dragging dimensions onto Color or Detail?",
      a: "Table Calculations compute strictly across the worksheet layout (`Addressing` vs `Partitioning`). Adding an unconfigured pill alters 'Compute Using Table (Across)' unless partitioning fields are explicitly pinned via Edit Table Calculation.",
    },
    {
      q: "What causes Tableau's `'Cannot mix aggregate and non-aggregate arguments'` error inside `IF` statements?",
      a: "Writing `IF [Region] = 'South' THEN SUM([Sales]) END` compares a row-level dimension with an aggregated `SUM()`. Wrap row dimensions in `ATTR([Region])` or push the `IF` inside `SUM(IF [Region] = 'South' THEN [Sales] END)`.",
    },
    {
      q: "When publishing workbooks to Tableau Server/Cloud, why are Extracts (`.hyper`) dramatically faster than Live Connections on complex dashboards?",
      a: "Hyper is an in-memory columnar data engine optimized specifically for Tableau's analytic queries, eliminating slow network latency, DB contention, and unindexed SQL scans.",
    },
    {
      q: "How do Parameter Actions enable dynamic metric switching or benchmark comparison lines without duplicating sheets?",
      a: "Clicking or selecting marks updates a Parameter dynamically via Dashboard Parameter Actions—recalculating calculated fields, reference lines, or sheet-swapping formulas interactively in real time.",
    },
    {
      q: "Why should you prefer discrete vs continuous date pills (`DATETRUNC` green vs `DATEPART` blue) deliberately?",
      a: "Blue discrete `DATEPART('month', Date)` merges all years into 12 categorical headers (`Jan..Dec`), while green continuous `DATETRUNC('month', Date)` plots an unbroken chronological timeline axis across multiple years.",
    },
  ],
  sas: [
    {
      q: "What is the subtle trap when using SAS `MERGE` without checking for duplicate BY-variable keys across BOTH datasets?",
      a: "Unlike SQL `JOIN` (which performs a Cartesian product on many-to-many keys), SAS `DATA step MERGE` pairs rows sequentially one-for-one up to the longer group, silently misaligning unmatched records and issuing a `MERGE statement has more than one data set with repeats of BY values` note—always use `PROC SQL` for many-to-many joins.",
    },
    {
      q: "Why does `WHERE` inside a `SET` step outperform subsetting `IF` inside a `DATA` step—and when can `WHERE` NOT be used?",
      a: "`WHERE` filters rows inside the input buffer *before* SAS loads them into the Program Data Vector (PDV), cutting I/O heavily. However, `WHERE` cannot reference new variables created later in the DATA step or automatic `_N_`—requiring `IF` there.",
    },
    {
      q: "What causes variables created inside a SAS `DATA` step to unexpectedly keep previous row values without `RETAIN`—when using `SUM` statement `total + amount`?",
      a: "Normal assignment `total = total + amount;` resets `total` to missing `.` at the top of every iteration unless `RETAIN` is declared—AND propagates missing if `amount` is `.`. The sum statement `total + amount;` implicitly retains `total` initialized at `0` AND treats missing `amount` as `0`!",
    },
    {
      q: "In clinical/enterprise SAS, why does `MISSING` (`.`) evaluate as LESS THAN every negative number (`-999999`)?",
      a: "SAS stores numeric missing values (`.`, `._`, `.A–.Z`) as the lowest possible numbers on the sort scale! Writing `IF age < 18 THEN group = 'Child';` classifies missing ages as `'Child'` unless you explicitly guard `IF 0 <= age < 18` or `NOT MISSING(age)`.",
    },
    {
      q: "What is the difference between `CALL SYMPUT` / `CALL SYMPUTX`—and why do macro quotes/whitespace break `&var` comparisons?",
      a: "`CALL SYMPUT` preserves leading/trailing formatted blanks (`'   42'`), breaking string equality or dynamic filenames. `CALL SYMPUTX` strips leading/trailing spaces automatically.",
    },
    {
      q: "Why does resolving macro variable `&&var&i` require two ampersands (`&&`) inside SAS macro loops?",
      a: "The macro processor scans left-to-right per pass: `&&` resolves to one `&` while `&i` resolves to `1` on pass 1 (`&var1`), then pass 2 resolves `&var1` to its actual stored value.",
    },
    {
      q: "How do `FIRST.var` and `LAST.var` work—and why does forgetting `BY` sorting crash them?",
      a: "`FIRST.` and `LAST.` flags (`1` or `0`) only exist when `BY` processing runs, which requires datasets to be pre-sorted (or indexed) in ascending/descending order—otherwise SAS throws a sorting runtime error.",
    },
    {
      q: "Why is `LENGTH var $ 50;` BEFORE the `SET` statement critical when concatenating or altering existing character columns?",
      a: "SAS fixes a variable's byte length the *very first time* the compiler sees it during compilation. If `SET` reads a 10-byte column first, assigning a 30-character string later silently truncates after 10 chars!",
    },
    {
      q: "When summarizing datasets, why does `PROC MEANS` with `NWAY` prevent confusing extra rollup rows?",
      a: "By default, `PROC MEANS` outputs every combination of `CLASS` margins (`_TYPE_ = 0, 1, 2...`). Adding `NWAY` restricts output strictly to the highest interaction level (`_TYPE_` max).",
    },
    {
      q: "In `PROC SQL`, why does omitting `FEEDBACK` hide wildcard expansions—and how do `COALESCE` + `CALCULATED` save intermediate passes?",
      a: "`CALCULATED alias` lets `SELECT` or `WHERE` reuse a newly computed column alias cleanly inside the exact same `PROC SQL` query instead of repeating formulas or subqueries.",
    },
  ],
  "r-programming": [
    {
      q: "What subtle vector-recycling bug happens when running `c(1, 2, 3, 4) + c(10, 20)` vs `c(1, 2, 3) + c(10, 20)` in R?",
      a: "R silently recycles shorter vectors! When the longer length is an exact multiple (`4` vs `2`), R adds `c(10, 20, 10, 20)` with ZERO warnings; when `3` vs `2`, it still computes with only a non-fatal warning—causing silent math bugs.",
    },
    {
      q: "Why does extracting `df[, 'col']` return a vector on multi-column data.frames, while `df[, c('a', 'b')]` returns a data.frame?",
      a: "Base R `data.frame` defaults to `drop = TRUE`, collapsing 1-column selections down into atomic vectors—which breaks downstream functions expecting 2D data frames! Use `drop = FALSE` or `tibble` (`dplyr::select()`), which never drops dimensions unexpectedly.",
    },
    {
      q: "Why does `as.numeric(factor_var)` on a factor containing numeric labels (`c('10', '20')`) return `1, 2` instead of `10, 20`?",
      a: "R factors store underlying integer codes (`1, 2, ...`) mapped alphabetically to character levels. Calling `as.numeric()` directly reads the internal integer codes! Always convert via `as.numeric(as.character(factor_var))`.",
    },
    {
      q: "What is the key difference between `lapply()`, `sapply()`, and `vapply()` inside production R scripts?",
      a: "`lapply` always returns a list; `sapply` tries to simplify output into a vector/matrix (dangerously unpredictable if one element varies in length!); `vapply` enforces an explicit return template (`FUN.VALUE`), catching unexpected types immediately.",
    },
    {
      q: "Why does R copy objects lazily (`Copy-on-Modify`)—and why does growing a vector inside a `for` loop (`res <- c(res, x)`) become O(n^2) slow?",
      a: "Appending inside a loop copies the entire vector on every single iteration. Pre-allocate output vectors upfront (`vector('numeric', n)`) or use vectorized/purrr functions.",
    },
    {
      q: "In `dplyr`, why do grouped calculations (`group_by(dept) %>% mutate(...)`) behave differently if you forget `ungroup()` afterwards?",
      a: "Remaining grouping attributes silently apply row-wise or group-wise scopes to future `summarise()`, `slice()`, or `mutate()` steps downstream. Always add `.groups = 'drop'` or `ungroup()` cleanly.",
    },
    {
      q: "Why does `NA == NA` return `NA` instead of `TRUE` in R—and why does `x == NA` fail in `filter()`?",
      a: "`NA` represents an unknown value; comparing unknowns yields unknown (`NA`). Always test missingness with `is.na(x)` (or `%in%` which handles comparisons cleanly without returning `NA`).",
    },
    {
      q: "In `ggplot2`, why does `aes(color = 'blue')` draw RED points instead of blue?",
      a: "Anything inside `aes(...)` maps data values to scales, so R treats `'blue'` as a 1-level categorical variable assigned ggplot's first default hue (coral red)! Static styling colors go *outside* `aes()`, directly inside `geom_point(color = 'blue')`.",
    },
    {
      q: "How do `data.table` `:=` in-place updates avoid full-table copies compared to `dplyr` on 10M+ rows?",
      a: "`data.table` mutates columns directly by reference in memory (`DT[, new := a + b]`), avoiding full data-frame reallocation when transforming multi-gigabyte datasets.",
    },
    {
      q: "Why is `0.1 + 0.2 == 0.3` `FALSE` in R, and what function prevents floating-point test failures?",
      a: "IEEE-754 binary floating-point rounding produces `0.30000000000000004`. Compare floats with `dplyr::near(a, b)` or `all.equal(a, b)` using tolerance rather than `==`.",
    },
  ],
  "data-analyst-with-microsoft-azure": [
    {
      q: "In Azure Data Factory + Power BI analytics pipelines, why should heavy SQL aggregations run in Azure SQL/Synapse Views before Power BI ingests them?",
      a: "Pre-aggregating raw billion-row transaction logs into clean analytical views or Star Schema fact tables keeps Power BI Import memory tiny, refreshes fast, and preserves Query Folding.",
    },
    {
      q: "Why does `WHERE YEAR(order_date) = 2026` inside Azure SQL prevent index usage (non-SARGable predicate), and how do you rewrite it?",
      a: "Wrapping a column in a function forces SQL Server to scan every row to evaluate `YEAR(...)`. Rewrite as a range predicate `WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'` so B-tree index seeks activate.",
    },
    {
      q: "What is the key difference between Azure SQL Database vs Azure Synapse Serverless SQL Pools for analysts querying Parquet files?",
      a: "Azure SQL Database is a managed OLTP/mid-sized relational engine storing rows inside DB storage; Synapse Serverless queries Parquet/CSV files sitting directly inside ADLS Gen2 Data Lake storage with pay-per-TB scanned.",
    },
    {
      q: "In Azure Data Factory Copy Activity, why can schema drift break automated daily analytics tables—and how do you guard against it?",
      a: "Upstream apps adding/renaming CSV columns fail strict SQL table column mappings. Validate schema contracts via Get Metadata / Data Flow explicit mapping, or stage into raw Parquet before typed Silver transformations.",
    },
    {
      q: "Why does Incremental Refresh in Power BI fail on Azure SQL if `RangeStart` and `RangeEnd` parameters filter text date strings instead of native `DateTime`?",
      a: "Power BI Incremental Refresh partitions specifically require `DateTime` parameters (`RangeStart`/`RangeEnd`) paired with foldable datetime comparisons; casting dates to strings breaks folding and forces full reloads.",
    },
    {
      q: "What happens if Power BI Gateway credentials expire or IP firewall rules on Azure SQL block `'Allow Azure services'`?",
      a: "Scheduled cloud refreshes fail even though `.pbix` works locally in Power BI Desktop! Whitelist Power BI Service / Private Endpoint / On-Premises Data Gateway cleanly and store credentials via Managed Identity or Service Principal.",
    },
    {
      q: "When writing analytical SQL window queries (`SUM(amt) OVER (PARTITION BY cust ORDER BY dt)`), why does adding an `ORDER BY` silently change the default window frame?",
      a: "Without `ORDER BY`, `OVER(PARTITION BY cust)` sums the entire partition. Adding `ORDER BY dt` defaults the frame to `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`—computing a running cumulative total (and tying duplicate dates together unless `ROWS` is specified)!",
    },
    {
      q: "How do Managed Identities in Azure replace hardcoded SQL passwords inside analytics pipelines?",
      a: "Instead of storing expiring connection strings/passwords in pipeline variables, ADF/Synapse authenticates directly via Microsoft Entra ID Managed Identity with least-privilege DB roles.",
    },
    {
      q: "Why does exporting wide Azure Analytics joins as CSV instead of Parquet slow down downstream Python/Power BI consumers?",
      a: "CSV lacks column types, compression, and columnar pruning—forcing consumers to scan every byte of unused columns and re-infer data types slowly.",
    },
    {
      q: "In Power BI + Azure Monitor, how do you spot whether a slow dashboard is bottlenecked by DAX formulas vs slow Azure SQL queries?",
      a: "Use Power BI Desktop **Performance Analyzer** to compare `DAX Query` time vs `DirectQuery` SQL duration vs `Visual Display`, then capture generated SQL inside SQL Profiler / Query Store.",
    },
  ],
  "data-engineering-with-microsoft-azure": [
    {
      q: "In Azure Data Lake Gen2 + Databricks, why does writing thousands of tiny 5 KB Parquet files ('Small Files Problem') cripple Spark query speed—and how does Delta Lake solve it?",
      a: "Spark spends more time opening file metadata headers and scheduling tasks than reading bytes. Delta Lake's `OPTIMIZE` (bin-compaction) + Z-Ordering merges small files into ~128 MB–1 GB columnar files with data skipping statistics.",
    },
    {
      q: "In PySpark, what is the critical difference between Wide vs Narrow transformations (`filter`/`withColumn` vs `groupBy`/`join`) regarding Shuffle?",
      a: "Narrow transformations process each partition independently without moving data across network nodes. Wide transformations require shuffling matching keys across executors over the network—the #1 cause of Spark OOM and latency spikes.",
    },
    {
      q: "Why can joining a 10 GB DataFrame with a skewed key (`NULL` or `'UNKNOWN'` holding 40% of rows) leave 99 Spark tasks done and 1 task stuck forever?",
      a: "Data skew sends millions of `NULL` rows to a single executor partition, exhausting its memory/disk. Mitigate via Adaptive Query Execution (AQE skew join), salting skewed keys, or broadcasting small dimension tables (`broadcast(dim_df)`).",
    },
    {
      q: "How does ADLS Gen2 Hierarchical Namespace differ from standard Azure Blob Storage for big data engines?",
      a: "Flat Blob Storage fakes folders via `/` prefixes, turning a directory rename or delete on 100k Spark partitions into 100k slow metadata operations. ADLS Gen2 Hierarchical Namespace enables true atomic `O(1)` directory renames and POSIX ACLs.",
    },
    {
      q: "How do Slowly Changing Dimensions (SCD Type 1 vs Type 2) get implemented atomically inside Databricks Delta Lake?",
      a: "SCD Type 1 overwrites current values directly; SCD Type 2 preserves full historical audit versions (`effective_from`, `effective_to`, `is_current`) atomically in one transaction using Delta `MERGE INTO`.",
    },
    {
      q: "Why does `df.collect()` or converting huge PySpark tables with `.toPandas()` crash Databricks driver nodes?",
      a: "Worker executors distribute terabytes safely across the cluster, whereas `.collect()` / `.toPandas()` pulls ALL data back onto the single Driver JVM/Python RAM, triggering immediate Driver OOM.",
    },
    {
      q: "In Azure Data Factory, when should you choose Copy Activity vs Mapping Data Flows vs Databricks Notebooks?",
      a: "Use **Copy Activity** for fast raw ELT ingestion; **Mapping Data Flows** for visual low-code Spark transforms at moderate complexity; **Databricks Notebooks** when you need custom Python/PySpark unit testing, Delta Lake MERGE, or complex ML/streaming logic.",
    },
    {
      q: "In Azure Synapse Dedicated SQL Pools, how do choosing `HASH` vs `ROUND_ROBIN` vs `REPLICATE` table distributions impact query speed?",
      a: "Wrong `HASH` keys create data movement shuffles across all 60 compute distributions! `REPLICATE` small dimensions (< 2 GB) onto every node, `HASH` huge fact tables on join keys, and use `ROUND_ROBIN` for fast staging loads.",
    },
    {
      q: "How does Medallion Architecture (`Bronze -> Silver -> Gold`) prevent silent downstream dashboard corruption?",
      a: "Bronze retains immutable raw audit history; Silver enforces deduplication, schema types, and quarantine rules (`expectations`); Gold exposes clean Star Schema business aggregates without re-reading raw messy files.",
    },
    {
      q: "What does `VACUUM` do in Delta Lake—and why does setting retention below `7 days` risk breaking running readers?",
      a: "Delta Lake keeps historical Parquet versions for Time Travel and concurrent snapshot isolation. Running `VACUUM` removes unreferenced older files; deleting files actively read by long-running queries crashes them unless safe retention holds.",
    },
  ],
  "data-engineering-with-gcp": [
    {
      q: "In Google BigQuery, why does Partitioning by date + Clustering by `customer_id, status` slash both query latency and TB-scanned billing?",
      a: "Partitioning skips entire unrelated date partitions at metadata pruning time, while Clustering physically co-locates sorted blocks within each partition so BigQuery scans only matching storage blocks instead of whole daily tables.",
    },
    {
      q: "Why is `SELECT * FROM giant_table LIMIT 10` STILL billed for a full table scan in BigQuery?",
      a: "BigQuery charges per byte read across referenced columns, and `LIMIT` only trims output *after* reading full columnar blocks! Select only required columns (or preview free via Storage Read / Console Preview).",
    },
    {
      q: "How do BigQuery nested `ARRAY<STRUCT<...>>` repeated fields outperform normalized 3-table SQL joins at petabyte scale?",
      a: "Storing order line items inside repeated `STRUCT` arrays preserves parent-child locality inside Capacitor columnar storage—eliminating expensive network shuffle joins while querying with lightweight `UNNEST()`.",
    },
    {
      q: "In Apache Airflow (Cloud Composer), why must you NEVER place database queries or heavy API calls at the top level of a DAG Python file?",
      a: "The Airflow scheduler parses and executes top-level DAG files every ~30 seconds! External calls at module scope hammer databases constantly and stall task scheduling. Put all execution logic strictly inside Operators / `@task` functions.",
    },
    {
      q: "What causes subtle bugs in Airflow if a task uses `datetime.now()` instead of Airflow's logical `data_interval_start` / `ds`?",
      a: "`datetime.now()` breaks idempotency when backfilling historical dates or retrying yesterday's failed run today! Always drive incremental SQL filters from Airflow's logical `ds` / `data_interval_start`.",
    },
    {
      q: "In Cloud Pub/Sub -> Dataflow streaming pipelines, how do Watermarks and Allowed Lateness handle mobile events arriving 2 hours offline?",
      a: "Event-time windowing groups records by when they *occurred* rather than processing arrival time; Watermarks estimate window completeness while `allowedLateness` emits updated panes cleanly when delayed packets trickle in.",
    },
    {
      q: "Why does BigQuery's `WRITE_TRUNCATE` vs `MERGE` choice matter for deduplicating late/at-least-once streaming batches?",
      a: "Pub/Sub guarantees at-least-once delivery (possible duplicates). Staging batches and applying idempotent `MERGE` (or `QUALIFY ROW_NUMBER() OVER(PARTITION BY event_id ORDER BY ingested_at DESC) = 1`) keeps analytics duplicate-free.",
    },
    {
      q: "When should you use BigQuery `EXTERNAL` tables on Cloud Storage vs native managed BigQuery tables?",
      a: "External tables avoid ingestion duplication for occasional ad-hoc Parquet scans on GCS, but miss BigQuery's Capacitor storage optimization, clustering pruning, and BI Engine acceleration—load hot tables natively.",
    },
    {
      q: "How does `XCom` fail in Airflow if you pass a 50 MB DataFrame between Python tasks?",
      a: "Airflow stores `XCom` payloads inside its small Postgres metadata database. Pass large datasets via Cloud Storage / BigQuery table paths and send ONLY the lightweight URI string in `XCom`.",
    },
    {
      q: "What is the purpose of BigQuery `QUALIFY` clause—and why do engineers prefer it over nested CTEs for deduplication?",
      a: "`QUALIFY` filters window function results directly (`QUALIFY ROW_NUMBER() OVER (...) = 1`) in a single readable query block without wrapping an extra subquery around `WHERE rn = 1`.",
    },
  ],
  snowflake: [
    {
      q: "Why does Snowflake separate storage from compute, and what does that change when two teams query the same tables?",
      a: "Storage holds compressed micro-partitions in cloud object storage, while each virtual warehouse is an independent compute cluster. Two teams can query the same data on separate warehouses without contending for the same CPU, and you can suspend a warehouse without unloading the data.",
    },
    {
      q: "When should you use `COPY INTO` versus Snowpipe?",
      a: "Use `COPY INTO` for scheduled or operator-run bulk loads from a stage. Use Snowpipe when files arrive continuously and should load automatically after they land in cloud storage, without waiting for the next batch window.",
    },
    {
      q: "What is a micro-partition, and why can a clustering key help a date-filtered dashboard query?",
      a: "Snowflake stores table data in immutable micro-partitions with min/max metadata. A clustering key organizes values so pruning can skip partitions that cannot match a filter such as `order_date`. That reduces bytes scanned on large analytics tables.",
    },
    {
      q: "Why store IoT JSON in a `VARIANT` column instead of flattening every field on ingest?",
      a: "`VARIANT` keeps the original semi-structured payload queryable with Snowflake JSON functions while the schema is still changing. You can flatten stable fields into relational columns later, without blocking ingestion of new attributes.",
    },
    {
      q: "What is the difference between scaling a virtual warehouse up and scaling it out?",
      a: "Scaling up increases the size of a single warehouse (more nodes per cluster) for a heavier query. Scaling out, on multi-cluster warehouses, adds clusters to run more concurrent queries. Size helps one large query; extra clusters help many users at once.",
    },
    {
      q: "How do roles, masking policies, and row access policies differ?",
      a: "Roles grant privileges on objects such as databases, schemas, and tables. A masking policy changes or hides column values based on the querying role. A row access policy filters which rows a role can see. They stack: a user can have table access and still see masked or filtered data.",
    },
    {
      q: "What can Time Travel recover that Fail-safe is not meant for day-to-day use?",
      a: "Time Travel lets you query or restore data as of a point within the retention window after an update, delete, or drop. Fail-safe is a further Snowflake-managed recovery period for disaster recovery, not a feature you query yourself for routine undos.",
    },
    {
      q: "How do Streams and Tasks support change data capture and automation?",
      a: "A stream tracks DML changes on a table since it was last consumed. A task runs SQL on a schedule or after another task. Together they can read the stream on a cadence and merge only new or changed rows into a downstream reporting table.",
    },
  ],
  "mongodb-database": [
    {
      q: "Why does `db.orders.find().sort({ createdAt: -1 }).skip(50000).limit(20)` fail with memory errors on large unindexed collections?",
      a: "MongoDB caps in-memory blocking sorts at `100 MB` RAM before throwing `Sort exceeded memory limit`. Creating a matching index on `{ createdAt: -1 }` lets MongoDB return pre-sorted keys incrementally without sorting in RAM.",
    },
    {
      q: "How does MongoDB's **ESR (Equality, Sort, Range)** rule determine optimal compound index column order?",
      a: "Place exact **Equality** fields (`status: 1`) first, **Sort** fields (`createdAt: -1`) second, and **Range** filters (`price: { $gte: 100 }`) last—otherwise range scans prevent index-ordered sorting!",
    },
    {
      q: "Why can querying a single index field with `$ne` or leading-wildcard regex (`/abc/`) trigger slow full-index or collection scans?",
      a: "Negations (`$ne`, `$nin`) match almost the whole dataset, and non-anchored regex (`/term/`) cannot use B-tree prefix ordering. Only prefix-anchored `^term` or dedicated Atlas Search / text indexes use fast index lookups.",
    },
    {
      q: "How does a **Covered Query** achieve maximum read throughput in MongoDB?",
      a: "When every field in both the filter and projection (`{ _id: 0, email: 1 }`) exists inside the B-tree index keys, MongoDB answers directly from RAM index entries (`totalDocsExamined: 0`) without touching disk documents!",
    },
    {
      q: "What subtle bug arises when indexing two array fields in the exact same compound index (`{ tags: 1, categories: 1 }`)?",
      a: "MongoDB rejects creating a compound multikey index with more than one array field (`cannot index parallel arrays`) because indexing the Cartesian pairs (`m * n`) causes explosive index bloat.",
    },
    {
      q: "When choosing **Embedding vs Referencing** in MongoDB schema design, what three signals mandate Referencing?",
      a: "Move to referenced collections whenever child arrays grow unboundedly (approaching the `16 MB` BSON limit), when child items need independent pagination/updates across parents, or in many-to-many shared relations.",
    },
    {
      q: "Why does `{ writeConcern: { w: 'majority' } }` + `{ readConcern: 'majority' }` prevent dirty reads across replica set failovers?",
      a: "Writing with `w: 1` acknowledges before secondaries replicate—losing committed data if primary crashes seconds later. `majority` guarantees durability across quorum nodes so rolled-back dirty writes are never exposed.",
    },
    {
      q: "How does `$facet` inside Aggregation Pipelines work, and what memory trap should you watch out for?",
      a: "`$facet` runs multiple independent sub-pipelines (like items + total count + brand counts) in one pass—however, the combined `$facet` output still becomes ONE document constrained by the `16 MB` BSON limit.",
    },
    {
      q: "Why do TTL (Time-To-Live) indexes delete expired documents asynchronously ~60 seconds late rather than at the exact millisecond?",
      a: "MongoDB's background TTL monitor thread wakes roughly once every 60 seconds and only indexes single `Date` fields—never rely on TTL precision for strict security token expiry without checking `expiresAt > now` in queries.",
    },
    {
      q: "How can Shard Key choice (`hashed` vs monotonically increasing `_id` / timestamp) cause a single-shard hot spot?",
      a: "Sharding on sequential `createdAt` or `ObjectId` directs 100% of new inserts onto the single rightmost chunk/shard! Use hashed shard keys or compound tenant+timestamp keys to distribute writes evenly across shards.",
    },
  ],
  "mssql-database": [
    {
      q: "What is the key architectural difference between a **Clustered Index** and a **Non-Clustered Index** in SQL Server—and what is a Key Lookup?",
      a: "The Clustered Index IS the physical leaf ordering of table rows (only 1 per table). Non-clustered indexes store sorted key pointers back to the clustered key; fetching extra unselected columns forces expensive random **Key Lookup** jumps—eliminated via `INCLUDE (col1, col2)` covering columns.",
    },
    {
      q: "Why does SQL Server `NOT IN (SELECT dept_id FROM archive)` return ZERO rows unexpectedly if even ONE `NULL` exists inside `archive.dept_id`?",
      a: "In SQL three-valued logic, `x NOT IN (1, 2, NULL)` expands to `x != 1 AND x != 2 AND x != NULL`. Because `x != NULL` evaluates to `UNKNOWN`, the whole `WHERE` fails for EVERY row! Always prefer `NOT EXISTS` or filter `IS NOT NULL`.",
    },
    {
      q: "How does `TRUNCATE TABLE` differ from `DELETE FROM Table` regarding identity seeds, triggers, and transaction logs?",
      a: "`TRUNCATE` deallocates entire data pages minimally logged (fast), resets `IDENTITY` counters back to seed, requires zero foreign-key references, and does NOT fire `ON DELETE` triggers—yet it CAN still be rolled back inside an explicit `BEGIN TRAN`!",
    },
    {
      q: "What is **Parameter Sniffing** in SQL Server stored procedures—and why does a fast proc suddenly freeze for one customer?",
      a: "SQL Server compiles and caches an execution plan tailored to the *first* invocation's parameter cardinality (e.g. a small 10-row customer using Nested Loops), then reuses that plan disastrously on a 2-million-row enterprise tenant instead of switching to Hash Match.",
    },
    {
      q: "Why can `SELECT ... WITH (NOLOCK)` read phantom duplicates OR skip committed rows mid-query?",
      a: "Under `READ UNCOMMITTED` (`NOLOCK`), dirty reads see uncommitted rolled-back changes AND concurrent B-tree page splits can cause the scan to read the exact same row twice or miss moved pages completely!",
    },
    {
      q: "When writing T-SQL `TRY ... CATCH` error handling inside stored procedures, why must `XACT_STATE()` be checked before `ROLLBACK`?",
      a: "Some severe errors doom a transaction (`XACT_STATE() = -1`) where commits fail, while others happen without an active transaction (`0`). Checking `XACT_STATE()` paired with `SET XACT_ABORT ON` guarantees clean rollback.",
    },
    {
      q: "What is the difference between a Table Variable (`@T`), Local Temp Table (`#T`), and CTE?",
      a: "A CTE is an inline query alias scoped to one statement (re-evaluated if referenced multiple times). `#Temp` tables have column statistics and indexes (great for intermediate joins); `@Table` variables historically assume 1-row cardinality in older query plans.",
    },
    {
      q: "Why does `ISNULL(col, 'LongDefault')` behave differently from `COALESCE(col, 'LongDefault')` regarding data types and NULLability?",
      a: "`ISNULL` truncates the replacement to the first argument's type/length (`VARCHAR(3)` cuts `'LongDefault'` to `'Lon'`!), whereas `COALESCE` uses standard type-precedence rules and evaluates subqueries twice unless careful.",
    },
    {
      q: "How do `DELETE` deadlocks happen between two concurrent transactions—and how does consistent lock ordering prevent them?",
      a: "If Transaction A locks Table1 then requests Table2 while Transaction B locks Table2 then requests Table1, both wait forever until SQL Server kills a deadlock victim. Always acquire multi-table locks in deterministic alphabetical/fixed order and keep transactions short.",
    },
    {
      q: "When does `COUNT(*) OVER()` let an MSSQL query return paginated rows alongside total match count cleanly?",
      a: "Computing `COUNT(*) OVER()` returns total result count right inside each paginated `OFFSET ... FETCH NEXT` row—often faster than running two separate `WHERE` queries if indexed well.",
    },
  ],
  "mysql-database": [
    {
      q: "What breaks silently if a MySQL application uses legacy `utf8` (`utf8mb3`) instead of `utf8mb4`?",
      a: "MySQL's historical `utf8` alias supports only 3-byte BMP characters—throwing `Incorrect string value` crashes or truncating strings whenever users submit 4-byte emojis, Tamil/rare mathematical symbols, or modern Unicode!",
    },
    {
      q: "Why does InnoDB `REPEATABLE READ` (default isolation level) use Gap Locks—and how can `INSERT` statements deadlock under concurrent empty lookups?",
      a: "To prevent phantom rows during `SELECT ... FOR UPDATE`, InnoDB places Next-Key / Gap Locks on index ranges even when zero rows match! Concurrent threads holding shared gap locks then upgrading to insert intent locks frequently trigger deadlocks.",
    },
    {
      q: "Why does `INT(11)` in MySQL NOT mean a column stores up to 11 digits, nor restrict numeric max values?",
      a: "An `INT` ALWAYS uses 4 bytes (`-2.14B` to `+2.14B`). The `(11)` display-width hint (deprecated in MySQL 8.0.17+) only padded `ZEROFILL` display output, never storage size or value limits.",
    },
    {
      q: "Why is `ON DELETE CASCADE` dangerous on multi-million-row InnoDB parent tables in production?",
      a: "Deleting one parent row recursively triggers unbatched row-level locks across every child/grandchild table inside a single giant transaction—locking concurrent users out and ballooning undo logs.",
    },
    {
      q: "How does InnoDB's Clustered Primary Key work—and why can using random UUIDv4 strings as Primary Key destroy write throughput?",
      a: "Every secondary index stores a copy of the Primary Key, and InnoDB inserts rows physically sorted by PK. Random UUIDv4 inserts scatter writes randomly across disk pages (causing frequent B-tree page splits and cache misses) unless ordered (`UUID_TO_BIN(..., 1)` or `AUTO_INCREMENT` BIGINT).",
    },
    {
      q: "What causes `EXPLAIN` type = `ALL` even when an index exists on the column in `WHERE`?",
      a: "Common culprits: implicit type mismatch (`WHERE phone_varchar = 9876543210` without quotes casts every row!), leading wildcard `LIKE '%code'`, wrapping columns in functions (`DATE(created_at) = ...`), or low-selectivity columns where optimizer prefers full scan.",
    },
    {
      q: "Why does `GROUP BY` without aggregating non-grouped columns fail in MySQL 8+ (`ONLY_FULL_GROUP_BY`)?",
      a: "Older MySQL 5.6 returned arbitrary random row values for ungrouped columns. MySQL 8 enforces SQL standard `ONLY_FULL_GROUP_BY` so queries declare explicit deterministic aggregates (`ANY_VALUE`, `MAX`, `GROUP_CONCAT`).",
    },
    {
      q: "How do `UNION` and `UNION ALL` differ in MySQL execution plans?",
      a: "`UNION` runs an expensive implicit `DISTINCT` sort/hash pass across all rows to deduplicate results. Whenever result sets are already mutually exclusive, `UNION ALL` skips deduplication completely.",
    },
    {
      q: "Why does running `ALTER TABLE ADD COLUMN` directly on a busy 50M-row table stall production—and how does `ALGORITHM=INSTANT` help in MySQL 8?",
      a: "Traditional `COPY` table rebuilds lock writes for minutes or hours. MySQL 8 `ALGORITHM=INSTANT` updates only metadata dictionary headers in milliseconds for trailing/nullable column additions.",
    },
    {
      q: "What is the key difference between `HAVING` and `WHERE` regarding query execution and index usage?",
      a: "`WHERE` filters individual rows *before* grouping using table indexes, whereas `HAVING` filters grouped buckets *after* `GROUP BY` and `SUM/COUNT` calculations.",
    },
  ],
  "postgresql-database": [
    {
      q: "How does PostgreSQL's MVCC (Multi-Version Concurrency Control) prevent readers from blocking writers—and why does failing to `VACUUM` cause table bloat & Transaction ID Wraparound?",
      a: "PostgreSQL updates write new row tuples rather than overwriting old ones in-place so concurrent snapshots stay non-blocking. Dead tuples remain until `VACUUM` marks space reusable; neglected autovacuum causes giant bloat and threatens Transaction ID wraparound shutdowns.",
    },
    {
      q: "When indexing a PostgreSQL `JSONB` column, why do `GIN` indexes (`jsonb_path_ops`) speed up `@>` containment queries yet fail on `->>` text lookups without expression indexes?",
      a: "Default `GIN` indexes support `@>` key-value containment and `?` existence operators, whereas `WHERE payload->>'email' = 'a@b.com'` uses B-tree equality—speed that up with a B-tree expression index `ON table ((payload->>'email'))`.",
    },
    {
      q: "Why is `BRIN` (Block Range Index) 100x smaller than B-tree on append-only time-series tables in PostgreSQL?",
      a: "Instead of indexing every single row key, `BRIN` stores only `min/max` summaries per 128-page physical block—taking kilobytes instead of gigabytes on chronologically ordered logs.",
    },
    {
      q: "What does `CREATE INDEX CONCURRENTLY` prevent—and what happens if it fails halfway?",
      a: "Regular `CREATE INDEX` blocks `INSERT/UPDATE/DELETE` writes for the whole build. `CONCURRENTLY` allows concurrent writes at the cost of two table scans; if interrupted (e.g. unique violation), it leaves an `INVALID` index behind that must be dropped and rebuilt.",
    },
    {
      q: "How does PostgreSQL's `INSERT ... ON CONFLICT (id) DO UPDATE SET ...` (`UPSERT`) avoid race conditions safely?",
      a: "Checking `SELECT` then `INSERT` fails under concurrent load. `ON CONFLICT` locks the conflicting index key atomically inside PostgreSQL, avoiding duplicate-key exceptions cleanly.",
    },
    {
      q: "Why does `SELECT * FROM items ORDER BY price LIMIT 10` on PostgreSQL sometimes become non-deterministic on tied prices?",
      a: "Under MVCC updates or parallel scans, physical tuple order shifts constantly. Without a unique tie-breaker (`ORDER BY price ASC, id ASC`), rows with identical prices can jump between page 1 and page 2 during pagination!",
    },
    {
      q: "How do Partial Indexes (`CREATE INDEX ... WHERE deleted_at IS NULL`) shrink index size and speed up soft-delete apps?",
      a: "If 90% of historical rows are archived/soft-deleted, indexing only active `WHERE deleted_at IS NULL` keeps the active working B-tree tiny in shared buffers RAM.",
    },
    {
      q: "What is the key difference between `EXPLAIN` and `EXPLAIN ANALYZE` in PostgreSQL?",
      a: "`EXPLAIN` prints only planner estimates without executing the query; `EXPLAIN (ANALYZE, BUFFERS)` *actually runs the query* (so wrap `DELETE/UPDATE` in `BEGIN; ... ROLLBACK;`!) and reveals exact execution timing, row misestimates, and buffer hits/reads.",
    },
    {
      q: "Why does PostgreSQL's CTE (`WITH`) behavior change in PostgreSQL 12+ unless `MATERIALIZED` is specified?",
      a: "Prior to PG 12, CTEs acted as optimization fences evaluated once before outer filters. PG 12+ inlines non-recursive CTEs automatically so outer `WHERE` clauses push into indexes unless `AS MATERIALIZED` is explicitly requested.",
    },
    {
      q: "Why should you prefer `TIMESTAMPTZ` (`timestamp with time zone`) over `TIMESTAMP` in global PostgreSQL applications?",
      a: "`TIMESTAMPTZ` normalizes every timestamp to UTC internally and renders cleanly per client session timezone, whereas plain `TIMESTAMP` drops offset metadata—causing subtle daylight-saving and regional bugs.",
    },
  ],
};
