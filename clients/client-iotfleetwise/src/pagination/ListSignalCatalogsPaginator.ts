// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSignalCatalogsCommand,
  ListSignalCatalogsCommandInput,
  ListSignalCatalogsCommandOutput,
} from "../commands/ListSignalCatalogsCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSignalCatalogs: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListSignalCatalogsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSignalCatalogsCommandOutput, NonNullable<ListSignalCatalogsCommandOutput["summaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListSignalCatalogsCommandInput,
  ListSignalCatalogsCommandOutput,
  NonNullable<ListSignalCatalogsCommandOutput["summaries"]>[number]
>(IoTFleetWiseClient, ListSignalCatalogsCommand, "nextToken", "nextToken", "maxResults", "summaries");
