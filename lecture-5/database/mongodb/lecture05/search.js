const m = db.getSiblingDB("mobility");

function requireText(value, name) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${name} must be a non-empty string`);
  }
}

function search(cityId, fromStopId, toStopId, start, end) {
  requireText(cityId, "cityId");
  requireText(fromStopId, "fromStopId");
  requireText(toStopId, "toStopId");

  if (!(start instanceof Date) || Number.isNaN(start.getTime())) {
    throw new Error("start must be a valid date");
  }

  if (!(end instanceof Date) || Number.isNaN(end.getTime())) {
    throw new Error("end must be a valid date");
  }

  if (end <= start) {
    throw new Error("end must be later than start");
  }

  return m.journey_search
    .aggregate([
      {
        $match: {
          cityId,
          fromStopId,
          toStopId,
          departures: {
            $elemMatch: {
              status: "Scheduled",
              departureUtc: { $gte: start, $lt: end },
            },
          },
        },
      },
      { $unwind: "$departures" },
      {
        $match: {
          "departures.status": "Scheduled",
          "departures.departureUtc": { $gte: start, $lt: end },
        },
      },
      {
        $project: {
          _id: 0,
          cityId: 1,
          routeId: 1,
          fromStopId: 1,
          toStopId: 1,
          tripId: "$departures.tripId",
          departureUtc: "$departures.departureUtc",
          arrivalUtc: "$departures.arrivalUtc",
          availableSeats: "$departures.availableSeats",
          price: 1,
          currency: 1,
        },
      },
      { $sort: { departureUtc: 1 } },
    ])
    .toArray();
}

const start = ISODate("2026-10-02T06:00:00Z");
const end = ISODate("2026-10-02T07:00:00Z");

printjson(search("CPH", "STOP-NORREPORT", "STOP-AIRPORT", start, end));

const cases = [
  ["STOP-NORREPORT", "STOP-AIRPORT", "2026-10-02T06:00:00Z", "2026-10-02T07:00:00Z", ["LAB05-T-OK"]],
  ["STOP-NORREPORT", "STOP-AIRPORT", "2026-10-02T06:00:00Z", "2026-10-02T06:20:00Z", []],
  ["STOP-NORREPORT", "STOP-AIRPORT", "2026-10-02T06:20:00Z", "2026-10-02T07:00:00Z", ["LAB05-T-OK"]],
  ["STOP-AIRPORT", "STOP-NORREPORT", "2026-10-02T06:00:00Z", "2026-10-02T07:00:00Z", ["LAB05-T-E"]],
  ["STOP-NORREPORT", "STOP-AIRPORT", "2026-10-03T06:00:00Z", "2026-10-03T07:00:00Z", ["LAB05-T-F"]],
  ["STOP-NORREPORT", "STOP-NO-MATCH", "2026-10-02T06:00:00Z", "2026-10-02T07:00:00Z", []],
];
for (const [from, to, first, last, expected] of cases) {
  const ids = search("CPH", from, to, ISODate(first), ISODate(last)).map(row => row.tripId);
  if (JSON.stringify(ids) !== JSON.stringify(expected)) throw new Error("Unexpected search result: " + JSON.stringify(ids));
  printjson({from, to, first, last, ids});
}
for (const args of [["CPH", "", "STOP-AIRPORT", start, end], ["CPH", "STOP-NORREPORT", "STOP-AIRPORT", start, start]]) {
  let rejected = false;
  try { search(...args); } catch (error) { rejected = true; }
  if (!rejected) throw new Error("Invalid search accepted");
}
