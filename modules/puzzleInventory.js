// The concept inventory: the sourced map a topic puzzle is fitted from. The
// author-puzzle skill's checker and the check_puzzle_inventory MCP tool share
// these rules. They cover sources and the map's internal accounting, never
// whether its counts look regular or irregular.
//
// Browser-safe (no Node APIs) so the hosted Worker can run it.
import { clusterTerms } from "./authoringBoard.js";
import { NODE_CAP_XLARGE } from "./puzzleBoardSize.js";

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function checkInventory(document) {
  const blocking = [];
  const advisory = [];
  const listed = Array.isArray(document.distinctions) ? document.distinctions : [];
  const distinctions = listed.filter(isObject);

  if (!nonEmptyString(document.thesis)) {
    blocking.push({ id: "thesis", message: "Add thesis (one sentence)." });
  }
  if (!nonEmptyString(document.id)) {
    blocking.push({ id: "missing-id", message: "Add provisional id." });
  }
  if (!nonEmptyString(document.title)) {
    blocking.push({ id: "missing-title", message: "Add working title." });
  }
  if (!nonEmptyString(document.category) && !(Array.isArray(document.categories) && document.categories.length)) {
    blocking.push({ id: "missing-category", message: "Add category." });
  }
  if (distinctions.length < listed.length) {
    blocking.push({
      id: "distinction-shape",
      message: "Every distinctions[] entry must be an object with id, name, job, candidateTerms, and anchor."
    });
  }
  if (distinctions.length < 2) {
    blocking.push({
      id: "distinctions",
      message: "Inventory needs at least two distinctions with distinct jobs."
    });
  }

  const seenIds = new Set();
  const seenJobs = new Map();
  const seenTerms = new Map();
  const termCounts = [];
  for (const distinction of distinctions) {
    const label = distinction.id || distinction.name || "?";
    if (!nonEmptyString(distinction.id) || !nonEmptyString(distinction.name)) {
      blocking.push({
        id: "distinction-identity",
        distinction: distinction.id || null,
        message: `Distinction "${label}" needs both an id and a name.`
      });
    }
    if (nonEmptyString(distinction.id)) {
      if (seenIds.has(distinction.id)) {
        blocking.push({
          id: "duplicate-distinction-id",
          distinction: distinction.id,
          message: `Distinction id "${distinction.id}" is used more than once.`
        });
      }
      seenIds.add(distinction.id);
    }
    if (!nonEmptyString(distinction.job)) {
      blocking.push({
        id: "distinction-job",
        distinction: distinction.id || null,
        message: `Distinction "${label}" needs a job statement.`
      });
    } else {
      const job = distinction.job.trim().replace(/\s+/g, " ").toLowerCase();
      if (seenJobs.has(job)) {
        blocking.push({
          id: "duplicate-job",
          distinction: distinction.id || null,
          message: `Distinctions "${seenJobs.get(job)}" and "${label}" state the same job. Merge them, or say what each one does.`
        });
      } else {
        seenJobs.set(job, label);
      }
    }
    const listedTerms = Array.isArray(distinction.candidateTerms) ? distinction.candidateTerms : [];
    const terms = listedTerms.filter(nonEmptyString);
    if (terms.length < listedTerms.length) {
      blocking.push({
        id: "distinction-term-shape",
        distinction: distinction.id || null,
        message: `Distinction "${label}" has a candidateTerms entry that is blank or not a string.`
      });
    }
    termCounts.push(terms.length);
    if (!terms.length) {
      blocking.push({
        id: "distinction-terms",
        distinction: distinction.id || null,
        message: `Distinction "${label}" needs at least one candidateTerms entry.`
      });
    }
    for (const term of terms) {
      if (seenTerms.has(term)) {
        blocking.push({
          id: "duplicate-term",
          term,
          message: `Term "${term}" appears under "${seenTerms.get(term)}" and "${label}".`
        });
      } else {
        seenTerms.set(term, label);
      }
    }
    const anchor = distinction.anchor;
    if (!anchor || typeof anchor !== "object" || !nonEmptyString(anchor.title)) {
      blocking.push({
        id: "distinction-anchor",
        distinction: distinction.id || null,
        message: `Distinction "${label}" needs anchor.title (prefer anchor.url when on the web).`
      });
    } else if (!nonEmptyString(anchor.url)) {
      advisory.push({
        id: "distinction-anchor-url",
        distinction: distinction.id || null,
        message: `Distinction "${label}" has anchor.title but no url — add one when the source is linkable.`
      });
    }
  }

  const excluded = Array.isArray(document.excluded) ? document.excluded : [];
  const noneConsidered = document.noneConsidered === true;
  if (!excluded.length && !noneConsidered) {
    blocking.push({
      id: "excluded",
      message: "Add excluded[] entries or set noneConsidered: true with scope.out explaining why."
    });
  } else if (noneConsidered && !nonEmptyString(document.scope?.out)) {
    blocking.push({
      id: "none-considered-scope",
      message: "When noneConsidered is true, scope.out must explain why nothing was set aside."
    });
  }

  const distinctionIds = new Set(
    distinctions.map(distinction => distinction.id).filter(nonEmptyString)
  );
  const connections = Array.isArray(document.connections) ? document.connections : [];
  if (!connections.length && !nonEmptyString(document.noConnectionsBecause)) {
    blocking.push({
      id: "connections",
      message: "Add connections[] (each with concept, because, and 2-3 distinction ids) or set noConnectionsBecause explaining why this map has no spanning concepts."
    });
  }
  for (const [index, connection] of connections.entries()) {
    const label = `connections[${index}]`;
    if (!nonEmptyString(connection?.concept)) {
      blocking.push({
        id: "connection-concept",
        message: `${label}: needs concept (the candidate bridge term — a real spanning idea, not a glue label).`
      });
    }
    if (!nonEmptyString(connection?.because)) {
      blocking.push({
        id: "connection-because",
        message: `${label}: needs because (why this link is genuine).`
      });
    }
    const linked = Array.isArray(connection?.distinctions) ? connection.distinctions : [];
    if (new Set(linked).size < linked.length) {
      blocking.push({
        id: "connection-repeats-distinction",
        message: `${label}: distinctions names the same id twice; a connection spans different distinctions.`
      });
    }
    if (linked.length < 2 || linked.length > 3) {
      blocking.push({
        id: "connection-arity",
        message: `${label}: distinctions must name 2 or 3 inventory distinction ids.`
      });
    } else {
      for (const id of linked) {
        if (!nonEmptyString(id) || !distinctionIds.has(id)) {
          blocking.push({
            id: "connection-distinction",
            message: `${label}: distinction "${id}" is not an inventory distinction id.`
          });
        }
      }
    }
  }

  const rivals = Array.isArray(document.rivalOrganizations) ? document.rivalOrganizations : [];
  if (!rivals.length && distinctions.length >= 3) {
    advisory.push({
      id: "rival-organizations",
      message: "Consider rivalOrganizations when the split is non-obvious."
    });
  }

  const ok = blocking.length === 0;
  return {
    id: document.id || null,
    title: document.title || null,
    level: "inventory",
    ok,
    blocking,
    deferred: [],
    advisory,
    coverage: {
      distinctions: distinctions.length,
      termsPerDistinction: termCounts,
      excluded: excluded.length,
      connections: Array.isArray(document.connections) ? document.connections.length : 0
    },
    stopGate: ok
      ? "Inventory OK. Stop for human concept-map review unless they already asked to plan or fit."
      : "FAILED. Fix blocking gaps in the inventory JSON. Do not stop."
  };
}

// The check as an MCP client reads it. Counts per distinction stay out: a
// client shown them starts adjusting the map to the numbers.
export function puzzleInventoryReport(inventory) {
  const { ok, blocking, advisory, coverage } = checkInventory(inventory);
  const terms = coverage.termsPerDistinction.reduce((sum, count) => sum + count, 0);
  const nodes = terms + coverage.connections;
  const fitsOneBoard = nodes <= NODE_CAP_XLARGE;
  const report = {
    ok,
    blocking,
    advisory,
    sizing: { terms, connections: coverage.connections, nodes, maxNodes: NODE_CAP_XLARGE, fitsOneBoard }
  };
  if (!ok) {
    return {
      ...report,
      nextStep: "Fix every blocking gap from the sources, then check again. Do not create a draft yet."
    };
  }
  const approval = "Show the inventory to the person and wait for approval, unless the request already authorizes editorial decisions. ";
  return {
    ...report,
    nextStep: approval + (fitsOneBoard
      ? "Then call get_workflow_guidance with topic=puzzle-fit. Room left under the node ceiling is not a reason to add terms."
      : "The map is larger than one board. Then call get_workflow_guidance with topic=puzzle-split. Do not drop a distinct term to get under the ceiling.")
  };
}

function termKey(value) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

// Where the board departs from the inventory it was made from. Each entry is
// a place to look, not a fault: a renamed term reads as one dropped and one
// added, and a split map leaves whole distinctions, with their terms and
// connections, to its other boards.
export function compareInventoryWithBoard(inventory, document) {
  const distinctions = (Array.isArray(inventory?.distinctions) ? inventory.distinctions : []).filter(isObject);
  const connections = (Array.isArray(inventory?.connections) ? inventory.connections : [])
    .filter(connection => nonEmptyString(connection?.concept));
  const clusters = (Array.isArray(document?.clusters) ? document.clusters : []).filter(isObject);
  const bridges = (Array.isArray(document?.bridges) ? document.bridges : [])
    .filter(bridge => nonEmptyString(bridge?.term));

  const planned = distinctions.flatMap(distinction =>
    (Array.isArray(distinction.candidateTerms) ? distinction.candidateTerms : [])
      .filter(nonEmptyString)
      .map(term => ({ term, place: distinction.name, distinction })));
  const candidates = new Set(planned.map(({ term }) => termKey(term)));
  for (const { concept, distinctions: linked } of connections) {
    if (!candidates.has(termKey(concept))) {
      planned.push({ term: concept, place: "connection", linked: Array.isArray(linked) ? linked : [] });
    }
  }
  const placed = [
    ...clusters.flatMap(cluster => clusterTerms(cluster)
      .map(term => ({ term, place: cluster.name || cluster.id, cluster }))),
    ...bridges.map(({ term }) => ({ term, place: "bridge" }))
  ];

  // Pair each planned term with one on the board: the same spelling first,
  // so "Fos" and "fos" stay two terms, then ignoring case and spacing.
  const boardEntry = new Map();
  const plannedEntry = new Map();
  for (const same of [
    (left, right) => left.trim() === right.trim(),
    (left, right) => termKey(left) === termKey(right)
  ]) {
    for (const from of planned) {
      if (boardEntry.has(from)) continue;
      const to = placed.find(entry => !plannedEntry.has(entry) && same(from.term, entry.term));
      if (!to) continue;
      boardEntry.set(from, to);
      plannedEntry.set(to, from);
    }
  }

  // A cluster stands for the distinction that gave it the most terms.
  const mainDistinction = new Map();
  for (const cluster of clusters) {
    const counts = new Map();
    for (const entry of placed) {
      const distinction = entry.cluster === cluster && plannedEntry.get(entry)?.distinction;
      if (distinction) counts.set(distinction, (counts.get(distinction) || 0) + 1);
    }
    const [main] = [...counts].sort((left, right) => right[1] - left[1])[0] || [];
    if (main) mainDistinction.set(cluster, main);
  }

  const present = new Set([...boardEntry.keys()].map(({ distinction }) => distinction));
  const absent = new Set(distinctions.filter(distinction => !present.has(distinction)));
  const absentIds = new Set([...absent].map(distinction => distinction.id));
  const elsewhere = ({ distinction, linked = [] }) =>
    absent.has(distinction) || linked.some(id => absentIds.has(id));
  const dropped = [];
  const moved = [];
  for (const from of planned) {
    const to = boardEntry.get(from);
    if (!to) {
      if (!elsewhere(from)) dropped.push({ term: from.term, from: from.place });
    } else if (from.distinction ? mainDistinction.get(to.cluster) !== from.distinction : to.cluster) {
      moved.push({ term: from.term, from: from.place, to: to.place });
    }
  }
  return {
    dropped,
    added: placed.filter(entry => !plannedEntry.has(entry)).map(({ term, place }) => ({ term, to: place })),
    moved,
    distinctionsNotOnBoard: [...absent].map(({ id, name }) => ({ id, name }))
  };
}
