// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetLifecyclePolicyPreviewCommand,
  GetLifecyclePolicyPreviewCommandInput,
  GetLifecyclePolicyPreviewCommandOutput,
} from "../commands/GetLifecyclePolicyPreviewCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetLifecyclePolicyPreview: (
  config: ECRPaginationConfiguration,
  input: GetLifecyclePolicyPreviewCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetLifecyclePolicyPreviewCommandOutput, NonNullable<GetLifecyclePolicyPreviewCommandOutput["previewResults"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  GetLifecyclePolicyPreviewCommandInput,
  GetLifecyclePolicyPreviewCommandOutput,
  NonNullable<GetLifecyclePolicyPreviewCommandOutput["previewResults"]>[number]
>(ECRClient, GetLifecyclePolicyPreviewCommand, "nextToken", "nextToken", "maxResults", "previewResults");
