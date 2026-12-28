// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrunkInterfaceAssociationsCommand,
  DescribeTrunkInterfaceAssociationsCommandInput,
  DescribeTrunkInterfaceAssociationsCommandOutput,
} from "../commands/DescribeTrunkInterfaceAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrunkInterfaceAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeTrunkInterfaceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrunkInterfaceAssociationsCommandOutput, NonNullable<DescribeTrunkInterfaceAssociationsCommandOutput["InterfaceAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTrunkInterfaceAssociationsCommandInput,
  DescribeTrunkInterfaceAssociationsCommandOutput,
  NonNullable<DescribeTrunkInterfaceAssociationsCommandOutput["InterfaceAssociations"]>[number]
>(EC2Client, DescribeTrunkInterfaceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "InterfaceAssociations");
