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
 * <p>Creates a mount session for an Amazon EFS file system and returns a set of
 *       endpoints that you can use to mount the file system. Each endpoint includes an IP address, a
 *       port, and a mount token that a client presents when it connects to the endpoint.</p>
 *          <p>To create a mount session, the file system's lifecycle state must be
 *       <code>available</code>. For more information, see <a>DescribeFileSystems</a>.</p>
 *          <p>This operation requires permissions for the
 *         <code>elasticfilesystem:CreateMountSession</code> action.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EFSClient, CreateMountSessionCommand } from "@aws-sdk/client-efs"; // ES Modules import
 * // const { EFSClient, CreateMountSessionCommand } = require("@aws-sdk/client-efs"); // CommonJS import
 * // import type { EFSClientConfig } from "@aws-sdk/client-efs";
 * const config = {}; // type is EFSClientConfig
 * const client = new EFSClient(config);
 * const input = { // CreateMountSessionRequest
 *   FileSystemId: "STRING_VALUE", // required
 *   PreferredAvailabilityZoneId: "STRING_VALUE",
 *   NetworkOrigin: "AWS_NETWORK" || "EXTERNAL_NETWORK",
 * };
 * const command = new CreateMountSessionCommand(input);
 * const response = await client.send(command);
 * // { // CreateMountSessionResponse
 * //   FileSystemId: "STRING_VALUE",
 * //   PreferredAvailabilityZoneId: "STRING_VALUE",
 * //   Endpoints: [ // MountSessionEndpoints
 * //     { // MountSessionEndpoint
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       Ipv4Address: "STRING_VALUE",
 * //       Ipv6Address: "STRING_VALUE",
 * //       Port: Number("int"),
 * //       MountToken: "STRING_VALUE",
 * //       IssuedAt: new Date("TIMESTAMP"),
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
 * @see {@link EFSClientResolvedConfig | config} for EFSClient's `config` shape.
 *
 * @throws {@link BadRequest} (client fault)
 *  <p>Returned if the request is malformed or contains an error such as an invalid
 *             parameter value or a missing required parameter.</p>
 *
 * @throws {@link FileSystemNotFound} (client fault)
 *  <p>Returned if the specified <code>FileSystemId</code> value doesn't exist in the
 *             requester's Amazon Web Services account.</p>
 *
 * @throws {@link IncorrectFileSystemLifeCycleState} (client fault)
 *  <p>Returned if the file system's lifecycle state is not "available".</p>
 *
 * @throws {@link InternalServerError} (server fault)
 *  <p>Returned if an error occurred on the server side.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Returned when the <code>CreateAccessPoint</code> API action is called too quickly and
 *             the number of Access Points on the file system is nearing the
 *             <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#limits-efs-resources-per-account-per-region">limit of 120</a>.</p>
 *
 * @throws {@link EFSServiceException}
 * <p>Base exception class for all service exceptions from EFS service.</p>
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
