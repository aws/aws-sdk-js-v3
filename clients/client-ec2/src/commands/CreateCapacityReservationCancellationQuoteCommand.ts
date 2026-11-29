// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCapacityReservationCancellationQuoteRequest } from "../models/models_0";
import type { CreateCapacityReservationCancellationQuoteResult } from "../models/models_1";
import { CreateCapacityReservationCancellationQuote$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCapacityReservationCancellationQuoteCommand}.
 */
export interface CreateCapacityReservationCancellationQuoteCommandInput extends CreateCapacityReservationCancellationQuoteRequest {}
/**
 * @public
 *
 * The output of {@link CreateCapacityReservationCancellationQuoteCommand}.
 */
export interface CreateCapacityReservationCancellationQuoteCommandOutput extends CreateCapacityReservationCancellationQuoteResult, __MetadataBearer {}

/**
 * <p>Generates a cancellation quote for a future-dated Capacity Reservation that is
 * 			within its commitment duration. The quote includes the cancellation terms and a quote ID
 * 			that you can pass to the <code>CancelCapacityReservation</code> action. Cancellation
 * 			quotes are valid for 24 hours.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateCapacityReservationCancellationQuoteCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateCapacityReservationCancellationQuoteCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateCapacityReservationCancellationQuoteRequest
 *   CapacityReservationId: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 *   TagSpecifications: [ // TagSpecificationList
 *     { // TagSpecification
 *       ResourceType: "capacity-reservation" || "client-vpn-endpoint" || "customer-gateway" || "carrier-gateway" || "coip-pool" || "declarative-policies-report" || "dedicated-host" || "dhcp-options" || "egress-only-internet-gateway" || "elastic-ip" || "elastic-gpu" || "export-image-task" || "export-instance-task" || "fca-policy" || "fleet" || "fpga-image" || "host-reservation" || "image" || "image-usage-report" || "import-image-task" || "import-snapshot-task" || "instance" || "instance-event-window" || "internet-gateway" || "ipam" || "ipam-pool" || "ipam-scope" || "ipv4pool-ec2" || "ipv6pool-ec2" || "key-pair" || "launch-template" || "local-gateway" || "local-gateway-route-table" || "local-gateway-virtual-interface" || "local-gateway-virtual-interface-group" || "local-gateway-route-table-vpc-association" || "local-gateway-route-table-virtual-interface-group-association" || "natgateway" || "network-acl" || "network-interface" || "network-insights-analysis" || "network-insights-path" || "network-insights-access-scope" || "network-insights-access-scope-analysis" || "outpost-lag" || "placement-group" || "prefix-list" || "replace-root-volume-task" || "reserved-instances" || "route-table" || "security-group" || "security-group-rule" || "service-link-virtual-interface" || "snapshot" || "spot-fleet-request" || "spot-instances-request" || "subnet" || "subnet-cidr-reservation" || "traffic-mirror-filter" || "traffic-mirror-session" || "traffic-mirror-target" || "transit-gateway" || "transit-gateway-attachment" || "transit-gateway-connect-peer" || "transit-gateway-multicast-domain" || "transit-gateway-policy-table" || "transit-gateway-metering-policy" || "transit-gateway-route-table" || "transit-gateway-route-table-announcement" || "volume" || "vpc" || "vpc-endpoint" || "vpc-endpoint-connection" || "vpc-endpoint-service" || "vpc-endpoint-service-permission" || "vpc-peering-connection" || "vpn-connection" || "vpn-gateway" || "vpc-flow-log" || "capacity-reservation-fleet" || "traffic-mirror-filter-rule" || "vpc-endpoint-connection-device-type" || "verified-access-instance" || "verified-access-group" || "verified-access-endpoint" || "verified-access-policy" || "verified-access-trust-provider" || "vpn-connection-device-type" || "vpc-block-public-access-exclusion" || "vpc-encryption-control" || "route-server" || "route-server-endpoint" || "route-server-peer" || "ipam-resource-discovery" || "ipam-resource-discovery-association" || "instance-connect-endpoint" || "verified-access-endpoint-target" || "ipam-external-resource-verification-token" || "capacity-block" || "mac-modification-task" || "ipam-prefix-list-resolver" || "ipam-policy" || "ipam-prefix-list-resolver-target" || "ipam-internet-registry-association" || "secondary-interface" || "secondary-network" || "secondary-subnet" || "capacity-manager-data-export" || "vpn-concentrator" || "ipam-pool-allocation" || "capacity-reservation-cancellation-quote" || "application-status-check" || "capacity-reservation-modification-quote" || "secondary-network-acl" || "secondary-network-acl-association" || "metric-category" || "virtual-edge-network-gateway" || "virtual-edge-network-gateway-route-table" || "virtual-edge-network-gateway-route-table-association" || "virtual-edge-network-route-server-peer",
 *       Tags: [ // TagList
 *         { // Tag
 *           Key: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   ],
 *   DryRun: true || false,
 * };
 * const command = new CreateCapacityReservationCancellationQuoteCommand(input);
 * const response = await client.send(command);
 * // { // CreateCapacityReservationCancellationQuoteResult
 * //   CapacityReservationCancellationQuote: { // CapacityReservationCancellationQuote
 * //     CapacityReservationCancellationQuoteId: "STRING_VALUE",
 * //     CapacityReservationId: "STRING_VALUE",
 * //     CreateTime: new Date("TIMESTAMP"),
 * //     ExpirationTime: new Date("TIMESTAMP"),
 * //     QuoteState: "pending" || "active" || "expired",
 * //     CurrentConfiguration: { // CapacityReservationConfiguration
 * //       InstanceCount: Number("int"),
 * //       ReservationState: "STRING_VALUE",
 * //     },
 * //     CancellationTerms: [ // CancellationTermsSet
 * //       { // CancellationTerms
 * //         CancellationType: "commitment-wind-down",
 * //         ReservationState: "STRING_VALUE",
 * //         CommittedInstanceCount: Number("int"),
 * //         ChargeCommitmentDurationHours: Number("long"),
 * //         ChargeEndDate: new Date("TIMESTAMP"),
 * //       },
 * //     ],
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateCapacityReservationCancellationQuoteCommandInput - {@link CreateCapacityReservationCancellationQuoteCommandInput}
 * @returns {@link CreateCapacityReservationCancellationQuoteCommandOutput}
 * @see {@link CreateCapacityReservationCancellationQuoteCommandInput} for command's `input` shape.
 * @see {@link CreateCapacityReservationCancellationQuoteCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @public
 */
export class CreateCapacityReservationCancellationQuoteCommand extends command<CreateCapacityReservationCancellationQuoteCommandInput, CreateCapacityReservationCancellationQuoteCommandOutput>(
  _ep0,
  _mw0,
  "CreateCapacityReservationCancellationQuote",
  CreateCapacityReservationCancellationQuote$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCapacityReservationCancellationQuoteRequest;
      output: CreateCapacityReservationCancellationQuoteResult;
    };
    sdk: {
      input: CreateCapacityReservationCancellationQuoteCommandInput;
      output: CreateCapacityReservationCancellationQuoteCommandOutput;
    };
  };
}
