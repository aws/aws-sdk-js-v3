// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListControlMappingsCommand,
  ListControlMappingsCommandInput,
  ListControlMappingsCommandOutput,
} from "../commands/ListControlMappingsCommand";
import { ControlCatalogClient } from "../ControlCatalogClient";
import type { ControlCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControlMappings: (
  config: ControlCatalogPaginationConfiguration,
  input: ListControlMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListControlMappingsCommandOutput, NonNullable<ListControlMappingsCommandOutput["ControlMappings"]>[number]> = createPaginator<
  ControlCatalogPaginationConfiguration,
  ListControlMappingsCommandInput,
  ListControlMappingsCommandOutput,
  NonNullable<ListControlMappingsCommandOutput["ControlMappings"]>[number]
>(ControlCatalogClient, ListControlMappingsCommand, "NextToken", "NextToken", "MaxResults", "ControlMappings");
