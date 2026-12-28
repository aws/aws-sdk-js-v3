// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetIpamAddressHistoryCommand,
  GetIpamAddressHistoryCommandInput,
  GetIpamAddressHistoryCommandOutput,
} from "../commands/GetIpamAddressHistoryCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetIpamAddressHistory: (
  config: EC2PaginationConfiguration,
  input: GetIpamAddressHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetIpamAddressHistoryCommandOutput, NonNullable<GetIpamAddressHistoryCommandOutput["HistoryRecords"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetIpamAddressHistoryCommandInput,
  GetIpamAddressHistoryCommandOutput,
  NonNullable<GetIpamAddressHistoryCommandOutput["HistoryRecords"]>[number]
>(EC2Client, GetIpamAddressHistoryCommand, "NextToken", "NextToken", "MaxResults", "HistoryRecords");
