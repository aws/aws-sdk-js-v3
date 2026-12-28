// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFileTransferResultsCommand,
  ListFileTransferResultsCommandInput,
  ListFileTransferResultsCommandOutput,
} from "../commands/ListFileTransferResultsCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFileTransferResults: (
  config: TransferPaginationConfiguration,
  input: ListFileTransferResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFileTransferResultsCommandOutput, NonNullable<ListFileTransferResultsCommandOutput["FileTransferResults"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListFileTransferResultsCommandInput,
  ListFileTransferResultsCommandOutput,
  NonNullable<ListFileTransferResultsCommandOutput["FileTransferResults"]>[number]
>(TransferClient, ListFileTransferResultsCommand, "NextToken", "NextToken", "MaxResults", "FileTransferResults");
