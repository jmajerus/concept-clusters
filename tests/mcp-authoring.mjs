import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  InMemoryTransport,
  LATEST_PROTOCOL_VERSION
} from "@modelcontextprotocol/server";
import { createConceptClustersMcpServer } from "../modules/mcpAuthoringServer.js";
import { createContentInterchangeService } from "../modules/contentInterchangeService.js";
import { puzzleToSimplified } from "../modules/puzzleSimplified.js";
import { createPuzzleDraftStore } from "../modules/puzzleDraftStore.js";
import { AUTHORING_MCP_SERVER_VERSION } from "../modules/authoringSchemaResource.js";
import { seededMcpContentDocuments } from "./mcp-fixtures.mjs";

export const name = "MCP authoring: tools, drafts, validation, and approval-gated preview";

async function verifyStdioEntrypoint() {
  const child = spawn(process.execPath, ["tools/mcp-server.mjs"], {
    cwd: process.cwd(),
    // isolate-env blanks the developer's AUTHORING_OWNER_SUBJECT, which the
    // stdio server needs to accept a connection. Only initialize is sent, so
    // this owner never reaches a draft store.
    env: { ...process.env, AUTHORING_OWNER_SUBJECT: "stdio-entrypoint-test" },
    stdio: ["pipe", "pipe", "pipe"]
  });
  let stdout = "";
  let stderr = "";
  child.stderr.on("data", chunk => { stderr += chunk; });
  const response = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("stdio MCP response timed out")), 5000);
    child.stdout.on("data", chunk => {
      stdout += chunk;
      const line = stdout.split("\n").find(candidate => candidate.trim());
      if (!line) return;
      clearTimeout(timeout);
      try {
        resolve(JSON.parse(line));
      } catch (error) {
        reject(new Error(`stdout contained non-protocol data: ${line} (${error.message})`));
      }
    });
  });
  child.stdin.write(`${JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: LATEST_PROTOCOL_VERSION,
      capabilities: {},
      clientInfo: { name: "stdio-test", version: "1.0.0" }
    }
  })}\n`);
  try {
    const message = await response;
    assert.equal(message.result.serverInfo.name, "concept-clusters-authoring");
    assert.match(stderr, /ready on stdio/i);
  } finally {
    child.kill("SIGINT");
    // Attach the listener before checking the status: the child can exit
    // synchronously after SIGINT, which otherwise leaves `once("exit")`
    // waiting forever for an event that already happened.
    await new Promise(resolve => {
      const onExit = () => {
        child.off("exit", onExit);
        resolve();
      };
      child.once("exit", onExit);
      if (child.exitCode !== null || child.signalCode !== null) onExit();
    });
  }
}

export async function run() {
  const directory = await mkdtemp(join(tmpdir(), "concept-clusters-mcp-"));
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const content = createContentInterchangeService();
  const contentDocuments = await seededMcpContentDocuments(content);
  const server = createConceptClustersMcpServer({
    contentService: content,
    contentDocuments,
    draftDirectory: directory
  });
  let nextId = 1;
  const pending = new Map();
  clientTransport.onmessage = message => {
    if (message.id !== undefined && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };
  const request = (method, params = undefined) => new Promise(resolve => {
    const id = nextId++;
    pending.set(id, resolve);
    clientTransport.send({
      jsonrpc: "2.0",
      id,
      method,
      ...(params === undefined ? {} : { params })
    });
  });

  try {
    await server.connect(serverTransport);
    await clientTransport.start();
    const initialized = await request("initialize", {
      protocolVersion: LATEST_PROTOCOL_VERSION,
      capabilities: {},
      clientInfo: { name: "concept-clusters-tests", version: "1.0.0" }
    });
    assert.equal(initialized.result.serverInfo.name, "concept-clusters-authoring");
    assert.equal(initialized.result.serverInfo.version, AUTHORING_MCP_SERVER_VERSION);
    assert.doesNotMatch(initialized.result.instructions, /admin\/drafts|Open board|click Publish/);
    assert.match(initialized.result.instructions, /Cue and Freeze are outside MCP/);
    assert.match(initialized.result.instructions, /one integrated cycle/);
    assert.match(
      initialized.result.instructions,
      /Pass expected_revision on every save_puzzle_draft/
    );
    assert.match(
      initialized.result.instructions,
      /create_puzzle_draft takes category, categories, and subcategories on the complete document/
    );
    assert.match(initialized.result.instructions, /get_tool_catalog/);
    await clientTransport.send({
      jsonrpc: "2.0",
      method: "notifications/initialized"
    });

    const listed = await request("tools/list", {});
    const toolNames = listed.result.tools.map(tool => tool.name);
    const guidanceTool = listed.result.tools.find(tool => tool.name === "get_authoring_guidance");
    const schemaTool = listed.result.tools.find(tool => tool.name === "get_authoring_schema");
    assert.match(guidanceTool.description, /core, review, pedagogy, lesson, classification, or publication/);
    assert.match(schemaTool.description, /core, review, pedagogy, lesson, classification, or publication/);
    const saveTool = listed.result.tools.find(tool => tool.name === "save_puzzle_draft");
    assert.match(saveTool.description, /^Every save requires expected_revision/);
    assert.match(saveTool.description, /A validation or ownership rejection did not commit/);
    assert.match(saveTool.description, /When the error names a current revision/);
    assert.match(saveTool.description, /merging a draft this session has not seen/);
    assert.match(saveTool.description, /does not include the document/);
    assert.doesNotMatch(saveTool.description, /fetch failed|D1_ERROR|non-JSON/);
    const createTool = listed.result.tools.find(tool => tool.name === "create_puzzle_draft");
    assert.match(createTool.description, /A validation or ownership rejection did not commit/);
    assert.match(createTool.description, /When the error names a current revision/);
    assert.match(createTool.description, /merging a draft this session has not seen/);
    assert.match(createTool.description, /does not include the document/);
    assert.doesNotMatch(createTool.description, /fetch failed|D1_ERROR|non-JSON/);
    const revisionField = saveTool.inputSchema.properties.expected_revision;
    assert.equal(revisionField.type, "integer");
    assert.match(revisionField.description, /Copy draft\.revision/);
    assert.match(revisionField.description, /create_puzzle_draft/);
    assert.ok(saveTool.inputSchema.required.includes("expected_revision"));
    for (const name of [
      "list_puzzles",
      "search_puzzles",
      "list_categories",
      "probe_mcp_client",
      "get_category",
      "get_authoring_guidance",
      "get_authoring_schema",
      "get_workflow_guidance",
      "check_puzzle_inventory",
      "create_puzzle_draft",
      "save_puzzle_draft",
      "delete_puzzle_draft",
      "validate_puzzle_draft",
      "list_puzzle_review_issues",
      "record_agent_puzzle_review",
      "get_puzzle",
      "get_catalogue",
      "preview_catalogue_creation",
      "create_catalogue",
      "preview_update_catalogue",
      "update_catalogue",
      "update_meta_catalogue",
      "update_subject_copy",
      "get_tool_catalog"
    ]) {
      assert.ok(toolNames.includes(name), `${name} should be registered`);
    }
    // Structure belongs to terminology-mcp; these tools are retired.
    assert.equal(toolNames.includes("create_category"), false);
    assert.equal(toolNames.includes("update_category"), false);
    // JSON-LD interchange stays available through npm run content:export/
    // import/check, not through the MCP tool surface (see docs/JSON-LD.md).
    for (const name of [
      "get_puzzle_jsonld", "export_puzzle_jsonld", "export_catalogue_bundle"
    ]) {
      assert.ok(!toolNames.includes(name), `${name} should not be registered`);
    }
    for (const name of ["create_meta_catalogue", "delete_meta_catalogue"]) {
      assert.ok(!toolNames.includes(name), `${name} should not be registered`);
    }
    for (const name of ["preview_import", "install_puzzle"]) {
      assert.ok(!toolNames.includes(name), `${name} should not be registered`);
    }
    // The whole per-puzzle GitHub-PR path (submit/preview and the
    // review-comment loop built on it) was retired once D1 Publish + Cue +
    // Freeze fully covered a single puzzle draft's path to production too
    // save_puzzle_draft does not publish a puzzle. Freeze's own
    // batch pull request is the only thing that still opens one.
    for (const name of [
      "submit_puzzle_for_publication",
      "preview_repository_import",
      "get_publication_status",
      "get_review_feedback",
      "apply_review_suggestion",
      "reply_to_review_comment",
      "resolve_review_feedback",
      "sync_review_changes_to_draft",
      "prepare_human_review_handoff",
      "complete_review_round",
      "reset_review_circuit"
    ]) {
      assert.ok(!toolNames.includes(name), `${name} should not be registered`);
    }
    assert.match(
      listed.result.tools.find(tool => tool.name === "create_puzzle_draft")
        .description,
      /complete document/
    );
    assert.match(
      listed.result.tools.find(tool => tool.name === "create_puzzle_draft")
        .description,
      /seed_from_published/
    );

    assert.match(
      listed.result.tools.find(tool => tool.name === "delete_puzzle_draft")
        .description,
      /Does not withdraw the D1 authoring-play row/
    );
    assert.match(
      listed.result.tools.find(tool => tool.name === "get_workflow_guidance")
        .description,
      /catalogue and category/
    );
    assert.match(
      listed.result.tools.find(tool => tool.name === "get_authoring_guidance")
        .description,
      /omit puzzleKind for the default topic-based type and set it only for a specialized authored type/i
    );

    const resourceList = await request("resources/list", {});
    const schemaResource = resourceList.result.resources.find(resource =>
      resource.uri === "concept-clusters://schemas/simplified-puzzle-v1"
    );
    assert.ok(schemaResource, "versioned simplified schema resource should be registered");
    assert.equal(schemaResource.mimeType, "application/schema+json");

    const resourceRead = await request("resources/read", {
      uri: schemaResource.uri
    });
    const resourceSchema = JSON.parse(resourceRead.result.contents[0].text);
    for (const field of ["provenance", "creator", "license", "derivedFrom"]) {
      assert.equal(
        resourceSchema.properties[field],
        undefined,
        `${field} must stay outside the MCP puzzle schema`
      );
    }
    for (const field of [
      "dateCreated", "dateModified", "version", "createdAt", "updatedAt",
      "validatedAt", "publicationState", "owner", "revision"
    ]) {
      assert.equal(resourceSchema.properties[field], undefined);
    }
    assert.ok(resourceSchema.properties.language, "language remains agent-authored");
    assert.equal(
      resourceSchema.properties.learningIntroduction.properties.credit,
      undefined,
      "human-managed lesson credit must stay outside the MCP schema"
    );
    assert.equal(
      resourceSchema.properties.learningIntroduction.properties.revision,
      undefined,
      "lesson progress revision is infrastructure-managed"
    );
    assert.equal(
      resourceSchema.properties.bridges.items.properties.termRole,
      undefined,
      "retired bridge term metadata should stay out of the MCP schema"
    );
    assert.equal(
      resourceSchema.properties.large,
      undefined,
      "renderer layout fields should stay out of the MCP schema"
    );
    assert.equal(
      resourceSchema.properties.relatedPuzzles.properties.order,
      undefined,
      "split-plan sequencing must stay out of puzzle documents"
    );
    assert.equal(
      resourceSchema.properties.relatedPuzzles.properties.boardOrder,
      undefined,
      "split-plan sequencing must stay out of puzzle documents"
    );
    assert.equal(resourceSchema.properties.relatedPuzzles.additionalProperties, false);
    assert.match(
      resourceSchema.properties.relatedPuzzles.description,
      /boardOrder is external metadata/
    );
    assert.equal(
      resourceSchema.properties.learningIntroduction.properties.citations,
      undefined,
      "lesson citations must use the puzzle-level bibliography"
    );
    assert.match(JSON.stringify(resourceSchema), /at or below 32/);
    assert.ok(!resourceSchema.required.includes("bridges"));

    const authoringSchema = await request("tools/call", {
      name: "get_authoring_schema",
      arguments: {}
    });
    assert.equal(authoringSchema.result.structuredContent.version, "1");
    const clusterCountRule = authoringSchema.result.structuredContent.schema.allOf
      .find(rule => rule.if?.properties?.puzzleKind?.const === "vocabulary-context");
    const vocabularyShapeRule = authoringSchema.result.structuredContent.schema.allOf
      .find(rule => rule.if?.properties?.clusters?.maxItems === 1);
    assert.equal(authoringSchema.result.structuredContent.schema.properties.clusters.minItems, 1);
    assert.equal(clusterCountRule.then.properties.clusters.minItems, 1);
    assert.equal(clusterCountRule.else.properties.clusters.minItems, 2);
    assert.deepEqual(vocabularyShapeRule.then.properties.clusters.items.required, ["terms"]);
    assert.deepEqual(vocabularyShapeRule.then.not.required, ["preSolve"]);
    assert.equal(vocabularyShapeRule.then.properties.bridges.maxItems, 0);
    assert.deepEqual(
      vocabularyShapeRule.else.properties.clusters.items.required,
      ["seeds", "floatingTerms"]
    );
    for (const field of ["provenance", "creator", "license", "derivedFrom"]) {
      assert.equal(authoringSchema.result.structuredContent.schema.properties[field], undefined);
    }
    assert.ok(authoringSchema.result.structuredContent.schema.properties.language);
    assert.equal(
      authoringSchema.result.structuredContent.schema.properties.learningIntroduction
        .properties.credit,
      undefined
    );
    assert.equal(
      authoringSchema.result.structuredContent.resourceUri,
      schemaResource.uri
    );
    assert.equal(
      authoringSchema.result.structuredContent.schema.properties.bridges.items
        .properties.termRole,
      undefined
    );
    assert.equal(
      authoringSchema.result.structuredContent.schema.properties.relatedPuzzles.properties.order,
      undefined
    );
    assert.equal(
      authoringSchema.result.structuredContent.schema.properties.relatedPuzzles.properties.boardOrder,
      undefined
    );
    assert.equal(
      authoringSchema.result.structuredContent.schema.properties.learningIntroduction.properties.citations,
      undefined
    );
    assert.ok(
      !authoringSchema.result.structuredContent.schema.required.includes("bridges")
    );
    assert.equal(authoringSchema.result.structuredContent.phase, undefined);

    const phasedSchemas = {};
    for (const phase of ["core", "review", "pedagogy", "lesson", "classification", "publication"]) {
      const response = await request("tools/call", {
        name: "get_authoring_schema",
        arguments: { phase }
      });
      phasedSchemas[phase] = response.result.structuredContent;
      assert.equal(phasedSchemas[phase].phase, phase);
      assert.equal(phasedSchemas[phase].complete, false);
      assert.equal(phasedSchemas[phase].preserveExisting, true);
      assert.match(phasedSchemas[phase].schema.description, /not a standalone puzzle schema/);
    }
    const coreBridgeProperties = phasedSchemas.core.schema.properties.bridges
      .items.properties;
    assert.equal(coreBridgeProperties.termRole, undefined);
    assert.equal(coreBridgeProperties.relationKind, undefined);
    assert.equal(phasedSchemas.core.schema.properties.lenses, undefined);
    assert.deepEqual(
      Object.keys(phasedSchemas.core.schema.properties.info.anyOf[1]
        .properties.citations.items.properties),
      ["title", "author", "publisher", "year", "pages", "url"]
    );
    const clusterInfoObject = phasedSchemas.core.schema.properties.clusters.items
      .properties.info.anyOf[1];
    assert.equal(clusterInfoObject.properties.citations, undefined);
    assert.equal(clusterInfoObject.properties.link, undefined);
    assert.equal(clusterInfoObject.properties.extraLink, undefined);
    assert.equal(clusterInfoObject.properties.seeAlso, undefined);
    assert.ok(clusterInfoObject.properties.links);
    assert.ok(phasedSchemas.core.schema.properties.info.anyOf[1].properties.links);
    assert.equal(phasedSchemas.core.schema.properties.info.anyOf[1].properties.link, undefined);
    assert.equal(phasedSchemas.pedagogy.schema.properties.learningIntroduction, undefined);
    assert.equal(
      phasedSchemas.lesson.schema.properties.learningIntroduction.properties.sources,
      undefined
    );
    assert.ok(phasedSchemas.lesson.schema.properties.learningIntroduction.properties.links);
    assert.match(
      phasedSchemas.lesson.schema.properties.learningIntroduction.properties.content
        .properties.text.description,
      /real line breaks/
    );
    assert.equal(
      phasedSchemas.lesson.schema.properties.learningIntroduction.properties.credit,
      undefined
    );
    assert.ok(phasedSchemas.lesson.schema.properties.info.properties.citations);
    assert.equal(phasedSchemas.core.schema.properties.large, undefined);
    assert.equal(phasedSchemas.review.schema.properties.large, undefined);
    assert.ok(phasedSchemas.review.schema.properties.bridges.items.properties.relationKind);
    assert.ok(phasedSchemas.review.schema.properties.bridges.items.properties.direction);
    assert.ok(phasedSchemas.review.schema.properties.bridges.items.properties.idealTerms);
    assert.ok(phasedSchemas.pedagogy.schema.properties.lenses);
    assert.ok(phasedSchemas.lesson.schema.properties.learningIntroduction);
    assert.ok(phasedSchemas.pedagogy.schema.properties.bridges.items.properties.direction);
    assert.deepEqual(phasedSchemas.pedagogy.schema.properties.bridges.items.required, []);
    assert.equal(phasedSchemas.core.domain, "content");
    assert.equal(phasedSchemas.pedagogy.domain, "pedagogy");
    assert.equal(phasedSchemas.lesson.domain, "lesson");
    assert.equal(phasedSchemas.publication.domain, "pedagogy");
    assert.equal(phasedSchemas.review.domain, undefined);
    assert.equal(phasedSchemas.publication.schema.properties.provenance, undefined);
    for (const field of ["creator", "license", "derivedFrom"]) {
      assert.equal(phasedSchemas.publication.schema.properties[field], undefined);
    }
    assert.ok(phasedSchemas.publication.schema.properties.language);
    assert.ok(phasedSchemas.publication.schema.properties.relatedPuzzles);
    assert.equal(phasedSchemas.publication.schema.properties.tags, undefined);
    assert.equal(phasedSchemas.publication.schema.properties.level, undefined);
    assert.ok(phasedSchemas.classification.schema.properties.tags);
    assert.ok(phasedSchemas.classification.schema.properties.level);
    assert.match(phasedSchemas.core.schema.description, /write domain "content"/);
    assert.match(phasedSchemas.review.schema.description, /domain=pedagogy/);

    const vocabularySchema = await request("tools/call", {
      name: "get_authoring_schema",
      arguments: { phase: "pedagogy", profile: "vocabulary-context" }
    });
    assert.equal(
      vocabularySchema.result.structuredContent.profile,
      "vocabulary-context"
    );
    assert.equal(vocabularySchema.result.structuredContent.domain, "pedagogy");
    assert.equal(vocabularySchema.result.structuredContent.profileMode, "advisory");
    assert.deepEqual(
      vocabularySchema.result.structuredContent.profileStorageDomains,
      ["content", "pedagogy"]
    );
    assert.ok(vocabularySchema.result.structuredContent.schema.properties.lenses);
    // Profile puzzles do not annotate bridges.
    assert.equal(vocabularySchema.result.structuredContent.schema.properties.bridges, undefined);
    assert.match(
      vocabularySchema.result.structuredContent.profileSummary,
      /Collegiate-level near-synonym clusters/
    );

    const triviaSchema = await request("tools/call", {
      name: "get_authoring_schema",
      arguments: { phase: "core", profile: "trivia-quiz" }
    });
    assert.equal(triviaSchema.result.structuredContent.profile, "trivia-quiz");
    assert.equal(triviaSchema.result.structuredContent.domain, "content");
    assert.equal(triviaSchema.result.structuredContent.profileMode, "advisory");
    assert.deepEqual(
      triviaSchema.result.structuredContent.profileStorageDomains,
      ["content", "pedagogy"]
    );
    assert.ok(triviaSchema.result.structuredContent.schema.properties.clusters);
    assert.deepEqual(
      triviaSchema.result.structuredContent.schema.properties.puzzleKind.enum,
      ["topic-based", "vocabulary-context", "trivia-quiz"]
    );
    assert.match(
      triviaSchema.result.structuredContent.schema.properties.puzzleKind.description,
      /independent of category and lensMode/
    );
    assert.equal(
      triviaSchema.result.structuredContent.schema.properties.profile,
      undefined
    );
    assert.match(
      triviaSchema.result.structuredContent.profileSummary,
      /Co-designed clusters and board terms/
    );

    // A draft that passes validate_puzzle_draft can still be a bad puzzle --
    // the guidance has to carry the design judgment (not just schema facts)
    // for that to mean anything to an authoring AI with no other way to
    // read docs/AUTHORING.md.
    const guidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: {}
    });
    assert.match(guidance.result.structuredContent.markdown, /No trap words/);
    assert.match(guidance.result.structuredContent.markdown, /puzzleKind/);
    assert.match(guidance.result.structuredContent.markdown, /Seed pairs are the orienting clue/);
    assert.match(guidance.result.structuredContent.markdown, /wrong link is worse/);
    assert.doesNotMatch(guidance.result.structuredContent.markdown, /termRole|reference\/connector/);
    assert.match(guidance.result.structuredContent.markdown, /ordinary authored concepts/);
    assert.match(guidance.result.structuredContent.markdown, /prefer\s+a verified direct resource/);
    assert.match(guidance.result.structuredContent.markdown, /appropriate level of granularity/);
    assert.match(guidance.result.structuredContent.markdown, /automatic Wikipedia search is not inferred/);
    assert.match(guidance.result.structuredContent.markdown, /information surfaces stable/);
    assert.match(guidance.result.structuredContent.markdown, /concise bridge info/);
    assert.match(guidance.result.structuredContent.markdown, /relationKind/);
    assert.match(guidance.result.structuredContent.markdown, /inherited, transmitted, adapted/);
    assert.match(guidance.result.structuredContent.markdown, /through is A -> X -> B/);
    assert.match(guidance.result.structuredContent.markdown, /idealTerms names the canonical endpoint/);
    assert.match(guidance.result.structuredContent.markdown, /directly involved in/);
    assert.match(guidance.result.structuredContent.markdown, /one, two, or three/);
    assert.match(guidance.result.structuredContent.markdown, /not a size to fill/);
    assert.match(guidance.result.structuredContent.markdown, /not a higher grade of lens/);
    assert.match(guidance.result.structuredContent.markdown, /Dutch tilt/);
    assert.match(guidance.result.structuredContent.markdown, /dolly zoom/);
    assert.match(guidance.result.structuredContent.markdown, /geometrically\s+wrong/);
    assert.match(guidance.result.structuredContent.markdown, /wiki:Solid/);
    assert.match(guidance.result.structuredContent.markdown, /binary bridge's optional direction/);
    assert.match(guidance.result.structuredContent.markdown, /lensMode can be "quiz"/);
    assert.doesNotMatch(
      guidance.result.structuredContent.markdown,
      /Trivia category specifically leans|trivia-quiz|quiz-led puzzle type/
    );
    assert.doesNotMatch(
      guidance.result.structuredContent.markdown,
      /Vocabulary-in-context|lexical-disambiguation|near-synonym/
    );
    assert.match(guidance.result.structuredContent.markdown, /learningIntroduction \("Before You Begin"\)/);
    assert.match(guidance.result.structuredContent.markdown, /vocabulary the subject turns on/);
    assert.match(guidance.result.structuredContent.markdown, /not plain from the words themselves/);
    assert.match(guidance.result.structuredContent.markdown, /not a list to work through/);
    assert.match(guidance.result.structuredContent.markdown, /real\s+line breaks/);
    assert.match(guidance.result.structuredContent.markdown, /two-character sequence/);
    assert.match(guidance.result.structuredContent.markdown, /learningIntroduction\.credit/);
    assert.match(guidance.result.structuredContent.markdown, /Do not submit.*provenance.*creator.*license.*derivedFrom/s);
    assert.doesNotMatch(guidance.result.structuredContent.markdown, /provenance is optional structured authoring attribution/);
    assert.match(guidance.result.structuredContent.markdown, /relatedPuzzles is an optional/);
    assert.match(guidance.result.structuredContent.markdown, /boardOrder.*external metadata/);
    assert.match(guidance.result.structuredContent.markdown, /register subcategories/);
    assert.match(guidance.result.structuredContent.markdown, /publish_to_authoring=true/);
    assert.match(guidance.result.structuredContent.markdown, /confirmed final edit/);
    assert.doesNotMatch(
      guidance.result.structuredContent.markdown,
      /admin\/drafts|Open board|click Publish/
    );
    assert.match(guidance.result.structuredContent.markdown, /Cue and Freeze are outside MCP/);
    assert.match(guidance.result.structuredContent.markdown, /at most 32 total\s+nodes/);
    assert.match(guidance.result.structuredContent.markdown, /hunt for the weakest\s+term to drop/);
    assert.doesNotMatch(
      guidance.result.structuredContent.markdown,
      /\b(?:standard|large|wide)\b|\b16(?:-node)?\b/i
    );

    const coreGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "core" }
    });
    assert.equal(coreGuidance.result.structuredContent.phase, "core");
    assert.equal(coreGuidance.result.structuredContent.preserveExisting, true);
    assert.match(coreGuidance.result.structuredContent.markdown, /one accumulating/);
    assert.match(coreGuidance.result.structuredContent.markdown, /record it immediately as a link/);
    assert.match(coreGuidance.result.structuredContent.markdown, /goes on puzzle info\.citations when you find it/);
    assert.match(coreGuidance.result.structuredContent.markdown, /Do not plan to rediscover/);
    assert.doesNotMatch(coreGuidance.result.structuredContent.markdown, /termRole/);
    assert.match(coreGuidance.result.structuredContent.markdown, /appropriate level of granularity/);
    assert.match(coreGuidance.result.structuredContent.markdown, /automatic Wikipedia search is not inferred/);
    assert.match(coreGuidance.result.structuredContent.markdown, /Carry approved inventory connections/);
    assert.match(
      coreGuidance.result.structuredContent.markdown,
      /Include `category` on the complete document in `create_puzzle_draft`/
    );
    assert.doesNotMatch(
      coreGuidance.result.structuredContent.markdown,
      /\b(?:standard|large|wide)\b|\b16(?:-node)?\b/i
    );
    assert.doesNotMatch(
      coreGuidance.result.structuredContent.markdown,
      /Vocabulary-in-context|lexical-disambiguation|near-synonym/
    );
    assert.doesNotMatch(
      coreGuidance.result.structuredContent.markdown,
      /trivia-quiz|quiz-led puzzle type/
    );
    const reviewGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "review" }
    });
    assert.match(reviewGuidance.result.structuredContent.markdown, /Read each bridge fact against its annotations/);
    assert.doesNotMatch(reviewGuidance.result.structuredContent.markdown, /conceptId only when/);
    assert.match(reviewGuidance.result.structuredContent.markdown, /grain of the\s+surface/);
    assert.match(reviewGuidance.result.structuredContent.markdown, /more than 32 nodes/);
    assert.doesNotMatch(
      reviewGuidance.result.structuredContent.markdown,
      /\b(?:standard|large|wide)\b|\b16(?:-node)?\b/i
    );
    assert.doesNotMatch(
      reviewGuidance.result.structuredContent.markdown,
      /Vocabulary-in-context|lexical-disambiguation|near-synonym/
    );
    assert.doesNotMatch(
      reviewGuidance.result.structuredContent.markdown,
      /trivia-quiz|quiz-led puzzle type/
    );
    assert.match(reviewGuidance.result.structuredContent.markdown, /silently replace text/);
    const pedagogyGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "pedagogy" }
    });
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /domain=lesson/);
    // The pass that saves bridge annotations is the pass that teaches them.
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /conceptId only when/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /Start with the bridges, before drafting lenses/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /not\s+a higher grade of lens/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /one,\s+two, or three honest answers/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /not a size to fill/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /Dutch tilt/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /dolly zoom/);
    assert.match(pedagogyGuidance.result.structuredContent.markdown, /geometrically\s+wrong/);
    const lessonGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "lesson" }
    });
    assert.match(lessonGuidance.result.structuredContent.markdown, /real\s+line breaks/);
    assert.match(lessonGuidance.result.structuredContent.markdown, /learningIntroduction\.credit/);
    assert.match(lessonGuidance.result.structuredContent.markdown, /author, title, and year/);
    assert.match(lessonGuidance.result.structuredContent.markdown, /\{\.epigraph\}/);
    assert.doesNotMatch(pedagogyGuidance.result.structuredContent.markdown, /\{\.epigraph\}/);
    assert.doesNotMatch(
      pedagogyGuidance.result.structuredContent.markdown,
      /Vocabulary-in-context|lexical-disambiguation|near-synonym/
    );
    assert.doesNotMatch(
      pedagogyGuidance.result.structuredContent.markdown,
      /trivia-quiz|quiz-led puzzle type/
    );

    const vocabularyCompleteGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { profile: "vocabulary-context" }
    });
    assert.equal(
      vocabularyCompleteGuidance.result.structuredContent.profile,
      "vocabulary-context"
    );
    assert.match(
      vocabularyCompleteGuidance.result.structuredContent.markdown,
      /Vocabulary-in-context profile/
    );
    assert.match(
      vocabularyCompleteGuidance.result.structuredContent.markdown,
      /one integrated design cycle/
    );
    assert.match(
      vocabularyCompleteGuidance.result.structuredContent.markdown,
      /permits one cluster/
    );
    assert.match(
      vocabularyCompleteGuidance.result.structuredContent.markdown,
      /Request profile=vocabulary-context with phase=core/
    );
    assert.doesNotMatch(
      vocabularyCompleteGuidance.result.structuredContent.markdown,
      /## Vocabulary-in-context core pass|## Design judgment|Dutch tilt/
    );

    const vocabularyCoreGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "core", profile: "vocabulary-context" }
    });
    assert.equal(
      vocabularyCoreGuidance.result.structuredContent.profile,
      "vocabulary-context"
    );
    assert.match(
      vocabularyCoreGuidance.result.structuredContent.markdown,
      /shared semantic center/
    );
    assert.match(
      vocabularyCoreGuidance.result.structuredContent.markdown,
      /overlap is the material/
    );
    assert.match(
      vocabularyCoreGuidance.result.structuredContent.markdown,
      /puzzleKind to "vocabulary-context"/
    );
    assert.match(
      vocabularyCoreGuidance.result.structuredContent.markdown,
      /single cluster is valid/
    );
    assert.doesNotMatch(
      vocabularyCoreGuidance.result.structuredContent.markdown,
      /## Design judgment|search_puzzles|Dutch tilt/
    );

    const vocabularyReviewGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "review", profile: "vocabulary-context" }
    });
    assert.match(
      vocabularyReviewGuidance.result.structuredContent.markdown,
      /one most\s+natural or precise fit/
    );
    assert.match(
      vocabularyReviewGuidance.result.structuredContent.markdown,
      /two equally good\s+answers/
    );
    assert.match(
      vocabularyReviewGuidance.result.structuredContent.markdown,
      /every playable board term/
    );
    assert.match(
      vocabularyReviewGuidance.result.structuredContent.markdown,
      /after the candidate lenses have been drafted/
    );

    const vocabularyPedagogyGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "pedagogy", profile: "vocabulary-context" }
    });
    assert.match(
      vocabularyPedagogyGuidance.result.structuredContent.markdown,
      /contextual usage decision/
    );
    assert.match(
      vocabularyPedagogyGuidance.result.structuredContent.markdown,
      /one blank and one target term/
    );
    assert.match(
      vocabularyPedagogyGuidance.result.structuredContent.markdown,
      /single-cluster board is automatically pre-solved/
    );
    assert.match(
      vocabularyPedagogyGuidance.result.structuredContent.markdown,
      /For multi-cluster Vocabulary boards, leave preSolve as a per-puzzle\s+judgment/
    );

    const triviaCompleteGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { profile: "trivia-quiz" }
    });
    assert.equal(
      triviaCompleteGuidance.result.structuredContent.profile,
      "trivia-quiz"
    );
    assert.match(
      triviaCompleteGuidance.result.structuredContent.markdown,
      /Trivia-quiz profile/
    );
    assert.match(
      triviaCompleteGuidance.result.structuredContent.markdown,
      /Request profile=trivia-quiz with phase=core/
    );
    assert.doesNotMatch(
      triviaCompleteGuidance.result.structuredContent.markdown,
      /## Trivia-quiz core pass|## Design judgment|Dutch tilt|Vocabulary-in-context/
    );

    const triviaCoreGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "core", profile: "trivia-quiz" }
    });
    assert.equal(triviaCoreGuidance.result.structuredContent.profile, "trivia-quiz");
    assert.match(
      triviaCoreGuidance.result.structuredContent.markdown,
      /Inventory question-worthy facts and relationships alongside candidate\s+board terms/
    );
    assert.match(
      triviaCoreGuidance.result.structuredContent.markdown,
      /Do not build an arbitrary sort and append unrelated recall/
    );
    assert.match(
      triviaCoreGuidance.result.structuredContent.markdown,
      /puzzleKind to "trivia-quiz"/
    );
    assert.match(
      triviaCoreGuidance.result.structuredContent.markdown,
      /does not require category=trivia/
    );
    assert.doesNotMatch(
      triviaCoreGuidance.result.structuredContent.markdown,
      /## Design judgment|Dutch tilt|Vocabulary-in-context/
    );

    const triviaReviewGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "review", profile: "trivia-quiz" }
    });
    assert.equal(triviaReviewGuidance.result.structuredContent.profile, "trivia-quiz");
    assert.match(
      triviaReviewGuidance.result.structuredContent.markdown,
      /exactly one defensible correct answer/
    );
    assert.match(
      triviaReviewGuidance.result.structuredContent.markdown,
      /Verify every factual premise/
    );
    assert.match(
      triviaReviewGuidance.result.structuredContent.markdown,
      /If preSolve is enabled/
    );
    assert.doesNotMatch(
      triviaReviewGuidance.result.structuredContent.markdown,
      /## Design judgment|Dutch tilt|Vocabulary-in-context/
    );

    const triviaPedagogyGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "pedagogy", profile: "trivia-quiz" }
    });
    assert.equal(
      triviaPedagogyGuidance.result.structuredContent.profile,
      "trivia-quiz"
    );
    assert.match(
      triviaPedagogyGuidance.result.structuredContent.markdown,
      /Use lensMode=quiz for the quiz-led profile/
    );
    assert.match(
      triviaPedagogyGuidance.result.structuredContent.markdown,
      /Choose preSolve per puzzle/
    );
    assert.match(
      triviaPedagogyGuidance.result.structuredContent.markdown,
      /Map each option's targets to every and only board term/
    );
    assert.doesNotMatch(
      triviaPedagogyGuidance.result.structuredContent.markdown,
      /## Design judgment|Dutch tilt|Vocabulary-in-context/
    );

    const triviaPublicationGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "publication", profile: "trivia-quiz" }
    });
    assert.equal(
      triviaPublicationGuidance.result.structuredContent.profile,
      "trivia-quiz"
    );
    assert.match(
      triviaPublicationGuidance.result.structuredContent.markdown,
      /domain=classification/
    );

    const triviaClassificationGuidance = await request("tools/call", {
      name: "get_authoring_guidance",
      arguments: { phase: "classification", profile: "trivia-quiz" }
    });
    assert.equal(
      triviaClassificationGuidance.result.structuredContent.profile,
      "trivia-quiz"
    );
    assert.match(
      triviaClassificationGuidance.result.structuredContent.markdown,
      /Trivia is the current domain-less category convention/
    );
    assert.match(
      triviaClassificationGuidance.result.structuredContent.markdown,
      /Do not infer or require profile=trivia-quiz from\s+category=trivia/
    );
    assert.doesNotMatch(
      triviaPublicationGuidance.result.structuredContent.markdown,
      /## Design judgment|Dutch tilt|Vocabulary-in-context/
    );

    assert.match(initialized.result.instructions, /topic=puzzle-inventory/);
    const workflow = async topic => (await request("tools/call", {
      name: "get_workflow_guidance",
      arguments: { topic }
    })).result.structuredContent.markdown;
    assert.match(await workflow("puzzle-inventory"), /check_puzzle_inventory[\s\S]*## Required shape/);
    assert.match(await workflow("puzzle-split"), /## Split plan shape/);
    assert.match(await workflow("puzzle-fit"), /## Loss ledger shape/);
    const distinction = (id, terms) => ({
      id, name: id, job: `Job of ${id}.`, candidateTerms: terms, anchor: { title: id, url: "https://example.org" }
    });
    const inventory = {
      id: "test-map", title: "Test map", category: "biology", thesis: "One sentence.",
      distinctions: [distinction("d1", ["a", "b"]), distinction("d2", ["c", "d"])],
      connections: [{ distinctions: ["d1", "d2"], concept: "e", because: "It spans both." }],
      noneConsidered: true, scope: { out: "Nothing set aside." }
    };
    const checkInventory = async value => (await request("tools/call", {
      name: "check_puzzle_inventory", arguments: { inventory: value }
    })).result.structuredContent;
    const complete = await checkInventory(inventory);
    assert.equal(complete.ok, true);
    assert.deepEqual(complete.sizing, { terms: 4, connections: 1, nodes: 5, maxNodes: 32, fitsOneBoard: true });
    assert.match(complete.nextStep, /topic=puzzle-fit/);
    // No per-distinction counts: they invite tuning the map to the numbers.
    assert.doesNotMatch(JSON.stringify(complete), /termsPerDistinction/);
    const big = await checkInventory({
      ...inventory,
      distinctions: ["d1", "d2"].map(id => distinction(id, Array.from({ length: 16 }, (_, i) => `${id}-${i}`)))
    });
    assert.equal(big.sizing.fitsOneBoard, false);
    assert.match(big.nextStep, /topic=puzzle-split/);
    const malformed = await checkInventory({ ...inventory, distinctions: ["d1", null] });
    assert.equal(malformed.ok, false);
    assert.ok(malformed.blocking.some(gap => gap.id === "distinction-shape"));
    assert.match(malformed.nextStep, /Do not create a draft/);

    const catalogueWorkflow = await request("tools/call", {
      name: "get_workflow_guidance",
      arguments: { topic: "catalogue" }
    });
    assert.equal(catalogueWorkflow.result.structuredContent.topic, "catalogue");
    assert.match(
      catalogueWorkflow.result.structuredContent.markdown,
      /update_subject_copy/
    );
    assert.match(
      catalogueWorkflow.result.structuredContent.markdown,
      /do not open a GitHub pull request/i
    );
    const completePayloadSize = JSON.stringify(
      authoringSchema.result.structuredContent.schema
    ).length + guidance.result.structuredContent.markdown.length;
    const corePayloadSize = JSON.stringify(phasedSchemas.core.schema).length +
      coreGuidance.result.structuredContent.markdown.length;
    assert.ok(corePayloadSize < completePayloadSize / 2);

    const puzzleList = await request("tools/call", {
      name: "list_puzzles",
      arguments: { category: "Art" }
    });
    assert.ok(puzzleList.result.structuredContent.puzzles.length > 0);
    assert.ok(puzzleList.result.structuredContent.puzzles.every(puzzle =>
      puzzle.category === "Art" || puzzle.categories?.includes("Art")
    ));
    assert.ok(puzzleList.result.structuredContent.puzzles.every(puzzle =>
      !Object.hasOwn(puzzle, "large")
    ));
    const largePuzzle = await request("tools/call", {
      name: "get_puzzle",
      arguments: { puzzle_id: "control-and-exit" }
    });
    assert.equal(largePuzzle.result.structuredContent.document.large, undefined);

    const overlap = await request("tools/call", {
      name: "search_puzzles",
      arguments: { query: "feedback", category: "Engineering" }
    });
    assert.ok(
      overlap.result.structuredContent.matches.some(match => match.id === "closing-the-loop"),
      "feedback search in Engineering should find Closing the Loop"
    );
    assert.equal(overlap.result.structuredContent.category, "Engineering");

    const buriedProse = await request("tools/call", {
      name: "search_puzzles",
      arguments: { query: "zxqv-mcp-search-token", full_text: true }
    });
    assert.deepEqual(buriedProse.result.structuredContent.matches, []);

    await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "zxqv-mcp-search-draft",
        document: {
          id: "zxqv-mcp-search-draft",
          title: "Search draft fixture",
          category: "Science",
          clusters: [{
            id: "alpha",
            name: "Alpha",
            fact: "Contains zxqv-mcp-search-token in the fact.",
            seeds: ["one", "two"],
            floatingTerms: ["three"]
          }]
        }
      }
    });
    const draftProse = await request("tools/call", {
      name: "search_puzzles",
      arguments: { query: "zxqv-mcp-search-token", full_text: true }
    });
    assert.equal(draftProse.result.structuredContent.matches[0]?.id, "zxqv-mcp-search-draft");
    assert.equal(draftProse.result.structuredContent.matches[0]?.draft_id, "zxqv-mcp-search-draft");
    assert.equal(draftProse.result.structuredContent.matches[0]?.source, undefined);
    assert.equal(draftProse.result.structuredContent.matches[0]?.match, "fulltext");
    const structuredOnly = await request("tools/call", {
      name: "search_puzzles",
      arguments: { query: "zxqv-mcp-search-token" }
    });
    assert.deepEqual(structuredOnly.result.structuredContent.matches, []);

    const category = await request("tools/call", {
      name: "get_category",
      arguments: { name: "Art" }
    });
    assert.equal(category.result.structuredContent.category.registered, true);
    assert.equal(category.result.structuredContent.category.name, "Art");

    const probe = await request("tools/call", {
      name: "probe_mcp_client",
      arguments: { label: "concept-clusters-tests" }
    });
    assert.equal(probe.result.structuredContent.probe.label, "concept-clusters-tests");
    assert.equal(probe.result.structuredContent.probe.client.name, "concept-clusters-tests");
    assert.equal(probe.result.structuredContent.probe.userAgent, null);
    assert.ok(probe.result.structuredContent.probe.protocolVersion);
    // tests/isolate-env.mjs pins PROVENANCE_MCP_URL off, so nothing is relayed.
    assert.equal(probe.result.structuredContent.forwarded.ok, false);

    const created = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        puzzle_id: "mcp-service-fixture",
        title: "MCP service fixture",
        category: "Science"
      }
    });
    assert.equal(created.result.structuredContent.draft.revision, 1);
    assert.equal(created.result.structuredContent.draft.status, "draft");

    const invalid = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-service-fixture" }
    });
    assert.equal(invalid.result.structuredContent.valid, false);
    // flags stays a consistently-shaped (empty) array even on this
    // failed-before-conversion path, rather than an absent key.
    assert.deepEqual(invalid.result.structuredContent.flags, []);

    const energy = content.state.puzzles.find(puzzle => puzzle.id === "energy-flow");
    const replacement = {
      ...puzzleToSimplified(energy),
      id: "mcp-service-fixture",
      title: "MCP service fixture"
    };
    for (const field of ["provenance", "creator", "license", "derivedFrom"]) {
      delete replacement[field];
    }
    if (replacement.learningIntroduction) delete replacement.learningIntroduction.credit;

    const missingRevision = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        document: replacement
      }
    });
    const missingRevisionText = [
      missingRevision.error?.message,
      ...(missingRevision.result?.content || []).map(part => part.text)
    ].filter(Boolean).join("\n");
    assert.match(missingRevisionText, /Copy draft\.revision/);
    assert.match(missingRevisionText, /create_puzzle_draft/);
    assert.equal(missingRevision.result?.structuredContent?.draft, undefined);

    const replaced = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        expected_revision: 1,
        document: replacement
      }
    });
    assert.equal(replaced.result.structuredContent.draft.revision, 2);
    const staleSave = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        expected_revision: 1,
        document: replacement
      }
    });
    assert.equal(staleSave.result.isError, true);
    assert.equal(staleSave.result.structuredContent.revision, 2);
    assert.match(staleSave.result.structuredContent.error, /current revision is 2/);
    const duplicateCreate = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        puzzle_id: "mcp-service-fixture",
        title: "MCP service fixture",
        category: "Science"
      }
    });
    assert.equal(duplicateCreate.result.isError, true);
    assert.equal(duplicateCreate.result.structuredContent.revision, 2);
    assert.match(duplicateCreate.result.structuredContent.error, /already exists at revision 2/);

    const valid = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-service-fixture" }
    });
    assert.equal(valid.result.structuredContent.valid, true);
    // flags are non-blocking symmetry signals, additive to pass/fail --
    // see modules/puzzleSymmetryFlags.js. Only their presence/shape is
    // asserted here; puzzle-symmetry-flags.mjs covers the actual logic.
    assert.ok(Array.isArray(valid.result.structuredContent.flags));

    // save_puzzle_draft's repair flag: a termInfo key wrapped in literal
    // quote characters (the escaped-quote drafting mistake -- see
    // contentValidation.js's escapedQuoteFix/repairEscapedQuotes) should
    // get fixed in one call instead of a client scripting its own
    // stripper.
    const corruptTerm = replacement.clusters[0].terms[0];
    const corruptedTermInfo = { ...replacement.clusters[0].termInfo };
    delete corruptedTermInfo[corruptTerm];
    corruptedTermInfo[`"${corruptTerm}"`] = { text: "Escaped-quote drafting mistake." };
    const corrupted = {
      ...replacement,
      clusters: [
        { ...replacement.clusters[0], termInfo: corruptedTermInfo },
        ...replacement.clusters.slice(1)
      ]
    };
    const savedCorrupted = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: { draft_id: "mcp-service-fixture", expected_revision: 2, document: corrupted }
    });
    assert.equal(savedCorrupted.result.structuredContent.draft.revision, 3);
    assert.equal(savedCorrupted.result.structuredContent.repair, undefined);
    const invalidatedByEscape = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-service-fixture" }
    });
    assert.equal(invalidatedByEscape.result.structuredContent.valid, false);
    assert.ok(invalidatedByEscape.result.structuredContent.errors.some(error =>
      error.includes(`""${corruptTerm}""`) && error.endsWith("[escaped-quote]")
    ));

    const savedWithRepair = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        expected_revision: 3,
        document: corrupted,
        repair: true
      }
    });
    assert.equal(savedWithRepair.result.structuredContent.draft.revision, 4);
    assert.equal(savedWithRepair.result.structuredContent.repair.applied, true);
    assert.deepEqual(savedWithRepair.result.structuredContent.repair.changes, [{
      path: `${replacement.clusters[0].name}.termInfo`,
      from: `"${corruptTerm}"`,
      to: corruptTerm
    }]);
    assert.match(savedWithRepair.result.content[0].text, /Repaired 1 escaped-quote mistake/);
    const validAfterRepair = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-service-fixture" }
    });
    assert.equal(validAfterRepair.result.structuredContent.valid, true);

    // repair:true on an already-clean document is a reported no-op, not
    // silently absent from the response.
    const cleanDraft = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "mcp-service-fixture" }
    });
    const savedRepairNoop = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "mcp-service-fixture",
        expected_revision: cleanDraft.result.structuredContent.draft.revision,
        document: cleanDraft.result.structuredContent.draft.document,
        repair: true
      }
    });
    assert.equal(savedRepairNoop.result.structuredContent.repair.applied, false);
    assert.deepEqual(savedRepairNoop.result.structuredContent.repair.changes, []);

    // Construct-board staging terms are allowed to be saved temporarily,
    // but validate_puzzle_draft must reject them rather than silently
    // dropping them during conversion.
    const unplacedCreated = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "mcp-unplaced-fixture",
        document: {
          ...replacement,
          id: "mcp-unplaced-fixture",
          unplacedTerms: ["orphaned term"]
        }
      }
    });
    assert.equal(unplacedCreated.result.structuredContent.draft.revision, 1);
    const unplacedValidated = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-unplaced-fixture" }
    });
    assert.equal(unplacedValidated.result.structuredContent.valid, false);
    assert.ok(unplacedValidated.result.structuredContent.errors.some(error =>
      error.includes("unplacedTerms") && error.includes("orphaned term") &&
      error.includes("assign every listed term")
    ));

    // create_puzzle_draft accepts the simplified format directly. A legacy
    // bridge termRole in the supplied document is folded away before storage;
    // everything downstream (here, validate_puzzle_draft) sees the current
    // bridge shape.
    const simplifiedCreated = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "mcp-simplified-fixture",
        document: {
          id: "mcp-simplified-fixture",
          title: "MCP simplified fixture",
          category: "Science",
          clusters: [
            {
              id: "alpha",
              name: "Alpha",
              fact: "Alpha fact.",
              seeds: ["alpha one", "alpha two"],
              floatingTerms: ["alpha three"]
            },
            {
              id: "beta",
              name: "Beta",
              fact: "Beta fact.",
              seeds: ["beta one", "beta two"],
              floatingTerms: ["beta three"]
            }
          ],
          bridges: [
            {
              term: "shared idea",
              termRole: "connector",
              clusters: ["alpha", "beta"],
              fact: "Bridges alpha and beta."
            }
          ]
        }
      }
    });
    assert.equal(simplifiedCreated.result.structuredContent.normalization, undefined);
    assert.equal(simplifiedCreated.result.structuredContent.draft.revision, 1);
    assert.equal(simplifiedCreated.result.structuredContent.draft.document, undefined);
    const simplifiedDraft = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "mcp-simplified-fixture" }
    });
    assert.equal(
      simplifiedDraft.result.structuredContent.draft.document["@context"],
      undefined
    );
    assert.equal(
      simplifiedDraft.result.structuredContent.draft.document.clusters[0].id,
      "alpha"
    );
    assert.equal(
      simplifiedDraft.result.structuredContent.draft.document.category,
      "science",
      "MCP reads should keep the canonical category id, not the display title"
    );
    assert.equal(
      simplifiedDraft.result.structuredContent.draft.document.bridges[0].termRole,
      undefined,
      "legacy bridge term metadata should be removed at the authoring boundary"
    );
    assert.deepEqual(simplifiedDraft.result.structuredContent.flags, []);

    // Sending a canonical document back unchanged is not a document edit and
    // must not create a fake revision between two real authoring passes.
    const canonicalNoopSave = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "mcp-simplified-fixture",
        expected_revision: simplifiedDraft.result.structuredContent.draft.revision,
        document: simplifiedDraft.result.structuredContent.draft.document
      }
    });
    assert.equal(canonicalNoopSave.result.isError, undefined);
    assert.equal(
      canonicalNoopSave.result.structuredContent.draft.revision,
      simplifiedDraft.result.structuredContent.draft.revision,
      "an unchanged canonical save should preserve the revision"
    );

    // Leftover link fields already in storage fold on get; the stored
    // record is not rewritten until the next save.
    const leftoverStore = createPuzzleDraftStore({ directory });
    await leftoverStore.createDraft({
      draftId: "mcp-legacy-links-fixture",
      document: {
        id: "mcp-legacy-links-fixture",
        title: "Legacy links",
        category: "Science",
        info: { text: "Note.", link: "wiki:Ethos", extraLink: "wiki:Pathos" },
        clusters: [
          { id: "alpha", name: "Alpha", fact: "Alpha fact.", seeds: ["a", "b"], floatingTerms: ["c"] },
          { id: "beta", name: "Beta", fact: "Beta fact.", seeds: ["d", "e"], floatingTerms: ["f"] }
        ],
        bridges: [],
        learningIntroduction: {
          requirement: "optional",
          content: { text: "Body." },
          sources: [{ label: "Handout", href: "https://example.org/handout" }]
        }
      }
    });
    const leftoverLoaded = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "mcp-legacy-links-fixture" }
    });
    const leftoverDocument = leftoverLoaded.result.structuredContent.draft.document;
    assert.equal(leftoverDocument.category, "science");
    assert.deepEqual(leftoverDocument.info.links, [
      { href: "wiki:Ethos" },
      { href: "wiki:Pathos" }
    ]);
    assert.equal(leftoverDocument.info.link, undefined);
    assert.equal(leftoverDocument.info.extraLink, undefined);
    assert.deepEqual(leftoverDocument.learningIntroduction.links, [
      { href: "https://example.org/handout", label: "Handout" }
    ]);
    assert.equal(leftoverDocument.learningIntroduction.sources, undefined);
    const leftoverStored = await leftoverStore.getDraft("mcp-legacy-links-fixture");
    assert.equal(leftoverStored.document.info.link, "wiki:Ethos");
    assert.equal(leftoverStored.document.info.extraLink, "wiki:Pathos");
    assert.equal(leftoverStored.revision, leftoverLoaded.result.structuredContent.draft.revision);
    // get_puzzle_draft carries the same save-to-canonicalize nudge
    // validate_puzzle_draft does, so a caller that only reads a draft still
    // learns it's worth saving to lock in the fold.
    assert.ok(
      leftoverLoaded.result.structuredContent.flags.some(flag => flag.id === "save-to-canonicalize")
    );
    const leftoverValid = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-legacy-links-fixture" }
    });
    assert.equal(leftoverValid.result.structuredContent.valid, true);
    assert.ok(
      leftoverValid.result.structuredContent.flags.some(flag => flag.id === "save-to-canonicalize")
    );
    const simplifiedValid = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-simplified-fixture" }
    });
    assert.equal(simplifiedValid.result.structuredContent.valid, true);

    // A broken simplified document (missing a required cluster field) is
    // stored exactly as given -- not rejected, not partially converted --
    // and validation reports a plain, field-scoped message, not JSON-LD
    // profile noise like "@context must be...".
    const brokenCreated = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "mcp-broken-simplified-fixture",
        document: {
          id: "mcp-broken-simplified-fixture",
          title: "Broken",
          category: "Science",
          clusters: [
            { id: "alpha", name: "Alpha", seeds: ["a", "b"], floatingTerms: ["c"] },
            { id: "beta", name: "Beta", fact: "f", seeds: ["d", "e"], floatingTerms: ["f"] }
          ],
          bridges: []
        }
      }
    });
    assert.equal(brokenCreated.result.structuredContent.normalization.applied, false);
    assert.ok(brokenCreated.result.structuredContent.normalization.errors.some(e => e.includes("fact")));
    assert.match(brokenCreated.result.content[0].text, /Stored with inconsistency/);
    assert.match(brokenCreated.result.content[0].text, /fact/);
    assert.doesNotMatch(simplifiedCreated.result.content[0].text, /Stored with inconsistency/);
    const brokenDraft = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "mcp-broken-simplified-fixture" }
    });
    assert.equal(brokenDraft.result.structuredContent.draft.document["@context"], undefined);
    const brokenValid = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "mcp-broken-simplified-fixture" }
    });
    assert.equal(brokenValid.result.structuredContent.valid, false);
    assert.ok(brokenValid.result.structuredContent.errors.some(e => e.includes("fact")));
    assert.ok(!brokenValid.result.structuredContent.errors.some(e => e.includes("@context")));

    const deleted = await request("tools/call", {
      name: "delete_puzzle_draft",
      arguments: { draft_id: "mcp-broken-simplified-fixture" }
    });
    assert.equal(deleted.result.structuredContent.deleted, true);

    // A published id cannot be opened as a fresh draft: a from-scratch
    // document under a live id shadows that board instead of editing it, and
    // is one Publish away from replacing it. See
    // docs/dev-briefs/shadow-draft-incident-postmortem.md.
    const shadowAttempt = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        document: {
          id: "energy-flow",
          title: "An unrelated board filed under a live id",
          category: "Science",
          clusters: [
            { id: "alpha", name: "Alpha", fact: "Alpha fact.", seeds: ["a"], floatingTerms: ["b"] },
            { id: "beta", name: "Beta", fact: "Beta fact.", seeds: ["c"], floatingTerms: ["d"] }
          ]
        }
      }
    });
    assert.equal(shadowAttempt.result.isError, true);
    const shadowText = JSON.stringify(shadowAttempt.result.content);
    assert.match(shadowText, /already a published puzzle/);
    assert.match(shadowText, /seed_from_published=true/);

    // The same refusal covers a blank skeleton, which is the exact phrasing
    // the server instructions have always used ("do not open a blank skeleton
    // for a live id").
    const shadowSkeleton = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        puzzle_id: "energy-flow",
        title: "Blank shadow",
        category: "Science"
      }
    });
    assert.equal(shadowSkeleton.result.isError, true);
    assert.match(JSON.stringify(shadowSkeleton.result.content), /already a published puzzle/);

    // A draft_id that differs from a published document.id is refused too:
    // the row id keys the drafts list, document.id is what Publish writes.
    const shadowByDocumentId = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        draft_id: "not-published-yet",
        document: {
          id: "energy-flow",
          title: "Shadow by document id",
          category: "Science",
          clusters: [
            { id: "alpha", name: "Alpha", fact: "Alpha fact.", seeds: ["a"], floatingTerms: ["b"] },
            { id: "beta", name: "Beta", fact: "Beta fact.", seeds: ["c"], floatingTerms: ["d"] }
          ]
        }
      }
    });
    assert.equal(shadowByDocumentId.result.isError, true);
    assert.match(JSON.stringify(shadowByDocumentId.result.content), /already a published puzzle/);

    // An unpublished id is still free to create from scratch.
    const freshUnpublished = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        puzzle_id: "never-published-board",
        title: "Never published",
        category: "Science"
      }
    });
    assert.equal(freshUnpublished.result.isError, undefined);
    assert.equal(freshUnpublished.result.structuredContent.draft.draftId, "never-published-board");
    assert.equal(freshUnpublished.result.structuredContent.draft.document, undefined);
    const freshLoaded = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "never-published-board" }
    });
    const freshDocument = freshLoaded.result.structuredContent.draft.document;
    assert.equal(freshDocument.id, "never-published-board");

    // A save never moves a draft's identity: the row would stay keyed by the
    // old id while a later Publish wrote to the new one. Renaming is a human
    // action on the drafts page.
    const driftAttempt = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "never-published-board",
        expected_revision: freshUnpublished.result.structuredContent.draft.revision,
        document: {
          ...freshDocument,
          id: "renamed-behind-your-back"
        }
      }
    });
    assert.equal(driftAttempt.result.isError, true);
    const driftText = JSON.stringify(driftAttempt.result.content);
    assert.match(driftText, /id is set when a draft is created/);
    assert.match(driftText, /never-published-board/);
    assert.match(driftText, /renamed-behind-your-back/);
    assert.match(driftText, /Rename puzzle/);

    // Dropping the id is drift too: the repository recomputes puzzle_id from
    // the document, so an omitted id would null it while the row stayed keyed
    // by draft_id.
    const { id: _dropped, ...withoutId } = freshDocument;
    const dropAttempt = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "never-published-board",
        expected_revision: freshUnpublished.result.structuredContent.draft.revision,
        document: withoutId
      }
    });
    assert.equal(dropAttempt.result.isError, true);
    assert.match(JSON.stringify(dropAttempt.result.content), /the save dropped it/);

    // The same save without touching the id is fine.
    const noDrift = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "never-published-board",
        expected_revision: freshUnpublished.result.structuredContent.draft.revision,
        document: {
          ...freshDocument,
          title: "Never published, retitled"
        }
      }
    });
    assert.equal(noDrift.result.isError, undefined);
    assert.equal(noDrift.result.structuredContent.draft.revision, 2);
    assert.equal(noDrift.result.structuredContent.draft.document, undefined);
    const retitled = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "never-published-board" }
    });
    assert.equal(retitled.result.structuredContent.draft.document.title, "Never published, retitled");
    assert.equal(retitled.result.structuredContent.draft.document.id, "never-published-board");

    // And the sanctioned route into a live puzzle still works.
    const seeded = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        seed_from_published: true,
        puzzle_id: "energy-flow"
      }
    });
    assert.equal(seeded.result.isError, undefined);
    assert.equal(seeded.result.structuredContent.created, true);
    assert.equal(seeded.result.structuredContent.draft.draftId, "energy-flow");
    assert.equal(seeded.result.structuredContent.draft.document, undefined);
    const seededDraft = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.equal(seededDraft.result.structuredContent.draft.document.id, "energy-flow");
    assert.ok(seededDraft.result.structuredContent.draft.document.clusters.length > 0);

    const seededAgain = await request("tools/call", {
      name: "create_puzzle_draft",
      arguments: {
        seed_from_published: true,
        puzzle_id: "energy-flow"
      }
    });
    assert.equal(seededAgain.result.structuredContent.created, false);
    assert.equal(
      seededAgain.result.structuredContent.draft.revision,
      seeded.result.structuredContent.draft.revision
    );

    const beforeShelf = seededDraft.result.structuredContent.draft.document;
    const reassigned = await request("tools/call", {
      name: "reassign_puzzle_classifications",
      arguments: {
        assignments: [
          {
            puzzle_id: "energy-flow",
            category: "biology",
            subcategories: { biology: "foundations" }
          },
          { puzzle_id: "missing-shelf-puzzle", category: "biology" },
          {
            puzzle_id: "energy-flow",
            category: "biology",
            subcategories: { biology: "not-a-subcategory" }
          }
        ]
      }
    });
    assert.equal(reassigned.result.isError, undefined);
    const shelfResults = reassigned.result.structuredContent.results;
    assert.equal(shelfResults[0].ok, true);
    assert.equal(shelfResults[0].category, "biology");
    assert.deepEqual(shelfResults[0].subcategories, { biology: "foundations" });
    assert.equal(shelfResults[1].ok, false);
    assert.equal(shelfResults[2].ok, false);
    const afterShelf = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    const shelfDocument = afterShelf.result.structuredContent.draft.document;
    assert.equal(shelfDocument.category, "biology");
    assert.deepEqual(shelfDocument.subcategories, { biology: "foundations" });
    assert.deepEqual(shelfDocument.lenses, beforeShelf.lenses);
    assert.deepEqual(shelfDocument.clusters, beforeShelf.clusters);

    const taggedShelf = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "classification",
        expected_revision: afterShelf.result.structuredContent.draft.revision,
        document: {
          category: "biology",
          subcategories: { biology: "foundations" },
          tags: ["book"],
          level: "intermediate"
        }
      }
    });
    assert.equal(taggedShelf.result.isError, undefined);
    const keptShelf = await request("tools/call", {
      name: "reassign_puzzle_classifications",
      arguments: {
        assignments: [{
          puzzle_id: "energy-flow",
          category: "biology",
          subcategories: { biology: "foundations" }
        }]
      }
    });
    assert.equal(keptShelf.result.structuredContent.results[0].ok, true);
    const afterKeep = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow", domain: "classification" }
    });
    const keptDocument = afterKeep.result.structuredContent.draft.document;
    assert.deepEqual(keptDocument.tags, ["book"]);
    assert.equal(keptDocument.level, "intermediate");
    assert.equal(keptDocument.category, "biology");

    // A lesson-domain save on an already-split draft persists merged
    // citations into content_json without rewriting lenses or shelf fields.
    const lessonCited = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "lesson",
        expected_revision: afterKeep.result.structuredContent.draft.revision,
        document: {
          learningIntroduction: {
            requirement: "optional",
            content: { text: "Energy enters ecosystems as sunlight." }
          },
          info: {
            citations: [{ title: "Fundamentals of Ecology", author: "Odum, Eugene P.", year: "1953" }]
          }
        }
      }
    });
    assert.equal(lessonCited.result.isError, undefined);
    const afterLessonCitation = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow", domain: "lesson" }
    });
    assert.equal(
      afterLessonCitation.result.structuredContent.draft.document.learningIntroduction.content.text,
      "Energy enters ecosystems as sunlight."
    );
    assert.deepEqual(
      afterLessonCitation.result.structuredContent.draft.document.info.citations.map(entry => entry.title),
      ["Fundamentals of Ecology"]
    );
    const secondLessonCitation = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "lesson",
        expected_revision: afterLessonCitation.result.structuredContent.draft.revision,
        document: {
          info: {
            citations: [{ title: "The Trophic-Dynamic Aspect of Ecology", author: "Lindeman, Raymond L.", year: "1942" }]
          }
        }
      }
    });
    assert.equal(secondLessonCitation.result.isError, undefined);
    const afterSecondCitation = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.deepEqual(
      afterSecondCitation.result.structuredContent.draft.document.info.citations.map(entry => entry.title),
      ["Fundamentals of Ecology", "The Trophic-Dynamic Aspect of Ecology"]
    );
    assert.equal(afterSecondCitation.result.structuredContent.draft.document.category, "biology");

    // Symmetric identity-merge + read-time union flags: content stores its own
    // citation entries in content_json without overwriting lesson_json, and
    // validate_puzzle_draft / get_puzzle_draft surface cross-domain conflicts
    // and near-match ambiguities until reconciled.
    const lessonPaged = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "lesson",
        expected_revision: secondLessonCitation.result.structuredContent.draft.revision,
        document: {
          info: {
            citations: [{
              title: "Fundamentals of Ecology",
              author: "Odum, Eugene P.",
              year: "1953",
              pages: "88"
            }]
          }
        }
      }
    });
    assert.equal(lessonPaged.result.isError, undefined);
    const contentConflicting = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "content",
        expected_revision: lessonPaged.result.structuredContent.draft.revision,
        document: {
          info: {
            citations: [
              {
                title: "Fundamentals of Ecology",
                author: "Odum, Eugene P.",
                year: "1953",
                pages: "14"
              },
              {
                title: "The Trophic-Dynamic Aspect of Ecology",
                author: "Raymond L. Lindeman",
                year: "1942"
              }
            ]
          }
        }
      }
    });
    assert.equal(contentConflicting.result.isError, undefined);
    const readWithUnionFlags = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow", domain: "lesson" }
    });
    assert.deepEqual(
      readWithUnionFlags.result.structuredContent.draft.context.info.citations.map(entry => entry.title),
      ["Fundamentals of Ecology", "The Trophic-Dynamic Aspect of Ecology"]
    );
    assert.deepEqual(
      readWithUnionFlags.result.structuredContent.flags.map(flag => flag.id),
      ["citation-union-conflict", "citation-union-ambiguity"]
    );
    const validatedWithUnionFlags = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.deepEqual(
      validatedWithUnionFlags.result.structuredContent.flags.map(flag => flag.id),
      ["citation-union-conflict", "citation-union-ambiguity"]
    );

    // Reconciling the complete document (as human review on /admin/drafts does)
    // folds the resolved bibliography into content_json and clears union flags.
    const fullForReconcile = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    const reconciled = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        expected_revision: fullForReconcile.result.structuredContent.draft.revision,
        document: {
          ...fullForReconcile.result.structuredContent.draft.document,
          info: {
            citations: [
              {
                title: "Fundamentals of Ecology",
                author: "Odum, Eugene P.",
                year: "1953",
                pages: "14, 88"
              },
              {
                title: "The Trophic-Dynamic Aspect of Ecology",
                author: "Lindeman, Raymond L.",
                year: "1942"
              }
            ]
          }
        }
      }
    });
    assert.equal(reconciled.result.isError, undefined);
    const afterReconcile = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.deepEqual(afterReconcile.result.structuredContent.flags, []);

    // Lesson domain supports both paired ("expanded lesson") and standalone
    // Ghost/external article lessons without requiring embedded Markdown.
    const expandedLesson = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "lesson",
        expected_revision: afterReconcile.result.structuredContent.draft.revision,
        document: {
          learningIntroduction: {
            article: {
              url: "https://essays.example.org/energy-flow/",
              title: "Energy Flow Through Ecosystems",
              summary: "Full essay with primary ecological sources.",
              estimatedMinutes: 12
            }
          }
        }
      }
    });
    assert.equal(expandedLesson.result.isError, undefined);
    const expandedValidated = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.equal(expandedValidated.result.structuredContent.valid, true);

    // Switching to an article-only lesson with requirement="required" fails
    // validation, while requirement="recommended" with content: null passes.
    const standaloneRequiredRejected = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "lesson",
        expected_revision: expandedLesson.result.structuredContent.draft.revision,
        document: {
          learningIntroduction: {
            requirement: "required",
            content: null
          }
        }
      }
    });
    assert.equal(standaloneRequiredRejected.result.isError, undefined);
    const invalidStandalone = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.equal(invalidStandalone.result.structuredContent.valid, false);
    assert.ok(
      invalidStandalone.result.structuredContent.errors.some(err =>
        err.includes('cannot be "required" when content is omitted')
      )
    );

    const standaloneRecommended = await request("tools/call", {
      name: "save_puzzle_draft",
      arguments: {
        draft_id: "energy-flow",
        domain: "lesson",
        expected_revision: standaloneRequiredRejected.result.structuredContent.draft.revision,
        document: {
          learningIntroduction: {
            requirement: "recommended",
            summary: "How sunlight drives ecosystem energy budgets."
          }
        }
      }
    });
    assert.equal(standaloneRecommended.result.isError, undefined);
    const validStandalone = await request("tools/call", {
      name: "validate_puzzle_draft",
      arguments: { draft_id: "energy-flow" }
    });
    assert.equal(validStandalone.result.structuredContent.valid, true);
    const standaloneRead = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "energy-flow", domain: "lesson" }
    });
    assert.equal(
      standaloneRead.result.structuredContent.draft.document.learningIntroduction.content,
      undefined
    );
    assert.equal(
      standaloneRead.result.structuredContent.draft.document.learningIntroduction.article.url,
      "https://essays.example.org/energy-flow/"
    );

    // A held publish that fails validation does not undo the classification
    // save, and ok stays true so a caller does not retry a write that landed.
    const unpublishedShelf = await request("tools/call", {
      name: "reassign_puzzle_classifications",
      arguments: {
        publish_to_authoring: true,
        assignments: [{
          puzzle_id: "zxqv-mcp-search-draft",
          category: "biology"
        }]
      }
    });
    assert.equal(unpublishedShelf.result.isError, undefined);
    const unpublished = unpublishedShelf.result.structuredContent.results[0];
    assert.equal(unpublished.ok, true);
    assert.equal(unpublished.published, false);
    assert.ok(unpublished.publicationErrors.length > 0);
    assert.match(unpublishedShelf.result.content[0].text, /saved but not published/);
    const heldDraft = await request("tools/call", {
      name: "get_puzzle_draft",
      arguments: { draft_id: "zxqv-mcp-search-draft", domain: "classification" }
    });
    assert.equal(
      heldDraft.result.structuredContent.draft.document.category,
      "biology"
    );

    await verifyStdioEntrypoint();
  } finally {
    await clientTransport.close();
    await server.close();
    await rm(directory, { recursive: true, force: true });
  }
}
