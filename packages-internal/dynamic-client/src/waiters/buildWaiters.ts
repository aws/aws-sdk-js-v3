import type { ModelQueries } from "../customizations/ModelQueries";

const WAITABLE = "smithy.waiters#waitable";

/**
 * Builds a `waitUntil<WaiterName>` function for each waiter on each operation.
 * The waiter logic is loaded on the first call.
 *
 * @param model - the model queries.
 * @param commands - the `<OperationName>Command` constructors.
 *
 * @returns a map of `waitUntil<WaiterName>` to waiter function.
 *
 * @internal
 */
export function buildWaiters(model: ModelQueries, commands: Record<string, any>): Record<string, DynamicWaiter> {
  const waiters: Record<string, DynamicWaiter> = {};

  for (const operation of model.operations) {
    const waitable = operation.traits[WAITABLE] as Record<string, WaiterDefinition> | undefined;
    if (!waitable) {
      continue;
    }
    const Command = commands[operation.name + "Command"];
    for (const waiterName of Object.keys(waitable)) {
      const definition = waitable[waiterName];
      waiters["waitUntil" + waiterName] = async (config, input) => {
        const { waitUntil } = await import("./waitUntil.js");
        return waitUntil(waiterName, definition, Command, config, input);
      };
    }
  }
  return waiters;
}

/**
 * @internal
 */
export type DynamicWaiter = (config: any, input: any) => Promise<any>;

/**
 * @internal
 */
export type WaiterDefinition = {
  acceptors: { state: string; matcher: Record<string, any> }[];
  minDelay?: number;
  maxDelay?: number;
};
