# MobilityTicketing lecture 5

This repository contains the week 40 MongoDB lab for MobilityTicketing. PostgreSQL is kept as the relational source of truth, while MongoDB is used as a read model for direct journey search.

## Running the lab

Start MongoDB and load the fixture:

```bash
docker compose up -d --wait mongo
docker compose exec -T mongo mongosh --quiet --file /scripts/lecture05/setup.js
```

The scripts can then be run directly with `mongosh`. Reset before each script so the price, cancellation and growth experiments do not affect the next one:

```bash
for script in validation search search_bug updates growth alternative; do
  docker compose exec -T mongo mongosh --quiet --file /scripts/lecture05/reset.js
  docker compose exec -T mongo mongosh --quiet --file /scripts/lecture05/$script.js
done
```

To get the original fixture back between experiments:

```bash
docker compose exec -T mongo mongosh --quiet --file /scripts/lecture05/reset.js
```

The observations from the exercises and the comparison of the two document models are in `database/mongodb/lecture05/notes.md`.

Stop MongoDB with `docker compose down` before starting another lab.
