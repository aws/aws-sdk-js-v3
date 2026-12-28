// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStudioLifecycleConfigsCommand,
  ListStudioLifecycleConfigsCommandInput,
  ListStudioLifecycleConfigsCommandOutput,
} from "../commands/ListStudioLifecycleConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStudioLifecycleConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListStudioLifecycleConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStudioLifecycleConfigsCommandOutput, NonNullable<ListStudioLifecycleConfigsCommandOutput["StudioLifecycleConfigs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListStudioLifecycleConfigsCommandInput,
  ListStudioLifecycleConfigsCommandOutput,
  NonNullable<ListStudioLifecycleConfigsCommandOutput["StudioLifecycleConfigs"]>[number]
>(SageMakerClient, ListStudioLifecycleConfigsCommand, "NextToken", "NextToken", "MaxResults", "StudioLifecycleConfigs");
