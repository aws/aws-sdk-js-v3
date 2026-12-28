// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRecordsCommand, ListRecordsCommandInput, ListRecordsCommandOutput } from "../commands/ListRecordsCommand";
import { SageMakerFeatureStoreRuntimeClient } from "../SageMakerFeatureStoreRuntimeClient";
import type { SageMakerFeatureStoreRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecords: (
  config: SageMakerFeatureStoreRuntimePaginationConfiguration,
  input: ListRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecordsCommandOutput, NonNullable<ListRecordsCommandOutput["RecordIdentifiers"]>[number]> = createPaginator<
  SageMakerFeatureStoreRuntimePaginationConfiguration,
  ListRecordsCommandInput,
  ListRecordsCommandOutput,
  NonNullable<ListRecordsCommandOutput["RecordIdentifiers"]>[number]
>(SageMakerFeatureStoreRuntimeClient, ListRecordsCommand, "NextToken", "NextToken", "MaxResults", "RecordIdentifiers");
