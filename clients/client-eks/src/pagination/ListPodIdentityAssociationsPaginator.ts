// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPodIdentityAssociationsCommand,
  ListPodIdentityAssociationsCommandInput,
  ListPodIdentityAssociationsCommandOutput,
} from "../commands/ListPodIdentityAssociationsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPodIdentityAssociations: (
  config: EKSPaginationConfiguration,
  input: ListPodIdentityAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPodIdentityAssociationsCommandOutput, NonNullable<ListPodIdentityAssociationsCommandOutput["associations"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListPodIdentityAssociationsCommandInput,
  ListPodIdentityAssociationsCommandOutput,
  NonNullable<ListPodIdentityAssociationsCommandOutput["associations"]>[number]
>(EKSClient, ListPodIdentityAssociationsCommand, "nextToken", "nextToken", "maxResults", "associations");
