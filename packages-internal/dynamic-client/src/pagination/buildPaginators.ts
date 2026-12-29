import type { ModelQueries, OperationView } from "../customizations/ModelQueries";

const PAGINATED = "smithy.api#paginated";

/**
 * @internal
 */
export type DynamicPaginator = (
  config: any,
  input: any,
  ...rest: any[]
) => AsyncGenerator<any, undefined, unknown> & { items?(): AsyncGenerator<any, undefined, unknown> };

/**
 * Builds a `paginate<OperationName>` function for each operation that has a
 * paginated trait with an input and output token.
 *
 * @param model - the model queries.
 * @param commands - the `<OperationName>Command` constructors.
 * @param ClientClass - the client constructor that the config's client must be an instance of.
 *
 * @returns a map of `paginate<OperationName>` to paginator function. The paginator of an operation
 * with an items member also has an `items()` method.
 *
 * @internal
 */
export function buildPaginators(
  model: ModelQueries,
  commands: Record<string, any>,
  ClientClass: new (...args: any[]) => any
): Record<string, DynamicPaginator> {
  const paginators: Record<string, DynamicPaginator> = {};

  for (const operation of model.operations) {
    const pagination = getPagination(model, operation);
    if (!pagination) {
      continue;
    }
    const { inputToken, outputToken, pageSizeMember, items } = pagination;
    const command = commands[operation.name + "Command"];

    paginators["paginate" + operation.name] = function paginateOperation(config, input, ...rest) {
      const create = async () => {
        const { createPaginator } = await import("./createPaginator.js");
        return createPaginator(
          ClientClass,
          command,
          inputToken,
          outputToken,
          pageSizeMember,
          items!
        )(config, input, ...rest);
      };
      // The paginator is created once so that pages and items() advance the same iteration.
      let loaded: Promise<any> | undefined;
      const load = () => (loaded ??= create());
      const pages = (async function* () {
        yield* await load();
        return undefined;
      })();
      if (!items) {
        return pages;
      }
      return Object.assign(pages, {
        items: () =>
          (async function* () {
            yield* (await load()).items();
            return undefined;
          })(),
      });
    };
  }
  return paginators;
}

/**
 * Merges the service and operation paginated traits.
 *
 * @internal
 */
export function getPagination(
  model: ModelQueries,
  operation: OperationView
): { inputToken: string; outputToken: string; pageSizeMember: string; items?: string } | undefined {
  const operationTrait = operation.traits[PAGINATED] as PaginatedTrait | undefined;
  // The service-level trait only supplies defaults to an operation that has its own.
  if (!operationTrait) {
    return undefined;
  }
  const { inputToken, outputToken, pageSize, items } = {
    ...(model.serviceTraits[PAGINATED] as PaginatedTrait | undefined),
    ...operationTrait,
  };
  if (!inputToken || !outputToken) {
    return undefined;
  }
  const pageSizeMember = pageSize && operation.input?.members?.[pageSize] ? pageSize : "";
  return { inputToken, outputToken, pageSizeMember, items };
}

/**
 * @internal
 */
type PaginatedTrait = { inputToken?: string; outputToken?: string; items?: string; pageSize?: string };
