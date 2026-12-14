import assert from "node:assert/strict";
import { buildSubscribeBody, KIT_FORM_ID, SOURCE_FIELD } from "./subscribePayload.ts";

const filled = buildSubscribeBody({
  email: "  a@b.co ",
  firstName: " Ana ",
  question: " cadence ",
});

assert.equal(filled.email, "a@b.co");
assert.equal(filled.first_name, "Ana");
assert.deepEqual(filled.fields, {
  question: "cadence",
  source: SOURCE_FIELD,
});
assert.equal(KIT_FORM_ID, "10150569");
assert.equal(Object.hasOwn(filled.fields, "cohort"), false);

const serialized = JSON.parse(JSON.stringify(filled)) as {
  fields: { source: string; cohort?: string };
  tags?: unknown;
};
assert.equal(serialized.fields.source, "liveops-playbook-waitlist");
assert.equal(serialized.fields.cohort, undefined);
assert.equal(serialized.tags, undefined);

const empty = JSON.parse(
  JSON.stringify(
    buildSubscribeBody({ email: "a@b.co", firstName: "  ", question: "" }),
  ),
) as { first_name?: string; fields: { question?: string; source: string } };

assert.equal(empty.first_name, undefined);
assert.equal(empty.fields.question, undefined);
assert.equal(empty.fields.source, SOURCE_FIELD);

console.log("subscribe payload ok");
