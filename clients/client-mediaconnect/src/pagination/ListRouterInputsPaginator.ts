// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRouterInputsCommand,
  ListRouterInputsCommandInput,
  ListRouterInputsCommandOutput,
} from "../commands/ListRouterInputsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRouterInputs: (
  config: MediaConnectPaginationConfiguration,
  input: ListRouterInputsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRouterInputsCommandOutput, NonNullable<ListRouterInputsCommandOutput["RouterInputs"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListRouterInputsCommandInput,
  ListRouterInputsCommandOutput,
  NonNullable<ListRouterInputsCommandOutput["RouterInputs"]>[number]
>(MediaConnectClient, ListRouterInputsCommand, "NextToken", "NextToken", "MaxResults", "RouterInputs");
