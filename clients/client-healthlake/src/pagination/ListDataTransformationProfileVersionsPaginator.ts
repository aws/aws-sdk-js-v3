// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTransformationProfileVersionsCommand,
  ListDataTransformationProfileVersionsCommandInput,
  ListDataTransformationProfileVersionsCommandOutput,
} from "../commands/ListDataTransformationProfileVersionsCommand";
import { HealthLakeClient } from "../HealthLakeClient";
import type { HealthLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTransformationProfileVersions: (
  config: HealthLakePaginationConfiguration,
  input: ListDataTransformationProfileVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTransformationProfileVersionsCommandOutput, NonNullable<ListDataTransformationProfileVersionsCommandOutput["Items"]>[number]> = createPaginator<
  HealthLakePaginationConfiguration,
  ListDataTransformationProfileVersionsCommandInput,
  ListDataTransformationProfileVersionsCommandOutput,
  NonNullable<ListDataTransformationProfileVersionsCommandOutput["Items"]>[number]
>(HealthLakeClient, ListDataTransformationProfileVersionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
