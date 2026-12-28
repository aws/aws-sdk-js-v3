// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChallengeMetadataCommand,
  ListChallengeMetadataCommandInput,
  ListChallengeMetadataCommandOutput,
} from "../commands/ListChallengeMetadataCommand";
import { PcaConnectorScepClient } from "../PcaConnectorScepClient";
import type { PcaConnectorScepPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChallengeMetadata: (
  config: PcaConnectorScepPaginationConfiguration,
  input: ListChallengeMetadataCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChallengeMetadataCommandOutput, NonNullable<ListChallengeMetadataCommandOutput["Challenges"]>[number]> = createPaginator<
  PcaConnectorScepPaginationConfiguration,
  ListChallengeMetadataCommandInput,
  ListChallengeMetadataCommandOutput,
  NonNullable<ListChallengeMetadataCommandOutput["Challenges"]>[number]
>(PcaConnectorScepClient, ListChallengeMetadataCommand, "NextToken", "NextToken", "MaxResults", "Challenges");
