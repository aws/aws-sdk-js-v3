// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrincipalsForPolicyCommand,
  ListPrincipalsForPolicyCommandInput,
  ListPrincipalsForPolicyCommandOutput,
} from "../commands/ListPrincipalsForPolicyCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrincipalsForPolicy: (
  config: QuickSightPaginationConfiguration,
  input: ListPrincipalsForPolicyCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrincipalsForPolicyCommandOutput, NonNullable<ListPrincipalsForPolicyCommandOutput["Principals"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListPrincipalsForPolicyCommandInput,
  ListPrincipalsForPolicyCommandOutput,
  NonNullable<ListPrincipalsForPolicyCommandOutput["Principals"]>[number]
>(QuickSightClient, ListPrincipalsForPolicyCommand, "NextToken", "NextToken", "MaxResults", "Principals");
