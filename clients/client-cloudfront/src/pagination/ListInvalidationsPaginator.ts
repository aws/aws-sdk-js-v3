// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListInvalidationsCommand,
  ListInvalidationsCommandInput,
  ListInvalidationsCommandOutput,
} from "../commands/ListInvalidationsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvalidations: (
  config: CloudFrontPaginationConfiguration,
  input: ListInvalidationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvalidationsCommandOutput, NonNullable<NonNullable<ListInvalidationsCommandOutput["InvalidationList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListInvalidationsCommandInput,
  ListInvalidationsCommandOutput,
  NonNullable<NonNullable<ListInvalidationsCommandOutput["InvalidationList"]>["Items"]>[number]
>(CloudFrontClient, ListInvalidationsCommand, "Marker", "InvalidationList.NextMarker", "MaxItems", "InvalidationList.Items");
