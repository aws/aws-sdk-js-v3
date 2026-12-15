import type { SchemaTraitsObject, StaticOperationSchema, StaticStructureSchema } from "@smithy/types";

import type { ModelQueries } from "../customizations/ModelQueries";

/**
 * Applies `AddS3ControlDependency.preprocessModel` to the built schemas.
 *
 * @param model - model queries over the unprocessed AST.
 * @param schemas - schemas by absolute shape ID, patched in place.
 *
 * @internal
 */
export function preprocessS3ControlSchemas(model: ModelQueries, schemas: Record<string, unknown>): void {
  if (model.hasServiceTrait("smithy.rules#endpointRuleSet")) {
    // removeHostPrefixTrait: endpoint rules place the account ID in the host.
    for (const operation of model.operations) {
      const traits = (schemas[operation.id] as StaticOperationSchema | undefined)?.[3] as SchemaTraitsObject | 0;
      if (traits && traits.endpoint?.[0] === "{AccountId}.") {
        delete traits.endpoint;
      }
    }
  }

  // String AccountId members are not required.
  model.index.forEachShape((shapeId, shape) => {
    const schema = schemas[shapeId] as StaticStructureSchema | undefined;
    if (shape.type !== "structure" || !schema || !schema[6]) {
      return;
    }
    for (const [name, member] of Object.entries(shape.members ?? {})) {
      const target = model.index.getShape(member.target);
      const i = schema[4].indexOf(name);
      if (member.target.endsWith("#AccountId") && target?.type === "string" && i >= 0 && i < schema[6]!) {
        const last = schema[6]! - 1;
        schema[4].splice(last, 0, ...schema[4].splice(i, 1));
        schema[5].splice(last, 0, ...schema[5].splice(i, 1));
        schema[6]!--;
      }
    }
  });
}
