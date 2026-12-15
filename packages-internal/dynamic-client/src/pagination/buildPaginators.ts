import type { ModelQueries } from "../customizations/ModelQueries";

const PAGINATED = "smithy.api#paginated";

/**
 * @internal
 */
export type DynamicPaginator = (config: any, input: any, ...rest: any[]) => AsyncGenerator<any, undefined, unknown>;

/**
 * Builds a `paginate<OperationName>` function for each operation that has a
 * paginated trait with an input and output token.
 *
 * @param model - the model queries.
 * @param commands - the `<OperationName>Command` constructors.
 * @param ClientClass - the client constructor that the config's client must be an instance of.
 *
 * @returns a map of `paginate<OperationName>` to async generator function.
 *
 * @internal
 */
export function buildPaginators(
  model: ModelQueries,
  commands: Record<string, any>,
  ClientClass: new (...args: any[]) => any
): Record<string, DynamicPaginator> {
  const paginators: Record<string, DynamicPaginator> = {};
  const serviceTrait = model.serviceTraits[PAGINATED] as PaginatedTrait | undefined;

  for (const operation of model.operations) {
    const operationTrait = operation.traits[PAGINATED] as PaginatedTrait | undefined;
    // The service-level trait only supplies defaults to an operation that has its own.
    if (!operationTrait) {
      continue;
    }
    const { inputToken, outputToken, pageSize } = { ...serviceTrait, ...operationTrait };
    if (!inputToken || !outputToken) {
      continue;
    }
    const pageSizeMember = pageSize && operation.input?.members?.[pageSize] ? pageSize : "";
    const command = commands[operation.name + "Command"];

    paginators["paginate" + operation.name] = async function* (config, input, ...rest) {
      const { createPaginator } = await import("./createPaginator.js");
      yield* createPaginator(ClientClass, command, inputToken, outputToken, pageSizeMember)(config, input, ...rest);
      return undefined;
    };
  }
  return paginators;
}

/**
 * @internal
 */
type PaginatedTrait = { inputToken?: string; outputToken?: string; items?: string; pageSize?: string };
