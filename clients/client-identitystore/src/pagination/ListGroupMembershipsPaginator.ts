// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupMembershipsCommand,
  ListGroupMembershipsCommandInput,
  ListGroupMembershipsCommandOutput,
} from "../commands/ListGroupMembershipsCommand";
import { IdentitystoreClient } from "../IdentitystoreClient";
import type { IdentitystorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupMemberships: (
  config: IdentitystorePaginationConfiguration,
  input: ListGroupMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupMembershipsCommandOutput, NonNullable<ListGroupMembershipsCommandOutput["GroupMemberships"]>[number]> = createPaginator<
  IdentitystorePaginationConfiguration,
  ListGroupMembershipsCommandInput,
  ListGroupMembershipsCommandOutput,
  NonNullable<ListGroupMembershipsCommandOutput["GroupMemberships"]>[number]
>(IdentitystoreClient, ListGroupMembershipsCommand, "NextToken", "NextToken", "MaxResults", "GroupMemberships");
