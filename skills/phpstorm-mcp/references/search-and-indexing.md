# Search and Indexing

## Find the relevant file or symbol

Use `search_file` with a path glob, `search_text` for a substring, and `search_regex` for a pattern. Bound the request with project-relative path filters and a result limit. Use the current listed or routed tool names. Several older search aliases returned unknown-tool errors on the tested build.

Use `search_symbol` to locate a declaration by identifier. Use a returned location and the exact identifier position with `get_symbol_info` for declaration and documentation details. Use `search_structural` for supported language-specific patterns after checking the live syntax and indexed scope.

## Ask about calls

Use `analyze_calls` with a fully qualified callable and the appropriate `analysisKind`. For an ambiguous name, reuse a returned exact signature. Start with small `depth`, `maxChildren`, and `maxNodes` bounds. Continue one subtree using its exact `treePath`, or page its direct children using `childOffset`.

PHP call hierarchy can fail to resolve a known symbol or time out. Confirm known declarations and static call sites with scoped `search_symbol`, `search_text`, or `rg` and direct file reads. Review string references, dynamic callbacks, and framework dispatch explicitly when relevant. Static matches only prove what the inspected source and configuration show.

## Handle incomplete search

An excluded path, stale index, timeout, `more: true`, or `partialResultReason` limits a result's coverage. A missing IDE result supplies no evidence about a fresh or excluded file until the relevant search completes. Confirm project targeting, fall back to `rg --files` and direct reads, then retry a smaller indexed scope if the task needs IDE semantics.

Before appealing to the user's editor, consider whether the raw file evidence already answers the question. Open a project file when the task needs IDE awareness and it lies within the intended project. After a search-driven edit, verify old and new uses with the relevant indexed and raw searches and the repository's checks.
