// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTransformationProfilesCommand,
  ListDataTransformationProfilesCommandInput,
  ListDataTransformationProfilesCommandOutput,
} from "../commands/ListDataTransformationProfilesCommand";
import { HealthLakeClient } from "../HealthLakeClient";
import type { HealthLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTransformationProfiles: (
  config: HealthLakePaginationConfiguration,
  input: ListDataTransformationProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTransformationProfilesCommandOutput, NonNullable<ListDataTransformationProfilesCommandOutput["Items"]>[number]> = createPaginator<
  HealthLakePaginationConfiguration,
  ListDataTransformationProfilesCommandInput,
  ListDataTransformationProfilesCommandOutput,
  NonNullable<ListDataTransformationProfilesCommandOutput["Items"]>[number]
>(HealthLakeClient, ListDataTransformationProfilesCommand, "NextToken", "NextToken", "MaxResults", "Items");
