// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociationVersionsCommand,
  ListAssociationVersionsCommandInput,
  ListAssociationVersionsCommandOutput,
} from "../commands/ListAssociationVersionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociationVersions: (
  config: SSMPaginationConfiguration,
  input: ListAssociationVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociationVersionsCommandOutput, NonNullable<ListAssociationVersionsCommandOutput["AssociationVersions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListAssociationVersionsCommandInput,
  ListAssociationVersionsCommandOutput,
  NonNullable<ListAssociationVersionsCommandOutput["AssociationVersions"]>[number]
>(SSMClient, ListAssociationVersionsCommand, "NextToken", "NextToken", "MaxResults", "AssociationVersions");
