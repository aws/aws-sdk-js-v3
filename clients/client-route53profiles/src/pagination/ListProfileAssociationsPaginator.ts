// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProfileAssociationsCommand,
  ListProfileAssociationsCommandInput,
  ListProfileAssociationsCommandOutput,
} from "../commands/ListProfileAssociationsCommand";
import { Route53ProfilesClient } from "../Route53ProfilesClient";
import type { Route53ProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfileAssociations: (
  config: Route53ProfilesPaginationConfiguration,
  input: ListProfileAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfileAssociationsCommandOutput, NonNullable<ListProfileAssociationsCommandOutput["ProfileAssociations"]>[number]> = createPaginator<
  Route53ProfilesPaginationConfiguration,
  ListProfileAssociationsCommandInput,
  ListProfileAssociationsCommandOutput,
  NonNullable<ListProfileAssociationsCommandOutput["ProfileAssociations"]>[number]
>(Route53ProfilesClient, ListProfileAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ProfileAssociations");
