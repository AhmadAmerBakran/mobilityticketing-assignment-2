# Assignment test results

The first assembled revision was `3006eeb71bd36e98be15f7864beff83d8922bf3a`. The later revision `b36e388809e0bd586bf2f9e8226775ad25991ab9` adds direct concurrency checks against the final booking function. The lab implementations are unchanged between these two revisions.

| Lab | Recorded run | Observation |
| --- | --- | --- |
| MongoDB | [28 November](https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2/actions/runs/46135715741) | Two validator errors, six matching searches in both models, six source documents and ten alternative documents. |
| Redis | [28 November](https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2/actions/runs/46135715761) | Connected checks and both outage checks passed. Ten MongoDB calls in the first concurrent batch and zero in the second. |
| Route overview | [28 November](https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2/actions/runs/46135715779) | Starter 9, acceptance 38 and student 7 tests passed. Live query used one read for both fixture sizes; baseline used 5 and 201. |
| Departure search | [28 November](https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2/actions/runs/46135715722) | All comparisons returned the same ordered rows. Median timings below. |
| Transactions | [28 November](https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2/actions/runs/46136477866) | Supplied checks and two-session suite passed, including competing bookings against the final function. |

The new execution times differ from the earlier weekly measurements, as expected on a different runner. The plans, row counts and buffer counts support the same index choice.

| Route | Baseline median (ms) | UTC range | Route-only index | Selected index |
| --- | ---: | ---: | ---: | ---: |
| R-7 | 6.469 | 5.173 | 1.527 | 0.091 |
| R-0 | 12.581 | 5.269 | 5.431 | 0.087 |

The query workflow includes the new raw plans as an artifact. The original plans remain in [lecture 8 docs](../lecture-8/docs/). See the [review guide](review-guide.md) for the decisions and the individual lab READMEs for reproducing the tests.

The final booking-function checks produced these results:

```text
book.sql A commit same trip: P0001, reserved_seats 1, bookings 1
book.sql A rollback same trip: no error, reserved_seats 1, bookings 1
book.sql A commit other trip: no lock wait, reserved_seats 1, bookings 1
```
