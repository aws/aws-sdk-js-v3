// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListInputsCommand, ListInputsCommandInput, ListInputsCommandOutput } from "../commands/ListInputsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInputs: (
  config: MediaLivePaginationConfiguration,
  input: ListInputsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInputsCommandOutput, NonNullable<ListInputsCommandOutput["Inputs"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListInputsCommandInput,
  ListInputsCommandOutput,
  NonNullable<ListInputsCommandOutput["Inputs"]>[number]
>(MediaLiveClient, ListInputsCommand, "NextToken", "NextToken", "MaxResults", "Inputs");
