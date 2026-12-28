// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgenticPersonaConfigurationsCommand,
  ListAgenticPersonaConfigurationsCommandInput,
  ListAgenticPersonaConfigurationsCommandOutput,
} from "../commands/ListAgenticPersonaConfigurationsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgenticPersonaConfigurations: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAgenticPersonaConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgenticPersonaConfigurationsCommandOutput, NonNullable<ListAgenticPersonaConfigurationsCommandOutput["AgenticPersonaConfigurationSummaries"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgenticPersonaConfigurationsCommandInput,
  ListAgenticPersonaConfigurationsCommandOutput,
  NonNullable<ListAgenticPersonaConfigurationsCommandOutput["AgenticPersonaConfigurationSummaries"]>[number]
>(WorkSpacesClient, ListAgenticPersonaConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "AgenticPersonaConfigurationSummaries");
