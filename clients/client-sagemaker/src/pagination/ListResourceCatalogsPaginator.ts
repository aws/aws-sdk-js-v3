// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceCatalogsCommand,
  ListResourceCatalogsCommandInput,
  ListResourceCatalogsCommandOutput,
} from "../commands/ListResourceCatalogsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceCatalogs: (
  config: SageMakerPaginationConfiguration,
  input: ListResourceCatalogsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceCatalogsCommandOutput, NonNullable<ListResourceCatalogsCommandOutput["ResourceCatalogs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListResourceCatalogsCommandInput,
  ListResourceCatalogsCommandOutput,
  NonNullable<ListResourceCatalogsCommandOutput["ResourceCatalogs"]>[number]
>(SageMakerClient, ListResourceCatalogsCommand, "NextToken", "NextToken", "MaxResults", "ResourceCatalogs");
