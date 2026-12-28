// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetLabelsCommand,
  ListDatasetLabelsCommandInput,
  ListDatasetLabelsCommandOutput,
} from "../commands/ListDatasetLabelsCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetLabels: (
  config: RekognitionPaginationConfiguration,
  input: ListDatasetLabelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetLabelsCommandOutput, NonNullable<ListDatasetLabelsCommandOutput["DatasetLabelDescriptions"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  ListDatasetLabelsCommandInput,
  ListDatasetLabelsCommandOutput,
  NonNullable<ListDatasetLabelsCommandOutput["DatasetLabelDescriptions"]>[number]
>(RekognitionClient, ListDatasetLabelsCommand, "NextToken", "NextToken", "MaxResults", "DatasetLabelDescriptions");
