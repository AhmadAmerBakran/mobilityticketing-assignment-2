# Review guide

## Submitted commit and setup

The submitted commit is the full SHA supplied with the repository link in Moodle. After checking out that SHA, `git rev-parse HEAD` displays the exact revision under review. Follow the setup and reset commands in the [README](../README.md). The labs run separately; stop the containers before switching labs.

The [assignment test results](results.md) link to the integration runs and include measured results for the assembled labs.

## Work and evidence

| Topic | What to review |
| --- | --- |
| NoSQL databases | [Search](../lecture-5/database/mongodb/lecture05/search.js), [alternative model](../lecture-5/database/mongodb/lecture05/alternative.js), [updates](../lecture-5/database/mongodb/lecture05/updates.js), [notes](../lecture-5/database/mongodb/lecture05/notes.md). The embedded model groups departures in a journey document. The alternative stores one dated trip and stop pair per document. Cancelling the trip requires changing both searchable copies. |
| Key-value stores | [Cache](../lecture-6/database/redis/lecture06/CacheLab/CachedJourneySearch.cs), [scenarios](../lecture-6/database/redis/lecture06/CacheLab/LabScenarios.cs), [evidence](../lecture-6/docs/evidence/lecture06/README.md). The cache uses the embedded model from lecture 5. A cached cancelled trip may remain visible until expiry or invalidation. Redis failure falls back to MongoDB; if both fail, the search reports an error. |
| Database design optimization | [Live query](../lecture-7/src/MobilityTicketing.Lecture07/Queries/LiveRouteOverviewQuery.cs), [design](../lecture-7/docs/design.md), [tests](../lecture-7/tests/), [measurements and SQL](../lecture-7/docs/evidence/lecture07/measurements.md). The live board is calculated on demand, while published plans preserve the values at publication. |
| Query optimization | [Candidate query](../lecture-8/queries/candidate.sql), [indexes](../lecture-8/queries/indexes.sql), [plans and evidence](../lecture-8/docs/evidence.md). The UTC range keeps the original search results, and the selected partial index supports the filter and ordering. |
| Transactions | [Final function](../lecture-9/sql/book.sql), [variants](../lecture-9/sql/variants/), [checks](../lecture-9/sql/check.sql), [concurrency tests](../lecture-9/tests/concurrency.py), [results](../lecture-9/docs/evidence.md). Competing requests must not produce more bookings than seats; retries must not take another seat. |

## Two decisions to discuss

**Departure search index.** I would keep the partial index on route, departure time and ID for scheduled trips instead of the route-only index. Passengers search by route and day and need the first 20 departures in order. In the original measurements, the median for R-7 went from 7.671 ms with the baseline to 0.132 ms, and R-0 went from 13.818 ms to 0.130 ms. Both selected-index plans use an index scan without a separate sort. The route-only index did not help the busy route in the same way. The selected index takes more storage and must be maintained when trips change. See the [comparison and raw plans](../lecture-8/docs/evidence.md).

**Booking the last seat.** I would keep the conditional update together with the unique request ID in one transaction. An explicit table lock also protects cooperating bookings, but it makes a booking on another trip wait unnecessarily. The two-session tests show that the unsafe version committed two bookings with a counter of one, whereas the conditional update left one booking and one reserved seat when A committed. When A rolled back, B could book instead. Repeating a successful request returned its original ID. See the [two-session results](../lecture-9/docs/evidence.md).

## Limitation

Deleting a Redis key does not prevent an already running search from caching an old MongoDB result after a cancellation. The current cache does not solve that race. I would test it by delaying a search after its MongoDB read, cancelling the trip and deleting the key, then allowing the delayed cache write. I would use the result to evaluate whether a version or another ordering mechanism is needed. See the [cancellation notes](../lecture-6/docs/evidence/lecture06/README.md).
