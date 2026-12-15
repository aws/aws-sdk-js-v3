// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetAgenticContextMetadataRequest, BatchGetAgenticContextMetadataResult } from "../models/models_0";
import { BatchGetAgenticContextMetadata$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetAgenticContextMetadataCommand}.
 */
export interface BatchGetAgenticContextMetadataCommandInput extends BatchGetAgenticContextMetadataRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetAgenticContextMetadataCommand}.
 */
export interface BatchGetAgenticContextMetadataCommandOutput extends BatchGetAgenticContextMetadataResult, __MetadataBearer {}

/**
 * <p>Describes the specified agentic contexts, without their bodies. To get the body of a context, call <code>GetAgenticContext</code>. If you don't have permission to describe any one of the specified contexts, the operation returns <code>AccessDeniedException</code> and no results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetAgenticContextMetadataCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetAgenticContextMetadataCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetAgenticContextMetadataRequest
 *   AgenticContextIds: [ // AgenticContextLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetAgenticContextMetadataCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetAgenticContextMetadataResult
 * //   AgenticContextMetadata: [ // AgenticContextMetadataList // required
 * //     { // AgenticContextMetadata
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       ContextType: "STEERING" || "SKILL" || "WORKFLOW", // required
 * //       TargetFilePath: "STRING_VALUE", // required
 * //       ContextBodySizeBytes: Number("int"),
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   Errors: [ // AgenticContextErrorList // required
 * //     { // AgenticContextError
 * //       AgenticContextId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetAgenticContextMetadataCommandInput - {@link BatchGetAgenticContextMetadataCommandInput}
 * @returns {@link BatchGetAgenticContextMetadataCommandOutput}
 * @see {@link BatchGetAgenticContextMetadataCommandInput} for command's `input` shape.
 * @see {@link BatchGetAgenticContextMetadataCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Getting metadata for several contexts
 * ```javascript
 * // The following example gets the metadata, without the body, of two contexts.
 * const input = {
 *   AgenticContextIds: [
 *     "wsactx-a1b2c3d4",
 *     "wsactx-e5f6g7h8"
 *   ]
 * };
 * const command = new BatchGetAgenticContextMetadataCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticContextMetadata: [
 *     {
 *       ContextBodySizeBytes: 54,
 *       ContextType: "STEERING",
 *       CreatedAt: "2026-11-01T17:00:00Z",
 *       Id: "wsactx-a1b2c3d4",
 *       Name: "coding-standards",
 *       TargetFilePath: "coding-standards.md",
 *       UpdatedAt: "2026-11-01T17:00:00Z"
 *     },
 *     {
 *       ContextBodySizeBytes: 1024,
 *       ContextType: "WORKFLOW",
 *       CreatedAt: "2026-11-01T17:00:00Z",
 *       Id: "wsactx-e5f6g7h8",
 *       Name: "release-checklist",
 *       TargetFilePath: "release-checklist.md",
 *       UpdatedAt: "2026-11-02T09:30:00Z"
 *     }
 *   ],
 *   Errors:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetAgenticContextMetadataCommand extends command<BatchGetAgenticContextMetadataCommandInput, BatchGetAgenticContextMetadataCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetAgenticContextMetadata",
  BatchGetAgenticContextMetadata$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetAgenticContextMetadataRequest;
      output: BatchGetAgenticContextMetadataResult;
    };
    sdk: {
      input: BatchGetAgenticContextMetadataCommandInput;
      output: BatchGetAgenticContextMetadataCommandOutput;
    };
  };
}
