// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRegistriesCommand,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
} from "../commands/ListRegistriesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistries: (
  config: GluePaginationConfiguration,
  input: ListRegistriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistriesCommandOutput, NonNullable<ListRegistriesCommandOutput["Registries"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
  NonNullable<ListRegistriesCommandOutput["Registries"]>[number]
>(GlueClient, ListRegistriesCommand, "NextToken", "NextToken", "MaxResults", "Registries");
