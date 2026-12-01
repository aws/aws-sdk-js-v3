// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  GetEnvironmentsForNetworkConnectorCommand,
  GetEnvironmentsForNetworkConnectorCommandInput,
  GetEnvironmentsForNetworkConnectorCommandOutput,
} from "../commands/GetEnvironmentsForNetworkConnectorCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEnvironmentsForNetworkConnector: (
  config: AmplifyGen3PaginationConfiguration,
  input: GetEnvironmentsForNetworkConnectorCommandInput,
  ...rest: any[]
) => Paginator<GetEnvironmentsForNetworkConnectorCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  GetEnvironmentsForNetworkConnectorCommandInput,
  GetEnvironmentsForNetworkConnectorCommandOutput
>(AmplifyGen3Client, GetEnvironmentsForNetworkConnectorCommand, "NextToken", "NextToken", "MaxResults");
