// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListConnectionFunctionsCommand,
  ListConnectionFunctionsCommandInput,
  ListConnectionFunctionsCommandOutput,
} from "../commands/ListConnectionFunctionsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectionFunctions: (
  config: CloudFrontPaginationConfiguration,
  input: ListConnectionFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionFunctionsCommandOutput, NonNullable<ListConnectionFunctionsCommandOutput["ConnectionFunctions"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListConnectionFunctionsCommandInput,
  ListConnectionFunctionsCommandOutput,
  NonNullable<ListConnectionFunctionsCommandOutput["ConnectionFunctions"]>[number]
>(CloudFrontClient, ListConnectionFunctionsCommand, "Marker", "NextMarker", "MaxItems", "ConnectionFunctions");
