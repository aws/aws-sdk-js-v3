// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayPrefixListReferencesCommand,
  GetTransitGatewayPrefixListReferencesCommandInput,
  GetTransitGatewayPrefixListReferencesCommandOutput,
} from "../commands/GetTransitGatewayPrefixListReferencesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayPrefixListReferences: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayPrefixListReferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayPrefixListReferencesCommandOutput, NonNullable<GetTransitGatewayPrefixListReferencesCommandOutput["TransitGatewayPrefixListReferences"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayPrefixListReferencesCommandInput,
  GetTransitGatewayPrefixListReferencesCommandOutput,
  NonNullable<GetTransitGatewayPrefixListReferencesCommandOutput["TransitGatewayPrefixListReferences"]>[number]
>(EC2Client, GetTransitGatewayPrefixListReferencesCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayPrefixListReferences");
