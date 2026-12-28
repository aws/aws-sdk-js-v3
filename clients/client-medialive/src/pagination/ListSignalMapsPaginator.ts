// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSignalMapsCommand,
  ListSignalMapsCommandInput,
  ListSignalMapsCommandOutput,
} from "../commands/ListSignalMapsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSignalMaps: (
  config: MediaLivePaginationConfiguration,
  input: ListSignalMapsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSignalMapsCommandOutput, NonNullable<ListSignalMapsCommandOutput["SignalMaps"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListSignalMapsCommandInput,
  ListSignalMapsCommandOutput,
  NonNullable<ListSignalMapsCommandOutput["SignalMaps"]>[number]
>(MediaLiveClient, ListSignalMapsCommand, "NextToken", "NextToken", "MaxResults", "SignalMaps");
