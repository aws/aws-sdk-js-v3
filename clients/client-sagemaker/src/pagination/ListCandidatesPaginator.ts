// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListCandidatesCommand,
  ListCandidatesCommandInput,
  ListCandidatesCommandOutput,
} from "../commands/ListCandidatesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCandidates: (
  config: SageMakerPaginationConfiguration,
  input: ListCandidatesCommandInput,
  ...rest: any[]
) => Paginator<ListCandidatesCommandOutput> = createPaginator<
  SageMakerPaginationConfiguration,
  ListCandidatesCommandInput,
  ListCandidatesCommandOutput
>(SageMakerClient, ListCandidatesCommand, "NextToken", "NextToken", "MaxResults");
