import type { EndpointParameterInstructions } from "@smithy/types";

import type { ModelQueries, OperationView } from "../customizations/ModelQueries";

/**
 * Endpoint parameter names whose config key is not the camel-cased parameter
 * name. Copied from `AddEndpointsV2ParameterNameMap.NAME_MAP`.
 *
 * @internal
 */
const NAME_MAP: Record<string, string> = {
  Region: "region",
  UseFIPS: "useFipsEndpoint",
  UseDualStack: "useDualstackEndpoint",
  ForcePathStyle: "forcePathStyle",
  Accelerate: "useAccelerateEndpoint",
  DisableMRAP: "disableMultiregionAccessPoints",
  DisableMultiRegionAccessPoints: "disableMultiregionAccessPoints",
  UseArnRegion: "useArnRegion",
  Endpoint: "endpoint",
  UseGlobalEndpoint: "useGlobalEndpoint",
};

/**
 * Mirrors `EndpointsParamNameMap.getLocalName`.
 *
 * @internal
 */
export function localName(parameterName: string): string {
  if (NAME_MAP[parameterName]) {
    return NAME_MAP[parameterName];
  }
  const isTitleCase =
    parameterName.length >= 2 &&
    parameterName[0] === parameterName[0].toUpperCase() &&
    parameterName[1] === parameterName[1].toLowerCase();
  return isTitleCase ? parameterName[0].toLowerCase() + parameterName.slice(1) : parameterName;
}

/**
 * Client-level endpoint parameter instructions, mirroring the generated
 * `commonParams`: client context params, then built-ins.
 *
 * @internal
 */
export function commonEndpointParams(model: ModelQueries): EndpointParameterInstructions {
  const instructions: EndpointParameterInstructions = {};
  const clientContextParams = (model.serviceTraits["smithy.rules#clientContextParams"] ?? {}) as Record<
    string,
    unknown
  >;
  for (const name in clientContextParams) {
    instructions[name] = { type: "clientContextParams", name: localName(name) };
  }
  const parameters = model.endpointParameters();
  for (const name in parameters) {
    if (parameters[name].builtIn && !(name in instructions)) {
      instructions[name] = { type: "builtInParams", name: localName(name) };
    }
  }
  return instructions;
}

/**
 * Config defaults for client-level endpoint parameters, mirroring the generated
 * `resolveClientEndpointParameters`.
 *
 * @internal
 */
export function clientEndpointParameterDefaults(model: ModelQueries): Record<string, unknown> {
  const defaults: Record<string, unknown> = {};
  const parameters = model.endpointParameters();
  const clientContextParams = (model.serviceTraits["smithy.rules#clientContextParams"] ?? {}) as Record<
    string,
    unknown
  >;
  for (const name in parameters) {
    const parameter = parameters[name];
    if ((parameter.builtIn || name in clientContextParams) && parameter.default !== undefined) {
      defaults[localName(name)] = parameter.default;
    }
  }
  return defaults;
}

/**
 * Operation-level endpoint parameter instructions from the `staticContextParams`,
 * `contextParam` and `operationContextParams` traits.
 *
 * @internal
 */
export function operationEndpointParams(model: ModelQueries, operation: OperationView): EndpointParameterInstructions {
  const instructions: EndpointParameterInstructions = {};

  const staticContextParams = (operation.traits["smithy.rules#staticContextParams"] ?? {}) as Record<
    string,
    { value: string | boolean | string[] }
  >;
  for (const name in staticContextParams) {
    instructions[name] = { type: "staticContextParams", value: staticContextParams[name].value as string | boolean };
  }

  for (const [memberName, member] of model.members(operation.input)) {
    const contextParam = member.traits?.["smithy.rules#contextParam"] as { name: string } | undefined;
    if (contextParam) {
      instructions[contextParam.name] = { type: "contextParams", name: memberName };
    }
  }

  const operationContextParams = (operation.traits["smithy.rules#operationContextParams"] ?? {}) as Record<
    string,
    { path: string }
  >;
  for (const name in operationContextParams) {
    instructions[name] = { type: "operationContextParams", get: compileJmesPath(operationContextParams[name].path) };
  }

  return instructions;
}

/**
 * A step of the JMESPath subset that `RuleSetParameterFinder.getJmesPathExpression`
 * translates.
 *
 * @internal
 */
type PathStep =
  | { type: "field"; name: string }
  | { type: "keys"; name: string }
  | { type: "project" }
  | { type: "flatten" }
  | { type: "multi"; paths: PathStep[][] };

/**
 * Compiles the JMESPath subset used by `operationContextParams`: fields, `[*]`,
 * multi-select lists, `[]` and `keys()`. Results match the generated getters.
 *
 * @internal
 */
export function compileJmesPath(path: string): (input?: any) => unknown {
  const steps = parsePath(path.trim());
  return (input?: any) => evaluate(steps, input);
}

/**
 * @internal
 */
function parsePath(path: string): PathStep[] {
  const steps: PathStep[] = [];
  let rest = path;
  while (rest.length > 0) {
    if (rest.startsWith(".")) {
      rest = rest.slice(1);
    } else if (rest.startsWith("[*]")) {
      steps.push({ type: "project" });
      rest = rest.slice(3);
    } else if (rest.startsWith("[]")) {
      steps.push({ type: "flatten" });
      rest = rest.slice(2);
    } else if (rest.startsWith("[")) {
      const end = rest.indexOf("]");
      const paths = rest
        .slice(1, end)
        .split(",")
        .map((part) => parsePath(part.trim()));
      steps.push({ type: "multi", paths });
      rest = rest.slice(end + 1);
    } else if (rest.startsWith("keys(")) {
      const end = rest.indexOf(")");
      steps.push({ type: "keys", name: rest.slice(5, end) });
      rest = rest.slice(end + 1);
    } else {
      const match = /^[^.[]+/.exec(rest)!;
      steps.push({ type: "field", name: match[0] });
      rest = rest.slice(match[0].length);
    }
  }
  return steps;
}

/**
 * @internal
 */
function evaluate(steps: PathStep[], input: any): unknown {
  let value = input;
  let projected = false;
  for (const step of steps) {
    switch (step.type) {
      case "field":
        value = projected ? value?.map((obj: any) => obj?.[step.name]) : value?.[step.name];
        break;
      case "keys":
        value = Object.keys(value?.[step.name] ?? {});
        break;
      case "project":
        projected = true;
        break;
      case "flatten":
        value = value?.flat();
        break;
      case "multi": {
        const select = (obj: any) => step.paths.map((path) => evaluate(path, obj)).filter((i) => i);
        value = projected ? value?.map(select) : select(value);
        break;
      }
    }
  }
  return value;
}
