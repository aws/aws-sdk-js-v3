// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAgenticPersonaConfigurationsCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgenticPersonaConfigurationsCommandInput,
  ListAgenticPersonaConfigurationsCommandOutput
>(WorkSpacesClient, ListAgenticPersonaConfigurationsCommand, "NextToken", "NextToken", "MaxResults");
