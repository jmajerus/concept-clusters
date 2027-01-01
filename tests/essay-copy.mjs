import assert from "node:assert/strict";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { compareCopies, keptEssays, piecesFile, withPendingCredit } from "../modules/essayCopy.js";

export const name = "essay copy: the file for the publishing app, and comparing each copy with its original";

const SHA = "a".repeat(64);
const IASP = { vocabulary: null, renderer: "abc" };
const CREDIT = { collaboration: "ai", contributors: [{ name: "Claude" }, { name: "Ana", kind: "human" }] };
const essay = (id, extra = {}) => ({
  id: `catalogue-${id}`,
  title: id,
  for: { kind: "catalogue", id },
  source: `# ${id}\n`,
  renderings: [{ target: "ghost", postId: `post-${id}`, url: `https://essay.example.org/${id}/`, renderedSha256: SHA, savedAt: "2027-01-01T10:00:00.000Z" }],
  ...extra
});

export async function run() {
  const actor = { subject: "owner" };
  const docs = createMemoryContentDocumentRepository();
  const write = document => docs.createDraft({ kind: "essay", id: document.id, document, actor });
  const publish = document => docs.publish({ kind: "essay", id: document.id, document, actor });

  // Published as it stands, with everything an essay can have.
  const tides = essay("tides", { renderOptions: { stage: "draft", csl: "apa", bibtexContent: "@book{a}" }, provenance: CREDIT, iasp: IASP });
  await write(tides);
  await publish(tides);
  // Revised since it was published: its revision is what goes, and it isn't public.
  await publish(essay("moon"));
  await write(essay("moon", { source: "# Moon, revised\n" }));
  // Only published, and only a working copy without a post.
  await publish(essay("waves"));
  await write(essay("sand", { renderings: [] }));

  const essays = await keptEssays({ contentDocuments: docs, actor });
  assert.deepEqual(essays.map(({ id, publicUrl }) => [id, publicUrl]), [
    ["catalogue-moon", null],
    ["catalogue-sand", null],
    ["catalogue-tides", "https://essay.example.org/tides/"],
    ["catalogue-waves", "https://essay.example.org/waves/"]
  ]);
  const file = piecesFile(essays);
  const plain = id => ({
    name: `catalogue-${id}`, source: `# ${id}\n`, for: { kind: "catalogue", id }, stage: null, csl: null, bibtex_content: null, credit: null,
    ghost: { post_id: `post-${id}`, rendered_sha256: SHA }
  });
  assert.deepEqual(file, {
    from: "Concept Clusters",
    pieces: [
      { ...plain("moon"), source: "# Moon, revised\n" },
      { ...plain("sand"), ghost: null },
      { ...plain("tides"), stage: "draft", csl: "apa", bibtex_content: "@book{a}", credit: CREDIT, ghost: { post_id: "post-tides", rendered_sha256: SHA, iasp: IASP } },
      plain("waves")
    ]
  });

  // Only the essays' own stamps count, and only for essays that are kept here.
  const draftRepository = {
    listPendingDeferredStamps: async () => [
      { draftId: "catalogue-tides", tool: "save_essay" }, { draftId: "catalogue-moon", tool: "save_puzzle_draft" }, { draftId: "catalogue-gone", tool: "save_essay" }
    ]
  };
  assert.deepEqual(await withPendingCredit({ draftRepository, essays }), ["catalogue-tides"]);

  // What the app answers once the file is imported.
  const app = new Map(file.pieces.map(({ name: piece, ghost, ...content }) => {
    const url = essays.find(({ id }) => id === piece).publicUrl;
    return [piece, {
      // The app's order of keys may be another one.
      ...Object.fromEntries(Object.entries(structuredClone(content)).reverse()),
      name: piece,
      current_version: "1-a",
      review: { state: url ? "approved" : "in review" },
      published: [{ destination: "Substack", url: null }, { destination: "Ghost", version: url ? "1-a" : null, url, post_id: ghost?.post_id ?? null }]
    }];
  }));
  const publisher = { listAll: async () => [...app.keys()].map(piece => ({ name: piece })), read: async piece => app.get(piece) };
  const compare = async () => {
    const { compared, others } = await compareCopies({ essays, publisher });
    return { unlike: compared.filter(c => c.missing || c.differences.length).map(c => [c.id, c.missing ? "missing" : c.differences]), others, total: compared.length };
  };
  assert.deepEqual(await compare(), { unlike: [], others: [], total: 4 });

  const copy = app.get("catalogue-tides");
  const ghostPlace = copy.published[1];
  for (const [change, difference] of [
    [{ source: "# tides" }, "source"],
    [{ for: null }, "for"],
    [{ stage: null }, "stage"],
    [{ csl: null }, "csl"],
    [{ bibtex_content: "@book{b}" }, "bibtex_content"],
    [{ credit: { ...CREDIT, contributors: [...CREDIT.contributors].reverse() } }, "credit"],
    [{ published: [{ ...ghostPlace, post_id: "another" }] }, "Ghost post"],
    [{ review: { state: "in review" } }, "whether and where it is published"],
    [{ current_version: "2-b" }, "whether and where it is published"],
    [{ published: [{ ...ghostPlace, url: "https://essay.example.org/elsewhere/" }] }, "whether and where it is published"]
  ]) {
    app.set("catalogue-tides", { ...copy, ...change });
    assert.deepEqual((await compare()).unlike, [["catalogue-tides", [difference]]], JSON.stringify(change));
  }
  app.delete("catalogue-tides");
  app.set("blog-post", copy);
  assert.deepEqual(await compare(), { unlike: [["catalogue-tides", "missing"]], others: ["blog-post"], total: 4 });
}
