// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateMountSessionRequest, CreateMountSessionResponse } from "../models/models_0";
import { CreateMountSession$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateMountSessionCommand}.
 */
export interface CreateMountSessionCommandInput extends CreateMountSessionRequest {}
/**
 * @public
 *
 * The output of {@link CreateMountSessionCommand}.
 */
export interface CreateMountSessionCommandOutput extends CreateMountSessionResponse, __MetadataBearer {}

/**
 * <p>Creates a mount session for an S3 File System and returns a set of endpoints that you can use to mount the file system. Each endpoint includes an IP address, a port, and a mount token that a client presents when it connects to the endpoint.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3FilesClient, CreateMountSessionCommand } from "@aws-sdk/client-s3files"; // ES Modules import
 * // const { S3FilesClient, CreateMountSessionCommand } = require("@aws-sdk/client-s3files"); // CommonJS import
 * // import type { S3FilesClientConfig } from "@aws-sdk/client-s3files";
 * const config = {}; // type is S3FilesClientConfig
 * const client = new S3FilesClient(config);
 * const input = { // CreateMountSessionRequest
 *   fileSystemId: "STRING_VALUE", // required
 *   preferredAvailabilityZoneId: "STRING_VALUE",
 *   networkOrigin: "AWS_NETWORK" || "EXTERNAL_NETWORK",
 * };
 * const command = new CreateMountSessionCommand(input);
 * const response = await client.send(command);
 * // { // CreateMountSessionResponse
 * //   fileSystemId: "STRING_VALUE",
 * //   preferredAvailabilityZoneId: "STRING_VALUE",
 * //   endpoints: [ // MountSessionEndpoints
 * //     { // MountSessionEndpoint
 * //       availabilityZoneId: "STRING_VALUE",
 * //       ipv4Address: "STRING_VALUE",
 * //       ipv6Address: "STRING_VALUE",
 * //       port: Number("int"),
 * //       mountToken: "STRING_VALUE",
 * //       issuedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param CreateMountSessionCommandInput - {@link CreateMountSessionCommandInput}
 * @returns {@link CreateMountSessionCommandOutput}
 * @see {@link CreateMountSessionCommandInput} for command's `input` shape.
 * @see {@link CreateMountSessionCommandOutput} for command's `response` shape.
 * @see {@link S3FilesClientResolvedConfig | config} for S3FilesClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. This can occur when trying to create a resource that already exists or delete a resource that is in use.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred. Retry your request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Verify that the resource exists and that you have permission to access it.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input parameters are not valid. Check the parameter values and try again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry your request using exponential backoff.</p>
 *
 * @throws {@link S3FilesServiceException}
 * <p>Base exception class for all service exceptions from S3Files service.</p>
 *
 *
 * @public
 */
export class CreateMountSessionCommand extends command<CreateMountSessionCommandInput, CreateMountSessionCommandOutput>(
  _ep0,
  _mw0,
  "CreateMountSession",
  CreateMountSession$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateMountSessionRequest;
      output: CreateMountSessionResponse;
    };
    sdk: {
      input: CreateMountSessionCommandInput;
      output: CreateMountSessionCommandOutput;
    };
  };
}
