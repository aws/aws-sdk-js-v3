// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExperimentTemplatesCommand,
  ListExperimentTemplatesCommandInput,
  ListExperimentTemplatesCommandOutput,
} from "../commands/ListExperimentTemplatesCommand";
import { FisClient } from "../FisClient";
import type { FisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperimentTemplates: (
  config: FisPaginationConfiguration,
  input: ListExperimentTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentTemplatesCommandOutput, NonNullable<ListExperimentTemplatesCommandOutput["experimentTemplates"]>[number]> = createPaginator<
  FisPaginationConfiguration,
  ListExperimentTemplatesCommandInput,
  ListExperimentTemplatesCommandOutput,
  NonNullable<ListExperimentTemplatesCommandOutput["experimentTemplates"]>[number]
>(FisClient, ListExperimentTemplatesCommand, "nextToken", "nextToken", "maxResults", "experimentTemplates");
