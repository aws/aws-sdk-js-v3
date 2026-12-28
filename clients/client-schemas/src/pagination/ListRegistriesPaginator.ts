// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRegistriesCommand,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
} from "../commands/ListRegistriesCommand";
import { SchemasClient } from "../SchemasClient";
import type { SchemasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistries: (
  config: SchemasPaginationConfiguration,
  input: ListRegistriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistriesCommandOutput, NonNullable<ListRegistriesCommandOutput["Registries"]>[number]> = createPaginator<
  SchemasPaginationConfiguration,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
  NonNullable<ListRegistriesCommandOutput["Registries"]>[number]
>(SchemasClient, ListRegistriesCommand, "NextToken", "NextToken", "Limit", "Registries");
