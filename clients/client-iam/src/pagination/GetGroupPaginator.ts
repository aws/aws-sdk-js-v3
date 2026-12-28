// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetGroupCommand, GetGroupCommandInput, GetGroupCommandOutput } from "../commands/GetGroupCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetGroup: (
  config: IAMPaginationConfiguration,
  input: GetGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetGroupCommandOutput, NonNullable<GetGroupCommandOutput["Users"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  GetGroupCommandInput,
  GetGroupCommandOutput,
  NonNullable<GetGroupCommandOutput["Users"]>[number]
>(IAMClient, GetGroupCommand, "Marker", "Marker", "MaxItems", "Users");
