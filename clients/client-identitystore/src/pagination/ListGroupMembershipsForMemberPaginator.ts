// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupMembershipsForMemberCommand,
  ListGroupMembershipsForMemberCommandInput,
  ListGroupMembershipsForMemberCommandOutput,
} from "../commands/ListGroupMembershipsForMemberCommand";
import { IdentitystoreClient } from "../IdentitystoreClient";
import type { IdentitystorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupMembershipsForMember: (
  config: IdentitystorePaginationConfiguration,
  input: ListGroupMembershipsForMemberCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupMembershipsForMemberCommandOutput, NonNullable<ListGroupMembershipsForMemberCommandOutput["GroupMemberships"]>[number]> = createPaginator<
  IdentitystorePaginationConfiguration,
  ListGroupMembershipsForMemberCommandInput,
  ListGroupMembershipsForMemberCommandOutput,
  NonNullable<ListGroupMembershipsForMemberCommandOutput["GroupMemberships"]>[number]
>(IdentitystoreClient, ListGroupMembershipsForMemberCommand, "NextToken", "NextToken", "MaxResults", "GroupMemberships");
