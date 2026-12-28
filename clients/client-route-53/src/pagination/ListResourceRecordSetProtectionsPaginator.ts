// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceRecordSetProtectionsCommand,
  ListResourceRecordSetProtectionsCommandInput,
  ListResourceRecordSetProtectionsCommandOutput,
} from "../commands/ListResourceRecordSetProtectionsCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceRecordSetProtections: (
  config: Route53PaginationConfiguration,
  input: ListResourceRecordSetProtectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceRecordSetProtectionsCommandOutput, NonNullable<ListResourceRecordSetProtectionsCommandOutput["ResourceRecordSetProtections"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListResourceRecordSetProtectionsCommandInput,
  ListResourceRecordSetProtectionsCommandOutput,
  NonNullable<ListResourceRecordSetProtectionsCommandOutput["ResourceRecordSetProtections"]>[number]
>(Route53Client, ListResourceRecordSetProtectionsCommand, "NextToken", "NextToken", "MaxResults", "ResourceRecordSetProtections");
