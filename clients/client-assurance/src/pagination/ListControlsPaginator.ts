// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListControlsCommand,
  ListControlsCommandInput,
  ListControlsCommandOutput,
} from "../commands/ListControlsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControls: (
  config: AssurancePaginationConfiguration,
  input: ListControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListControlsCommandOutput, NonNullable<ListControlsCommandOutput["controls"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListControlsCommandInput,
  ListControlsCommandOutput,
  NonNullable<ListControlsCommandOutput["controls"]>[number]
>(AssuranceClient, ListControlsCommand, "nextToken", "nextToken", "maxResults", "controls");
