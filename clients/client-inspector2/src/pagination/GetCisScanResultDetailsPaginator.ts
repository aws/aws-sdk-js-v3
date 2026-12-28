// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCisScanResultDetailsCommand,
  GetCisScanResultDetailsCommandInput,
  GetCisScanResultDetailsCommandOutput,
} from "../commands/GetCisScanResultDetailsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCisScanResultDetails: (
  config: Inspector2PaginationConfiguration,
  input: GetCisScanResultDetailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCisScanResultDetailsCommandOutput, NonNullable<GetCisScanResultDetailsCommandOutput["scanResultDetails"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  GetCisScanResultDetailsCommandInput,
  GetCisScanResultDetailsCommandOutput,
  NonNullable<GetCisScanResultDetailsCommandOutput["scanResultDetails"]>[number]
>(Inspector2Client, GetCisScanResultDetailsCommand, "nextToken", "nextToken", "maxResults", "scanResultDetails");
