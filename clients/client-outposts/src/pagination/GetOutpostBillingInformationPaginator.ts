// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOutpostBillingInformationCommand,
  GetOutpostBillingInformationCommandInput,
  GetOutpostBillingInformationCommandOutput,
} from "../commands/GetOutpostBillingInformationCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOutpostBillingInformation: (
  config: OutpostsPaginationConfiguration,
  input: GetOutpostBillingInformationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOutpostBillingInformationCommandOutput, NonNullable<GetOutpostBillingInformationCommandOutput["Subscriptions"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  GetOutpostBillingInformationCommandInput,
  GetOutpostBillingInformationCommandOutput,
  NonNullable<GetOutpostBillingInformationCommandOutput["Subscriptions"]>[number]
>(OutpostsClient, GetOutpostBillingInformationCommand, "NextToken", "NextToken", "MaxResults", "Subscriptions");
