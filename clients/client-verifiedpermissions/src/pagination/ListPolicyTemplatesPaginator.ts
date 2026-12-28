// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyTemplatesCommand,
  ListPolicyTemplatesCommandInput,
  ListPolicyTemplatesCommandOutput,
} from "../commands/ListPolicyTemplatesCommand";
import { VerifiedPermissionsClient } from "../VerifiedPermissionsClient";
import type { VerifiedPermissionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyTemplates: (
  config: VerifiedPermissionsPaginationConfiguration,
  input: ListPolicyTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyTemplatesCommandOutput, NonNullable<ListPolicyTemplatesCommandOutput["policyTemplates"]>[number]> = createPaginator<
  VerifiedPermissionsPaginationConfiguration,
  ListPolicyTemplatesCommandInput,
  ListPolicyTemplatesCommandOutput,
  NonNullable<ListPolicyTemplatesCommandOutput["policyTemplates"]>[number]
>(VerifiedPermissionsClient, ListPolicyTemplatesCommand, "nextToken", "nextToken", "maxResults", "policyTemplates");
