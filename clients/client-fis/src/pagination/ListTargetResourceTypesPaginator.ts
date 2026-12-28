// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetResourceTypesCommand,
  ListTargetResourceTypesCommandInput,
  ListTargetResourceTypesCommandOutput,
} from "../commands/ListTargetResourceTypesCommand";
import { FisClient } from "../FisClient";
import type { FisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetResourceTypes: (
  config: FisPaginationConfiguration,
  input: ListTargetResourceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetResourceTypesCommandOutput, NonNullable<ListTargetResourceTypesCommandOutput["targetResourceTypes"]>[number]> = createPaginator<
  FisPaginationConfiguration,
  ListTargetResourceTypesCommandInput,
  ListTargetResourceTypesCommandOutput,
  NonNullable<ListTargetResourceTypesCommandOutput["targetResourceTypes"]>[number]
>(FisClient, ListTargetResourceTypesCommand, "nextToken", "nextToken", "maxResults", "targetResourceTypes");
