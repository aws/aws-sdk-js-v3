// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServiceStatesCommand,
  ListServiceStatesCommandInput,
  ListServiceStatesCommandOutput,
} from "../commands/ListServiceStatesCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceStates: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServiceStatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceStatesCommandOutput, NonNullable<ListServiceStatesCommandOutput["ServiceStates"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServiceStatesCommandInput,
  ListServiceStatesCommandOutput,
  NonNullable<ListServiceStatesCommandOutput["ServiceStates"]>[number]
>(ApplicationSignalsClient, ListServiceStatesCommand, "NextToken", "NextToken", "MaxResults", "ServiceStates");
