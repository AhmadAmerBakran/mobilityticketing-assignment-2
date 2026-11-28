# MobilityTicketing assignment 2

Compulsory Assignment 2, Databases for Developers. Group: Hakuna Matata.

The five labs are kept in separate directories because they use different fixtures and database setups. Run the commands in each lab's own directory. Docker with Compose is required; lecture 6 also needs .NET 8 and the optional local Python concurrency runner in lecture 9 needs psycopg.

| Topic | Setup, reset and tests | Code | Evidence |
| --- | --- | --- | --- |
| NoSQL databases | [Lecture 5](lecture-5/README.md) | [MongoDB scripts](lecture-5/database/mongodb/lecture05/) | [Lab notes](lecture-5/database/mongodb/lecture05/notes.md) |
| Key-value stores | [Lecture 6](lecture-6/README.md) | [CacheLab](lecture-6/database/redis/lecture06/CacheLab/) | [Redis experiments](lecture-6/docs/evidence/lecture06/README.md) |
| Database design optimization | [Lecture 7](lecture-7/README.md) | [Application](lecture-7/src/MobilityTicketing.Lecture07/) and [tests](lecture-7/tests/) | [Measurements](lecture-7/docs/evidence/lecture07/measurements.md) |
| Query optimization | [Lecture 8](lecture-8/README.md) | [Queries](lecture-8/queries/) | [Plans and measurements](lecture-8/docs/evidence.md) |
| Transactions | [Lecture 9](lecture-9/README.md) | [Booking SQL](lecture-9/sql/) and [concurrency tests](lecture-9/tests/) | [Two-session experiments](lecture-9/docs/evidence.md) |

Start by cloning this repository and checking out the full commit hash supplied in the Moodle submission:

```sh
git clone https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2.git
cd mobilityticketing-assignment-2
git checkout <submitted-commit-hash>
git rev-parse HEAD
```

Run one lab at a time, and use `docker compose down` from its directory before starting the next. The lab READMEs describe how to restore their fixtures between experiments. The data and results saved in the lab directories are from the original weekly work. The [Actions runs](https://github.com/AhmadAmerBakran/mobilityticketing-assignment-2/actions) can be used to reproduce the checks for the submitted revision.

[Review guide](docs/review-guide.md)
