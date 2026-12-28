// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceProfileArtifactsCommand,
  ListResourceProfileArtifactsCommandInput,
  ListResourceProfileArtifactsCommandOutput,
} from "../commands/ListResourceProfileArtifactsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceProfileArtifacts: (
  config: Macie2PaginationConfiguration,
  input: ListResourceProfileArtifactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceProfileArtifactsCommandOutput, NonNullable<ListResourceProfileArtifactsCommandOutput["artifacts"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListResourceProfileArtifactsCommandInput,
  ListResourceProfileArtifactsCommandOutput,
  NonNullable<ListResourceProfileArtifactsCommandOutput["artifacts"]>[number]
>(Macie2Client, ListResourceProfileArtifactsCommand, "nextToken", "nextToken", "", "artifacts");
