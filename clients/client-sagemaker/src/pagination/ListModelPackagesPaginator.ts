// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelPackagesCommand,
  ListModelPackagesCommandInput,
  ListModelPackagesCommandOutput,
} from "../commands/ListModelPackagesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelPackages: (
  config: SageMakerPaginationConfiguration,
  input: ListModelPackagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelPackagesCommandOutput, NonNullable<ListModelPackagesCommandOutput["ModelPackageSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelPackagesCommandInput,
  ListModelPackagesCommandOutput,
  NonNullable<ListModelPackagesCommandOutput["ModelPackageSummaryList"]>[number]
>(SageMakerClient, ListModelPackagesCommand, "NextToken", "NextToken", "MaxResults", "ModelPackageSummaryList");
