// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCommunicationsCommand,
  DescribeCommunicationsCommandInput,
  DescribeCommunicationsCommandOutput,
} from "../commands/DescribeCommunicationsCommand";
import { SupportClient } from "../SupportClient";
import type { SupportPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCommunications: (
  config: SupportPaginationConfiguration,
  input: DescribeCommunicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCommunicationsCommandOutput, NonNullable<DescribeCommunicationsCommandOutput["communications"]>[number]> = createPaginator<
  SupportPaginationConfiguration,
  DescribeCommunicationsCommandInput,
  DescribeCommunicationsCommandOutput,
  NonNullable<DescribeCommunicationsCommandOutput["communications"]>[number]
>(SupportClient, DescribeCommunicationsCommand, "nextToken", "nextToken", "maxResults", "communications");
