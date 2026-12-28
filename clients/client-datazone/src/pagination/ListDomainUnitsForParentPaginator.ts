// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDomainUnitsForParentCommand,
  ListDomainUnitsForParentCommandInput,
  ListDomainUnitsForParentCommandOutput,
} from "../commands/ListDomainUnitsForParentCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainUnitsForParent: (
  config: DataZonePaginationConfiguration,
  input: ListDomainUnitsForParentCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainUnitsForParentCommandOutput, NonNullable<ListDomainUnitsForParentCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDomainUnitsForParentCommandInput,
  ListDomainUnitsForParentCommandOutput,
  NonNullable<ListDomainUnitsForParentCommandOutput["items"]>[number]
>(DataZoneClient, ListDomainUnitsForParentCommand, "nextToken", "nextToken", "maxResults", "items");
