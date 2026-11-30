// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListAgenticConnectorsCommand,
  ListAgenticConnectorsCommandInput,
  ListAgenticConnectorsCommandOutput,
} from "../commands/ListAgenticConnectorsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgenticConnectors: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAgenticConnectorsCommandInput,
  ...rest: any[]
) => Paginator<ListAgenticConnectorsCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgenticConnectorsCommandInput,
  ListAgenticConnectorsCommandOutput
>(WorkSpacesClient, ListAgenticConnectorsCommand, "NextToken", "NextToken", "MaxResults");
