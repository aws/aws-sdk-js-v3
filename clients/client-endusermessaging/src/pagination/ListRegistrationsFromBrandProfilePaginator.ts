// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRegistrationsFromBrandProfileCommand,
  ListRegistrationsFromBrandProfileCommandInput,
  ListRegistrationsFromBrandProfileCommandOutput,
} from "../commands/ListRegistrationsFromBrandProfileCommand";
import { EndUserMessagingClient } from "../EndUserMessagingClient";
import type { EndUserMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistrationsFromBrandProfile: (
  config: EndUserMessagingPaginationConfiguration,
  input: ListRegistrationsFromBrandProfileCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistrationsFromBrandProfileCommandOutput, NonNullable<ListRegistrationsFromBrandProfileCommandOutput["registrationAssociations"]>[number]> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListRegistrationsFromBrandProfileCommandInput,
  ListRegistrationsFromBrandProfileCommandOutput,
  NonNullable<ListRegistrationsFromBrandProfileCommandOutput["registrationAssociations"]>[number]
>(EndUserMessagingClient, ListRegistrationsFromBrandProfileCommand, "nextToken", "nextToken", "maxResults", "registrationAssociations");
