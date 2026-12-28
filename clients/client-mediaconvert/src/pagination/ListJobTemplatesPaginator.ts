// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobTemplatesCommand,
  ListJobTemplatesCommandInput,
  ListJobTemplatesCommandOutput,
} from "../commands/ListJobTemplatesCommand";
import { MediaConvertClient } from "../MediaConvertClient";
import type { MediaConvertPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobTemplates: (
  config: MediaConvertPaginationConfiguration,
  input: ListJobTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobTemplatesCommandOutput, NonNullable<ListJobTemplatesCommandOutput["JobTemplates"]>[number]> = createPaginator<
  MediaConvertPaginationConfiguration,
  ListJobTemplatesCommandInput,
  ListJobTemplatesCommandOutput,
  NonNullable<ListJobTemplatesCommandOutput["JobTemplates"]>[number]
>(MediaConvertClient, ListJobTemplatesCommand, "NextToken", "NextToken", "MaxResults", "JobTemplates");
