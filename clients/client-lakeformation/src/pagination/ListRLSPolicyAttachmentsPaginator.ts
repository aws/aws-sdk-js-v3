// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRLSPolicyAttachmentsCommand,
  ListRLSPolicyAttachmentsCommandInput,
  ListRLSPolicyAttachmentsCommandOutput,
} from "../commands/ListRLSPolicyAttachmentsCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRLSPolicyAttachments: (
  config: LakeFormationPaginationConfiguration,
  input: ListRLSPolicyAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRLSPolicyAttachmentsCommandOutput, NonNullable<ListRLSPolicyAttachmentsCommandOutput["RLSPolicyAttachments"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  ListRLSPolicyAttachmentsCommandInput,
  ListRLSPolicyAttachmentsCommandOutput,
  NonNullable<ListRLSPolicyAttachmentsCommandOutput["RLSPolicyAttachments"]>[number]
>(LakeFormationClient, ListRLSPolicyAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "RLSPolicyAttachments");
