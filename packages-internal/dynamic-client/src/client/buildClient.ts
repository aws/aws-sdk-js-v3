import { Client } from "@smithy/core/client";
import type { MetadataBearer } from "@smithy/types";

import type { ModelQueries } from "../customizations/ModelQueries";
import type { LoadContext, LoadedCustomization, SelectedCustomizations } from "../customizations/types";

/**
 * Loaded customizations by id, keyed by the resolved client config that command
 * middleware receives.
 *
 * @internal
 */
export type LoadedCustomizationTable = WeakMap<object, Map<string, LoadedCustomization>>;

/**
 * @internal
 */
export interface ClientBuildInputs {
  model: ModelQueries;
  selected: SelectedCustomizations;
  loadedTable: LoadedCustomizationTable;
  commands: Record<string, new (input: any) => any>;
  schemas: LoadContext["schemas"];
}

/**
 * The base constructor of dynamic clients.
 *
 * @public
 */
export interface DynamicClientConstructor {
  new (config?: Record<string, any>): DynamicClientInstance;
}

/**
 * @public
 */
export interface DynamicClientInstance extends Client<any, any, any, any> {
  config: Record<string, any>;
  /**
   * Imports and applies the model's customizations. Called by the first `send`
   * if the caller has not called it. Before this resolves, `config` is the
   * constructor config, unless another client of the same class has already
   * loaded.
   */
  loadDependencies(): Promise<void>;
}

/**
 * The aggregated client constructor, whose instances have one method per
 * operation.
 *
 * @public
 */
export interface DynamicAggregatedClientConstructor {
  new (config?: Record<string, any>): DynamicAggregatedClientInstance;
}

/**
 * @public
 */
export interface DynamicAggregatedClientInstance extends DynamicClientInstance {
  /**
   * Calls the operation method, e.g. `call("ListTables", input)` calls
   * `listTables(input)`.
   *
   * @param operation - the operation name.
   * @param input - the operation input.
   * @param options - the HTTP handler options.
   *
   * @returns the operation output.
   */
  call(
    operation: string,
    input?: Record<string, any>,
    options?: Record<string, any>
  ): Promise<MetadataBearer & Record<string, any>>;
}

/**
 * Builds a `Client` subclass that defers importing and applying its
 * customizations (config resolvers and middleware plugins) until
 * `loadDependencies()` or the first `send`. Imports happen once per class;
 * clients constructed after that are resolved in the constructor.
 *
 * @param inputs - the customizations selected from the model.
 *
 * @returns a `Client` subclass constructor.
 *
 * @internal
 */
export function buildClient(inputs: ClientBuildInputs): DynamicClientConstructor {
  const { model, selected, loadedTable, commands, schemas } = inputs;
  let imported: LoadedCustomization[] | undefined;
  let importing: Promise<LoadedCustomization[]> | undefined;
  const importCustomizations = () =>
    (importing ??= Promise.all(
      selected.load.map(({ definition, args }) => definition.load({ args, model, commands, schemas }))
    ).then(
      (loaded) => (imported = loaded),
      (error) => {
        // A failed load, such as a failed chunk load, is not cached, so the next call imports again.
        importing = undefined;
        throw error;
      }
    ));

  return class DynamicClient extends Client<any, any, any, any> implements DynamicClientInstance {
    declare public config: Record<string, any>;
    private loading?: Promise<void>;
    private loaded = false;

    public constructor(config: Record<string, any> = {}) {
      super(config);
      if (imported) {
        this.applyCustomizations(imported);
      }
    }

    public loadDependencies(): Promise<void> {
      this.loading ??= this.loaded
        ? Promise.resolve()
        : importCustomizations()
            .then((loaded) => {
              if (!this.loaded) {
                this.applyCustomizations(loaded);
              }
            })
            .catch((error) => {
              this.loading = undefined;
              throw error;
            });
      return this.loading;
    }

    public override send(command: any, optionsOrCb?: any, cb?: any): any {
      if (this.loaded) {
        return super.send(command, optionsOrCb, cb);
      }
      const callback = typeof optionsOrCb === "function" ? optionsOrCb : cb;
      const options = typeof optionsOrCb === "function" ? undefined : optionsOrCb;
      const result = this.loadDependencies().then(() => super.send(command, options));
      if (callback) {
        result.then((output: any) => callback(null, output), callback).catch(() => {});
        return;
      }
      return result;
    }

    private applyCustomizations(loaded: LoadedCustomization[]): void {
      const userConfig = this.config;
      const instance = { client: this, userConfig };
      let config = userConfig;
      selected.load.forEach(({ client }, i) => {
        if (client && loaded[i].resolveConfig) {
          config = loaded[i].resolveConfig!(config, instance);
        }
      });
      this.config = config;
      selected.load.forEach(({ client }, i) => {
        if (client && loaded[i].getPlugin) {
          this.middlewareStack.use(loaded[i].getPlugin!(config));
        }
      });

      const byId = new Map<string, LoadedCustomization>();
      selected.load.forEach(({ definition }, i) => byId.set(definition.id, loaded[i]));
      loadedTable.set(config, byId);
      this.loaded = true;
    }
  };
}
