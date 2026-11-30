import { SCHEMA } from "@smithy/core/schema";
import type { SchemaTraitsObject, StaticOperationSchema, StaticStructureSchema } from "@smithy/types";

import type { ModelQueries } from "../customizations/ModelQueries";

/**
 * Applies the runtime-relevant parts of `AddS3Config.preprocessModel` to the
 * built schemas.
 *
 * @param model - model queries over the unprocessed AST.
 * @param schemas - schemas by absolute shape ID, patched in place.
 *
 * @internal
 */
export function preprocessS3Schemas(model: ModelQueries, schemas: Record<string, unknown>): void {
  const hasRuleSet = model.hasServiceTrait("smithy.rules#endpointRuleSet");
  for (const operation of model.operations) {
    const schema = schemas[operation.id] as StaticOperationSchema | undefined;
    if (!schema) {
      continue;
    }
    // removeUriBucketPrefix: endpoint rules place the bucket in the host or path.
    const traits = schema[3] as SchemaTraitsObject | 0;
    const bucket = operation.input?.members?.Bucket;
    if (
      hasRuleSet &&
      traits &&
      traits.http?.[1].startsWith("/{Bucket}") &&
      bucket?.traits?.["smithy.rules#contextParam"]
    ) {
      traits.http[1] = traits.http[1].replace("/{Bucket}/", "/").replace("/{Bucket}", "/");
    }

    // ExpiresString: the S3 expires middleware copies the raw Expires header to
    // ExpiresString, and Expires deserializes as a timestamp.
    const outputId = model.index.getShape(operation.id)?.output?.target;
    const output = outputId ? (schemas[outputId] as StaticStructureSchema | undefined) : undefined;
    if (!output || output[4].includes("ExpiresString")) {
      continue;
    }
    for (const [name, member] of model.members(operation.output)) {
      const httpHeader = member.traits?.["smithy.api#httpHeader"];
      if (member.target === EXPIRES && httpHeader !== undefined) {
        const i = output[4].indexOf(name);
        output[4].splice(i + 1, 0, "ExpiresString");
        output[5].splice(i + 1, 0, [SCHEMA.STRING, { httpHeader: "ExpiresString" }] as any);
      }
    }
  }

  // The Expires shape is a timestamp in requests and responses.
  model.index.forEachShape((shapeId, shape) => {
    const schema = schemas[shapeId] as StaticStructureSchema | undefined;
    if (shape.type !== "structure" || !schema) {
      return;
    }
    for (const [name, member] of Object.entries(shape.members ?? {})) {
      if (member.target === EXPIRES) {
        const i = schema[4].indexOf(name);
        const ref = schema[5][i] as any;
        const traits = Array.isArray(ref) ? ref[1] : 0;
        schema[5][i] = (traits ? [SCHEMA.TIMESTAMP_DEFAULT, traits] : SCHEMA.TIMESTAMP_DEFAULT) as any;
      }
    }
  });
}

/**
 * @internal
 */
const EXPIRES = "com.amazonaws.s3#Expires";
