// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProfileResourceAssociationsCommand,
  ListProfileResourceAssociationsCommandInput,
  ListProfileResourceAssociationsCommandOutput,
} from "../commands/ListProfileResourceAssociationsCommand";
import { Route53ProfilesClient } from "../Route53ProfilesClient";
import type { Route53ProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfileResourceAssociations: (
  config: Route53ProfilesPaginationConfiguration,
  input: ListProfileResourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfileResourceAssociationsCommandOutput, NonNullable<ListProfileResourceAssociationsCommandOutput["ProfileResourceAssociations"]>[number]> = createPaginator<
  Route53ProfilesPaginationConfiguration,
  ListProfileResourceAssociationsCommandInput,
  ListProfileResourceAssociationsCommandOutput,
  NonNullable<ListProfileResourceAssociationsCommandOutput["ProfileResourceAssociations"]>[number]
>(Route53ProfilesClient, ListProfileResourceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ProfileResourceAssociations");
