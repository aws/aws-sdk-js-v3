// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDomainConflictsCommand,
  ListDomainConflictsCommandInput,
  ListDomainConflictsCommandOutput,
} from "../commands/ListDomainConflictsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainConflicts: (
  config: CloudFrontPaginationConfiguration,
  input: ListDomainConflictsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainConflictsCommandOutput, NonNullable<ListDomainConflictsCommandOutput["DomainConflicts"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDomainConflictsCommandInput,
  ListDomainConflictsCommandOutput,
  NonNullable<ListDomainConflictsCommandOutput["DomainConflicts"]>[number]
>(CloudFrontClient, ListDomainConflictsCommand, "Marker", "NextMarker", "MaxItems", "DomainConflicts");
