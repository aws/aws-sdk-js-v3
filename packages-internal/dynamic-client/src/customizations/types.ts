import type { MiddlewareStack, Pluggable, StaticOperationSchema, StaticSchema } from "@smithy/types";

import type { ModelQueries, OperationView } from "./ModelQueries";

/**
 * A client or operation customization of the generated clients, selected from
 * the model at creation time and imported on `loadDependencies()` or the first
 * `send`. `load` runs once per `createDynamicClient` call, so it must not create
 * per-client objects or depend on client config.
 *
 * @internal
 */
export interface CustomizationDefinition {
  id: string;
  /**
   * @returns a truthy value when the customization applies to the client. The
   *   value is passed to `load` as `args`.
   */
  client?(model: ModelQueries): unknown;
  /**
   * @returns a truthy value when the customization applies to the operation.
   *   The value is passed to `getOperationPlugins` as `args`.
   */
  operation?(model: ModelQueries, operation: OperationView): unknown;
  load(context: LoadContext): Promise<LoadedCustomization>;
}

/**
 * @internal
 */
export interface LoadContext {
  /**
   * The value returned by the definition's `client` predicate.
   */
  args: any;
  model: ModelQueries;
  commands: Record<string, new (input: any) => any>;
  /**
   * The schemas built from the model, keyed by absolute shape ID. Shared by the
   * clients of one `createDynamicClient` call.
   */
  schemas: Record<string, StaticSchema | StaticOperationSchema>;
}

/**
 * @internal
 */
export interface LoadedCustomization {
  resolveConfig?(config: Record<string, any>, instance: ClientInstanceContext): Record<string, any>;
  getPlugin?(config: Record<string, any>): Pluggable<any, any>;
  getOperationPlugins?(
    config: Record<string, any>,
    args: any,
    context: OperationMiddlewareContext
  ): Pluggable<any, any>[];
}

/**
 * The client instance whose config is being resolved. Loaded customizations
 * are shared by the clients of one `createDynamicClient` call.
 *
 * @internal
 */
export interface ClientInstanceContext {
  client: object;
  /**
   * The config passed to the client constructor.
   */
  userConfig: Record<string, any>;
}

/**
 * The arguments that the generated `_mw` functions receive.
 *
 * @internal
 */
export interface OperationMiddlewareContext {
  Command: any;
  clientStack: MiddlewareStack<any, any>;
  options: any;
}

/**
 * The customizations selected for one model.
 *
 * @internal
 */
export interface SelectedCustomizations {
  /**
   * Definitions to load, in client config resolution and plugin order.
   */
  load: { definition: CustomizationDefinition; client: boolean; args: unknown }[];
  /**
   * Operation plugins by operation name, in generated `_mw` order.
   */
  operations: Record<string, { id: string; args: unknown }[]>;
  /**
   * `<id>:client` and `<id>:operation` for each scope that a registry
   * definition can apply to, selected or not.
   */
  scopes: string[];
}
