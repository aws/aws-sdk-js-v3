// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListControlsCommand,
  ListControlsCommandInput,
  ListControlsCommandOutput,
} from "../commands/ListControlsCommand";
import { ControlCatalogClient } from "../ControlCatalogClient";
import type { ControlCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControls: (
  config: ControlCatalogPaginationConfiguration,
  input: ListControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListControlsCommandOutput, NonNullable<ListControlsCommandOutput["Controls"]>[number]> = createPaginator<
  ControlCatalogPaginationConfiguration,
  ListControlsCommandInput,
  ListControlsCommandOutput,
  NonNullable<ListControlsCommandOutput["Controls"]>[number]
>(ControlCatalogClient, ListControlsCommand, "NextToken", "NextToken", "MaxResults", "Controls");
