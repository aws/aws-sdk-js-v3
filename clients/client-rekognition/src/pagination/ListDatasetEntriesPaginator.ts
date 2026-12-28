// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetEntriesCommand,
  ListDatasetEntriesCommandInput,
  ListDatasetEntriesCommandOutput,
} from "../commands/ListDatasetEntriesCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetEntries: (
  config: RekognitionPaginationConfiguration,
  input: ListDatasetEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetEntriesCommandOutput, NonNullable<ListDatasetEntriesCommandOutput["DatasetEntries"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  ListDatasetEntriesCommandInput,
  ListDatasetEntriesCommandOutput,
  NonNullable<ListDatasetEntriesCommandOutput["DatasetEntries"]>[number]
>(RekognitionClient, ListDatasetEntriesCommand, "NextToken", "NextToken", "MaxResults", "DatasetEntries");
