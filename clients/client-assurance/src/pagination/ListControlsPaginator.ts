// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListControlsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListControlsCommandInput,
  ListControlsCommandOutput
>(AssuranceClient, ListControlsCommand, "nextToken", "nextToken", "maxResults");
