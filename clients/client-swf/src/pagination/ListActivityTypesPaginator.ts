// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListActivityTypesCommand,
  ListActivityTypesCommandInput,
  ListActivityTypesCommandOutput,
} from "../commands/ListActivityTypesCommand";
import { SWFClient } from "../SWFClient";
import type { SWFPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActivityTypes: (
  config: SWFPaginationConfiguration,
  input: ListActivityTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActivityTypesCommandOutput, NonNullable<ListActivityTypesCommandOutput["typeInfos"]>[number]> = createPaginator<
  SWFPaginationConfiguration,
  ListActivityTypesCommandInput,
  ListActivityTypesCommandOutput,
  NonNullable<ListActivityTypesCommandOutput["typeInfos"]>[number]
>(SWFClient, ListActivityTypesCommand, "nextPageToken", "nextPageToken", "maximumPageSize", "typeInfos");
