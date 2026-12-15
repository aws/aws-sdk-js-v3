// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ReplicationConfiguration, UpdateReplicationConfigurationRequest } from "../models/models_0";
import { UpdateReplicationConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateReplicationConfigurationCommand}.
 */
export interface UpdateReplicationConfigurationCommandInput extends UpdateReplicationConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link UpdateReplicationConfigurationCommand}.
 */
export interface UpdateReplicationConfigurationCommandOutput extends ReplicationConfiguration, __MetadataBearer {}

/**
 * Allows you to update multiple ReplicationConfigurations by Source Server ID.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MgnClient, UpdateReplicationConfigurationCommand } from "@aws-sdk/client-mgn"; // ES Modules import
 * // const { MgnClient, UpdateReplicationConfigurationCommand } = require("@aws-sdk/client-mgn"); // CommonJS import
 * // import type { MgnClientConfig } from "@aws-sdk/client-mgn";
 * const config = {}; // type is MgnClientConfig
 * const client = new MgnClient(config);
 * const input = { // UpdateReplicationConfigurationRequest
 *   sourceServerID: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   stagingAreaSubnetId: "STRING_VALUE",
 *   associateDefaultSecurityGroup: true || false,
 *   replicationServersSecurityGroupsIDs: [ // ReplicationServersSecurityGroupsIDs
 *     "STRING_VALUE",
 *   ],
 *   replicationServerInstanceType: "STRING_VALUE",
 *   useDedicatedReplicationServer: true || false,
 *   defaultLargeStagingDiskType: "STRING_VALUE",
 *   replicatedDisks: [ // ReplicationConfigurationReplicatedDisks
 *     { // ReplicationConfigurationReplicatedDisk
 *       deviceName: "STRING_VALUE",
 *       isBootDisk: true || false,
 *       stagingDiskType: "STRING_VALUE",
 *       iops: Number("long"),
 *       throughput: Number("long"),
 *     },
 *   ],
 *   ebsEncryption: "STRING_VALUE",
 *   ebsEncryptionKeyArn: "STRING_VALUE",
 *   bandwidthThrottling: Number("long"),
 *   dataPlaneRouting: "STRING_VALUE",
 *   createPublicIP: true || false,
 *   stagingAreaTags: { // TagsMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   useFipsEndpoint: true || false,
 *   accountID: "STRING_VALUE",
 *   internetProtocol: "STRING_VALUE",
 *   storeSnapshotOnLocalZone: true || false,
 *   outpostSnapshotLocation: "STRING_VALUE",
 *   storageConfiguration: { // StorageConfiguration
 *     storageType: "STRING_VALUE", // required
 *     fsxOntapConfiguration: { // FsxOntapConfiguration
 *       storageVirtualMachineId: "STRING_VALUE", // required
 *       credentialsSecretArn: "STRING_VALUE", // required
 *     },
 *   },
 * };
 * const command = new UpdateReplicationConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // ReplicationConfiguration
 * //   sourceServerID: "STRING_VALUE",
 * //   name: "STRING_VALUE",
 * //   stagingAreaSubnetId: "STRING_VALUE",
 * //   associateDefaultSecurityGroup: true || false,
 * //   replicationServersSecurityGroupsIDs: [ // ReplicationServersSecurityGroupsIDs
 * //     "STRING_VALUE",
 * //   ],
 * //   replicationServerInstanceType: "STRING_VALUE",
 * //   useDedicatedReplicationServer: true || false,
 * //   defaultLargeStagingDiskType: "STRING_VALUE",
 * //   replicatedDisks: [ // ReplicationConfigurationReplicatedDisks
 * //     { // ReplicationConfigurationReplicatedDisk
 * //       deviceName: "STRING_VALUE",
 * //       isBootDisk: true || false,
 * //       stagingDiskType: "STRING_VALUE",
 * //       iops: Number("long"),
 * //       throughput: Number("long"),
 * //     },
 * //   ],
 * //   ebsEncryption: "STRING_VALUE",
 * //   ebsEncryptionKeyArn: "STRING_VALUE",
 * //   bandwidthThrottling: Number("long"),
 * //   dataPlaneRouting: "STRING_VALUE",
 * //   createPublicIP: true || false,
 * //   stagingAreaTags: { // TagsMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   useFipsEndpoint: true || false,
 * //   internetProtocol: "STRING_VALUE",
 * //   storeSnapshotOnLocalZone: true || false,
 * //   outpostSnapshotLocation: "STRING_VALUE",
 * //   storageConfiguration: { // StorageConfiguration
 * //     storageType: "STRING_VALUE", // required
 * //     fsxOntapConfiguration: { // FsxOntapConfiguration
 * //       storageVirtualMachineId: "STRING_VALUE", // required
 * //       credentialsSecretArn: "STRING_VALUE", // required
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateReplicationConfigurationCommandInput - {@link UpdateReplicationConfigurationCommandInput}
 * @returns {@link UpdateReplicationConfigurationCommandOutput}
 * @see {@link UpdateReplicationConfigurationCommandInput} for command's `input` shape.
 * @see {@link UpdateReplicationConfigurationCommandOutput} for command's `response` shape.
 * @see {@link MgnClientResolvedConfig | config} for MgnClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Operation denied due to a file permission or access check error.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be completed due to a conflict with the current state of the target resource.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Resource not found exception.
 *
 * @throws {@link UninitializedAccountException} (client fault)
 *
 * Uninitialized account exception.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Validate exception.
 *
 * @throws {@link MgnServiceException}
 *
 * Base exception class for all service exceptions from Mgn service.
 *
 * @public
 */
export class UpdateReplicationConfigurationCommand extends command<UpdateReplicationConfigurationCommandInput, UpdateReplicationConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateReplicationConfiguration",
  UpdateReplicationConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateReplicationConfigurationRequest;
      output: ReplicationConfiguration;
    };
    sdk: {
      input: UpdateReplicationConfigurationCommandInput;
      output: UpdateReplicationConfigurationCommandOutput;
    };
  };
}
