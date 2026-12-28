// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociationsCommand,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
} from "../commands/ListAssociationsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociations: (
  config: SageMakerPaginationConfiguration,
  input: ListAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociationsCommandOutput, NonNullable<ListAssociationsCommandOutput["AssociationSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
  NonNullable<ListAssociationsCommandOutput["AssociationSummaries"]>[number]
>(SageMakerClient, ListAssociationsCommand, "NextToken", "NextToken", "MaxResults", "AssociationSummaries");
