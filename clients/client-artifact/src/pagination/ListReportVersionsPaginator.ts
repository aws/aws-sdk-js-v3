// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ArtifactClient } from "../ArtifactClient";
import {
  ListReportVersionsCommand,
  ListReportVersionsCommandInput,
  ListReportVersionsCommandOutput,
} from "../commands/ListReportVersionsCommand";
import type { ArtifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReportVersions: (
  config: ArtifactPaginationConfiguration,
  input: ListReportVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportVersionsCommandOutput, NonNullable<ListReportVersionsCommandOutput["reports"]>[number]> = createPaginator<
  ArtifactPaginationConfiguration,
  ListReportVersionsCommandInput,
  ListReportVersionsCommandOutput,
  NonNullable<ListReportVersionsCommandOutput["reports"]>[number]
>(ArtifactClient, ListReportVersionsCommand, "nextToken", "nextToken", "maxResults", "reports");
