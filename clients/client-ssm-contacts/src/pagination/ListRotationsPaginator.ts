// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRotationsCommand,
  ListRotationsCommandInput,
  ListRotationsCommandOutput,
} from "../commands/ListRotationsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRotations: (
  config: SSMContactsPaginationConfiguration,
  input: ListRotationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRotationsCommandOutput, NonNullable<ListRotationsCommandOutput["Rotations"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListRotationsCommandInput,
  ListRotationsCommandOutput,
  NonNullable<ListRotationsCommandOutput["Rotations"]>[number]
>(SSMContactsClient, ListRotationsCommand, "NextToken", "NextToken", "MaxResults", "Rotations");
