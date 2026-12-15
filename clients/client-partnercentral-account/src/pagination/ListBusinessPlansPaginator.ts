// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListBusinessPlansCommand,
  ListBusinessPlansCommandInput,
  ListBusinessPlansCommandOutput,
} from "../commands/ListBusinessPlansCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlans: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlansCommandInput,
  ...rest: any[]
) => Paginator<ListBusinessPlansCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlansCommandInput,
  ListBusinessPlansCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlansCommand, "NextToken", "NextToken", "MaxResults");
