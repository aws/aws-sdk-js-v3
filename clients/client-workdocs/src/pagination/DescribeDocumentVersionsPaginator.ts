// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDocumentVersionsCommand,
  DescribeDocumentVersionsCommandInput,
  DescribeDocumentVersionsCommandOutput,
} from "../commands/DescribeDocumentVersionsCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDocumentVersions: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeDocumentVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDocumentVersionsCommandOutput, NonNullable<DescribeDocumentVersionsCommandOutput["DocumentVersions"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeDocumentVersionsCommandInput,
  DescribeDocumentVersionsCommandOutput,
  NonNullable<DescribeDocumentVersionsCommandOutput["DocumentVersions"]>[number]
>(WorkDocsClient, DescribeDocumentVersionsCommand, "Marker", "Marker", "Limit", "DocumentVersions");
