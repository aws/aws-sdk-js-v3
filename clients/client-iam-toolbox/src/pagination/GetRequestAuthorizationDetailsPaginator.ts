// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetRequestAuthorizationDetailsCommand,
  GetRequestAuthorizationDetailsCommandInput,
  GetRequestAuthorizationDetailsCommandOutput,
} from "../commands/GetRequestAuthorizationDetailsCommand";
import { IAMToolboxClient } from "../IAMToolboxClient";
import type { IAMToolboxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRequestAuthorizationDetails: (
  config: IAMToolboxPaginationConfiguration,
  input: GetRequestAuthorizationDetailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRequestAuthorizationDetailsCommandOutput, NonNullable<GetRequestAuthorizationDetailsCommandOutput["evaluations"]>[number]> = createPaginator<
  IAMToolboxPaginationConfiguration,
  GetRequestAuthorizationDetailsCommandInput,
  GetRequestAuthorizationDetailsCommandOutput,
  NonNullable<GetRequestAuthorizationDetailsCommandOutput["evaluations"]>[number]
>(IAMToolboxClient, GetRequestAuthorizationDetailsCommand, "nextToken", "nextToken", "", "evaluations");
