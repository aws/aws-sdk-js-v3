// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListIntegrationTypesCommand,
  ListIntegrationTypesCommandInput,
  ListIntegrationTypesCommandOutput,
} from "../commands/ListIntegrationTypesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrationTypes: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListIntegrationTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationTypesCommandOutput, NonNullable<ListIntegrationTypesCommandOutput["IntegrationTypes"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListIntegrationTypesCommandInput,
  ListIntegrationTypesCommandOutput,
  NonNullable<ListIntegrationTypesCommandOutput["IntegrationTypes"]>[number]
>(AmplifyGen3Client, ListIntegrationTypesCommand, "NextToken", "NextToken", "MaxResults", "IntegrationTypes");
