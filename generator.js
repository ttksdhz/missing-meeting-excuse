'use strict';

// Candidate excuses for missing a meeting. The first entry is the
// chosen submission and is always returned, so output is deterministic.
const candidates = [
  "Sorry — I put the meeting in my calendar under 'definitely not today,' and past me was very convincing.",
  "Sorry — my calendar said 'free all day,' and I chose to believe the optimist who wrote it.",
  "Sorry — I set three alarms, and all three negotiated a peace treaty with my pillow.",
];

function generateEntry() {
  return candidates[0];
}

module.exports = { generateEntry, candidates };
