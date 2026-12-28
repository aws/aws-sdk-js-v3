// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AthenaClient } from "../AthenaClient";
import {
  ListSystemTableStatusesCommand,
  ListSystemTableStatusesCommandInput,
  ListSystemTableStatusesCommandOutput,
} from "../commands/ListSystemTableStatusesCommand";
import type { AthenaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSystemTableStatuses: (
  config: AthenaPaginationConfiguration,
  input: ListSystemTableStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSystemTableStatusesCommandOutput, NonNullable<ListSystemTableStatusesCommandOutput["Items"]>[number]> = createPaginator<
  AthenaPaginationConfiguration,
  ListSystemTableStatusesCommandInput,
  ListSystemTableStatusesCommandOutput,
  NonNullable<ListSystemTableStatusesCommandOutput["Items"]>[number]
>(AthenaClient, ListSystemTableStatusesCommand, "NextToken", "NextToken", "MaxResults", "Items");
