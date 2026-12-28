// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommonControlsCommand,
  ListCommonControlsCommandInput,
  ListCommonControlsCommandOutput,
} from "../commands/ListCommonControlsCommand";
import { ControlCatalogClient } from "../ControlCatalogClient";
import type { ControlCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommonControls: (
  config: ControlCatalogPaginationConfiguration,
  input: ListCommonControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommonControlsCommandOutput, NonNullable<ListCommonControlsCommandOutput["CommonControls"]>[number]> = createPaginator<
  ControlCatalogPaginationConfiguration,
  ListCommonControlsCommandInput,
  ListCommonControlsCommandOutput,
  NonNullable<ListCommonControlsCommandOutput["CommonControls"]>[number]
>(ControlCatalogClient, ListCommonControlsCommand, "NextToken", "NextToken", "MaxResults", "CommonControls");
