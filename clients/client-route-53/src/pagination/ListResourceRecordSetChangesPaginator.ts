// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceRecordSetChangesCommand,
  ListResourceRecordSetChangesCommandInput,
  ListResourceRecordSetChangesCommandOutput,
} from "../commands/ListResourceRecordSetChangesCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceRecordSetChanges: (
  config: Route53PaginationConfiguration,
  input: ListResourceRecordSetChangesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceRecordSetChangesCommandOutput, NonNullable<ListResourceRecordSetChangesCommandOutput["ResourceRecordSetChanges"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListResourceRecordSetChangesCommandInput,
  ListResourceRecordSetChangesCommandOutput,
  NonNullable<ListResourceRecordSetChangesCommandOutput["ResourceRecordSetChanges"]>[number]
>(Route53Client, ListResourceRecordSetChangesCommand, "NextToken", "NextToken", "MaxResults", "ResourceRecordSetChanges");
