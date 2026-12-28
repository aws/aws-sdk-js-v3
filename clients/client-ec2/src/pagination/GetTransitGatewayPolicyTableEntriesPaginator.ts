// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayPolicyTableEntriesCommand,
  GetTransitGatewayPolicyTableEntriesCommandInput,
  GetTransitGatewayPolicyTableEntriesCommandOutput,
} from "../commands/GetTransitGatewayPolicyTableEntriesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayPolicyTableEntries: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayPolicyTableEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayPolicyTableEntriesCommandOutput, NonNullable<GetTransitGatewayPolicyTableEntriesCommandOutput["TransitGatewayPolicyTableEntries"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayPolicyTableEntriesCommandInput,
  GetTransitGatewayPolicyTableEntriesCommandOutput,
  NonNullable<GetTransitGatewayPolicyTableEntriesCommandOutput["TransitGatewayPolicyTableEntries"]>[number]
>(EC2Client, GetTransitGatewayPolicyTableEntriesCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayPolicyTableEntries");
