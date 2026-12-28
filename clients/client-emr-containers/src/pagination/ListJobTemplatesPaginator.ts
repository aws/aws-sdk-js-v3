// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobTemplatesCommand,
  ListJobTemplatesCommandInput,
  ListJobTemplatesCommandOutput,
} from "../commands/ListJobTemplatesCommand";
import { EMRContainersClient } from "../EMRContainersClient";
import type { EMRContainersPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobTemplates: (
  config: EMRContainersPaginationConfiguration,
  input: ListJobTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobTemplatesCommandOutput, NonNullable<ListJobTemplatesCommandOutput["templates"]>[number]> = createPaginator<
  EMRContainersPaginationConfiguration,
  ListJobTemplatesCommandInput,
  ListJobTemplatesCommandOutput,
  NonNullable<ListJobTemplatesCommandOutput["templates"]>[number]
>(EMRContainersClient, ListJobTemplatesCommand, "nextToken", "nextToken", "maxResults", "templates");
