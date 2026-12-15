// smithy-typescript generated code
import {
  type HostHeaderInputConfig,
  type HostHeaderResolvedConfig,
  type UserAgentInputConfig,
  type UserAgentResolvedConfig,
  getHostHeaderPlugin,
  getLoggerPlugin,
  getRecursionDetectionPlugin,
  getUserAgentPlugin,
  resolveHostHeaderConfig,
  resolveUserAgentConfig,
} from "@aws-sdk/core/client";
import {
  DefaultIdentityProviderConfig,
  getHttpAuthSchemeEndpointRuleSetPlugin,
  getHttpSigningPlugin,
} from "@smithy/core";
import {
  type DefaultsMode as __DefaultsMode,
  type SmithyConfiguration as __SmithyConfiguration,
  type SmithyResolvedConfiguration as __SmithyResolvedConfiguration,
  Client as __Client,
} from "@smithy/core/client";
import { type RegionInputConfig, type RegionResolvedConfig, resolveRegionConfig } from "@smithy/core/config";
import { type EndpointInputConfig, type EndpointResolvedConfig, resolveEndpointConfig } from "@smithy/core/endpoints";
import { type HttpHandlerUserInput as __HttpHandlerUserInput, getContentLengthPlugin } from "@smithy/core/protocols";
import {
  type RetryInputConfig,
  type RetryResolvedConfig,
  getRetryPlugin,
  resolveRetryConfig,
} from "@smithy/core/retry";
import { getSchemaSerdePlugin } from "@smithy/core/schema";
import type {
  AwsCredentialIdentityProvider,
  BodyLengthCalculator as __BodyLengthCalculator,
  CheckOptionalClientConfig as __CheckOptionalClientConfig,
  ChecksumConstructor as __ChecksumConstructor,
  Decoder as __Decoder,
  Encoder as __Encoder,
  HashConstructor as __HashConstructor,
  HttpHandlerOptions as __HttpHandlerOptions,
  Logger as __Logger,
  Provider as __Provider,
  StreamCollector as __StreamCollector,
  UrlParser as __UrlParser,
  UserAgent as __UserAgent,
} from "@smithy/types";

import {
  type HttpAuthSchemeInputConfig,
  type HttpAuthSchemeResolvedConfig,
  defaultEC2HttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  AcceptAddressTransferCommandInput,
  AcceptAddressTransferCommandOutput,
} from "./commands/AcceptAddressTransferCommand";
import type {
  AcceptCapacityReservationBillingOwnershipCommandInput,
  AcceptCapacityReservationBillingOwnershipCommandOutput,
} from "./commands/AcceptCapacityReservationBillingOwnershipCommand";
import type {
  AcceptReservedInstancesExchangeQuoteCommandInput,
  AcceptReservedInstancesExchangeQuoteCommandOutput,
} from "./commands/AcceptReservedInstancesExchangeQuoteCommand";
import type {
  AcceptTransitGatewayClientVpnAttachmentCommandInput,
  AcceptTransitGatewayClientVpnAttachmentCommandOutput,
} from "./commands/AcceptTransitGatewayClientVpnAttachmentCommand";
import type {
  AcceptTransitGatewayMulticastDomainAssociationsCommandInput,
  AcceptTransitGatewayMulticastDomainAssociationsCommandOutput,
} from "./commands/AcceptTransitGatewayMulticastDomainAssociationsCommand";
import type {
  AcceptTransitGatewayPeeringAttachmentCommandInput,
  AcceptTransitGatewayPeeringAttachmentCommandOutput,
} from "./commands/AcceptTransitGatewayPeeringAttachmentCommand";
import type {
  AcceptTransitGatewaySseConnectAttachmentCommandInput,
  AcceptTransitGatewaySseConnectAttachmentCommandOutput,
} from "./commands/AcceptTransitGatewaySseConnectAttachmentCommand";
import type {
  AcceptTransitGatewayVpcAttachmentCommandInput,
  AcceptTransitGatewayVpcAttachmentCommandOutput,
} from "./commands/AcceptTransitGatewayVpcAttachmentCommand";
import type {
  AcceptVpcEndpointConnectionsCommandInput,
  AcceptVpcEndpointConnectionsCommandOutput,
} from "./commands/AcceptVpcEndpointConnectionsCommand";
import type {
  AcceptVpcPeeringConnectionCommandInput,
  AcceptVpcPeeringConnectionCommandOutput,
} from "./commands/AcceptVpcPeeringConnectionCommand";
import type {
  AdvertiseByoipCidrCommandInput,
  AdvertiseByoipCidrCommandOutput,
} from "./commands/AdvertiseByoipCidrCommand";
import type { AllocateAddressCommandInput, AllocateAddressCommandOutput } from "./commands/AllocateAddressCommand";
import type { AllocateHostsCommandInput, AllocateHostsCommandOutput } from "./commands/AllocateHostsCommand";
import type {
  AllocateIpamPoolCidrCommandInput,
  AllocateIpamPoolCidrCommandOutput,
} from "./commands/AllocateIpamPoolCidrCommand";
import type {
  ApplySecurityGroupsToClientVpnTargetNetworkCommandInput,
  ApplySecurityGroupsToClientVpnTargetNetworkCommandOutput,
} from "./commands/ApplySecurityGroupsToClientVpnTargetNetworkCommand";
import type {
  AssignIpv6AddressesCommandInput,
  AssignIpv6AddressesCommandOutput,
} from "./commands/AssignIpv6AddressesCommand";
import type {
  AssignPrivateIpAddressesCommandInput,
  AssignPrivateIpAddressesCommandOutput,
} from "./commands/AssignPrivateIpAddressesCommand";
import type {
  AssignPrivateNatGatewayAddressCommandInput,
  AssignPrivateNatGatewayAddressCommandOutput,
} from "./commands/AssignPrivateNatGatewayAddressCommand";
import type { AssociateAddressCommandInput, AssociateAddressCommandOutput } from "./commands/AssociateAddressCommand";
import type {
  AssociateApplicationStatusCheckCommandInput,
  AssociateApplicationStatusCheckCommandOutput,
} from "./commands/AssociateApplicationStatusCheckCommand";
import type {
  AssociateCapacityReservationBillingOwnerCommandInput,
  AssociateCapacityReservationBillingOwnerCommandOutput,
} from "./commands/AssociateCapacityReservationBillingOwnerCommand";
import type {
  AssociateClientVpnTargetNetworkCommandInput,
  AssociateClientVpnTargetNetworkCommandOutput,
} from "./commands/AssociateClientVpnTargetNetworkCommand";
import type {
  AssociateDhcpOptionsCommandInput,
  AssociateDhcpOptionsCommandOutput,
} from "./commands/AssociateDhcpOptionsCommand";
import type {
  AssociateEnclaveCertificateIamRoleCommandInput,
  AssociateEnclaveCertificateIamRoleCommandOutput,
} from "./commands/AssociateEnclaveCertificateIamRoleCommand";
import type {
  AssociateIamInstanceProfileCommandInput,
  AssociateIamInstanceProfileCommandOutput,
} from "./commands/AssociateIamInstanceProfileCommand";
import type {
  AssociateInstanceEventWindowCommandInput,
  AssociateInstanceEventWindowCommandOutput,
} from "./commands/AssociateInstanceEventWindowCommand";
import type {
  AssociateIpamByoasnCommandInput,
  AssociateIpamByoasnCommandOutput,
} from "./commands/AssociateIpamByoasnCommand";
import type {
  AssociateIpamResourceDiscoveryCommandInput,
  AssociateIpamResourceDiscoveryCommandOutput,
} from "./commands/AssociateIpamResourceDiscoveryCommand";
import type {
  AssociateKmsKeyIdCommandInput,
  AssociateKmsKeyIdCommandOutput,
} from "./commands/AssociateKmsKeyIdCommand";
import type {
  AssociateNatGatewayAddressCommandInput,
  AssociateNatGatewayAddressCommandOutput,
} from "./commands/AssociateNatGatewayAddressCommand";
import type {
  AssociateNetworkingFlexCostAllocationPolicyCommandInput,
  AssociateNetworkingFlexCostAllocationPolicyCommandOutput,
} from "./commands/AssociateNetworkingFlexCostAllocationPolicyCommand";
import type {
  AssociateRouteServerCommandInput,
  AssociateRouteServerCommandOutput,
} from "./commands/AssociateRouteServerCommand";
import type {
  AssociateRouteTableCommandInput,
  AssociateRouteTableCommandOutput,
} from "./commands/AssociateRouteTableCommand";
import type {
  AssociateSecurityGroupVpcCommandInput,
  AssociateSecurityGroupVpcCommandOutput,
} from "./commands/AssociateSecurityGroupVpcCommand";
import type {
  AssociateSubnetCidrBlockCommandInput,
  AssociateSubnetCidrBlockCommandOutput,
} from "./commands/AssociateSubnetCidrBlockCommand";
import type {
  AssociateTransitGatewayMulticastDomainCommandInput,
  AssociateTransitGatewayMulticastDomainCommandOutput,
} from "./commands/AssociateTransitGatewayMulticastDomainCommand";
import type {
  AssociateTransitGatewayPolicyTableCommandInput,
  AssociateTransitGatewayPolicyTableCommandOutput,
} from "./commands/AssociateTransitGatewayPolicyTableCommand";
import type {
  AssociateTransitGatewayRouteTableCommandInput,
  AssociateTransitGatewayRouteTableCommandOutput,
} from "./commands/AssociateTransitGatewayRouteTableCommand";
import type {
  AssociateTrunkInterfaceCommandInput,
  AssociateTrunkInterfaceCommandOutput,
} from "./commands/AssociateTrunkInterfaceCommand";
import type {
  AssociateVpcCidrBlockCommandInput,
  AssociateVpcCidrBlockCommandOutput,
} from "./commands/AssociateVpcCidrBlockCommand";
import type {
  AttachClassicLinkVpcCommandInput,
  AttachClassicLinkVpcCommandOutput,
} from "./commands/AttachClassicLinkVpcCommand";
import type {
  AttachImageWatermarkCommandInput,
  AttachImageWatermarkCommandOutput,
} from "./commands/AttachImageWatermarkCommand";
import type {
  AttachInternetGatewayCommandInput,
  AttachInternetGatewayCommandOutput,
} from "./commands/AttachInternetGatewayCommand";
import type {
  AttachNetworkInterfaceCommandInput,
  AttachNetworkInterfaceCommandOutput,
} from "./commands/AttachNetworkInterfaceCommand";
import type {
  AttachVerifiedAccessTrustProviderCommandInput,
  AttachVerifiedAccessTrustProviderCommandOutput,
} from "./commands/AttachVerifiedAccessTrustProviderCommand";
import type { AttachVolumeCommandInput, AttachVolumeCommandOutput } from "./commands/AttachVolumeCommand";
import type { AttachVpnGatewayCommandInput, AttachVpnGatewayCommandOutput } from "./commands/AttachVpnGatewayCommand";
import type {
  AuthorizeClientVpnIngressCommandInput,
  AuthorizeClientVpnIngressCommandOutput,
} from "./commands/AuthorizeClientVpnIngressCommand";
import type {
  AuthorizeSecurityGroupEgressCommandInput,
  AuthorizeSecurityGroupEgressCommandOutput,
} from "./commands/AuthorizeSecurityGroupEgressCommand";
import type {
  AuthorizeSecurityGroupIngressCommandInput,
  AuthorizeSecurityGroupIngressCommandOutput,
} from "./commands/AuthorizeSecurityGroupIngressCommand";
import type {
  BatchModifyIpamRoutingPolicyRegistrationsCommandInput,
  BatchModifyIpamRoutingPolicyRegistrationsCommandOutput,
} from "./commands/BatchModifyIpamRoutingPolicyRegistrationsCommand";
import type { BundleInstanceCommandInput, BundleInstanceCommandOutput } from "./commands/BundleInstanceCommand";
import type { CancelBundleTaskCommandInput, CancelBundleTaskCommandOutput } from "./commands/CancelBundleTaskCommand";
import type {
  CancelCapacityReservationCommandInput,
  CancelCapacityReservationCommandOutput,
} from "./commands/CancelCapacityReservationCommand";
import type {
  CancelCapacityReservationFleetsCommandInput,
  CancelCapacityReservationFleetsCommandOutput,
} from "./commands/CancelCapacityReservationFleetsCommand";
import type {
  CancelConversionTaskCommandInput,
  CancelConversionTaskCommandOutput,
} from "./commands/CancelConversionTaskCommand";
import type {
  CancelDeclarativePoliciesReportCommandInput,
  CancelDeclarativePoliciesReportCommandOutput,
} from "./commands/CancelDeclarativePoliciesReportCommand";
import type { CancelExportTaskCommandInput, CancelExportTaskCommandOutput } from "./commands/CancelExportTaskCommand";
import type {
  CancelImageLaunchPermissionCommandInput,
  CancelImageLaunchPermissionCommandOutput,
} from "./commands/CancelImageLaunchPermissionCommand";
import type { CancelImportTaskCommandInput, CancelImportTaskCommandOutput } from "./commands/CancelImportTaskCommand";
import type {
  CancelReservedInstancesListingCommandInput,
  CancelReservedInstancesListingCommandOutput,
} from "./commands/CancelReservedInstancesListingCommand";
import type {
  CancelSpotFleetRequestsCommandInput,
  CancelSpotFleetRequestsCommandOutput,
} from "./commands/CancelSpotFleetRequestsCommand";
import type {
  CancelSpotInstanceRequestsCommandInput,
  CancelSpotInstanceRequestsCommandOutput,
} from "./commands/CancelSpotInstanceRequestsCommand";
import type {
  ConfirmProductInstanceCommandInput,
  ConfirmProductInstanceCommandOutput,
} from "./commands/ConfirmProductInstanceCommand";
import type { CopyFpgaImageCommandInput, CopyFpgaImageCommandOutput } from "./commands/CopyFpgaImageCommand";
import type { CopyImageCommandInput, CopyImageCommandOutput } from "./commands/CopyImageCommand";
import type { CopySnapshotCommandInput, CopySnapshotCommandOutput } from "./commands/CopySnapshotCommand";
import type { CopyVolumesCommandInput, CopyVolumesCommandOutput } from "./commands/CopyVolumesCommand";
import type {
  CreateApplicationStatusCheckCommandInput,
  CreateApplicationStatusCheckCommandOutput,
} from "./commands/CreateApplicationStatusCheckCommand";
import type {
  CreateCapacityManagerDataExportCommandInput,
  CreateCapacityManagerDataExportCommandOutput,
} from "./commands/CreateCapacityManagerDataExportCommand";
import type {
  CreateCapacityReservationBySplittingCommandInput,
  CreateCapacityReservationBySplittingCommandOutput,
} from "./commands/CreateCapacityReservationBySplittingCommand";
import type {
  CreateCapacityReservationCancellationQuoteCommandInput,
  CreateCapacityReservationCancellationQuoteCommandOutput,
} from "./commands/CreateCapacityReservationCancellationQuoteCommand";
import type {
  CreateCapacityReservationCommandInput,
  CreateCapacityReservationCommandOutput,
} from "./commands/CreateCapacityReservationCommand";
import type {
  CreateCapacityReservationDateChangeQuoteCommandInput,
  CreateCapacityReservationDateChangeQuoteCommandOutput,
} from "./commands/CreateCapacityReservationDateChangeQuoteCommand";
import type {
  CreateCapacityReservationFleetCommandInput,
  CreateCapacityReservationFleetCommandOutput,
} from "./commands/CreateCapacityReservationFleetCommand";
import type {
  CreateCarrierGatewayCommandInput,
  CreateCarrierGatewayCommandOutput,
} from "./commands/CreateCarrierGatewayCommand";
import type {
  CreateClientVpnEndpointCommandInput,
  CreateClientVpnEndpointCommandOutput,
} from "./commands/CreateClientVpnEndpointCommand";
import type {
  CreateClientVpnRouteCommandInput,
  CreateClientVpnRouteCommandOutput,
} from "./commands/CreateClientVpnRouteCommand";
import type { CreateCoipCidrCommandInput, CreateCoipCidrCommandOutput } from "./commands/CreateCoipCidrCommand";
import type { CreateCoipPoolCommandInput, CreateCoipPoolCommandOutput } from "./commands/CreateCoipPoolCommand";
import type {
  CreateCustomerGatewayCommandInput,
  CreateCustomerGatewayCommandOutput,
} from "./commands/CreateCustomerGatewayCommand";
import type {
  CreateDefaultSubnetCommandInput,
  CreateDefaultSubnetCommandOutput,
} from "./commands/CreateDefaultSubnetCommand";
import type { CreateDefaultVpcCommandInput, CreateDefaultVpcCommandOutput } from "./commands/CreateDefaultVpcCommand";
import type {
  CreateDelegateMacVolumeOwnershipTaskCommandInput,
  CreateDelegateMacVolumeOwnershipTaskCommandOutput,
} from "./commands/CreateDelegateMacVolumeOwnershipTaskCommand";
import type {
  CreateDhcpOptionsCommandInput,
  CreateDhcpOptionsCommandOutput,
} from "./commands/CreateDhcpOptionsCommand";
import type {
  CreateEgressOnlyInternetGatewayCommandInput,
  CreateEgressOnlyInternetGatewayCommandOutput,
} from "./commands/CreateEgressOnlyInternetGatewayCommand";
import type { CreateFleetCommandInput, CreateFleetCommandOutput } from "./commands/CreateFleetCommand";
import type { CreateFlowLogsCommandInput, CreateFlowLogsCommandOutput } from "./commands/CreateFlowLogsCommand";
import type { CreateFpgaImageCommandInput, CreateFpgaImageCommandOutput } from "./commands/CreateFpgaImageCommand";
import type { CreateImageCommandInput, CreateImageCommandOutput } from "./commands/CreateImageCommand";
import type {
  CreateImageUsageReportCommandInput,
  CreateImageUsageReportCommandOutput,
} from "./commands/CreateImageUsageReportCommand";
import type {
  CreateInstanceConnectEndpointCommandInput,
  CreateInstanceConnectEndpointCommandOutput,
} from "./commands/CreateInstanceConnectEndpointCommand";
import type {
  CreateInstanceEventWindowCommandInput,
  CreateInstanceEventWindowCommandOutput,
} from "./commands/CreateInstanceEventWindowCommand";
import type {
  CreateInstanceExportTaskCommandInput,
  CreateInstanceExportTaskCommandOutput,
} from "./commands/CreateInstanceExportTaskCommand";
import type {
  CreateInternetGatewayCommandInput,
  CreateInternetGatewayCommandOutput,
} from "./commands/CreateInternetGatewayCommand";
import type {
  CreateInterruptibleCapacityReservationAllocationCommandInput,
  CreateInterruptibleCapacityReservationAllocationCommandOutput,
} from "./commands/CreateInterruptibleCapacityReservationAllocationCommand";
import type { CreateIpamCommandInput, CreateIpamCommandOutput } from "./commands/CreateIpamCommand";
import type {
  CreateIpamExternalResourceVerificationTokenCommandInput,
  CreateIpamExternalResourceVerificationTokenCommandOutput,
} from "./commands/CreateIpamExternalResourceVerificationTokenCommand";
import type {
  CreateIpamInternetRegistryAssociationCommandInput,
  CreateIpamInternetRegistryAssociationCommandOutput,
} from "./commands/CreateIpamInternetRegistryAssociationCommand";
import type { CreateIpamPolicyCommandInput, CreateIpamPolicyCommandOutput } from "./commands/CreateIpamPolicyCommand";
import type { CreateIpamPoolCommandInput, CreateIpamPoolCommandOutput } from "./commands/CreateIpamPoolCommand";
import type {
  CreateIpamPrefixListResolverCommandInput,
  CreateIpamPrefixListResolverCommandOutput,
} from "./commands/CreateIpamPrefixListResolverCommand";
import type {
  CreateIpamPrefixListResolverTargetCommandInput,
  CreateIpamPrefixListResolverTargetCommandOutput,
} from "./commands/CreateIpamPrefixListResolverTargetCommand";
import type {
  CreateIpamResourceDiscoveryCommandInput,
  CreateIpamResourceDiscoveryCommandOutput,
} from "./commands/CreateIpamResourceDiscoveryCommand";
import type {
  CreateIpamRoutingPolicyRegistrationCommandInput,
  CreateIpamRoutingPolicyRegistrationCommandOutput,
} from "./commands/CreateIpamRoutingPolicyRegistrationCommand";
import type { CreateIpamScopeCommandInput, CreateIpamScopeCommandOutput } from "./commands/CreateIpamScopeCommand";
import type { CreateKeyPairCommandInput, CreateKeyPairCommandOutput } from "./commands/CreateKeyPairCommand";
import type {
  CreateLaunchTemplateCommandInput,
  CreateLaunchTemplateCommandOutput,
} from "./commands/CreateLaunchTemplateCommand";
import type {
  CreateLaunchTemplateVersionCommandInput,
  CreateLaunchTemplateVersionCommandOutput,
} from "./commands/CreateLaunchTemplateVersionCommand";
import type {
  CreateLocalGatewayRouteCommandInput,
  CreateLocalGatewayRouteCommandOutput,
} from "./commands/CreateLocalGatewayRouteCommand";
import type {
  CreateLocalGatewayRouteTableCommandInput,
  CreateLocalGatewayRouteTableCommandOutput,
} from "./commands/CreateLocalGatewayRouteTableCommand";
import type {
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput,
} from "./commands/CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand";
import type {
  CreateLocalGatewayRouteTableVpcAssociationCommandInput,
  CreateLocalGatewayRouteTableVpcAssociationCommandOutput,
} from "./commands/CreateLocalGatewayRouteTableVpcAssociationCommand";
import type {
  CreateLocalGatewayVirtualInterfaceCommandInput,
  CreateLocalGatewayVirtualInterfaceCommandOutput,
} from "./commands/CreateLocalGatewayVirtualInterfaceCommand";
import type {
  CreateLocalGatewayVirtualInterfaceGroupCommandInput,
  CreateLocalGatewayVirtualInterfaceGroupCommandOutput,
} from "./commands/CreateLocalGatewayVirtualInterfaceGroupCommand";
import type {
  CreateMacSystemIntegrityProtectionModificationTaskCommandInput,
  CreateMacSystemIntegrityProtectionModificationTaskCommandOutput,
} from "./commands/CreateMacSystemIntegrityProtectionModificationTaskCommand";
import type {
  CreateManagedPrefixListCommandInput,
  CreateManagedPrefixListCommandOutput,
} from "./commands/CreateManagedPrefixListCommand";
import type {
  CreateMetricCategoryCommandInput,
  CreateMetricCategoryCommandOutput,
} from "./commands/CreateMetricCategoryCommand";
import type { CreateNatGatewayCommandInput, CreateNatGatewayCommandOutput } from "./commands/CreateNatGatewayCommand";
import type { CreateNetworkAclCommandInput, CreateNetworkAclCommandOutput } from "./commands/CreateNetworkAclCommand";
import type {
  CreateNetworkAclEntryCommandInput,
  CreateNetworkAclEntryCommandOutput,
} from "./commands/CreateNetworkAclEntryCommand";
import type {
  CreateNetworkingFlexCostAllocationPolicyCommandInput,
  CreateNetworkingFlexCostAllocationPolicyCommandOutput,
} from "./commands/CreateNetworkingFlexCostAllocationPolicyCommand";
import type {
  CreateNetworkInsightsAccessScopeCommandInput,
  CreateNetworkInsightsAccessScopeCommandOutput,
} from "./commands/CreateNetworkInsightsAccessScopeCommand";
import type {
  CreateNetworkInsightsPathCommandInput,
  CreateNetworkInsightsPathCommandOutput,
} from "./commands/CreateNetworkInsightsPathCommand";
import type {
  CreateNetworkInterfaceCommandInput,
  CreateNetworkInterfaceCommandOutput,
} from "./commands/CreateNetworkInterfaceCommand";
import type {
  CreateNetworkInterfacePermissionCommandInput,
  CreateNetworkInterfacePermissionCommandOutput,
} from "./commands/CreateNetworkInterfacePermissionCommand";
import type {
  CreatePlacementGroupCommandInput,
  CreatePlacementGroupCommandOutput,
} from "./commands/CreatePlacementGroupCommand";
import type {
  CreatePublicIpv4PoolCommandInput,
  CreatePublicIpv4PoolCommandOutput,
} from "./commands/CreatePublicIpv4PoolCommand";
import type {
  CreateReplaceRootVolumeTaskCommandInput,
  CreateReplaceRootVolumeTaskCommandOutput,
} from "./commands/CreateReplaceRootVolumeTaskCommand";
import type {
  CreateReservedInstancesListingCommandInput,
  CreateReservedInstancesListingCommandOutput,
} from "./commands/CreateReservedInstancesListingCommand";
import type {
  CreateRestoreImageTaskCommandInput,
  CreateRestoreImageTaskCommandOutput,
} from "./commands/CreateRestoreImageTaskCommand";
import type { CreateRouteCommandInput, CreateRouteCommandOutput } from "./commands/CreateRouteCommand";
import type {
  CreateRouteServerCommandInput,
  CreateRouteServerCommandOutput,
} from "./commands/CreateRouteServerCommand";
import type {
  CreateRouteServerEndpointCommandInput,
  CreateRouteServerEndpointCommandOutput,
} from "./commands/CreateRouteServerEndpointCommand";
import type {
  CreateRouteServerPeerCommandInput,
  CreateRouteServerPeerCommandOutput,
} from "./commands/CreateRouteServerPeerCommand";
import type { CreateRouteTableCommandInput, CreateRouteTableCommandOutput } from "./commands/CreateRouteTableCommand";
import type {
  CreateSecondaryNetworkAclAssociationCommandInput,
  CreateSecondaryNetworkAclAssociationCommandOutput,
} from "./commands/CreateSecondaryNetworkAclAssociationCommand";
import type {
  CreateSecondaryNetworkAclCommandInput,
  CreateSecondaryNetworkAclCommandOutput,
} from "./commands/CreateSecondaryNetworkAclCommand";
import type {
  CreateSecondaryNetworkAclEntriesCommandInput,
  CreateSecondaryNetworkAclEntriesCommandOutput,
} from "./commands/CreateSecondaryNetworkAclEntriesCommand";
import type {
  CreateSecondaryNetworkCommandInput,
  CreateSecondaryNetworkCommandOutput,
} from "./commands/CreateSecondaryNetworkCommand";
import type {
  CreateSecondarySubnetCommandInput,
  CreateSecondarySubnetCommandOutput,
} from "./commands/CreateSecondarySubnetCommand";
import type {
  CreateSecurityGroupCommandInput,
  CreateSecurityGroupCommandOutput,
} from "./commands/CreateSecurityGroupCommand";
import type { CreateSnapshotCommandInput, CreateSnapshotCommandOutput } from "./commands/CreateSnapshotCommand";
import type { CreateSnapshotsCommandInput, CreateSnapshotsCommandOutput } from "./commands/CreateSnapshotsCommand";
import type {
  CreateSpotDatafeedSubscriptionCommandInput,
  CreateSpotDatafeedSubscriptionCommandOutput,
} from "./commands/CreateSpotDatafeedSubscriptionCommand";
import type {
  CreateStoreImageTaskCommandInput,
  CreateStoreImageTaskCommandOutput,
} from "./commands/CreateStoreImageTaskCommand";
import type {
  CreateSubnetCidrReservationCommandInput,
  CreateSubnetCidrReservationCommandOutput,
} from "./commands/CreateSubnetCidrReservationCommand";
import type { CreateSubnetCommandInput, CreateSubnetCommandOutput } from "./commands/CreateSubnetCommand";
import type { CreateTagsCommandInput, CreateTagsCommandOutput } from "./commands/CreateTagsCommand";
import type {
  CreateTrafficMirrorFilterCommandInput,
  CreateTrafficMirrorFilterCommandOutput,
} from "./commands/CreateTrafficMirrorFilterCommand";
import type {
  CreateTrafficMirrorFilterRuleCommandInput,
  CreateTrafficMirrorFilterRuleCommandOutput,
} from "./commands/CreateTrafficMirrorFilterRuleCommand";
import type {
  CreateTrafficMirrorSessionCommandInput,
  CreateTrafficMirrorSessionCommandOutput,
} from "./commands/CreateTrafficMirrorSessionCommand";
import type {
  CreateTrafficMirrorTargetCommandInput,
  CreateTrafficMirrorTargetCommandOutput,
} from "./commands/CreateTrafficMirrorTargetCommand";
import type {
  CreateTransitGatewayCommandInput,
  CreateTransitGatewayCommandOutput,
} from "./commands/CreateTransitGatewayCommand";
import type {
  CreateTransitGatewayConnectCommandInput,
  CreateTransitGatewayConnectCommandOutput,
} from "./commands/CreateTransitGatewayConnectCommand";
import type {
  CreateTransitGatewayConnectPeerCommandInput,
  CreateTransitGatewayConnectPeerCommandOutput,
} from "./commands/CreateTransitGatewayConnectPeerCommand";
import type {
  CreateTransitGatewayMeteringPolicyCommandInput,
  CreateTransitGatewayMeteringPolicyCommandOutput,
} from "./commands/CreateTransitGatewayMeteringPolicyCommand";
import type {
  CreateTransitGatewayMeteringPolicyEntryCommandInput,
  CreateTransitGatewayMeteringPolicyEntryCommandOutput,
} from "./commands/CreateTransitGatewayMeteringPolicyEntryCommand";
import type {
  CreateTransitGatewayMulticastDomainCommandInput,
  CreateTransitGatewayMulticastDomainCommandOutput,
} from "./commands/CreateTransitGatewayMulticastDomainCommand";
import type {
  CreateTransitGatewayNetworkFunctionAttachmentCommandInput,
  CreateTransitGatewayNetworkFunctionAttachmentCommandOutput,
} from "./commands/CreateTransitGatewayNetworkFunctionAttachmentCommand";
import type {
  CreateTransitGatewayPeeringAttachmentCommandInput,
  CreateTransitGatewayPeeringAttachmentCommandOutput,
} from "./commands/CreateTransitGatewayPeeringAttachmentCommand";
import type {
  CreateTransitGatewayPolicyTableCommandInput,
  CreateTransitGatewayPolicyTableCommandOutput,
} from "./commands/CreateTransitGatewayPolicyTableCommand";
import type {
  CreateTransitGatewayPolicyTableEntryCommandInput,
  CreateTransitGatewayPolicyTableEntryCommandOutput,
} from "./commands/CreateTransitGatewayPolicyTableEntryCommand";
import type {
  CreateTransitGatewayPrefixListReferenceCommandInput,
  CreateTransitGatewayPrefixListReferenceCommandOutput,
} from "./commands/CreateTransitGatewayPrefixListReferenceCommand";
import type {
  CreateTransitGatewayRouteCommandInput,
  CreateTransitGatewayRouteCommandOutput,
} from "./commands/CreateTransitGatewayRouteCommand";
import type {
  CreateTransitGatewayRouteTableAnnouncementCommandInput,
  CreateTransitGatewayRouteTableAnnouncementCommandOutput,
} from "./commands/CreateTransitGatewayRouteTableAnnouncementCommand";
import type {
  CreateTransitGatewayRouteTableCommandInput,
  CreateTransitGatewayRouteTableCommandOutput,
} from "./commands/CreateTransitGatewayRouteTableCommand";
import type {
  CreateTransitGatewayVpcAttachmentCommandInput,
  CreateTransitGatewayVpcAttachmentCommandOutput,
} from "./commands/CreateTransitGatewayVpcAttachmentCommand";
import type {
  CreateVerifiedAccessEndpointCommandInput,
  CreateVerifiedAccessEndpointCommandOutput,
} from "./commands/CreateVerifiedAccessEndpointCommand";
import type {
  CreateVerifiedAccessGroupCommandInput,
  CreateVerifiedAccessGroupCommandOutput,
} from "./commands/CreateVerifiedAccessGroupCommand";
import type {
  CreateVerifiedAccessInstanceCommandInput,
  CreateVerifiedAccessInstanceCommandOutput,
} from "./commands/CreateVerifiedAccessInstanceCommand";
import type {
  CreateVerifiedAccessTrustProviderCommandInput,
  CreateVerifiedAccessTrustProviderCommandOutput,
} from "./commands/CreateVerifiedAccessTrustProviderCommand";
import type {
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput,
} from "./commands/CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand";
import type {
  CreateVirtualEdgeNetworkGatewayCommandInput,
  CreateVirtualEdgeNetworkGatewayCommandOutput,
} from "./commands/CreateVirtualEdgeNetworkGatewayCommand";
import type {
  CreateVirtualEdgeNetworkGatewayRoutesCommandInput,
  CreateVirtualEdgeNetworkGatewayRoutesCommandOutput,
} from "./commands/CreateVirtualEdgeNetworkGatewayRoutesCommand";
import type {
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput,
} from "./commands/CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand";
import type {
  CreateVirtualEdgeNetworkGatewayRouteTableCommandInput,
  CreateVirtualEdgeNetworkGatewayRouteTableCommandOutput,
} from "./commands/CreateVirtualEdgeNetworkGatewayRouteTableCommand";
import type {
  CreateVirtualEdgeNetworkRouteServerPeerCommandInput,
  CreateVirtualEdgeNetworkRouteServerPeerCommandOutput,
} from "./commands/CreateVirtualEdgeNetworkRouteServerPeerCommand";
import type { CreateVolumeCommandInput, CreateVolumeCommandOutput } from "./commands/CreateVolumeCommand";
import type {
  CreateVpcBlockPublicAccessExclusionCommandInput,
  CreateVpcBlockPublicAccessExclusionCommandOutput,
} from "./commands/CreateVpcBlockPublicAccessExclusionCommand";
import type { CreateVpcCommandInput, CreateVpcCommandOutput } from "./commands/CreateVpcCommand";
import type {
  CreateVpcEncryptionControlCommandInput,
  CreateVpcEncryptionControlCommandOutput,
} from "./commands/CreateVpcEncryptionControlCommand";
import type {
  CreateVpcEndpointCommandInput,
  CreateVpcEndpointCommandOutput,
} from "./commands/CreateVpcEndpointCommand";
import type {
  CreateVpcEndpointConnectionNotificationCommandInput,
  CreateVpcEndpointConnectionNotificationCommandOutput,
} from "./commands/CreateVpcEndpointConnectionNotificationCommand";
import type {
  CreateVpcEndpointServiceConfigurationCommandInput,
  CreateVpcEndpointServiceConfigurationCommandOutput,
} from "./commands/CreateVpcEndpointServiceConfigurationCommand";
import type {
  CreateVpcPeeringConnectionCommandInput,
  CreateVpcPeeringConnectionCommandOutput,
} from "./commands/CreateVpcPeeringConnectionCommand";
import type {
  CreateVpnConcentratorCommandInput,
  CreateVpnConcentratorCommandOutput,
} from "./commands/CreateVpnConcentratorCommand";
import type {
  CreateVpnConnectionCommandInput,
  CreateVpnConnectionCommandOutput,
} from "./commands/CreateVpnConnectionCommand";
import type {
  CreateVpnConnectionRouteCommandInput,
  CreateVpnConnectionRouteCommandOutput,
} from "./commands/CreateVpnConnectionRouteCommand";
import type { CreateVpnGatewayCommandInput, CreateVpnGatewayCommandOutput } from "./commands/CreateVpnGatewayCommand";
import type {
  DeleteApplicationStatusCheckCommandInput,
  DeleteApplicationStatusCheckCommandOutput,
} from "./commands/DeleteApplicationStatusCheckCommand";
import type {
  DeleteCapacityManagerDataExportCommandInput,
  DeleteCapacityManagerDataExportCommandOutput,
} from "./commands/DeleteCapacityManagerDataExportCommand";
import type {
  DeleteCarrierGatewayCommandInput,
  DeleteCarrierGatewayCommandOutput,
} from "./commands/DeleteCarrierGatewayCommand";
import type {
  DeleteClientVpnEndpointAuthorizationPolicyCommandInput,
  DeleteClientVpnEndpointAuthorizationPolicyCommandOutput,
} from "./commands/DeleteClientVpnEndpointAuthorizationPolicyCommand";
import type {
  DeleteClientVpnEndpointCommandInput,
  DeleteClientVpnEndpointCommandOutput,
} from "./commands/DeleteClientVpnEndpointCommand";
import type {
  DeleteClientVpnRouteCommandInput,
  DeleteClientVpnRouteCommandOutput,
} from "./commands/DeleteClientVpnRouteCommand";
import type { DeleteCoipCidrCommandInput, DeleteCoipCidrCommandOutput } from "./commands/DeleteCoipCidrCommand";
import type { DeleteCoipPoolCommandInput, DeleteCoipPoolCommandOutput } from "./commands/DeleteCoipPoolCommand";
import type {
  DeleteCustomerGatewayCommandInput,
  DeleteCustomerGatewayCommandOutput,
} from "./commands/DeleteCustomerGatewayCommand";
import type {
  DeleteDhcpOptionsCommandInput,
  DeleteDhcpOptionsCommandOutput,
} from "./commands/DeleteDhcpOptionsCommand";
import type {
  DeleteEgressOnlyInternetGatewayCommandInput,
  DeleteEgressOnlyInternetGatewayCommandOutput,
} from "./commands/DeleteEgressOnlyInternetGatewayCommand";
import type { DeleteFleetsCommandInput, DeleteFleetsCommandOutput } from "./commands/DeleteFleetsCommand";
import type { DeleteFlowLogsCommandInput, DeleteFlowLogsCommandOutput } from "./commands/DeleteFlowLogsCommand";
import type { DeleteFpgaImageCommandInput, DeleteFpgaImageCommandOutput } from "./commands/DeleteFpgaImageCommand";
import type {
  DeleteImageUsageReportCommandInput,
  DeleteImageUsageReportCommandOutput,
} from "./commands/DeleteImageUsageReportCommand";
import type {
  DeleteInstanceConnectEndpointCommandInput,
  DeleteInstanceConnectEndpointCommandOutput,
} from "./commands/DeleteInstanceConnectEndpointCommand";
import type {
  DeleteInstanceEventWindowCommandInput,
  DeleteInstanceEventWindowCommandOutput,
} from "./commands/DeleteInstanceEventWindowCommand";
import type {
  DeleteInternetGatewayCommandInput,
  DeleteInternetGatewayCommandOutput,
} from "./commands/DeleteInternetGatewayCommand";
import type { DeleteIpamCommandInput, DeleteIpamCommandOutput } from "./commands/DeleteIpamCommand";
import type {
  DeleteIpamExternalResourceVerificationTokenCommandInput,
  DeleteIpamExternalResourceVerificationTokenCommandOutput,
} from "./commands/DeleteIpamExternalResourceVerificationTokenCommand";
import type {
  DeleteIpamInternetRegistryAssociationCommandInput,
  DeleteIpamInternetRegistryAssociationCommandOutput,
} from "./commands/DeleteIpamInternetRegistryAssociationCommand";
import type { DeleteIpamPolicyCommandInput, DeleteIpamPolicyCommandOutput } from "./commands/DeleteIpamPolicyCommand";
import type { DeleteIpamPoolCommandInput, DeleteIpamPoolCommandOutput } from "./commands/DeleteIpamPoolCommand";
import type {
  DeleteIpamPrefixListResolverCommandInput,
  DeleteIpamPrefixListResolverCommandOutput,
} from "./commands/DeleteIpamPrefixListResolverCommand";
import type {
  DeleteIpamPrefixListResolverTargetCommandInput,
  DeleteIpamPrefixListResolverTargetCommandOutput,
} from "./commands/DeleteIpamPrefixListResolverTargetCommand";
import type {
  DeleteIpamResourceDiscoveryCommandInput,
  DeleteIpamResourceDiscoveryCommandOutput,
} from "./commands/DeleteIpamResourceDiscoveryCommand";
import type {
  DeleteIpamRoutingPolicyRegistrationCommandInput,
  DeleteIpamRoutingPolicyRegistrationCommandOutput,
} from "./commands/DeleteIpamRoutingPolicyRegistrationCommand";
import type { DeleteIpamScopeCommandInput, DeleteIpamScopeCommandOutput } from "./commands/DeleteIpamScopeCommand";
import type { DeleteKeyPairCommandInput, DeleteKeyPairCommandOutput } from "./commands/DeleteKeyPairCommand";
import type {
  DeleteLaunchTemplateCommandInput,
  DeleteLaunchTemplateCommandOutput,
} from "./commands/DeleteLaunchTemplateCommand";
import type {
  DeleteLaunchTemplateVersionsCommandInput,
  DeleteLaunchTemplateVersionsCommandOutput,
} from "./commands/DeleteLaunchTemplateVersionsCommand";
import type {
  DeleteLocalGatewayRouteCommandInput,
  DeleteLocalGatewayRouteCommandOutput,
} from "./commands/DeleteLocalGatewayRouteCommand";
import type {
  DeleteLocalGatewayRouteTableCommandInput,
  DeleteLocalGatewayRouteTableCommandOutput,
} from "./commands/DeleteLocalGatewayRouteTableCommand";
import type {
  DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
  DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput,
} from "./commands/DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand";
import type {
  DeleteLocalGatewayRouteTableVpcAssociationCommandInput,
  DeleteLocalGatewayRouteTableVpcAssociationCommandOutput,
} from "./commands/DeleteLocalGatewayRouteTableVpcAssociationCommand";
import type {
  DeleteLocalGatewayVirtualInterfaceCommandInput,
  DeleteLocalGatewayVirtualInterfaceCommandOutput,
} from "./commands/DeleteLocalGatewayVirtualInterfaceCommand";
import type {
  DeleteLocalGatewayVirtualInterfaceGroupCommandInput,
  DeleteLocalGatewayVirtualInterfaceGroupCommandOutput,
} from "./commands/DeleteLocalGatewayVirtualInterfaceGroupCommand";
import type {
  DeleteManagedPrefixListCommandInput,
  DeleteManagedPrefixListCommandOutput,
} from "./commands/DeleteManagedPrefixListCommand";
import type {
  DeleteMetricCategoryCommandInput,
  DeleteMetricCategoryCommandOutput,
} from "./commands/DeleteMetricCategoryCommand";
import type { DeleteNatGatewayCommandInput, DeleteNatGatewayCommandOutput } from "./commands/DeleteNatGatewayCommand";
import type { DeleteNetworkAclCommandInput, DeleteNetworkAclCommandOutput } from "./commands/DeleteNetworkAclCommand";
import type {
  DeleteNetworkAclEntryCommandInput,
  DeleteNetworkAclEntryCommandOutput,
} from "./commands/DeleteNetworkAclEntryCommand";
import type {
  DeleteNetworkingFlexCostAllocationPoliciesCommandInput,
  DeleteNetworkingFlexCostAllocationPoliciesCommandOutput,
} from "./commands/DeleteNetworkingFlexCostAllocationPoliciesCommand";
import type {
  DeleteNetworkInsightsAccessScopeAnalysisCommandInput,
  DeleteNetworkInsightsAccessScopeAnalysisCommandOutput,
} from "./commands/DeleteNetworkInsightsAccessScopeAnalysisCommand";
import type {
  DeleteNetworkInsightsAccessScopeCommandInput,
  DeleteNetworkInsightsAccessScopeCommandOutput,
} from "./commands/DeleteNetworkInsightsAccessScopeCommand";
import type {
  DeleteNetworkInsightsAnalysisCommandInput,
  DeleteNetworkInsightsAnalysisCommandOutput,
} from "./commands/DeleteNetworkInsightsAnalysisCommand";
import type {
  DeleteNetworkInsightsPathCommandInput,
  DeleteNetworkInsightsPathCommandOutput,
} from "./commands/DeleteNetworkInsightsPathCommand";
import type {
  DeleteNetworkInterfaceCommandInput,
  DeleteNetworkInterfaceCommandOutput,
} from "./commands/DeleteNetworkInterfaceCommand";
import type {
  DeleteNetworkInterfacePermissionCommandInput,
  DeleteNetworkInterfacePermissionCommandOutput,
} from "./commands/DeleteNetworkInterfacePermissionCommand";
import type {
  DeletePlacementGroupCommandInput,
  DeletePlacementGroupCommandOutput,
} from "./commands/DeletePlacementGroupCommand";
import type {
  DeletePublicIpv4PoolCommandInput,
  DeletePublicIpv4PoolCommandOutput,
} from "./commands/DeletePublicIpv4PoolCommand";
import type {
  DeleteQueuedReservedInstancesCommandInput,
  DeleteQueuedReservedInstancesCommandOutput,
} from "./commands/DeleteQueuedReservedInstancesCommand";
import type { DeleteRouteCommandInput, DeleteRouteCommandOutput } from "./commands/DeleteRouteCommand";
import type {
  DeleteRouteServerCommandInput,
  DeleteRouteServerCommandOutput,
} from "./commands/DeleteRouteServerCommand";
import type {
  DeleteRouteServerEndpointCommandInput,
  DeleteRouteServerEndpointCommandOutput,
} from "./commands/DeleteRouteServerEndpointCommand";
import type {
  DeleteRouteServerPeerCommandInput,
  DeleteRouteServerPeerCommandOutput,
} from "./commands/DeleteRouteServerPeerCommand";
import type { DeleteRouteTableCommandInput, DeleteRouteTableCommandOutput } from "./commands/DeleteRouteTableCommand";
import type {
  DeleteSecondaryNetworkAclAssociationCommandInput,
  DeleteSecondaryNetworkAclAssociationCommandOutput,
} from "./commands/DeleteSecondaryNetworkAclAssociationCommand";
import type {
  DeleteSecondaryNetworkAclCommandInput,
  DeleteSecondaryNetworkAclCommandOutput,
} from "./commands/DeleteSecondaryNetworkAclCommand";
import type {
  DeleteSecondaryNetworkAclEntriesCommandInput,
  DeleteSecondaryNetworkAclEntriesCommandOutput,
} from "./commands/DeleteSecondaryNetworkAclEntriesCommand";
import type {
  DeleteSecondaryNetworkCommandInput,
  DeleteSecondaryNetworkCommandOutput,
} from "./commands/DeleteSecondaryNetworkCommand";
import type {
  DeleteSecondarySubnetCommandInput,
  DeleteSecondarySubnetCommandOutput,
} from "./commands/DeleteSecondarySubnetCommand";
import type {
  DeleteSecurityGroupCommandInput,
  DeleteSecurityGroupCommandOutput,
} from "./commands/DeleteSecurityGroupCommand";
import type { DeleteSnapshotCommandInput, DeleteSnapshotCommandOutput } from "./commands/DeleteSnapshotCommand";
import type {
  DeleteSpotDatafeedSubscriptionCommandInput,
  DeleteSpotDatafeedSubscriptionCommandOutput,
} from "./commands/DeleteSpotDatafeedSubscriptionCommand";
import type {
  DeleteSubnetCidrReservationCommandInput,
  DeleteSubnetCidrReservationCommandOutput,
} from "./commands/DeleteSubnetCidrReservationCommand";
import type { DeleteSubnetCommandInput, DeleteSubnetCommandOutput } from "./commands/DeleteSubnetCommand";
import type { DeleteTagsCommandInput, DeleteTagsCommandOutput } from "./commands/DeleteTagsCommand";
import type {
  DeleteTrafficMirrorFilterCommandInput,
  DeleteTrafficMirrorFilterCommandOutput,
} from "./commands/DeleteTrafficMirrorFilterCommand";
import type {
  DeleteTrafficMirrorFilterRuleCommandInput,
  DeleteTrafficMirrorFilterRuleCommandOutput,
} from "./commands/DeleteTrafficMirrorFilterRuleCommand";
import type {
  DeleteTrafficMirrorSessionCommandInput,
  DeleteTrafficMirrorSessionCommandOutput,
} from "./commands/DeleteTrafficMirrorSessionCommand";
import type {
  DeleteTrafficMirrorTargetCommandInput,
  DeleteTrafficMirrorTargetCommandOutput,
} from "./commands/DeleteTrafficMirrorTargetCommand";
import type {
  DeleteTransitGatewayClientVpnAttachmentCommandInput,
  DeleteTransitGatewayClientVpnAttachmentCommandOutput,
} from "./commands/DeleteTransitGatewayClientVpnAttachmentCommand";
import type {
  DeleteTransitGatewayCommandInput,
  DeleteTransitGatewayCommandOutput,
} from "./commands/DeleteTransitGatewayCommand";
import type {
  DeleteTransitGatewayConnectCommandInput,
  DeleteTransitGatewayConnectCommandOutput,
} from "./commands/DeleteTransitGatewayConnectCommand";
import type {
  DeleteTransitGatewayConnectPeerCommandInput,
  DeleteTransitGatewayConnectPeerCommandOutput,
} from "./commands/DeleteTransitGatewayConnectPeerCommand";
import type {
  DeleteTransitGatewayMeteringPolicyCommandInput,
  DeleteTransitGatewayMeteringPolicyCommandOutput,
} from "./commands/DeleteTransitGatewayMeteringPolicyCommand";
import type {
  DeleteTransitGatewayMeteringPolicyEntryCommandInput,
  DeleteTransitGatewayMeteringPolicyEntryCommandOutput,
} from "./commands/DeleteTransitGatewayMeteringPolicyEntryCommand";
import type {
  DeleteTransitGatewayMulticastDomainCommandInput,
  DeleteTransitGatewayMulticastDomainCommandOutput,
} from "./commands/DeleteTransitGatewayMulticastDomainCommand";
import type {
  DeleteTransitGatewayNetworkFunctionAttachmentCommandInput,
  DeleteTransitGatewayNetworkFunctionAttachmentCommandOutput,
} from "./commands/DeleteTransitGatewayNetworkFunctionAttachmentCommand";
import type {
  DeleteTransitGatewayPeeringAttachmentCommandInput,
  DeleteTransitGatewayPeeringAttachmentCommandOutput,
} from "./commands/DeleteTransitGatewayPeeringAttachmentCommand";
import type {
  DeleteTransitGatewayPolicyTableCommandInput,
  DeleteTransitGatewayPolicyTableCommandOutput,
} from "./commands/DeleteTransitGatewayPolicyTableCommand";
import type {
  DeleteTransitGatewayPolicyTableEntryCommandInput,
  DeleteTransitGatewayPolicyTableEntryCommandOutput,
} from "./commands/DeleteTransitGatewayPolicyTableEntryCommand";
import type {
  DeleteTransitGatewayPrefixListReferenceCommandInput,
  DeleteTransitGatewayPrefixListReferenceCommandOutput,
} from "./commands/DeleteTransitGatewayPrefixListReferenceCommand";
import type {
  DeleteTransitGatewayRouteCommandInput,
  DeleteTransitGatewayRouteCommandOutput,
} from "./commands/DeleteTransitGatewayRouteCommand";
import type {
  DeleteTransitGatewayRouteTableAnnouncementCommandInput,
  DeleteTransitGatewayRouteTableAnnouncementCommandOutput,
} from "./commands/DeleteTransitGatewayRouteTableAnnouncementCommand";
import type {
  DeleteTransitGatewayRouteTableCommandInput,
  DeleteTransitGatewayRouteTableCommandOutput,
} from "./commands/DeleteTransitGatewayRouteTableCommand";
import type {
  DeleteTransitGatewayVpcAttachmentCommandInput,
  DeleteTransitGatewayVpcAttachmentCommandOutput,
} from "./commands/DeleteTransitGatewayVpcAttachmentCommand";
import type {
  DeleteVerifiedAccessEndpointCommandInput,
  DeleteVerifiedAccessEndpointCommandOutput,
} from "./commands/DeleteVerifiedAccessEndpointCommand";
import type {
  DeleteVerifiedAccessGroupCommandInput,
  DeleteVerifiedAccessGroupCommandOutput,
} from "./commands/DeleteVerifiedAccessGroupCommand";
import type {
  DeleteVerifiedAccessInstanceCommandInput,
  DeleteVerifiedAccessInstanceCommandOutput,
} from "./commands/DeleteVerifiedAccessInstanceCommand";
import type {
  DeleteVerifiedAccessTrustProviderCommandInput,
  DeleteVerifiedAccessTrustProviderCommandOutput,
} from "./commands/DeleteVerifiedAccessTrustProviderCommand";
import type {
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput,
} from "./commands/DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand";
import type {
  DeleteVirtualEdgeNetworkGatewayCommandInput,
  DeleteVirtualEdgeNetworkGatewayCommandOutput,
} from "./commands/DeleteVirtualEdgeNetworkGatewayCommand";
import type {
  DeleteVirtualEdgeNetworkGatewayRoutesCommandInput,
  DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput,
} from "./commands/DeleteVirtualEdgeNetworkGatewayRoutesCommand";
import type {
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput,
} from "./commands/DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand";
import type {
  DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput,
  DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput,
} from "./commands/DeleteVirtualEdgeNetworkGatewayRouteTableCommand";
import type {
  DeleteVirtualEdgeNetworkRouteServerPeerCommandInput,
  DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput,
} from "./commands/DeleteVirtualEdgeNetworkRouteServerPeerCommand";
import type { DeleteVolumeCommandInput, DeleteVolumeCommandOutput } from "./commands/DeleteVolumeCommand";
import type {
  DeleteVpcBlockPublicAccessExclusionCommandInput,
  DeleteVpcBlockPublicAccessExclusionCommandOutput,
} from "./commands/DeleteVpcBlockPublicAccessExclusionCommand";
import type { DeleteVpcCommandInput, DeleteVpcCommandOutput } from "./commands/DeleteVpcCommand";
import type {
  DeleteVpcEncryptionControlCommandInput,
  DeleteVpcEncryptionControlCommandOutput,
} from "./commands/DeleteVpcEncryptionControlCommand";
import type {
  DeleteVpcEndpointConnectionNotificationsCommandInput,
  DeleteVpcEndpointConnectionNotificationsCommandOutput,
} from "./commands/DeleteVpcEndpointConnectionNotificationsCommand";
import type {
  DeleteVpcEndpointsCommandInput,
  DeleteVpcEndpointsCommandOutput,
} from "./commands/DeleteVpcEndpointsCommand";
import type {
  DeleteVpcEndpointServiceConfigurationsCommandInput,
  DeleteVpcEndpointServiceConfigurationsCommandOutput,
} from "./commands/DeleteVpcEndpointServiceConfigurationsCommand";
import type {
  DeleteVpcPeeringConnectionCommandInput,
  DeleteVpcPeeringConnectionCommandOutput,
} from "./commands/DeleteVpcPeeringConnectionCommand";
import type {
  DeleteVpnConcentratorCommandInput,
  DeleteVpnConcentratorCommandOutput,
} from "./commands/DeleteVpnConcentratorCommand";
import type {
  DeleteVpnConnectionCommandInput,
  DeleteVpnConnectionCommandOutput,
} from "./commands/DeleteVpnConnectionCommand";
import type {
  DeleteVpnConnectionRouteCommandInput,
  DeleteVpnConnectionRouteCommandOutput,
} from "./commands/DeleteVpnConnectionRouteCommand";
import type { DeleteVpnGatewayCommandInput, DeleteVpnGatewayCommandOutput } from "./commands/DeleteVpnGatewayCommand";
import type {
  DeprovisionByoipCidrCommandInput,
  DeprovisionByoipCidrCommandOutput,
} from "./commands/DeprovisionByoipCidrCommand";
import type {
  DeprovisionIpamByoasnCommandInput,
  DeprovisionIpamByoasnCommandOutput,
} from "./commands/DeprovisionIpamByoasnCommand";
import type {
  DeprovisionIpamPoolCidrCommandInput,
  DeprovisionIpamPoolCidrCommandOutput,
} from "./commands/DeprovisionIpamPoolCidrCommand";
import type {
  DeprovisionPublicIpv4PoolCidrCommandInput,
  DeprovisionPublicIpv4PoolCidrCommandOutput,
} from "./commands/DeprovisionPublicIpv4PoolCidrCommand";
import type { DeregisterImageCommandInput, DeregisterImageCommandOutput } from "./commands/DeregisterImageCommand";
import type {
  DeregisterInstanceEventNotificationAttributesCommandInput,
  DeregisterInstanceEventNotificationAttributesCommandOutput,
} from "./commands/DeregisterInstanceEventNotificationAttributesCommand";
import type {
  DeregisterTransitGatewayMulticastGroupMembersCommandInput,
  DeregisterTransitGatewayMulticastGroupMembersCommandOutput,
} from "./commands/DeregisterTransitGatewayMulticastGroupMembersCommand";
import type {
  DeregisterTransitGatewayMulticastGroupSourcesCommandInput,
  DeregisterTransitGatewayMulticastGroupSourcesCommandOutput,
} from "./commands/DeregisterTransitGatewayMulticastGroupSourcesCommand";
import type {
  DescribeAccountAttributesCommandInput,
  DescribeAccountAttributesCommandOutput,
} from "./commands/DescribeAccountAttributesCommand";
import type {
  DescribeAccountVpcEncryptionControlCommandInput,
  DescribeAccountVpcEncryptionControlCommandOutput,
} from "./commands/DescribeAccountVpcEncryptionControlCommand";
import type {
  DescribeAddressesAttributeCommandInput,
  DescribeAddressesAttributeCommandOutput,
} from "./commands/DescribeAddressesAttributeCommand";
import type {
  DescribeAddressesCommandInput,
  DescribeAddressesCommandOutput,
} from "./commands/DescribeAddressesCommand";
import type {
  DescribeAddressTransfersCommandInput,
  DescribeAddressTransfersCommandOutput,
} from "./commands/DescribeAddressTransfersCommand";
import type {
  DescribeAggregateIdFormatCommandInput,
  DescribeAggregateIdFormatCommandOutput,
} from "./commands/DescribeAggregateIdFormatCommand";
import type {
  DescribeApplicationStatusCheckAssociationsCommandInput,
  DescribeApplicationStatusCheckAssociationsCommandOutput,
} from "./commands/DescribeApplicationStatusCheckAssociationsCommand";
import type {
  DescribeApplicationStatusChecksCommandInput,
  DescribeApplicationStatusChecksCommandOutput,
} from "./commands/DescribeApplicationStatusChecksCommand";
import type {
  DescribeApplicationStatusCommandInput,
  DescribeApplicationStatusCommandOutput,
} from "./commands/DescribeApplicationStatusCommand";
import type {
  DescribeAvailabilityZonesCommandInput,
  DescribeAvailabilityZonesCommandOutput,
} from "./commands/DescribeAvailabilityZonesCommand";
import type {
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput,
} from "./commands/DescribeAwsNetworkPerformanceMetricSubscriptionsCommand";
import type {
  DescribeBundleTasksCommandInput,
  DescribeBundleTasksCommandOutput,
} from "./commands/DescribeBundleTasksCommand";
import type {
  DescribeByoipCidrsCommandInput,
  DescribeByoipCidrsCommandOutput,
} from "./commands/DescribeByoipCidrsCommand";
import type {
  DescribeCapacityBlockExtensionHistoryCommandInput,
  DescribeCapacityBlockExtensionHistoryCommandOutput,
} from "./commands/DescribeCapacityBlockExtensionHistoryCommand";
import type {
  DescribeCapacityBlockExtensionOfferingsCommandInput,
  DescribeCapacityBlockExtensionOfferingsCommandOutput,
} from "./commands/DescribeCapacityBlockExtensionOfferingsCommand";
import type {
  DescribeCapacityBlockOfferingsCommandInput,
  DescribeCapacityBlockOfferingsCommandOutput,
} from "./commands/DescribeCapacityBlockOfferingsCommand";
import type {
  DescribeCapacityBlocksCommandInput,
  DescribeCapacityBlocksCommandOutput,
} from "./commands/DescribeCapacityBlocksCommand";
import type {
  DescribeCapacityBlockStatusCommandInput,
  DescribeCapacityBlockStatusCommandOutput,
} from "./commands/DescribeCapacityBlockStatusCommand";
import type {
  DescribeCapacityManagerDataExportsCommandInput,
  DescribeCapacityManagerDataExportsCommandOutput,
} from "./commands/DescribeCapacityManagerDataExportsCommand";
import type {
  DescribeCapacityReservationBillingRequestsCommandInput,
  DescribeCapacityReservationBillingRequestsCommandOutput,
} from "./commands/DescribeCapacityReservationBillingRequestsCommand";
import type {
  DescribeCapacityReservationCancellationQuotesCommandInput,
  DescribeCapacityReservationCancellationQuotesCommandOutput,
} from "./commands/DescribeCapacityReservationCancellationQuotesCommand";
import type {
  DescribeCapacityReservationDateChangeQuotesCommandInput,
  DescribeCapacityReservationDateChangeQuotesCommandOutput,
} from "./commands/DescribeCapacityReservationDateChangeQuotesCommand";
import type {
  DescribeCapacityReservationFleetsCommandInput,
  DescribeCapacityReservationFleetsCommandOutput,
} from "./commands/DescribeCapacityReservationFleetsCommand";
import type {
  DescribeCapacityReservationsCommandInput,
  DescribeCapacityReservationsCommandOutput,
} from "./commands/DescribeCapacityReservationsCommand";
import type {
  DescribeCapacityReservationTopologyCommandInput,
  DescribeCapacityReservationTopologyCommandOutput,
} from "./commands/DescribeCapacityReservationTopologyCommand";
import type {
  DescribeCarrierGatewaysCommandInput,
  DescribeCarrierGatewaysCommandOutput,
} from "./commands/DescribeCarrierGatewaysCommand";
import type {
  DescribeClassicLinkInstancesCommandInput,
  DescribeClassicLinkInstancesCommandOutput,
} from "./commands/DescribeClassicLinkInstancesCommand";
import type {
  DescribeClientVpnAuthorizationRulesCommandInput,
  DescribeClientVpnAuthorizationRulesCommandOutput,
} from "./commands/DescribeClientVpnAuthorizationRulesCommand";
import type {
  DescribeClientVpnConnectionsCommandInput,
  DescribeClientVpnConnectionsCommandOutput,
} from "./commands/DescribeClientVpnConnectionsCommand";
import type {
  DescribeClientVpnEndpointsCommandInput,
  DescribeClientVpnEndpointsCommandOutput,
} from "./commands/DescribeClientVpnEndpointsCommand";
import type {
  DescribeClientVpnRoutesCommandInput,
  DescribeClientVpnRoutesCommandOutput,
} from "./commands/DescribeClientVpnRoutesCommand";
import type {
  DescribeClientVpnTargetNetworksCommandInput,
  DescribeClientVpnTargetNetworksCommandOutput,
} from "./commands/DescribeClientVpnTargetNetworksCommand";
import type {
  DescribeCoipPoolsCommandInput,
  DescribeCoipPoolsCommandOutput,
} from "./commands/DescribeCoipPoolsCommand";
import type {
  DescribeConversionTasksCommandInput,
  DescribeConversionTasksCommandOutput,
} from "./commands/DescribeConversionTasksCommand";
import type {
  DescribeCustomerGatewaysCommandInput,
  DescribeCustomerGatewaysCommandOutput,
} from "./commands/DescribeCustomerGatewaysCommand";
import type {
  DescribeDeclarativePoliciesReportsCommandInput,
  DescribeDeclarativePoliciesReportsCommandOutput,
} from "./commands/DescribeDeclarativePoliciesReportsCommand";
import type {
  DescribeDhcpOptionsCommandInput,
  DescribeDhcpOptionsCommandOutput,
} from "./commands/DescribeDhcpOptionsCommand";
import type {
  DescribeEgressOnlyInternetGatewaysCommandInput,
  DescribeEgressOnlyInternetGatewaysCommandOutput,
} from "./commands/DescribeEgressOnlyInternetGatewaysCommand";
import type {
  DescribeElasticGpusCommandInput,
  DescribeElasticGpusCommandOutput,
} from "./commands/DescribeElasticGpusCommand";
import type {
  DescribeExportImageTasksCommandInput,
  DescribeExportImageTasksCommandOutput,
} from "./commands/DescribeExportImageTasksCommand";
import type {
  DescribeExportTasksCommandInput,
  DescribeExportTasksCommandOutput,
} from "./commands/DescribeExportTasksCommand";
import type {
  DescribeFastLaunchImagesCommandInput,
  DescribeFastLaunchImagesCommandOutput,
} from "./commands/DescribeFastLaunchImagesCommand";
import type {
  DescribeFastSnapshotRestoresCommandInput,
  DescribeFastSnapshotRestoresCommandOutput,
} from "./commands/DescribeFastSnapshotRestoresCommand";
import type {
  DescribeFleetHistoryCommandInput,
  DescribeFleetHistoryCommandOutput,
} from "./commands/DescribeFleetHistoryCommand";
import type {
  DescribeFleetInstancesCommandInput,
  DescribeFleetInstancesCommandOutput,
} from "./commands/DescribeFleetInstancesCommand";
import type { DescribeFleetsCommandInput, DescribeFleetsCommandOutput } from "./commands/DescribeFleetsCommand";
import type { DescribeFlowLogsCommandInput, DescribeFlowLogsCommandOutput } from "./commands/DescribeFlowLogsCommand";
import type {
  DescribeFpgaImageAttributeCommandInput,
  DescribeFpgaImageAttributeCommandOutput,
} from "./commands/DescribeFpgaImageAttributeCommand";
import type {
  DescribeFpgaImagesCommandInput,
  DescribeFpgaImagesCommandOutput,
} from "./commands/DescribeFpgaImagesCommand";
import type {
  DescribeHostReservationOfferingsCommandInput,
  DescribeHostReservationOfferingsCommandOutput,
} from "./commands/DescribeHostReservationOfferingsCommand";
import type {
  DescribeHostReservationsCommandInput,
  DescribeHostReservationsCommandOutput,
} from "./commands/DescribeHostReservationsCommand";
import type { DescribeHostsCommandInput, DescribeHostsCommandOutput } from "./commands/DescribeHostsCommand";
import type {
  DescribeIamInstanceProfileAssociationsCommandInput,
  DescribeIamInstanceProfileAssociationsCommandOutput,
} from "./commands/DescribeIamInstanceProfileAssociationsCommand";
import type {
  DescribeIdentityIdFormatCommandInput,
  DescribeIdentityIdFormatCommandOutput,
} from "./commands/DescribeIdentityIdFormatCommand";
import type { DescribeIdFormatCommandInput, DescribeIdFormatCommandOutput } from "./commands/DescribeIdFormatCommand";
import type {
  DescribeImageAttributeCommandInput,
  DescribeImageAttributeCommandOutput,
} from "./commands/DescribeImageAttributeCommand";
import type {
  DescribeImageReferencesCommandInput,
  DescribeImageReferencesCommandOutput,
} from "./commands/DescribeImageReferencesCommand";
import type { DescribeImagesCommandInput, DescribeImagesCommandOutput } from "./commands/DescribeImagesCommand";
import type {
  DescribeImageUsageReportEntriesCommandInput,
  DescribeImageUsageReportEntriesCommandOutput,
} from "./commands/DescribeImageUsageReportEntriesCommand";
import type {
  DescribeImageUsageReportsCommandInput,
  DescribeImageUsageReportsCommandOutput,
} from "./commands/DescribeImageUsageReportsCommand";
import type {
  DescribeImportImageTasksCommandInput,
  DescribeImportImageTasksCommandOutput,
} from "./commands/DescribeImportImageTasksCommand";
import type {
  DescribeImportSnapshotTasksCommandInput,
  DescribeImportSnapshotTasksCommandOutput,
} from "./commands/DescribeImportSnapshotTasksCommand";
import type {
  DescribeInstanceAttributeCommandInput,
  DescribeInstanceAttributeCommandOutput,
} from "./commands/DescribeInstanceAttributeCommand";
import type {
  DescribeInstanceConnectEndpointsCommandInput,
  DescribeInstanceConnectEndpointsCommandOutput,
} from "./commands/DescribeInstanceConnectEndpointsCommand";
import type {
  DescribeInstanceCreditSpecificationsCommandInput,
  DescribeInstanceCreditSpecificationsCommandOutput,
} from "./commands/DescribeInstanceCreditSpecificationsCommand";
import type {
  DescribeInstanceEventNotificationAttributesCommandInput,
  DescribeInstanceEventNotificationAttributesCommandOutput,
} from "./commands/DescribeInstanceEventNotificationAttributesCommand";
import type {
  DescribeInstanceEventWindowsCommandInput,
  DescribeInstanceEventWindowsCommandOutput,
} from "./commands/DescribeInstanceEventWindowsCommand";
import type {
  DescribeInstanceImageMetadataCommandInput,
  DescribeInstanceImageMetadataCommandOutput,
} from "./commands/DescribeInstanceImageMetadataCommand";
import type {
  DescribeInstancesCommandInput,
  DescribeInstancesCommandOutput,
} from "./commands/DescribeInstancesCommand";
import type {
  DescribeInstanceSqlHaHistoryStatesCommandInput,
  DescribeInstanceSqlHaHistoryStatesCommandOutput,
} from "./commands/DescribeInstanceSqlHaHistoryStatesCommand";
import type {
  DescribeInstanceSqlHaStatesCommandInput,
  DescribeInstanceSqlHaStatesCommandOutput,
} from "./commands/DescribeInstanceSqlHaStatesCommand";
import type {
  DescribeInstanceStatusCommandInput,
  DescribeInstanceStatusCommandOutput,
} from "./commands/DescribeInstanceStatusCommand";
import type {
  DescribeInstanceTopologyCommandInput,
  DescribeInstanceTopologyCommandOutput,
} from "./commands/DescribeInstanceTopologyCommand";
import type {
  DescribeInstanceTypeOfferingsCommandInput,
  DescribeInstanceTypeOfferingsCommandOutput,
} from "./commands/DescribeInstanceTypeOfferingsCommand";
import type {
  DescribeInstanceTypesCommandInput,
  DescribeInstanceTypesCommandOutput,
} from "./commands/DescribeInstanceTypesCommand";
import type {
  DescribeInternetGatewaysCommandInput,
  DescribeInternetGatewaysCommandOutput,
} from "./commands/DescribeInternetGatewaysCommand";
import type {
  DescribeIpamByoasnCommandInput,
  DescribeIpamByoasnCommandOutput,
} from "./commands/DescribeIpamByoasnCommand";
import type {
  DescribeIpamExternalResourceVerificationTokensCommandInput,
  DescribeIpamExternalResourceVerificationTokensCommandOutput,
} from "./commands/DescribeIpamExternalResourceVerificationTokensCommand";
import type {
  DescribeIpamInternetRegistryAssociationsCommandInput,
  DescribeIpamInternetRegistryAssociationsCommandOutput,
} from "./commands/DescribeIpamInternetRegistryAssociationsCommand";
import type {
  DescribeIpamPoliciesCommandInput,
  DescribeIpamPoliciesCommandOutput,
} from "./commands/DescribeIpamPoliciesCommand";
import type {
  DescribeIpamPoolAllocationsCommandInput,
  DescribeIpamPoolAllocationsCommandOutput,
} from "./commands/DescribeIpamPoolAllocationsCommand";
import type {
  DescribeIpamPoolsCommandInput,
  DescribeIpamPoolsCommandOutput,
} from "./commands/DescribeIpamPoolsCommand";
import type {
  DescribeIpamPrefixListResolversCommandInput,
  DescribeIpamPrefixListResolversCommandOutput,
} from "./commands/DescribeIpamPrefixListResolversCommand";
import type {
  DescribeIpamPrefixListResolverTargetsCommandInput,
  DescribeIpamPrefixListResolverTargetsCommandOutput,
} from "./commands/DescribeIpamPrefixListResolverTargetsCommand";
import type {
  DescribeIpamResourceDiscoveriesCommandInput,
  DescribeIpamResourceDiscoveriesCommandOutput,
} from "./commands/DescribeIpamResourceDiscoveriesCommand";
import type {
  DescribeIpamResourceDiscoveryAssociationsCommandInput,
  DescribeIpamResourceDiscoveryAssociationsCommandOutput,
} from "./commands/DescribeIpamResourceDiscoveryAssociationsCommand";
import type { DescribeIpamsCommandInput, DescribeIpamsCommandOutput } from "./commands/DescribeIpamsCommand";
import type {
  DescribeIpamScopesCommandInput,
  DescribeIpamScopesCommandOutput,
} from "./commands/DescribeIpamScopesCommand";
import type {
  DescribeIpv6PoolsCommandInput,
  DescribeIpv6PoolsCommandOutput,
} from "./commands/DescribeIpv6PoolsCommand";
import type { DescribeKeyPairsCommandInput, DescribeKeyPairsCommandOutput } from "./commands/DescribeKeyPairsCommand";
import type {
  DescribeLaunchTemplatesCommandInput,
  DescribeLaunchTemplatesCommandOutput,
} from "./commands/DescribeLaunchTemplatesCommand";
import type {
  DescribeLaunchTemplateVersionsCommandInput,
  DescribeLaunchTemplateVersionsCommandOutput,
} from "./commands/DescribeLaunchTemplateVersionsCommand";
import type {
  DescribeLocalGatewayRouteTablesCommandInput,
  DescribeLocalGatewayRouteTablesCommandOutput,
} from "./commands/DescribeLocalGatewayRouteTablesCommand";
import type {
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput,
} from "./commands/DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand";
import type {
  DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
  DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput,
} from "./commands/DescribeLocalGatewayRouteTableVpcAssociationsCommand";
import type {
  DescribeLocalGatewaysCommandInput,
  DescribeLocalGatewaysCommandOutput,
} from "./commands/DescribeLocalGatewaysCommand";
import type {
  DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
  DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput,
} from "./commands/DescribeLocalGatewayVirtualInterfaceGroupsCommand";
import type {
  DescribeLocalGatewayVirtualInterfacesCommandInput,
  DescribeLocalGatewayVirtualInterfacesCommandOutput,
} from "./commands/DescribeLocalGatewayVirtualInterfacesCommand";
import type {
  DescribeLockedSnapshotsCommandInput,
  DescribeLockedSnapshotsCommandOutput,
} from "./commands/DescribeLockedSnapshotsCommand";
import type { DescribeMacHostsCommandInput, DescribeMacHostsCommandOutput } from "./commands/DescribeMacHostsCommand";
import type {
  DescribeMacModificationTasksCommandInput,
  DescribeMacModificationTasksCommandOutput,
} from "./commands/DescribeMacModificationTasksCommand";
import type {
  DescribeManagedPrefixListsCommandInput,
  DescribeManagedPrefixListsCommandOutput,
} from "./commands/DescribeManagedPrefixListsCommand";
import type {
  DescribeMetricCategoriesCommandInput,
  DescribeMetricCategoriesCommandOutput,
} from "./commands/DescribeMetricCategoriesCommand";
import type {
  DescribeMovingAddressesCommandInput,
  DescribeMovingAddressesCommandOutput,
} from "./commands/DescribeMovingAddressesCommand";
import type {
  DescribeNatGatewaysCommandInput,
  DescribeNatGatewaysCommandOutput,
} from "./commands/DescribeNatGatewaysCommand";
import type {
  DescribeNetworkAclsCommandInput,
  DescribeNetworkAclsCommandOutput,
} from "./commands/DescribeNetworkAclsCommand";
import type {
  DescribeNetworkingFlexCostAllocationPoliciesCommandInput,
  DescribeNetworkingFlexCostAllocationPoliciesCommandOutput,
} from "./commands/DescribeNetworkingFlexCostAllocationPoliciesCommand";
import type {
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput,
} from "./commands/DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand";
import type {
  DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
  DescribeNetworkInsightsAccessScopeAnalysesCommandOutput,
} from "./commands/DescribeNetworkInsightsAccessScopeAnalysesCommand";
import type {
  DescribeNetworkInsightsAccessScopesCommandInput,
  DescribeNetworkInsightsAccessScopesCommandOutput,
} from "./commands/DescribeNetworkInsightsAccessScopesCommand";
import type {
  DescribeNetworkInsightsAnalysesCommandInput,
  DescribeNetworkInsightsAnalysesCommandOutput,
} from "./commands/DescribeNetworkInsightsAnalysesCommand";
import type {
  DescribeNetworkInsightsPathsCommandInput,
  DescribeNetworkInsightsPathsCommandOutput,
} from "./commands/DescribeNetworkInsightsPathsCommand";
import type {
  DescribeNetworkInterfaceAttributeCommandInput,
  DescribeNetworkInterfaceAttributeCommandOutput,
} from "./commands/DescribeNetworkInterfaceAttributeCommand";
import type {
  DescribeNetworkInterfacePermissionsCommandInput,
  DescribeNetworkInterfacePermissionsCommandOutput,
} from "./commands/DescribeNetworkInterfacePermissionsCommand";
import type {
  DescribeNetworkInterfacesCommandInput,
  DescribeNetworkInterfacesCommandOutput,
} from "./commands/DescribeNetworkInterfacesCommand";
import type {
  DescribeOutpostLagsCommandInput,
  DescribeOutpostLagsCommandOutput,
} from "./commands/DescribeOutpostLagsCommand";
import type {
  DescribePlacementGroupsCommandInput,
  DescribePlacementGroupsCommandOutput,
} from "./commands/DescribePlacementGroupsCommand";
import type {
  DescribePrefixListsCommandInput,
  DescribePrefixListsCommandOutput,
} from "./commands/DescribePrefixListsCommand";
import type {
  DescribePrincipalIdFormatCommandInput,
  DescribePrincipalIdFormatCommandOutput,
} from "./commands/DescribePrincipalIdFormatCommand";
import type {
  DescribePublicIpv4PoolsCommandInput,
  DescribePublicIpv4PoolsCommandOutput,
} from "./commands/DescribePublicIpv4PoolsCommand";
import type { DescribeRegionsCommandInput, DescribeRegionsCommandOutput } from "./commands/DescribeRegionsCommand";
import type {
  DescribeReplaceRootVolumeTasksCommandInput,
  DescribeReplaceRootVolumeTasksCommandOutput,
} from "./commands/DescribeReplaceRootVolumeTasksCommand";
import type {
  DescribeReservedInstancesCommandInput,
  DescribeReservedInstancesCommandOutput,
} from "./commands/DescribeReservedInstancesCommand";
import type {
  DescribeReservedInstancesListingsCommandInput,
  DescribeReservedInstancesListingsCommandOutput,
} from "./commands/DescribeReservedInstancesListingsCommand";
import type {
  DescribeReservedInstancesModificationsCommandInput,
  DescribeReservedInstancesModificationsCommandOutput,
} from "./commands/DescribeReservedInstancesModificationsCommand";
import type {
  DescribeReservedInstancesOfferingsCommandInput,
  DescribeReservedInstancesOfferingsCommandOutput,
} from "./commands/DescribeReservedInstancesOfferingsCommand";
import type {
  DescribeRouteServerEndpointsCommandInput,
  DescribeRouteServerEndpointsCommandOutput,
} from "./commands/DescribeRouteServerEndpointsCommand";
import type {
  DescribeRouteServerPeersCommandInput,
  DescribeRouteServerPeersCommandOutput,
} from "./commands/DescribeRouteServerPeersCommand";
import type {
  DescribeRouteServersCommandInput,
  DescribeRouteServersCommandOutput,
} from "./commands/DescribeRouteServersCommand";
import type {
  DescribeRouteTablesCommandInput,
  DescribeRouteTablesCommandOutput,
} from "./commands/DescribeRouteTablesCommand";
import type {
  DescribeScheduledInstanceAvailabilityCommandInput,
  DescribeScheduledInstanceAvailabilityCommandOutput,
} from "./commands/DescribeScheduledInstanceAvailabilityCommand";
import type {
  DescribeScheduledInstancesCommandInput,
  DescribeScheduledInstancesCommandOutput,
} from "./commands/DescribeScheduledInstancesCommand";
import type {
  DescribeSecondaryInterfacesCommandInput,
  DescribeSecondaryInterfacesCommandOutput,
} from "./commands/DescribeSecondaryInterfacesCommand";
import type {
  DescribeSecondaryNetworkAclAssociationsCommandInput,
  DescribeSecondaryNetworkAclAssociationsCommandOutput,
} from "./commands/DescribeSecondaryNetworkAclAssociationsCommand";
import type {
  DescribeSecondaryNetworkAclEntriesCommandInput,
  DescribeSecondaryNetworkAclEntriesCommandOutput,
} from "./commands/DescribeSecondaryNetworkAclEntriesCommand";
import type {
  DescribeSecondaryNetworkAclsCommandInput,
  DescribeSecondaryNetworkAclsCommandOutput,
} from "./commands/DescribeSecondaryNetworkAclsCommand";
import type {
  DescribeSecondaryNetworksCommandInput,
  DescribeSecondaryNetworksCommandOutput,
} from "./commands/DescribeSecondaryNetworksCommand";
import type {
  DescribeSecondarySubnetsCommandInput,
  DescribeSecondarySubnetsCommandOutput,
} from "./commands/DescribeSecondarySubnetsCommand";
import type {
  DescribeSecurityGroupReferencesCommandInput,
  DescribeSecurityGroupReferencesCommandOutput,
} from "./commands/DescribeSecurityGroupReferencesCommand";
import type {
  DescribeSecurityGroupRulesCommandInput,
  DescribeSecurityGroupRulesCommandOutput,
} from "./commands/DescribeSecurityGroupRulesCommand";
import type {
  DescribeSecurityGroupsCommandInput,
  DescribeSecurityGroupsCommandOutput,
} from "./commands/DescribeSecurityGroupsCommand";
import type {
  DescribeSecurityGroupVpcAssociationsCommandInput,
  DescribeSecurityGroupVpcAssociationsCommandOutput,
} from "./commands/DescribeSecurityGroupVpcAssociationsCommand";
import type {
  DescribeServiceLinkVirtualInterfacesCommandInput,
  DescribeServiceLinkVirtualInterfacesCommandOutput,
} from "./commands/DescribeServiceLinkVirtualInterfacesCommand";
import type {
  DescribeSnapshotAttributeCommandInput,
  DescribeSnapshotAttributeCommandOutput,
} from "./commands/DescribeSnapshotAttributeCommand";
import type {
  DescribeSnapshotsCommandInput,
  DescribeSnapshotsCommandOutput,
} from "./commands/DescribeSnapshotsCommand";
import type {
  DescribeSnapshotTierStatusCommandInput,
  DescribeSnapshotTierStatusCommandOutput,
} from "./commands/DescribeSnapshotTierStatusCommand";
import type {
  DescribeSpotDatafeedSubscriptionCommandInput,
  DescribeSpotDatafeedSubscriptionCommandOutput,
} from "./commands/DescribeSpotDatafeedSubscriptionCommand";
import type {
  DescribeSpotFleetInstancesCommandInput,
  DescribeSpotFleetInstancesCommandOutput,
} from "./commands/DescribeSpotFleetInstancesCommand";
import type {
  DescribeSpotFleetRequestHistoryCommandInput,
  DescribeSpotFleetRequestHistoryCommandOutput,
} from "./commands/DescribeSpotFleetRequestHistoryCommand";
import type {
  DescribeSpotFleetRequestsCommandInput,
  DescribeSpotFleetRequestsCommandOutput,
} from "./commands/DescribeSpotFleetRequestsCommand";
import type {
  DescribeSpotInstanceRequestsCommandInput,
  DescribeSpotInstanceRequestsCommandOutput,
} from "./commands/DescribeSpotInstanceRequestsCommand";
import type {
  DescribeSpotPriceHistoryCommandInput,
  DescribeSpotPriceHistoryCommandOutput,
} from "./commands/DescribeSpotPriceHistoryCommand";
import type {
  DescribeStaleSecurityGroupsCommandInput,
  DescribeStaleSecurityGroupsCommandOutput,
} from "./commands/DescribeStaleSecurityGroupsCommand";
import type {
  DescribeStoreImageTasksCommandInput,
  DescribeStoreImageTasksCommandOutput,
} from "./commands/DescribeStoreImageTasksCommand";
import type { DescribeSubnetsCommandInput, DescribeSubnetsCommandOutput } from "./commands/DescribeSubnetsCommand";
import type { DescribeTagsCommandInput, DescribeTagsCommandOutput } from "./commands/DescribeTagsCommand";
import type {
  DescribeTrafficMirrorFilterRulesCommandInput,
  DescribeTrafficMirrorFilterRulesCommandOutput,
} from "./commands/DescribeTrafficMirrorFilterRulesCommand";
import type {
  DescribeTrafficMirrorFiltersCommandInput,
  DescribeTrafficMirrorFiltersCommandOutput,
} from "./commands/DescribeTrafficMirrorFiltersCommand";
import type {
  DescribeTrafficMirrorSessionsCommandInput,
  DescribeTrafficMirrorSessionsCommandOutput,
} from "./commands/DescribeTrafficMirrorSessionsCommand";
import type {
  DescribeTrafficMirrorTargetsCommandInput,
  DescribeTrafficMirrorTargetsCommandOutput,
} from "./commands/DescribeTrafficMirrorTargetsCommand";
import type {
  DescribeTransitGatewayAttachmentsCommandInput,
  DescribeTransitGatewayAttachmentsCommandOutput,
} from "./commands/DescribeTransitGatewayAttachmentsCommand";
import type {
  DescribeTransitGatewayConnectPeersCommandInput,
  DescribeTransitGatewayConnectPeersCommandOutput,
} from "./commands/DescribeTransitGatewayConnectPeersCommand";
import type {
  DescribeTransitGatewayConnectsCommandInput,
  DescribeTransitGatewayConnectsCommandOutput,
} from "./commands/DescribeTransitGatewayConnectsCommand";
import type {
  DescribeTransitGatewayMeteringPoliciesCommandInput,
  DescribeTransitGatewayMeteringPoliciesCommandOutput,
} from "./commands/DescribeTransitGatewayMeteringPoliciesCommand";
import type {
  DescribeTransitGatewayMulticastDomainsCommandInput,
  DescribeTransitGatewayMulticastDomainsCommandOutput,
} from "./commands/DescribeTransitGatewayMulticastDomainsCommand";
import type {
  DescribeTransitGatewayNetworkFunctionAttachmentsCommandInput,
  DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput,
} from "./commands/DescribeTransitGatewayNetworkFunctionAttachmentsCommand";
import type {
  DescribeTransitGatewayPeeringAttachmentsCommandInput,
  DescribeTransitGatewayPeeringAttachmentsCommandOutput,
} from "./commands/DescribeTransitGatewayPeeringAttachmentsCommand";
import type {
  DescribeTransitGatewayPolicyTablesCommandInput,
  DescribeTransitGatewayPolicyTablesCommandOutput,
} from "./commands/DescribeTransitGatewayPolicyTablesCommand";
import type {
  DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
  DescribeTransitGatewayRouteTableAnnouncementsCommandOutput,
} from "./commands/DescribeTransitGatewayRouteTableAnnouncementsCommand";
import type {
  DescribeTransitGatewayRouteTablesCommandInput,
  DescribeTransitGatewayRouteTablesCommandOutput,
} from "./commands/DescribeTransitGatewayRouteTablesCommand";
import type {
  DescribeTransitGatewaysCommandInput,
  DescribeTransitGatewaysCommandOutput,
} from "./commands/DescribeTransitGatewaysCommand";
import type {
  DescribeTransitGatewayVpcAttachmentsCommandInput,
  DescribeTransitGatewayVpcAttachmentsCommandOutput,
} from "./commands/DescribeTransitGatewayVpcAttachmentsCommand";
import type {
  DescribeTrunkInterfaceAssociationsCommandInput,
  DescribeTrunkInterfaceAssociationsCommandOutput,
} from "./commands/DescribeTrunkInterfaceAssociationsCommand";
import type {
  DescribeVerifiedAccessEndpointsCommandInput,
  DescribeVerifiedAccessEndpointsCommandOutput,
} from "./commands/DescribeVerifiedAccessEndpointsCommand";
import type {
  DescribeVerifiedAccessGroupsCommandInput,
  DescribeVerifiedAccessGroupsCommandOutput,
} from "./commands/DescribeVerifiedAccessGroupsCommand";
import type {
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput,
} from "./commands/DescribeVerifiedAccessInstanceLoggingConfigurationsCommand";
import type {
  DescribeVerifiedAccessInstancesCommandInput,
  DescribeVerifiedAccessInstancesCommandOutput,
} from "./commands/DescribeVerifiedAccessInstancesCommand";
import type {
  DescribeVerifiedAccessTrustProvidersCommandInput,
  DescribeVerifiedAccessTrustProvidersCommandOutput,
} from "./commands/DescribeVerifiedAccessTrustProvidersCommand";
import type {
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand";
import type {
  DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
  DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRoutesCommand";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTablesCommand";
import type {
  DescribeVirtualEdgeNetworkGatewaysCommandInput,
  DescribeVirtualEdgeNetworkGatewaysCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkGatewaysCommand";
import type {
  DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
  DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput,
} from "./commands/DescribeVirtualEdgeNetworkRouteServerPeersCommand";
import type {
  DescribeVolumeAttributeCommandInput,
  DescribeVolumeAttributeCommandOutput,
} from "./commands/DescribeVolumeAttributeCommand";
import type { DescribeVolumesCommandInput, DescribeVolumesCommandOutput } from "./commands/DescribeVolumesCommand";
import type {
  DescribeVolumesModificationsCommandInput,
  DescribeVolumesModificationsCommandOutput,
} from "./commands/DescribeVolumesModificationsCommand";
import type {
  DescribeVolumeStatusCommandInput,
  DescribeVolumeStatusCommandOutput,
} from "./commands/DescribeVolumeStatusCommand";
import type {
  DescribeVpcAttributeCommandInput,
  DescribeVpcAttributeCommandOutput,
} from "./commands/DescribeVpcAttributeCommand";
import type {
  DescribeVpcBlockPublicAccessExclusionsCommandInput,
  DescribeVpcBlockPublicAccessExclusionsCommandOutput,
} from "./commands/DescribeVpcBlockPublicAccessExclusionsCommand";
import type {
  DescribeVpcBlockPublicAccessOptionsCommandInput,
  DescribeVpcBlockPublicAccessOptionsCommandOutput,
} from "./commands/DescribeVpcBlockPublicAccessOptionsCommand";
import type {
  DescribeVpcClassicLinkCommandInput,
  DescribeVpcClassicLinkCommandOutput,
} from "./commands/DescribeVpcClassicLinkCommand";
import type {
  DescribeVpcClassicLinkDnsSupportCommandInput,
  DescribeVpcClassicLinkDnsSupportCommandOutput,
} from "./commands/DescribeVpcClassicLinkDnsSupportCommand";
import type {
  DescribeVpcEncryptionControlsCommandInput,
  DescribeVpcEncryptionControlsCommandOutput,
} from "./commands/DescribeVpcEncryptionControlsCommand";
import type {
  DescribeVpcEndpointAssociationsCommandInput,
  DescribeVpcEndpointAssociationsCommandOutput,
} from "./commands/DescribeVpcEndpointAssociationsCommand";
import type {
  DescribeVpcEndpointConnectionNotificationsCommandInput,
  DescribeVpcEndpointConnectionNotificationsCommandOutput,
} from "./commands/DescribeVpcEndpointConnectionNotificationsCommand";
import type {
  DescribeVpcEndpointConnectionsCommandInput,
  DescribeVpcEndpointConnectionsCommandOutput,
} from "./commands/DescribeVpcEndpointConnectionsCommand";
import type {
  DescribeVpcEndpointsCommandInput,
  DescribeVpcEndpointsCommandOutput,
} from "./commands/DescribeVpcEndpointsCommand";
import type {
  DescribeVpcEndpointServiceConfigurationsCommandInput,
  DescribeVpcEndpointServiceConfigurationsCommandOutput,
} from "./commands/DescribeVpcEndpointServiceConfigurationsCommand";
import type {
  DescribeVpcEndpointServicePermissionsCommandInput,
  DescribeVpcEndpointServicePermissionsCommandOutput,
} from "./commands/DescribeVpcEndpointServicePermissionsCommand";
import type {
  DescribeVpcEndpointServicesCommandInput,
  DescribeVpcEndpointServicesCommandOutput,
} from "./commands/DescribeVpcEndpointServicesCommand";
import type {
  DescribeVpcPeeringConnectionsCommandInput,
  DescribeVpcPeeringConnectionsCommandOutput,
} from "./commands/DescribeVpcPeeringConnectionsCommand";
import type { DescribeVpcsCommandInput, DescribeVpcsCommandOutput } from "./commands/DescribeVpcsCommand";
import type {
  DescribeVpnConcentratorsCommandInput,
  DescribeVpnConcentratorsCommandOutput,
} from "./commands/DescribeVpnConcentratorsCommand";
import type {
  DescribeVpnConnectionsCommandInput,
  DescribeVpnConnectionsCommandOutput,
} from "./commands/DescribeVpnConnectionsCommand";
import type {
  DescribeVpnGatewaysCommandInput,
  DescribeVpnGatewaysCommandOutput,
} from "./commands/DescribeVpnGatewaysCommand";
import type {
  DetachClassicLinkVpcCommandInput,
  DetachClassicLinkVpcCommandOutput,
} from "./commands/DetachClassicLinkVpcCommand";
import type {
  DetachImageWatermarkCommandInput,
  DetachImageWatermarkCommandOutput,
} from "./commands/DetachImageWatermarkCommand";
import type {
  DetachInternetGatewayCommandInput,
  DetachInternetGatewayCommandOutput,
} from "./commands/DetachInternetGatewayCommand";
import type {
  DetachNetworkInterfaceCommandInput,
  DetachNetworkInterfaceCommandOutput,
} from "./commands/DetachNetworkInterfaceCommand";
import type {
  DetachVerifiedAccessTrustProviderCommandInput,
  DetachVerifiedAccessTrustProviderCommandOutput,
} from "./commands/DetachVerifiedAccessTrustProviderCommand";
import type { DetachVolumeCommandInput, DetachVolumeCommandOutput } from "./commands/DetachVolumeCommand";
import type { DetachVpnGatewayCommandInput, DetachVpnGatewayCommandOutput } from "./commands/DetachVpnGatewayCommand";
import type {
  DisableAddressTransferCommandInput,
  DisableAddressTransferCommandOutput,
} from "./commands/DisableAddressTransferCommand";
import type {
  DisableAllowedImagesSettingsCommandInput,
  DisableAllowedImagesSettingsCommandOutput,
} from "./commands/DisableAllowedImagesSettingsCommand";
import type {
  DisableApplicationStatusCheckSuppressionCommandInput,
  DisableApplicationStatusCheckSuppressionCommandOutput,
} from "./commands/DisableApplicationStatusCheckSuppressionCommand";
import type {
  DisableAwsNetworkPerformanceMetricSubscriptionCommandInput,
  DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput,
} from "./commands/DisableAwsNetworkPerformanceMetricSubscriptionCommand";
import type {
  DisableAwsOrganizationsFeatureCommandInput,
  DisableAwsOrganizationsFeatureCommandOutput,
} from "./commands/DisableAwsOrganizationsFeatureCommand";
import type {
  DisableAwsOrganizationsManagementCommandInput,
  DisableAwsOrganizationsManagementCommandOutput,
} from "./commands/DisableAwsOrganizationsManagementCommand";
import type {
  DisableCapacityManagerCommandInput,
  DisableCapacityManagerCommandOutput,
} from "./commands/DisableCapacityManagerCommand";
import type {
  DisableEbsEncryptionByDefaultCommandInput,
  DisableEbsEncryptionByDefaultCommandOutput,
} from "./commands/DisableEbsEncryptionByDefaultCommand";
import type {
  DisableFastLaunchCommandInput,
  DisableFastLaunchCommandOutput,
} from "./commands/DisableFastLaunchCommand";
import type {
  DisableFastSnapshotRestoresCommandInput,
  DisableFastSnapshotRestoresCommandOutput,
} from "./commands/DisableFastSnapshotRestoresCommand";
import type {
  DisableImageBlockPublicAccessCommandInput,
  DisableImageBlockPublicAccessCommandOutput,
} from "./commands/DisableImageBlockPublicAccessCommand";
import type { DisableImageCommandInput, DisableImageCommandOutput } from "./commands/DisableImageCommand";
import type {
  DisableImageDeprecationCommandInput,
  DisableImageDeprecationCommandOutput,
} from "./commands/DisableImageDeprecationCommand";
import type {
  DisableImageDeregistrationProtectionCommandInput,
  DisableImageDeregistrationProtectionCommandOutput,
} from "./commands/DisableImageDeregistrationProtectionCommand";
import type {
  DisableInstanceSqlHaStandbyDetectionsCommandInput,
  DisableInstanceSqlHaStandbyDetectionsCommandOutput,
} from "./commands/DisableInstanceSqlHaStandbyDetectionsCommand";
import type {
  DisableIpamOrganizationAdminAccountCommandInput,
  DisableIpamOrganizationAdminAccountCommandOutput,
} from "./commands/DisableIpamOrganizationAdminAccountCommand";
import type {
  DisableIpamPolicyCommandInput,
  DisableIpamPolicyCommandOutput,
} from "./commands/DisableIpamPolicyCommand";
import type {
  DisableRouteServerPropagationCommandInput,
  DisableRouteServerPropagationCommandOutput,
} from "./commands/DisableRouteServerPropagationCommand";
import type {
  DisableSerialConsoleAccessCommandInput,
  DisableSerialConsoleAccessCommandOutput,
} from "./commands/DisableSerialConsoleAccessCommand";
import type {
  DisableSnapshotBlockPublicAccessCommandInput,
  DisableSnapshotBlockPublicAccessCommandOutput,
} from "./commands/DisableSnapshotBlockPublicAccessCommand";
import type {
  DisableTransitGatewayRouteTablePropagationCommandInput,
  DisableTransitGatewayRouteTablePropagationCommandOutput,
} from "./commands/DisableTransitGatewayRouteTablePropagationCommand";
import type {
  DisableVgwRoutePropagationCommandInput,
  DisableVgwRoutePropagationCommandOutput,
} from "./commands/DisableVgwRoutePropagationCommand";
import type {
  DisableVpcClassicLinkCommandInput,
  DisableVpcClassicLinkCommandOutput,
} from "./commands/DisableVpcClassicLinkCommand";
import type {
  DisableVpcClassicLinkDnsSupportCommandInput,
  DisableVpcClassicLinkDnsSupportCommandOutput,
} from "./commands/DisableVpcClassicLinkDnsSupportCommand";
import type {
  DisassociateAddressCommandInput,
  DisassociateAddressCommandOutput,
} from "./commands/DisassociateAddressCommand";
import type {
  DisassociateApplicationStatusCheckCommandInput,
  DisassociateApplicationStatusCheckCommandOutput,
} from "./commands/DisassociateApplicationStatusCheckCommand";
import type {
  DisassociateCapacityReservationBillingOwnerCommandInput,
  DisassociateCapacityReservationBillingOwnerCommandOutput,
} from "./commands/DisassociateCapacityReservationBillingOwnerCommand";
import type {
  DisassociateClientVpnTargetNetworkCommandInput,
  DisassociateClientVpnTargetNetworkCommandOutput,
} from "./commands/DisassociateClientVpnTargetNetworkCommand";
import type {
  DisassociateEnclaveCertificateIamRoleCommandInput,
  DisassociateEnclaveCertificateIamRoleCommandOutput,
} from "./commands/DisassociateEnclaveCertificateIamRoleCommand";
import type {
  DisassociateIamInstanceProfileCommandInput,
  DisassociateIamInstanceProfileCommandOutput,
} from "./commands/DisassociateIamInstanceProfileCommand";
import type {
  DisassociateInstanceEventWindowCommandInput,
  DisassociateInstanceEventWindowCommandOutput,
} from "./commands/DisassociateInstanceEventWindowCommand";
import type {
  DisassociateIpamByoasnCommandInput,
  DisassociateIpamByoasnCommandOutput,
} from "./commands/DisassociateIpamByoasnCommand";
import type {
  DisassociateIpamResourceDiscoveryCommandInput,
  DisassociateIpamResourceDiscoveryCommandOutput,
} from "./commands/DisassociateIpamResourceDiscoveryCommand";
import type {
  DisassociateKmsKeyIdCommandInput,
  DisassociateKmsKeyIdCommandOutput,
} from "./commands/DisassociateKmsKeyIdCommand";
import type {
  DisassociateNatGatewayAddressCommandInput,
  DisassociateNatGatewayAddressCommandOutput,
} from "./commands/DisassociateNatGatewayAddressCommand";
import type {
  DisassociateNetworkingFlexCostAllocationPolicyCommandInput,
  DisassociateNetworkingFlexCostAllocationPolicyCommandOutput,
} from "./commands/DisassociateNetworkingFlexCostAllocationPolicyCommand";
import type {
  DisassociateRouteServerCommandInput,
  DisassociateRouteServerCommandOutput,
} from "./commands/DisassociateRouteServerCommand";
import type {
  DisassociateRouteTableCommandInput,
  DisassociateRouteTableCommandOutput,
} from "./commands/DisassociateRouteTableCommand";
import type {
  DisassociateSecurityGroupVpcCommandInput,
  DisassociateSecurityGroupVpcCommandOutput,
} from "./commands/DisassociateSecurityGroupVpcCommand";
import type {
  DisassociateSubnetCidrBlockCommandInput,
  DisassociateSubnetCidrBlockCommandOutput,
} from "./commands/DisassociateSubnetCidrBlockCommand";
import type {
  DisassociateTransitGatewayMulticastDomainCommandInput,
  DisassociateTransitGatewayMulticastDomainCommandOutput,
} from "./commands/DisassociateTransitGatewayMulticastDomainCommand";
import type {
  DisassociateTransitGatewayPolicyTableCommandInput,
  DisassociateTransitGatewayPolicyTableCommandOutput,
} from "./commands/DisassociateTransitGatewayPolicyTableCommand";
import type {
  DisassociateTransitGatewayRouteTableCommandInput,
  DisassociateTransitGatewayRouteTableCommandOutput,
} from "./commands/DisassociateTransitGatewayRouteTableCommand";
import type {
  DisassociateTrunkInterfaceCommandInput,
  DisassociateTrunkInterfaceCommandOutput,
} from "./commands/DisassociateTrunkInterfaceCommand";
import type {
  DisassociateVpcCidrBlockCommandInput,
  DisassociateVpcCidrBlockCommandOutput,
} from "./commands/DisassociateVpcCidrBlockCommand";
import type {
  EnableAddressTransferCommandInput,
  EnableAddressTransferCommandOutput,
} from "./commands/EnableAddressTransferCommand";
import type {
  EnableAllowedImagesSettingsCommandInput,
  EnableAllowedImagesSettingsCommandOutput,
} from "./commands/EnableAllowedImagesSettingsCommand";
import type {
  EnableApplicationStatusCheckSuppressionCommandInput,
  EnableApplicationStatusCheckSuppressionCommandOutput,
} from "./commands/EnableApplicationStatusCheckSuppressionCommand";
import type {
  EnableAwsNetworkPerformanceMetricSubscriptionCommandInput,
  EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput,
} from "./commands/EnableAwsNetworkPerformanceMetricSubscriptionCommand";
import type {
  EnableAwsOrganizationsFeatureCommandInput,
  EnableAwsOrganizationsFeatureCommandOutput,
} from "./commands/EnableAwsOrganizationsFeatureCommand";
import type {
  EnableAwsOrganizationsManagementCommandInput,
  EnableAwsOrganizationsManagementCommandOutput,
} from "./commands/EnableAwsOrganizationsManagementCommand";
import type {
  EnableCapacityManagerCommandInput,
  EnableCapacityManagerCommandOutput,
} from "./commands/EnableCapacityManagerCommand";
import type {
  EnableEbsEncryptionByDefaultCommandInput,
  EnableEbsEncryptionByDefaultCommandOutput,
} from "./commands/EnableEbsEncryptionByDefaultCommand";
import type { EnableFastLaunchCommandInput, EnableFastLaunchCommandOutput } from "./commands/EnableFastLaunchCommand";
import type {
  EnableFastSnapshotRestoresCommandInput,
  EnableFastSnapshotRestoresCommandOutput,
} from "./commands/EnableFastSnapshotRestoresCommand";
import type {
  EnableImageBlockPublicAccessCommandInput,
  EnableImageBlockPublicAccessCommandOutput,
} from "./commands/EnableImageBlockPublicAccessCommand";
import type { EnableImageCommandInput, EnableImageCommandOutput } from "./commands/EnableImageCommand";
import type {
  EnableImageDeprecationCommandInput,
  EnableImageDeprecationCommandOutput,
} from "./commands/EnableImageDeprecationCommand";
import type {
  EnableImageDeregistrationProtectionCommandInput,
  EnableImageDeregistrationProtectionCommandOutput,
} from "./commands/EnableImageDeregistrationProtectionCommand";
import type {
  EnableInstanceSqlHaStandbyDetectionsCommandInput,
  EnableInstanceSqlHaStandbyDetectionsCommandOutput,
} from "./commands/EnableInstanceSqlHaStandbyDetectionsCommand";
import type {
  EnableIpamInternetRegistryAssociationCommandInput,
  EnableIpamInternetRegistryAssociationCommandOutput,
} from "./commands/EnableIpamInternetRegistryAssociationCommand";
import type {
  EnableIpamOrganizationAdminAccountCommandInput,
  EnableIpamOrganizationAdminAccountCommandOutput,
} from "./commands/EnableIpamOrganizationAdminAccountCommand";
import type { EnableIpamPolicyCommandInput, EnableIpamPolicyCommandOutput } from "./commands/EnableIpamPolicyCommand";
import type {
  EnableReachabilityAnalyzerOrganizationSharingCommandInput,
  EnableReachabilityAnalyzerOrganizationSharingCommandOutput,
} from "./commands/EnableReachabilityAnalyzerOrganizationSharingCommand";
import type {
  EnableRouteServerPropagationCommandInput,
  EnableRouteServerPropagationCommandOutput,
} from "./commands/EnableRouteServerPropagationCommand";
import type {
  EnableSerialConsoleAccessCommandInput,
  EnableSerialConsoleAccessCommandOutput,
} from "./commands/EnableSerialConsoleAccessCommand";
import type {
  EnableSnapshotBlockPublicAccessCommandInput,
  EnableSnapshotBlockPublicAccessCommandOutput,
} from "./commands/EnableSnapshotBlockPublicAccessCommand";
import type {
  EnableTransitGatewayRouteTablePropagationCommandInput,
  EnableTransitGatewayRouteTablePropagationCommandOutput,
} from "./commands/EnableTransitGatewayRouteTablePropagationCommand";
import type {
  EnableVgwRoutePropagationCommandInput,
  EnableVgwRoutePropagationCommandOutput,
} from "./commands/EnableVgwRoutePropagationCommand";
import type { EnableVolumeIOCommandInput, EnableVolumeIOCommandOutput } from "./commands/EnableVolumeIOCommand";
import type {
  EnableVpcClassicLinkCommandInput,
  EnableVpcClassicLinkCommandOutput,
} from "./commands/EnableVpcClassicLinkCommand";
import type {
  EnableVpcClassicLinkDnsSupportCommandInput,
  EnableVpcClassicLinkDnsSupportCommandOutput,
} from "./commands/EnableVpcClassicLinkDnsSupportCommand";
import type {
  ExportClientVpnClientCertificateRevocationListCommandInput,
  ExportClientVpnClientCertificateRevocationListCommandOutput,
} from "./commands/ExportClientVpnClientCertificateRevocationListCommand";
import type {
  ExportClientVpnClientConfigurationCommandInput,
  ExportClientVpnClientConfigurationCommandOutput,
} from "./commands/ExportClientVpnClientConfigurationCommand";
import type { ExportImageCommandInput, ExportImageCommandOutput } from "./commands/ExportImageCommand";
import type {
  ExportTransitGatewayRoutesCommandInput,
  ExportTransitGatewayRoutesCommandOutput,
} from "./commands/ExportTransitGatewayRoutesCommand";
import type {
  ExportVerifiedAccessInstanceClientConfigurationCommandInput,
  ExportVerifiedAccessInstanceClientConfigurationCommandOutput,
} from "./commands/ExportVerifiedAccessInstanceClientConfigurationCommand";
import type { FailoverVolumesCommandInput, FailoverVolumesCommandOutput } from "./commands/FailoverVolumesCommand";
import type {
  GetActiveVpnTunnelStatusCommandInput,
  GetActiveVpnTunnelStatusCommandOutput,
} from "./commands/GetActiveVpnTunnelStatusCommand";
import type {
  GetAllowedImagesSettingsCommandInput,
  GetAllowedImagesSettingsCommandOutput,
} from "./commands/GetAllowedImagesSettingsCommand";
import type {
  GetAssociatedEnclaveCertificateIamRolesCommandInput,
  GetAssociatedEnclaveCertificateIamRolesCommandOutput,
} from "./commands/GetAssociatedEnclaveCertificateIamRolesCommand";
import type {
  GetAssociatedIpv6PoolCidrsCommandInput,
  GetAssociatedIpv6PoolCidrsCommandOutput,
} from "./commands/GetAssociatedIpv6PoolCidrsCommand";
import type {
  GetAwsNetworkPerformanceDataCommandInput,
  GetAwsNetworkPerformanceDataCommandOutput,
} from "./commands/GetAwsNetworkPerformanceDataCommand";
import type {
  GetAwsOrganizationsFeatureStateCommandInput,
  GetAwsOrganizationsFeatureStateCommandOutput,
} from "./commands/GetAwsOrganizationsFeatureStateCommand";
import type {
  GetCapacityManagerAttributesCommandInput,
  GetCapacityManagerAttributesCommandOutput,
} from "./commands/GetCapacityManagerAttributesCommand";
import type {
  GetCapacityManagerMetricDataCommandInput,
  GetCapacityManagerMetricDataCommandOutput,
} from "./commands/GetCapacityManagerMetricDataCommand";
import type {
  GetCapacityManagerMetricDimensionsCommandInput,
  GetCapacityManagerMetricDimensionsCommandOutput,
} from "./commands/GetCapacityManagerMetricDimensionsCommand";
import type {
  GetCapacityManagerMonitoredTagKeysCommandInput,
  GetCapacityManagerMonitoredTagKeysCommandOutput,
} from "./commands/GetCapacityManagerMonitoredTagKeysCommand";
import type {
  GetCapacityManagerSupportabilityScoresCommandInput,
  GetCapacityManagerSupportabilityScoresCommandOutput,
} from "./commands/GetCapacityManagerSupportabilityScoresCommand";
import type {
  GetCapacityReservationUsageCommandInput,
  GetCapacityReservationUsageCommandOutput,
} from "./commands/GetCapacityReservationUsageCommand";
import type {
  GetClientVpnEndpointAuthorizationPolicyCommandInput,
  GetClientVpnEndpointAuthorizationPolicyCommandOutput,
} from "./commands/GetClientVpnEndpointAuthorizationPolicyCommand";
import type { GetCoipPoolUsageCommandInput, GetCoipPoolUsageCommandOutput } from "./commands/GetCoipPoolUsageCommand";
import type { GetConsoleOutputCommandInput, GetConsoleOutputCommandOutput } from "./commands/GetConsoleOutputCommand";
import type {
  GetConsoleScreenshotCommandInput,
  GetConsoleScreenshotCommandOutput,
} from "./commands/GetConsoleScreenshotCommand";
import type {
  GetDeclarativePoliciesReportSummaryCommandInput,
  GetDeclarativePoliciesReportSummaryCommandOutput,
} from "./commands/GetDeclarativePoliciesReportSummaryCommand";
import type {
  GetDefaultCreditSpecificationCommandInput,
  GetDefaultCreditSpecificationCommandOutput,
} from "./commands/GetDefaultCreditSpecificationCommand";
import type {
  GetEbsDefaultKmsKeyIdCommandInput,
  GetEbsDefaultKmsKeyIdCommandOutput,
} from "./commands/GetEbsDefaultKmsKeyIdCommand";
import type {
  GetEbsEncryptionByDefaultCommandInput,
  GetEbsEncryptionByDefaultCommandOutput,
} from "./commands/GetEbsEncryptionByDefaultCommand";
import type {
  GetEnabledIpamPolicyCommandInput,
  GetEnabledIpamPolicyCommandOutput,
} from "./commands/GetEnabledIpamPolicyCommand";
import type {
  GetFlowLogsIntegrationTemplateCommandInput,
  GetFlowLogsIntegrationTemplateCommandOutput,
} from "./commands/GetFlowLogsIntegrationTemplateCommand";
import type {
  GetGroupsForCapacityReservationCommandInput,
  GetGroupsForCapacityReservationCommandOutput,
} from "./commands/GetGroupsForCapacityReservationCommand";
import type {
  GetHostReservationPurchasePreviewCommandInput,
  GetHostReservationPurchasePreviewCommandOutput,
} from "./commands/GetHostReservationPurchasePreviewCommand";
import type { GetImageAncestryCommandInput, GetImageAncestryCommandOutput } from "./commands/GetImageAncestryCommand";
import type {
  GetImageBlockPublicAccessStateCommandInput,
  GetImageBlockPublicAccessStateCommandOutput,
} from "./commands/GetImageBlockPublicAccessStateCommand";
import type { GetImageFindingsCommandInput, GetImageFindingsCommandOutput } from "./commands/GetImageFindingsCommand";
import type {
  GetInstanceMetadataDefaultsCommandInput,
  GetInstanceMetadataDefaultsCommandOutput,
} from "./commands/GetInstanceMetadataDefaultsCommand";
import type {
  GetInstanceTpmEkPubCommandInput,
  GetInstanceTpmEkPubCommandOutput,
} from "./commands/GetInstanceTpmEkPubCommand";
import type {
  GetInstanceTypesFromInstanceRequirementsCommandInput,
  GetInstanceTypesFromInstanceRequirementsCommandOutput,
} from "./commands/GetInstanceTypesFromInstanceRequirementsCommand";
import type {
  GetInstanceUefiDataCommandInput,
  GetInstanceUefiDataCommandOutput,
} from "./commands/GetInstanceUefiDataCommand";
import type {
  GetIpamAddressHistoryCommandInput,
  GetIpamAddressHistoryCommandOutput,
} from "./commands/GetIpamAddressHistoryCommand";
import type {
  GetIpamDiscoveredAccountsCommandInput,
  GetIpamDiscoveredAccountsCommandOutput,
} from "./commands/GetIpamDiscoveredAccountsCommand";
import type {
  GetIpamDiscoveredPublicAddressesCommandInput,
  GetIpamDiscoveredPublicAddressesCommandOutput,
} from "./commands/GetIpamDiscoveredPublicAddressesCommand";
import type {
  GetIpamDiscoveredResourceCidrsCommandInput,
  GetIpamDiscoveredResourceCidrsCommandOutput,
} from "./commands/GetIpamDiscoveredResourceCidrsCommand";
import type {
  GetIpamDiscoveredRoutesCommandInput,
  GetIpamDiscoveredRoutesCommandOutput,
} from "./commands/GetIpamDiscoveredRoutesCommand";
import type {
  GetIpamInternetRegistryAssociationAsnsCommandInput,
  GetIpamInternetRegistryAssociationAsnsCommandOutput,
} from "./commands/GetIpamInternetRegistryAssociationAsnsCommand";
import type {
  GetIpamInternetRegistryAssociationCidrsCommandInput,
  GetIpamInternetRegistryAssociationCidrsCommandOutput,
} from "./commands/GetIpamInternetRegistryAssociationCidrsCommand";
import type {
  GetIpamPolicyAllocationRulesCommandInput,
  GetIpamPolicyAllocationRulesCommandOutput,
} from "./commands/GetIpamPolicyAllocationRulesCommand";
import type {
  GetIpamPolicyOrganizationTargetsCommandInput,
  GetIpamPolicyOrganizationTargetsCommandOutput,
} from "./commands/GetIpamPolicyOrganizationTargetsCommand";
import type {
  GetIpamPoolAllocationsCommandInput,
  GetIpamPoolAllocationsCommandOutput,
} from "./commands/GetIpamPoolAllocationsCommand";
import type { GetIpamPoolCidrsCommandInput, GetIpamPoolCidrsCommandOutput } from "./commands/GetIpamPoolCidrsCommand";
import type {
  GetIpamPrefixListResolverRulesCommandInput,
  GetIpamPrefixListResolverRulesCommandOutput,
} from "./commands/GetIpamPrefixListResolverRulesCommand";
import type {
  GetIpamPrefixListResolverVersionEntriesCommandInput,
  GetIpamPrefixListResolverVersionEntriesCommandOutput,
} from "./commands/GetIpamPrefixListResolverVersionEntriesCommand";
import type {
  GetIpamPrefixListResolverVersionsCommandInput,
  GetIpamPrefixListResolverVersionsCommandOutput,
} from "./commands/GetIpamPrefixListResolverVersionsCommand";
import type {
  GetIpamResourceCidrsCommandInput,
  GetIpamResourceCidrsCommandOutput,
} from "./commands/GetIpamResourceCidrsCommand";
import type {
  GetIpamRouteOriginAuthorizationsCommandInput,
  GetIpamRouteOriginAuthorizationsCommandOutput,
} from "./commands/GetIpamRouteOriginAuthorizationsCommand";
import type {
  GetIpamRouteProtectionFindingsCommandInput,
  GetIpamRouteProtectionFindingsCommandOutput,
} from "./commands/GetIpamRouteProtectionFindingsCommand";
import type {
  GetIpamRoutingPolicyRegistrationDeltasCommandInput,
  GetIpamRoutingPolicyRegistrationDeltasCommandOutput,
} from "./commands/GetIpamRoutingPolicyRegistrationDeltasCommand";
import type {
  GetIpamRoutingPolicyRegistrationsCommandInput,
  GetIpamRoutingPolicyRegistrationsCommandOutput,
} from "./commands/GetIpamRoutingPolicyRegistrationsCommand";
import type {
  GetLaunchTemplateDataCommandInput,
  GetLaunchTemplateDataCommandOutput,
} from "./commands/GetLaunchTemplateDataCommand";
import type {
  GetManagedPrefixListAssociationsCommandInput,
  GetManagedPrefixListAssociationsCommandOutput,
} from "./commands/GetManagedPrefixListAssociationsCommand";
import type {
  GetManagedPrefixListEntriesCommandInput,
  GetManagedPrefixListEntriesCommandOutput,
} from "./commands/GetManagedPrefixListEntriesCommand";
import type {
  GetManagedResourceVisibilityCommandInput,
  GetManagedResourceVisibilityCommandOutput,
} from "./commands/GetManagedResourceVisibilityCommand";
import type {
  GetNetworkingFlexCostAllocationPolicyVersionsCommandInput,
  GetNetworkingFlexCostAllocationPolicyVersionsCommandOutput,
} from "./commands/GetNetworkingFlexCostAllocationPolicyVersionsCommand";
import type {
  GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput,
} from "./commands/GetNetworkInsightsAccessScopeAnalysisFindingsCommand";
import type {
  GetNetworkInsightsAccessScopeContentCommandInput,
  GetNetworkInsightsAccessScopeContentCommandOutput,
} from "./commands/GetNetworkInsightsAccessScopeContentCommand";
import type { GetPasswordDataCommandInput, GetPasswordDataCommandOutput } from "./commands/GetPasswordDataCommand";
import type {
  GetReservedInstancesExchangeQuoteCommandInput,
  GetReservedInstancesExchangeQuoteCommandOutput,
} from "./commands/GetReservedInstancesExchangeQuoteCommand";
import type {
  GetRouteServerAssociationsCommandInput,
  GetRouteServerAssociationsCommandOutput,
} from "./commands/GetRouteServerAssociationsCommand";
import type {
  GetRouteServerPropagationsCommandInput,
  GetRouteServerPropagationsCommandOutput,
} from "./commands/GetRouteServerPropagationsCommand";
import type {
  GetRouteServerRoutingDatabaseCommandInput,
  GetRouteServerRoutingDatabaseCommandOutput,
} from "./commands/GetRouteServerRoutingDatabaseCommand";
import type {
  GetSecurityGroupsForVpcCommandInput,
  GetSecurityGroupsForVpcCommandOutput,
} from "./commands/GetSecurityGroupsForVpcCommand";
import type {
  GetSerialConsoleAccessStatusCommandInput,
  GetSerialConsoleAccessStatusCommandOutput,
} from "./commands/GetSerialConsoleAccessStatusCommand";
import type {
  GetSnapshotBlockPublicAccessStateCommandInput,
  GetSnapshotBlockPublicAccessStateCommandOutput,
} from "./commands/GetSnapshotBlockPublicAccessStateCommand";
import type {
  GetSpotPlacementScoresCommandInput,
  GetSpotPlacementScoresCommandOutput,
} from "./commands/GetSpotPlacementScoresCommand";
import type {
  GetSubnetCidrReservationsCommandInput,
  GetSubnetCidrReservationsCommandOutput,
} from "./commands/GetSubnetCidrReservationsCommand";
import type {
  GetTransitGatewayAttachmentNatConfigurationCommandInput,
  GetTransitGatewayAttachmentNatConfigurationCommandOutput,
} from "./commands/GetTransitGatewayAttachmentNatConfigurationCommand";
import type {
  GetTransitGatewayAttachmentPropagationsCommandInput,
  GetTransitGatewayAttachmentPropagationsCommandOutput,
} from "./commands/GetTransitGatewayAttachmentPropagationsCommand";
import type {
  GetTransitGatewayMeteringPolicyEntriesCommandInput,
  GetTransitGatewayMeteringPolicyEntriesCommandOutput,
} from "./commands/GetTransitGatewayMeteringPolicyEntriesCommand";
import type {
  GetTransitGatewayMulticastDomainAssociationsCommandInput,
  GetTransitGatewayMulticastDomainAssociationsCommandOutput,
} from "./commands/GetTransitGatewayMulticastDomainAssociationsCommand";
import type {
  GetTransitGatewayPolicyTableAssociationsCommandInput,
  GetTransitGatewayPolicyTableAssociationsCommandOutput,
} from "./commands/GetTransitGatewayPolicyTableAssociationsCommand";
import type {
  GetTransitGatewayPolicyTableEntriesCommandInput,
  GetTransitGatewayPolicyTableEntriesCommandOutput,
} from "./commands/GetTransitGatewayPolicyTableEntriesCommand";
import type {
  GetTransitGatewayPrefixListReferencesCommandInput,
  GetTransitGatewayPrefixListReferencesCommandOutput,
} from "./commands/GetTransitGatewayPrefixListReferencesCommand";
import type {
  GetTransitGatewayRouteTableAssociationsCommandInput,
  GetTransitGatewayRouteTableAssociationsCommandOutput,
} from "./commands/GetTransitGatewayRouteTableAssociationsCommand";
import type {
  GetTransitGatewayRouteTablePropagationsCommandInput,
  GetTransitGatewayRouteTablePropagationsCommandOutput,
} from "./commands/GetTransitGatewayRouteTablePropagationsCommand";
import type {
  GetVerifiedAccessEndpointPolicyCommandInput,
  GetVerifiedAccessEndpointPolicyCommandOutput,
} from "./commands/GetVerifiedAccessEndpointPolicyCommand";
import type {
  GetVerifiedAccessEndpointTargetsCommandInput,
  GetVerifiedAccessEndpointTargetsCommandOutput,
} from "./commands/GetVerifiedAccessEndpointTargetsCommand";
import type {
  GetVerifiedAccessGroupPolicyCommandInput,
  GetVerifiedAccessGroupPolicyCommandOutput,
} from "./commands/GetVerifiedAccessGroupPolicyCommand";
import type {
  GetVpcResourcesBlockingEncryptionEnforcementCommandInput,
  GetVpcResourcesBlockingEncryptionEnforcementCommandOutput,
} from "./commands/GetVpcResourcesBlockingEncryptionEnforcementCommand";
import type {
  GetVpnConnectionDeviceSampleConfigurationCommandInput,
  GetVpnConnectionDeviceSampleConfigurationCommandOutput,
} from "./commands/GetVpnConnectionDeviceSampleConfigurationCommand";
import type {
  GetVpnConnectionDeviceTypesCommandInput,
  GetVpnConnectionDeviceTypesCommandOutput,
} from "./commands/GetVpnConnectionDeviceTypesCommand";
import type {
  GetVpnTunnelReplacementStatusCommandInput,
  GetVpnTunnelReplacementStatusCommandOutput,
} from "./commands/GetVpnTunnelReplacementStatusCommand";
import type {
  ImportClientVpnClientCertificateRevocationListCommandInput,
  ImportClientVpnClientCertificateRevocationListCommandOutput,
} from "./commands/ImportClientVpnClientCertificateRevocationListCommand";
import type { ImportImageCommandInput, ImportImageCommandOutput } from "./commands/ImportImageCommand";
import type { ImportInstanceCommandInput, ImportInstanceCommandOutput } from "./commands/ImportInstanceCommand";
import type { ImportKeyPairCommandInput, ImportKeyPairCommandOutput } from "./commands/ImportKeyPairCommand";
import type { ImportSnapshotCommandInput, ImportSnapshotCommandOutput } from "./commands/ImportSnapshotCommand";
import type { ImportVolumeCommandInput, ImportVolumeCommandOutput } from "./commands/ImportVolumeCommand";
import type {
  ListImagesInRecycleBinCommandInput,
  ListImagesInRecycleBinCommandOutput,
} from "./commands/ListImagesInRecycleBinCommand";
import type {
  ListSnapshotsInRecycleBinCommandInput,
  ListSnapshotsInRecycleBinCommandOutput,
} from "./commands/ListSnapshotsInRecycleBinCommand";
import type {
  ListVolumesInRecycleBinCommandInput,
  ListVolumesInRecycleBinCommandOutput,
} from "./commands/ListVolumesInRecycleBinCommand";
import type { LockSnapshotCommandInput, LockSnapshotCommandOutput } from "./commands/LockSnapshotCommand";
import type {
  ModifyAccountVpcEncryptionControlCommandInput,
  ModifyAccountVpcEncryptionControlCommandOutput,
} from "./commands/ModifyAccountVpcEncryptionControlCommand";
import type {
  ModifyAddressAttributeCommandInput,
  ModifyAddressAttributeCommandOutput,
} from "./commands/ModifyAddressAttributeCommand";
import type {
  ModifyApplicationStatusCheckCommandInput,
  ModifyApplicationStatusCheckCommandOutput,
} from "./commands/ModifyApplicationStatusCheckCommand";
import type {
  ModifyAvailabilityZoneGroupCommandInput,
  ModifyAvailabilityZoneGroupCommandOutput,
} from "./commands/ModifyAvailabilityZoneGroupCommand";
import type {
  ModifyCapacityReservationCommandInput,
  ModifyCapacityReservationCommandOutput,
} from "./commands/ModifyCapacityReservationCommand";
import type {
  ModifyCapacityReservationFleetCommandInput,
  ModifyCapacityReservationFleetCommandOutput,
} from "./commands/ModifyCapacityReservationFleetCommand";
import type {
  ModifyClientVpnEndpointAuthorizationPolicyCommandInput,
  ModifyClientVpnEndpointAuthorizationPolicyCommandOutput,
} from "./commands/ModifyClientVpnEndpointAuthorizationPolicyCommand";
import type {
  ModifyClientVpnEndpointCommandInput,
  ModifyClientVpnEndpointCommandOutput,
} from "./commands/ModifyClientVpnEndpointCommand";
import type {
  ModifyDefaultCreditSpecificationCommandInput,
  ModifyDefaultCreditSpecificationCommandOutput,
} from "./commands/ModifyDefaultCreditSpecificationCommand";
import type {
  ModifyEbsDefaultKmsKeyIdCommandInput,
  ModifyEbsDefaultKmsKeyIdCommandOutput,
} from "./commands/ModifyEbsDefaultKmsKeyIdCommand";
import type { ModifyFleetCommandInput, ModifyFleetCommandOutput } from "./commands/ModifyFleetCommand";
import type {
  ModifyFpgaImageAttributeCommandInput,
  ModifyFpgaImageAttributeCommandOutput,
} from "./commands/ModifyFpgaImageAttributeCommand";
import type { ModifyHostsCommandInput, ModifyHostsCommandOutput } from "./commands/ModifyHostsCommand";
import type {
  ModifyIdentityIdFormatCommandInput,
  ModifyIdentityIdFormatCommandOutput,
} from "./commands/ModifyIdentityIdFormatCommand";
import type { ModifyIdFormatCommandInput, ModifyIdFormatCommandOutput } from "./commands/ModifyIdFormatCommand";
import type {
  ModifyImageAttributeCommandInput,
  ModifyImageAttributeCommandOutput,
} from "./commands/ModifyImageAttributeCommand";
import type {
  ModifyInstanceAttributeCommandInput,
  ModifyInstanceAttributeCommandOutput,
} from "./commands/ModifyInstanceAttributeCommand";
import type {
  ModifyInstanceCapacityReservationAttributesCommandInput,
  ModifyInstanceCapacityReservationAttributesCommandOutput,
} from "./commands/ModifyInstanceCapacityReservationAttributesCommand";
import type {
  ModifyInstanceConnectEndpointCommandInput,
  ModifyInstanceConnectEndpointCommandOutput,
} from "./commands/ModifyInstanceConnectEndpointCommand";
import type {
  ModifyInstanceCpuOptionsCommandInput,
  ModifyInstanceCpuOptionsCommandOutput,
} from "./commands/ModifyInstanceCpuOptionsCommand";
import type {
  ModifyInstanceCreditSpecificationCommandInput,
  ModifyInstanceCreditSpecificationCommandOutput,
} from "./commands/ModifyInstanceCreditSpecificationCommand";
import type {
  ModifyInstanceEventStartTimeCommandInput,
  ModifyInstanceEventStartTimeCommandOutput,
} from "./commands/ModifyInstanceEventStartTimeCommand";
import type {
  ModifyInstanceEventWindowCommandInput,
  ModifyInstanceEventWindowCommandOutput,
} from "./commands/ModifyInstanceEventWindowCommand";
import type {
  ModifyInstanceMaintenanceOptionsCommandInput,
  ModifyInstanceMaintenanceOptionsCommandOutput,
} from "./commands/ModifyInstanceMaintenanceOptionsCommand";
import type {
  ModifyInstanceMetadataDefaultsCommandInput,
  ModifyInstanceMetadataDefaultsCommandOutput,
} from "./commands/ModifyInstanceMetadataDefaultsCommand";
import type {
  ModifyInstanceMetadataOptionsCommandInput,
  ModifyInstanceMetadataOptionsCommandOutput,
} from "./commands/ModifyInstanceMetadataOptionsCommand";
import type {
  ModifyInstanceNetworkPerformanceOptionsCommandInput,
  ModifyInstanceNetworkPerformanceOptionsCommandOutput,
} from "./commands/ModifyInstanceNetworkPerformanceOptionsCommand";
import type {
  ModifyInstancePlacementCommandInput,
  ModifyInstancePlacementCommandOutput,
} from "./commands/ModifyInstancePlacementCommand";
import type { ModifyIpamCommandInput, ModifyIpamCommandOutput } from "./commands/ModifyIpamCommand";
import type {
  ModifyIpamPolicyAllocationRulesCommandInput,
  ModifyIpamPolicyAllocationRulesCommandOutput,
} from "./commands/ModifyIpamPolicyAllocationRulesCommand";
import type {
  ModifyIpamPoolAllocationCommandInput,
  ModifyIpamPoolAllocationCommandOutput,
} from "./commands/ModifyIpamPoolAllocationCommand";
import type { ModifyIpamPoolCommandInput, ModifyIpamPoolCommandOutput } from "./commands/ModifyIpamPoolCommand";
import type {
  ModifyIpamPrefixListResolverCommandInput,
  ModifyIpamPrefixListResolverCommandOutput,
} from "./commands/ModifyIpamPrefixListResolverCommand";
import type {
  ModifyIpamPrefixListResolverTargetCommandInput,
  ModifyIpamPrefixListResolverTargetCommandOutput,
} from "./commands/ModifyIpamPrefixListResolverTargetCommand";
import type {
  ModifyIpamResourceCidrCommandInput,
  ModifyIpamResourceCidrCommandOutput,
} from "./commands/ModifyIpamResourceCidrCommand";
import type {
  ModifyIpamResourceDiscoveryCommandInput,
  ModifyIpamResourceDiscoveryCommandOutput,
} from "./commands/ModifyIpamResourceDiscoveryCommand";
import type {
  ModifyIpamRoutingPolicyRegistrationCommandInput,
  ModifyIpamRoutingPolicyRegistrationCommandOutput,
} from "./commands/ModifyIpamRoutingPolicyRegistrationCommand";
import type { ModifyIpamScopeCommandInput, ModifyIpamScopeCommandOutput } from "./commands/ModifyIpamScopeCommand";
import type {
  ModifyLaunchTemplateCommandInput,
  ModifyLaunchTemplateCommandOutput,
} from "./commands/ModifyLaunchTemplateCommand";
import type {
  ModifyLocalGatewayRouteCommandInput,
  ModifyLocalGatewayRouteCommandOutput,
} from "./commands/ModifyLocalGatewayRouteCommand";
import type {
  ModifyManagedPrefixListCommandInput,
  ModifyManagedPrefixListCommandOutput,
} from "./commands/ModifyManagedPrefixListCommand";
import type {
  ModifyManagedResourceVisibilityCommandInput,
  ModifyManagedResourceVisibilityCommandOutput,
} from "./commands/ModifyManagedResourceVisibilityCommand";
import type {
  ModifyMetricCategoryCommandInput,
  ModifyMetricCategoryCommandOutput,
} from "./commands/ModifyMetricCategoryCommand";
import type {
  ModifyNetworkingFlexCostAllocationPolicyCommandInput,
  ModifyNetworkingFlexCostAllocationPolicyCommandOutput,
} from "./commands/ModifyNetworkingFlexCostAllocationPolicyCommand";
import type {
  ModifyNetworkInterfaceAttributeCommandInput,
  ModifyNetworkInterfaceAttributeCommandOutput,
} from "./commands/ModifyNetworkInterfaceAttributeCommand";
import type {
  ModifyPrivateDnsNameOptionsCommandInput,
  ModifyPrivateDnsNameOptionsCommandOutput,
} from "./commands/ModifyPrivateDnsNameOptionsCommand";
import type {
  ModifyPublicIpDnsNameOptionsCommandInput,
  ModifyPublicIpDnsNameOptionsCommandOutput,
} from "./commands/ModifyPublicIpDnsNameOptionsCommand";
import type {
  ModifyReservedInstancesCommandInput,
  ModifyReservedInstancesCommandOutput,
} from "./commands/ModifyReservedInstancesCommand";
import type {
  ModifyRouteServerCommandInput,
  ModifyRouteServerCommandOutput,
} from "./commands/ModifyRouteServerCommand";
import type {
  ModifySecurityGroupRulesCommandInput,
  ModifySecurityGroupRulesCommandOutput,
} from "./commands/ModifySecurityGroupRulesCommand";
import type {
  ModifySnapshotAttributeCommandInput,
  ModifySnapshotAttributeCommandOutput,
} from "./commands/ModifySnapshotAttributeCommand";
import type {
  ModifySnapshotTierCommandInput,
  ModifySnapshotTierCommandOutput,
} from "./commands/ModifySnapshotTierCommand";
import type {
  ModifySpotFleetRequestCommandInput,
  ModifySpotFleetRequestCommandOutput,
} from "./commands/ModifySpotFleetRequestCommand";
import type {
  ModifySubnetAttributeCommandInput,
  ModifySubnetAttributeCommandOutput,
} from "./commands/ModifySubnetAttributeCommand";
import type {
  ModifyTrafficMirrorFilterNetworkServicesCommandInput,
  ModifyTrafficMirrorFilterNetworkServicesCommandOutput,
} from "./commands/ModifyTrafficMirrorFilterNetworkServicesCommand";
import type {
  ModifyTrafficMirrorFilterRuleCommandInput,
  ModifyTrafficMirrorFilterRuleCommandOutput,
} from "./commands/ModifyTrafficMirrorFilterRuleCommand";
import type {
  ModifyTrafficMirrorSessionCommandInput,
  ModifyTrafficMirrorSessionCommandOutput,
} from "./commands/ModifyTrafficMirrorSessionCommand";
import type {
  ModifyTransitGatewayAttachmentNatConfigurationCommandInput,
  ModifyTransitGatewayAttachmentNatConfigurationCommandOutput,
} from "./commands/ModifyTransitGatewayAttachmentNatConfigurationCommand";
import type {
  ModifyTransitGatewayCommandInput,
  ModifyTransitGatewayCommandOutput,
} from "./commands/ModifyTransitGatewayCommand";
import type {
  ModifyTransitGatewayMeteringPolicyCommandInput,
  ModifyTransitGatewayMeteringPolicyCommandOutput,
} from "./commands/ModifyTransitGatewayMeteringPolicyCommand";
import type {
  ModifyTransitGatewayNetworkFunctionAttachmentCommandInput,
  ModifyTransitGatewayNetworkFunctionAttachmentCommandOutput,
} from "./commands/ModifyTransitGatewayNetworkFunctionAttachmentCommand";
import type {
  ModifyTransitGatewayPeeringAttachmentCommandInput,
  ModifyTransitGatewayPeeringAttachmentCommandOutput,
} from "./commands/ModifyTransitGatewayPeeringAttachmentCommand";
import type {
  ModifyTransitGatewayPolicyTableEntryCommandInput,
  ModifyTransitGatewayPolicyTableEntryCommandOutput,
} from "./commands/ModifyTransitGatewayPolicyTableEntryCommand";
import type {
  ModifyTransitGatewayPrefixListReferenceCommandInput,
  ModifyTransitGatewayPrefixListReferenceCommandOutput,
} from "./commands/ModifyTransitGatewayPrefixListReferenceCommand";
import type {
  ModifyTransitGatewayVpcAttachmentCommandInput,
  ModifyTransitGatewayVpcAttachmentCommandOutput,
} from "./commands/ModifyTransitGatewayVpcAttachmentCommand";
import type {
  ModifyVerifiedAccessEndpointCommandInput,
  ModifyVerifiedAccessEndpointCommandOutput,
} from "./commands/ModifyVerifiedAccessEndpointCommand";
import type {
  ModifyVerifiedAccessEndpointPolicyCommandInput,
  ModifyVerifiedAccessEndpointPolicyCommandOutput,
} from "./commands/ModifyVerifiedAccessEndpointPolicyCommand";
import type {
  ModifyVerifiedAccessGroupCommandInput,
  ModifyVerifiedAccessGroupCommandOutput,
} from "./commands/ModifyVerifiedAccessGroupCommand";
import type {
  ModifyVerifiedAccessGroupPolicyCommandInput,
  ModifyVerifiedAccessGroupPolicyCommandOutput,
} from "./commands/ModifyVerifiedAccessGroupPolicyCommand";
import type {
  ModifyVerifiedAccessInstanceCommandInput,
  ModifyVerifiedAccessInstanceCommandOutput,
} from "./commands/ModifyVerifiedAccessInstanceCommand";
import type {
  ModifyVerifiedAccessInstanceLoggingConfigurationCommandInput,
  ModifyVerifiedAccessInstanceLoggingConfigurationCommandOutput,
} from "./commands/ModifyVerifiedAccessInstanceLoggingConfigurationCommand";
import type {
  ModifyVerifiedAccessTrustProviderCommandInput,
  ModifyVerifiedAccessTrustProviderCommandOutput,
} from "./commands/ModifyVerifiedAccessTrustProviderCommand";
import type {
  ModifyVolumeAttributeCommandInput,
  ModifyVolumeAttributeCommandOutput,
} from "./commands/ModifyVolumeAttributeCommand";
import type { ModifyVolumeCommandInput, ModifyVolumeCommandOutput } from "./commands/ModifyVolumeCommand";
import type {
  ModifyVpcAttributeCommandInput,
  ModifyVpcAttributeCommandOutput,
} from "./commands/ModifyVpcAttributeCommand";
import type {
  ModifyVpcBlockPublicAccessExclusionCommandInput,
  ModifyVpcBlockPublicAccessExclusionCommandOutput,
} from "./commands/ModifyVpcBlockPublicAccessExclusionCommand";
import type {
  ModifyVpcBlockPublicAccessOptionsCommandInput,
  ModifyVpcBlockPublicAccessOptionsCommandOutput,
} from "./commands/ModifyVpcBlockPublicAccessOptionsCommand";
import type {
  ModifyVpcEncryptionControlCommandInput,
  ModifyVpcEncryptionControlCommandOutput,
} from "./commands/ModifyVpcEncryptionControlCommand";
import type {
  ModifyVpcEndpointCommandInput,
  ModifyVpcEndpointCommandOutput,
} from "./commands/ModifyVpcEndpointCommand";
import type {
  ModifyVpcEndpointConnectionNotificationCommandInput,
  ModifyVpcEndpointConnectionNotificationCommandOutput,
} from "./commands/ModifyVpcEndpointConnectionNotificationCommand";
import type {
  ModifyVpcEndpointPayerResponsibilityCommandInput,
  ModifyVpcEndpointPayerResponsibilityCommandOutput,
} from "./commands/ModifyVpcEndpointPayerResponsibilityCommand";
import type {
  ModifyVpcEndpointServiceConfigurationCommandInput,
  ModifyVpcEndpointServiceConfigurationCommandOutput,
} from "./commands/ModifyVpcEndpointServiceConfigurationCommand";
import type {
  ModifyVpcEndpointServicePayerResponsibilityCommandInput,
  ModifyVpcEndpointServicePayerResponsibilityCommandOutput,
} from "./commands/ModifyVpcEndpointServicePayerResponsibilityCommand";
import type {
  ModifyVpcEndpointServicePermissionsCommandInput,
  ModifyVpcEndpointServicePermissionsCommandOutput,
} from "./commands/ModifyVpcEndpointServicePermissionsCommand";
import type {
  ModifyVpcPeeringConnectionOptionsCommandInput,
  ModifyVpcPeeringConnectionOptionsCommandOutput,
} from "./commands/ModifyVpcPeeringConnectionOptionsCommand";
import type { ModifyVpcTenancyCommandInput, ModifyVpcTenancyCommandOutput } from "./commands/ModifyVpcTenancyCommand";
import type {
  ModifyVpnConnectionCommandInput,
  ModifyVpnConnectionCommandOutput,
} from "./commands/ModifyVpnConnectionCommand";
import type {
  ModifyVpnConnectionOptionsCommandInput,
  ModifyVpnConnectionOptionsCommandOutput,
} from "./commands/ModifyVpnConnectionOptionsCommand";
import type {
  ModifyVpnTunnelCertificateCommandInput,
  ModifyVpnTunnelCertificateCommandOutput,
} from "./commands/ModifyVpnTunnelCertificateCommand";
import type {
  ModifyVpnTunnelOptionsCommandInput,
  ModifyVpnTunnelOptionsCommandOutput,
} from "./commands/ModifyVpnTunnelOptionsCommand";
import type { MonitorInstancesCommandInput, MonitorInstancesCommandOutput } from "./commands/MonitorInstancesCommand";
import type { MoveAddressToVpcCommandInput, MoveAddressToVpcCommandOutput } from "./commands/MoveAddressToVpcCommand";
import type {
  MoveByoipCidrToIpamCommandInput,
  MoveByoipCidrToIpamCommandOutput,
} from "./commands/MoveByoipCidrToIpamCommand";
import type {
  MoveCapacityReservationInstancesCommandInput,
  MoveCapacityReservationInstancesCommandOutput,
} from "./commands/MoveCapacityReservationInstancesCommand";
import type {
  ProvisionByoipCidrCommandInput,
  ProvisionByoipCidrCommandOutput,
} from "./commands/ProvisionByoipCidrCommand";
import type {
  ProvisionIpamByoasnCommandInput,
  ProvisionIpamByoasnCommandOutput,
} from "./commands/ProvisionIpamByoasnCommand";
import type {
  ProvisionIpamPoolCidrCommandInput,
  ProvisionIpamPoolCidrCommandOutput,
} from "./commands/ProvisionIpamPoolCidrCommand";
import type {
  ProvisionPublicIpv4PoolCidrCommandInput,
  ProvisionPublicIpv4PoolCidrCommandOutput,
} from "./commands/ProvisionPublicIpv4PoolCidrCommand";
import type {
  PurchaseCapacityBlockCommandInput,
  PurchaseCapacityBlockCommandOutput,
} from "./commands/PurchaseCapacityBlockCommand";
import type {
  PurchaseCapacityBlockExtensionCommandInput,
  PurchaseCapacityBlockExtensionCommandOutput,
} from "./commands/PurchaseCapacityBlockExtensionCommand";
import type {
  PurchaseHostReservationCommandInput,
  PurchaseHostReservationCommandOutput,
} from "./commands/PurchaseHostReservationCommand";
import type {
  PurchaseReservedInstancesOfferingCommandInput,
  PurchaseReservedInstancesOfferingCommandOutput,
} from "./commands/PurchaseReservedInstancesOfferingCommand";
import type {
  PurchaseScheduledInstancesCommandInput,
  PurchaseScheduledInstancesCommandOutput,
} from "./commands/PurchaseScheduledInstancesCommand";
import type { RebootInstancesCommandInput, RebootInstancesCommandOutput } from "./commands/RebootInstancesCommand";
import type { RegisterImageCommandInput, RegisterImageCommandOutput } from "./commands/RegisterImageCommand";
import type {
  RegisterInstanceEventNotificationAttributesCommandInput,
  RegisterInstanceEventNotificationAttributesCommandOutput,
} from "./commands/RegisterInstanceEventNotificationAttributesCommand";
import type {
  RegisterTransitGatewayMulticastGroupMembersCommandInput,
  RegisterTransitGatewayMulticastGroupMembersCommandOutput,
} from "./commands/RegisterTransitGatewayMulticastGroupMembersCommand";
import type {
  RegisterTransitGatewayMulticastGroupSourcesCommandInput,
  RegisterTransitGatewayMulticastGroupSourcesCommandOutput,
} from "./commands/RegisterTransitGatewayMulticastGroupSourcesCommand";
import type {
  RejectCapacityReservationBillingOwnershipCommandInput,
  RejectCapacityReservationBillingOwnershipCommandOutput,
} from "./commands/RejectCapacityReservationBillingOwnershipCommand";
import type {
  RejectTransitGatewayClientVpnAttachmentCommandInput,
  RejectTransitGatewayClientVpnAttachmentCommandOutput,
} from "./commands/RejectTransitGatewayClientVpnAttachmentCommand";
import type {
  RejectTransitGatewayMulticastDomainAssociationsCommandInput,
  RejectTransitGatewayMulticastDomainAssociationsCommandOutput,
} from "./commands/RejectTransitGatewayMulticastDomainAssociationsCommand";
import type {
  RejectTransitGatewayPeeringAttachmentCommandInput,
  RejectTransitGatewayPeeringAttachmentCommandOutput,
} from "./commands/RejectTransitGatewayPeeringAttachmentCommand";
import type {
  RejectTransitGatewaySseConnectAttachmentCommandInput,
  RejectTransitGatewaySseConnectAttachmentCommandOutput,
} from "./commands/RejectTransitGatewaySseConnectAttachmentCommand";
import type {
  RejectTransitGatewayVpcAttachmentCommandInput,
  RejectTransitGatewayVpcAttachmentCommandOutput,
} from "./commands/RejectTransitGatewayVpcAttachmentCommand";
import type {
  RejectVpcEndpointConnectionsCommandInput,
  RejectVpcEndpointConnectionsCommandOutput,
} from "./commands/RejectVpcEndpointConnectionsCommand";
import type {
  RejectVpcPeeringConnectionCommandInput,
  RejectVpcPeeringConnectionCommandOutput,
} from "./commands/RejectVpcPeeringConnectionCommand";
import type { ReleaseAddressCommandInput, ReleaseAddressCommandOutput } from "./commands/ReleaseAddressCommand";
import type { ReleaseHostsCommandInput, ReleaseHostsCommandOutput } from "./commands/ReleaseHostsCommand";
import type {
  ReleaseIpamPoolAllocationCommandInput,
  ReleaseIpamPoolAllocationCommandOutput,
} from "./commands/ReleaseIpamPoolAllocationCommand";
import type {
  ReplaceIamInstanceProfileAssociationCommandInput,
  ReplaceIamInstanceProfileAssociationCommandOutput,
} from "./commands/ReplaceIamInstanceProfileAssociationCommand";
import type {
  ReplaceImageCriteriaInAllowedImagesSettingsCommandInput,
  ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput,
} from "./commands/ReplaceImageCriteriaInAllowedImagesSettingsCommand";
import type {
  ReplaceImageInstanceTypeSpecificationCommandInput,
  ReplaceImageInstanceTypeSpecificationCommandOutput,
} from "./commands/ReplaceImageInstanceTypeSpecificationCommand";
import type {
  ReplaceNetworkAclAssociationCommandInput,
  ReplaceNetworkAclAssociationCommandOutput,
} from "./commands/ReplaceNetworkAclAssociationCommand";
import type {
  ReplaceNetworkAclEntryCommandInput,
  ReplaceNetworkAclEntryCommandOutput,
} from "./commands/ReplaceNetworkAclEntryCommand";
import type { ReplaceRouteCommandInput, ReplaceRouteCommandOutput } from "./commands/ReplaceRouteCommand";
import type {
  ReplaceRouteTableAssociationCommandInput,
  ReplaceRouteTableAssociationCommandOutput,
} from "./commands/ReplaceRouteTableAssociationCommand";
import type {
  ReplaceTransitGatewayRouteCommandInput,
  ReplaceTransitGatewayRouteCommandOutput,
} from "./commands/ReplaceTransitGatewayRouteCommand";
import type { ReplaceVpnTunnelCommandInput, ReplaceVpnTunnelCommandOutput } from "./commands/ReplaceVpnTunnelCommand";
import type {
  ReportInstanceStatusCommandInput,
  ReportInstanceStatusCommandOutput,
} from "./commands/ReportInstanceStatusCommand";
import type { RequestSpotFleetCommandInput, RequestSpotFleetCommandOutput } from "./commands/RequestSpotFleetCommand";
import type {
  RequestSpotInstancesCommandInput,
  RequestSpotInstancesCommandOutput,
} from "./commands/RequestSpotInstancesCommand";
import type {
  ResetAddressAttributeCommandInput,
  ResetAddressAttributeCommandOutput,
} from "./commands/ResetAddressAttributeCommand";
import type {
  ResetEbsDefaultKmsKeyIdCommandInput,
  ResetEbsDefaultKmsKeyIdCommandOutput,
} from "./commands/ResetEbsDefaultKmsKeyIdCommand";
import type {
  ResetFpgaImageAttributeCommandInput,
  ResetFpgaImageAttributeCommandOutput,
} from "./commands/ResetFpgaImageAttributeCommand";
import type {
  ResetImageAttributeCommandInput,
  ResetImageAttributeCommandOutput,
} from "./commands/ResetImageAttributeCommand";
import type {
  ResetInstanceAttributeCommandInput,
  ResetInstanceAttributeCommandOutput,
} from "./commands/ResetInstanceAttributeCommand";
import type {
  ResetNetworkInterfaceAttributeCommandInput,
  ResetNetworkInterfaceAttributeCommandOutput,
} from "./commands/ResetNetworkInterfaceAttributeCommand";
import type {
  ResetSnapshotAttributeCommandInput,
  ResetSnapshotAttributeCommandOutput,
} from "./commands/ResetSnapshotAttributeCommand";
import type {
  RestoreAddressToClassicCommandInput,
  RestoreAddressToClassicCommandOutput,
} from "./commands/RestoreAddressToClassicCommand";
import type {
  RestoreImageFromRecycleBinCommandInput,
  RestoreImageFromRecycleBinCommandOutput,
} from "./commands/RestoreImageFromRecycleBinCommand";
import type {
  RestoreManagedPrefixListVersionCommandInput,
  RestoreManagedPrefixListVersionCommandOutput,
} from "./commands/RestoreManagedPrefixListVersionCommand";
import type {
  RestoreSnapshotFromRecycleBinCommandInput,
  RestoreSnapshotFromRecycleBinCommandOutput,
} from "./commands/RestoreSnapshotFromRecycleBinCommand";
import type {
  RestoreSnapshotTierCommandInput,
  RestoreSnapshotTierCommandOutput,
} from "./commands/RestoreSnapshotTierCommand";
import type {
  RestoreVolumeFromRecycleBinCommandInput,
  RestoreVolumeFromRecycleBinCommandOutput,
} from "./commands/RestoreVolumeFromRecycleBinCommand";
import type {
  RevokeClientVpnIngressCommandInput,
  RevokeClientVpnIngressCommandOutput,
} from "./commands/RevokeClientVpnIngressCommand";
import type {
  RevokeSecurityGroupEgressCommandInput,
  RevokeSecurityGroupEgressCommandOutput,
} from "./commands/RevokeSecurityGroupEgressCommand";
import type {
  RevokeSecurityGroupIngressCommandInput,
  RevokeSecurityGroupIngressCommandOutput,
} from "./commands/RevokeSecurityGroupIngressCommand";
import type { RunInstancesCommandInput, RunInstancesCommandOutput } from "./commands/RunInstancesCommand";
import type {
  RunScheduledInstancesCommandInput,
  RunScheduledInstancesCommandOutput,
} from "./commands/RunScheduledInstancesCommand";
import type {
  SearchLocalGatewayRoutesCommandInput,
  SearchLocalGatewayRoutesCommandOutput,
} from "./commands/SearchLocalGatewayRoutesCommand";
import type {
  SearchTransitGatewayMulticastGroupsCommandInput,
  SearchTransitGatewayMulticastGroupsCommandOutput,
} from "./commands/SearchTransitGatewayMulticastGroupsCommand";
import type {
  SearchTransitGatewayRoutesCommandInput,
  SearchTransitGatewayRoutesCommandOutput,
} from "./commands/SearchTransitGatewayRoutesCommand";
import type {
  SendDiagnosticInterruptCommandInput,
  SendDiagnosticInterruptCommandOutput,
} from "./commands/SendDiagnosticInterruptCommand";
import type {
  StartDeclarativePoliciesReportCommandInput,
  StartDeclarativePoliciesReportCommandOutput,
} from "./commands/StartDeclarativePoliciesReportCommand";
import type { StartInstancesCommandInput, StartInstancesCommandOutput } from "./commands/StartInstancesCommand";
import type {
  StartNetworkInsightsAccessScopeAnalysisCommandInput,
  StartNetworkInsightsAccessScopeAnalysisCommandOutput,
} from "./commands/StartNetworkInsightsAccessScopeAnalysisCommand";
import type {
  StartNetworkInsightsAnalysisCommandInput,
  StartNetworkInsightsAnalysisCommandOutput,
} from "./commands/StartNetworkInsightsAnalysisCommand";
import type {
  StartVpcEndpointServicePrivateDnsVerificationCommandInput,
  StartVpcEndpointServicePrivateDnsVerificationCommandOutput,
} from "./commands/StartVpcEndpointServicePrivateDnsVerificationCommand";
import type { StopInstancesCommandInput, StopInstancesCommandOutput } from "./commands/StopInstancesCommand";
import type {
  TerminateClientVpnConnectionsCommandInput,
  TerminateClientVpnConnectionsCommandOutput,
} from "./commands/TerminateClientVpnConnectionsCommand";
import type {
  TerminateInstancesCommandInput,
  TerminateInstancesCommandOutput,
} from "./commands/TerminateInstancesCommand";
import type {
  UnassignIpv6AddressesCommandInput,
  UnassignIpv6AddressesCommandOutput,
} from "./commands/UnassignIpv6AddressesCommand";
import type {
  UnassignPrivateIpAddressesCommandInput,
  UnassignPrivateIpAddressesCommandOutput,
} from "./commands/UnassignPrivateIpAddressesCommand";
import type {
  UnassignPrivateNatGatewayAddressCommandInput,
  UnassignPrivateNatGatewayAddressCommandOutput,
} from "./commands/UnassignPrivateNatGatewayAddressCommand";
import type { UnlockSnapshotCommandInput, UnlockSnapshotCommandOutput } from "./commands/UnlockSnapshotCommand";
import type {
  UnmonitorInstancesCommandInput,
  UnmonitorInstancesCommandOutput,
} from "./commands/UnmonitorInstancesCommand";
import type {
  UpdateCapacityManagerMonitoredTagKeysCommandInput,
  UpdateCapacityManagerMonitoredTagKeysCommandOutput,
} from "./commands/UpdateCapacityManagerMonitoredTagKeysCommand";
import type {
  UpdateCapacityManagerOrganizationsAccessCommandInput,
  UpdateCapacityManagerOrganizationsAccessCommandOutput,
} from "./commands/UpdateCapacityManagerOrganizationsAccessCommand";
import type {
  UpdateInterruptibleCapacityReservationAllocationCommandInput,
  UpdateInterruptibleCapacityReservationAllocationCommandOutput,
} from "./commands/UpdateInterruptibleCapacityReservationAllocationCommand";
import type {
  UpdateSecurityGroupRuleDescriptionsEgressCommandInput,
  UpdateSecurityGroupRuleDescriptionsEgressCommandOutput,
} from "./commands/UpdateSecurityGroupRuleDescriptionsEgressCommand";
import type {
  UpdateSecurityGroupRuleDescriptionsIngressCommandInput,
  UpdateSecurityGroupRuleDescriptionsIngressCommandOutput,
} from "./commands/UpdateSecurityGroupRuleDescriptionsIngressCommand";
import type {
  ValidateSecurityGroupQuotasForInterfaceCommandInput,
  ValidateSecurityGroupQuotasForInterfaceCommandOutput,
} from "./commands/ValidateSecurityGroupQuotasForInterfaceCommand";
import type {
  WithdrawByoipCidrCommandInput,
  WithdrawByoipCidrCommandOutput,
} from "./commands/WithdrawByoipCidrCommand";
import {
  type ClientInputEndpointParameters,
  type ClientResolvedEndpointParameters,
  type EndpointParameters,
  resolveClientEndpointParameters,
} from "./endpoint/EndpointParameters";
import { getRuntimeConfig as __getRuntimeConfig } from "./runtimeConfig";
import { type RuntimeExtension, type RuntimeExtensionsConfig, resolveRuntimeExtensions } from "./runtimeExtensions";

export { __Client };

/**
 * @public
 */
export type ServiceInputTypes =
  | AcceptAddressTransferCommandInput
  | AcceptCapacityReservationBillingOwnershipCommandInput
  | AcceptReservedInstancesExchangeQuoteCommandInput
  | AcceptTransitGatewayClientVpnAttachmentCommandInput
  | AcceptTransitGatewayMulticastDomainAssociationsCommandInput
  | AcceptTransitGatewayPeeringAttachmentCommandInput
  | AcceptTransitGatewaySseConnectAttachmentCommandInput
  | AcceptTransitGatewayVpcAttachmentCommandInput
  | AcceptVpcEndpointConnectionsCommandInput
  | AcceptVpcPeeringConnectionCommandInput
  | AdvertiseByoipCidrCommandInput
  | AllocateAddressCommandInput
  | AllocateHostsCommandInput
  | AllocateIpamPoolCidrCommandInput
  | ApplySecurityGroupsToClientVpnTargetNetworkCommandInput
  | AssignIpv6AddressesCommandInput
  | AssignPrivateIpAddressesCommandInput
  | AssignPrivateNatGatewayAddressCommandInput
  | AssociateAddressCommandInput
  | AssociateApplicationStatusCheckCommandInput
  | AssociateCapacityReservationBillingOwnerCommandInput
  | AssociateClientVpnTargetNetworkCommandInput
  | AssociateDhcpOptionsCommandInput
  | AssociateEnclaveCertificateIamRoleCommandInput
  | AssociateIamInstanceProfileCommandInput
  | AssociateInstanceEventWindowCommandInput
  | AssociateIpamByoasnCommandInput
  | AssociateIpamResourceDiscoveryCommandInput
  | AssociateKmsKeyIdCommandInput
  | AssociateNatGatewayAddressCommandInput
  | AssociateNetworkingFlexCostAllocationPolicyCommandInput
  | AssociateRouteServerCommandInput
  | AssociateRouteTableCommandInput
  | AssociateSecurityGroupVpcCommandInput
  | AssociateSubnetCidrBlockCommandInput
  | AssociateTransitGatewayMulticastDomainCommandInput
  | AssociateTransitGatewayPolicyTableCommandInput
  | AssociateTransitGatewayRouteTableCommandInput
  | AssociateTrunkInterfaceCommandInput
  | AssociateVpcCidrBlockCommandInput
  | AttachClassicLinkVpcCommandInput
  | AttachImageWatermarkCommandInput
  | AttachInternetGatewayCommandInput
  | AttachNetworkInterfaceCommandInput
  | AttachVerifiedAccessTrustProviderCommandInput
  | AttachVolumeCommandInput
  | AttachVpnGatewayCommandInput
  | AuthorizeClientVpnIngressCommandInput
  | AuthorizeSecurityGroupEgressCommandInput
  | AuthorizeSecurityGroupIngressCommandInput
  | BatchModifyIpamRoutingPolicyRegistrationsCommandInput
  | BundleInstanceCommandInput
  | CancelBundleTaskCommandInput
  | CancelCapacityReservationCommandInput
  | CancelCapacityReservationFleetsCommandInput
  | CancelConversionTaskCommandInput
  | CancelDeclarativePoliciesReportCommandInput
  | CancelExportTaskCommandInput
  | CancelImageLaunchPermissionCommandInput
  | CancelImportTaskCommandInput
  | CancelReservedInstancesListingCommandInput
  | CancelSpotFleetRequestsCommandInput
  | CancelSpotInstanceRequestsCommandInput
  | ConfirmProductInstanceCommandInput
  | CopyFpgaImageCommandInput
  | CopyImageCommandInput
  | CopySnapshotCommandInput
  | CopyVolumesCommandInput
  | CreateApplicationStatusCheckCommandInput
  | CreateCapacityManagerDataExportCommandInput
  | CreateCapacityReservationBySplittingCommandInput
  | CreateCapacityReservationCancellationQuoteCommandInput
  | CreateCapacityReservationCommandInput
  | CreateCapacityReservationDateChangeQuoteCommandInput
  | CreateCapacityReservationFleetCommandInput
  | CreateCarrierGatewayCommandInput
  | CreateClientVpnEndpointCommandInput
  | CreateClientVpnRouteCommandInput
  | CreateCoipCidrCommandInput
  | CreateCoipPoolCommandInput
  | CreateCustomerGatewayCommandInput
  | CreateDefaultSubnetCommandInput
  | CreateDefaultVpcCommandInput
  | CreateDelegateMacVolumeOwnershipTaskCommandInput
  | CreateDhcpOptionsCommandInput
  | CreateEgressOnlyInternetGatewayCommandInput
  | CreateFleetCommandInput
  | CreateFlowLogsCommandInput
  | CreateFpgaImageCommandInput
  | CreateImageCommandInput
  | CreateImageUsageReportCommandInput
  | CreateInstanceConnectEndpointCommandInput
  | CreateInstanceEventWindowCommandInput
  | CreateInstanceExportTaskCommandInput
  | CreateInternetGatewayCommandInput
  | CreateInterruptibleCapacityReservationAllocationCommandInput
  | CreateIpamCommandInput
  | CreateIpamExternalResourceVerificationTokenCommandInput
  | CreateIpamInternetRegistryAssociationCommandInput
  | CreateIpamPolicyCommandInput
  | CreateIpamPoolCommandInput
  | CreateIpamPrefixListResolverCommandInput
  | CreateIpamPrefixListResolverTargetCommandInput
  | CreateIpamResourceDiscoveryCommandInput
  | CreateIpamRoutingPolicyRegistrationCommandInput
  | CreateIpamScopeCommandInput
  | CreateKeyPairCommandInput
  | CreateLaunchTemplateCommandInput
  | CreateLaunchTemplateVersionCommandInput
  | CreateLocalGatewayRouteCommandInput
  | CreateLocalGatewayRouteTableCommandInput
  | CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput
  | CreateLocalGatewayRouteTableVpcAssociationCommandInput
  | CreateLocalGatewayVirtualInterfaceCommandInput
  | CreateLocalGatewayVirtualInterfaceGroupCommandInput
  | CreateMacSystemIntegrityProtectionModificationTaskCommandInput
  | CreateManagedPrefixListCommandInput
  | CreateMetricCategoryCommandInput
  | CreateNatGatewayCommandInput
  | CreateNetworkAclCommandInput
  | CreateNetworkAclEntryCommandInput
  | CreateNetworkInsightsAccessScopeCommandInput
  | CreateNetworkInsightsPathCommandInput
  | CreateNetworkInterfaceCommandInput
  | CreateNetworkInterfacePermissionCommandInput
  | CreateNetworkingFlexCostAllocationPolicyCommandInput
  | CreatePlacementGroupCommandInput
  | CreatePublicIpv4PoolCommandInput
  | CreateReplaceRootVolumeTaskCommandInput
  | CreateReservedInstancesListingCommandInput
  | CreateRestoreImageTaskCommandInput
  | CreateRouteCommandInput
  | CreateRouteServerCommandInput
  | CreateRouteServerEndpointCommandInput
  | CreateRouteServerPeerCommandInput
  | CreateRouteTableCommandInput
  | CreateSecondaryNetworkAclAssociationCommandInput
  | CreateSecondaryNetworkAclCommandInput
  | CreateSecondaryNetworkAclEntriesCommandInput
  | CreateSecondaryNetworkCommandInput
  | CreateSecondarySubnetCommandInput
  | CreateSecurityGroupCommandInput
  | CreateSnapshotCommandInput
  | CreateSnapshotsCommandInput
  | CreateSpotDatafeedSubscriptionCommandInput
  | CreateStoreImageTaskCommandInput
  | CreateSubnetCidrReservationCommandInput
  | CreateSubnetCommandInput
  | CreateTagsCommandInput
  | CreateTrafficMirrorFilterCommandInput
  | CreateTrafficMirrorFilterRuleCommandInput
  | CreateTrafficMirrorSessionCommandInput
  | CreateTrafficMirrorTargetCommandInput
  | CreateTransitGatewayCommandInput
  | CreateTransitGatewayConnectCommandInput
  | CreateTransitGatewayConnectPeerCommandInput
  | CreateTransitGatewayMeteringPolicyCommandInput
  | CreateTransitGatewayMeteringPolicyEntryCommandInput
  | CreateTransitGatewayMulticastDomainCommandInput
  | CreateTransitGatewayNetworkFunctionAttachmentCommandInput
  | CreateTransitGatewayPeeringAttachmentCommandInput
  | CreateTransitGatewayPolicyTableCommandInput
  | CreateTransitGatewayPolicyTableEntryCommandInput
  | CreateTransitGatewayPrefixListReferenceCommandInput
  | CreateTransitGatewayRouteCommandInput
  | CreateTransitGatewayRouteTableAnnouncementCommandInput
  | CreateTransitGatewayRouteTableCommandInput
  | CreateTransitGatewayVpcAttachmentCommandInput
  | CreateVerifiedAccessEndpointCommandInput
  | CreateVerifiedAccessGroupCommandInput
  | CreateVerifiedAccessInstanceCommandInput
  | CreateVerifiedAccessTrustProviderCommandInput
  | CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput
  | CreateVirtualEdgeNetworkGatewayCommandInput
  | CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput
  | CreateVirtualEdgeNetworkGatewayRouteTableCommandInput
  | CreateVirtualEdgeNetworkGatewayRoutesCommandInput
  | CreateVirtualEdgeNetworkRouteServerPeerCommandInput
  | CreateVolumeCommandInput
  | CreateVpcBlockPublicAccessExclusionCommandInput
  | CreateVpcCommandInput
  | CreateVpcEncryptionControlCommandInput
  | CreateVpcEndpointCommandInput
  | CreateVpcEndpointConnectionNotificationCommandInput
  | CreateVpcEndpointServiceConfigurationCommandInput
  | CreateVpcPeeringConnectionCommandInput
  | CreateVpnConcentratorCommandInput
  | CreateVpnConnectionCommandInput
  | CreateVpnConnectionRouteCommandInput
  | CreateVpnGatewayCommandInput
  | DeleteApplicationStatusCheckCommandInput
  | DeleteCapacityManagerDataExportCommandInput
  | DeleteCarrierGatewayCommandInput
  | DeleteClientVpnEndpointAuthorizationPolicyCommandInput
  | DeleteClientVpnEndpointCommandInput
  | DeleteClientVpnRouteCommandInput
  | DeleteCoipCidrCommandInput
  | DeleteCoipPoolCommandInput
  | DeleteCustomerGatewayCommandInput
  | DeleteDhcpOptionsCommandInput
  | DeleteEgressOnlyInternetGatewayCommandInput
  | DeleteFleetsCommandInput
  | DeleteFlowLogsCommandInput
  | DeleteFpgaImageCommandInput
  | DeleteImageUsageReportCommandInput
  | DeleteInstanceConnectEndpointCommandInput
  | DeleteInstanceEventWindowCommandInput
  | DeleteInternetGatewayCommandInput
  | DeleteIpamCommandInput
  | DeleteIpamExternalResourceVerificationTokenCommandInput
  | DeleteIpamInternetRegistryAssociationCommandInput
  | DeleteIpamPolicyCommandInput
  | DeleteIpamPoolCommandInput
  | DeleteIpamPrefixListResolverCommandInput
  | DeleteIpamPrefixListResolverTargetCommandInput
  | DeleteIpamResourceDiscoveryCommandInput
  | DeleteIpamRoutingPolicyRegistrationCommandInput
  | DeleteIpamScopeCommandInput
  | DeleteKeyPairCommandInput
  | DeleteLaunchTemplateCommandInput
  | DeleteLaunchTemplateVersionsCommandInput
  | DeleteLocalGatewayRouteCommandInput
  | DeleteLocalGatewayRouteTableCommandInput
  | DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput
  | DeleteLocalGatewayRouteTableVpcAssociationCommandInput
  | DeleteLocalGatewayVirtualInterfaceCommandInput
  | DeleteLocalGatewayVirtualInterfaceGroupCommandInput
  | DeleteManagedPrefixListCommandInput
  | DeleteMetricCategoryCommandInput
  | DeleteNatGatewayCommandInput
  | DeleteNetworkAclCommandInput
  | DeleteNetworkAclEntryCommandInput
  | DeleteNetworkInsightsAccessScopeAnalysisCommandInput
  | DeleteNetworkInsightsAccessScopeCommandInput
  | DeleteNetworkInsightsAnalysisCommandInput
  | DeleteNetworkInsightsPathCommandInput
  | DeleteNetworkInterfaceCommandInput
  | DeleteNetworkInterfacePermissionCommandInput
  | DeleteNetworkingFlexCostAllocationPoliciesCommandInput
  | DeletePlacementGroupCommandInput
  | DeletePublicIpv4PoolCommandInput
  | DeleteQueuedReservedInstancesCommandInput
  | DeleteRouteCommandInput
  | DeleteRouteServerCommandInput
  | DeleteRouteServerEndpointCommandInput
  | DeleteRouteServerPeerCommandInput
  | DeleteRouteTableCommandInput
  | DeleteSecondaryNetworkAclAssociationCommandInput
  | DeleteSecondaryNetworkAclCommandInput
  | DeleteSecondaryNetworkAclEntriesCommandInput
  | DeleteSecondaryNetworkCommandInput
  | DeleteSecondarySubnetCommandInput
  | DeleteSecurityGroupCommandInput
  | DeleteSnapshotCommandInput
  | DeleteSpotDatafeedSubscriptionCommandInput
  | DeleteSubnetCidrReservationCommandInput
  | DeleteSubnetCommandInput
  | DeleteTagsCommandInput
  | DeleteTrafficMirrorFilterCommandInput
  | DeleteTrafficMirrorFilterRuleCommandInput
  | DeleteTrafficMirrorSessionCommandInput
  | DeleteTrafficMirrorTargetCommandInput
  | DeleteTransitGatewayClientVpnAttachmentCommandInput
  | DeleteTransitGatewayCommandInput
  | DeleteTransitGatewayConnectCommandInput
  | DeleteTransitGatewayConnectPeerCommandInput
  | DeleteTransitGatewayMeteringPolicyCommandInput
  | DeleteTransitGatewayMeteringPolicyEntryCommandInput
  | DeleteTransitGatewayMulticastDomainCommandInput
  | DeleteTransitGatewayNetworkFunctionAttachmentCommandInput
  | DeleteTransitGatewayPeeringAttachmentCommandInput
  | DeleteTransitGatewayPolicyTableCommandInput
  | DeleteTransitGatewayPolicyTableEntryCommandInput
  | DeleteTransitGatewayPrefixListReferenceCommandInput
  | DeleteTransitGatewayRouteCommandInput
  | DeleteTransitGatewayRouteTableAnnouncementCommandInput
  | DeleteTransitGatewayRouteTableCommandInput
  | DeleteTransitGatewayVpcAttachmentCommandInput
  | DeleteVerifiedAccessEndpointCommandInput
  | DeleteVerifiedAccessGroupCommandInput
  | DeleteVerifiedAccessInstanceCommandInput
  | DeleteVerifiedAccessTrustProviderCommandInput
  | DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput
  | DeleteVirtualEdgeNetworkGatewayCommandInput
  | DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput
  | DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput
  | DeleteVirtualEdgeNetworkGatewayRoutesCommandInput
  | DeleteVirtualEdgeNetworkRouteServerPeerCommandInput
  | DeleteVolumeCommandInput
  | DeleteVpcBlockPublicAccessExclusionCommandInput
  | DeleteVpcCommandInput
  | DeleteVpcEncryptionControlCommandInput
  | DeleteVpcEndpointConnectionNotificationsCommandInput
  | DeleteVpcEndpointServiceConfigurationsCommandInput
  | DeleteVpcEndpointsCommandInput
  | DeleteVpcPeeringConnectionCommandInput
  | DeleteVpnConcentratorCommandInput
  | DeleteVpnConnectionCommandInput
  | DeleteVpnConnectionRouteCommandInput
  | DeleteVpnGatewayCommandInput
  | DeprovisionByoipCidrCommandInput
  | DeprovisionIpamByoasnCommandInput
  | DeprovisionIpamPoolCidrCommandInput
  | DeprovisionPublicIpv4PoolCidrCommandInput
  | DeregisterImageCommandInput
  | DeregisterInstanceEventNotificationAttributesCommandInput
  | DeregisterTransitGatewayMulticastGroupMembersCommandInput
  | DeregisterTransitGatewayMulticastGroupSourcesCommandInput
  | DescribeAccountAttributesCommandInput
  | DescribeAccountVpcEncryptionControlCommandInput
  | DescribeAddressTransfersCommandInput
  | DescribeAddressesAttributeCommandInput
  | DescribeAddressesCommandInput
  | DescribeAggregateIdFormatCommandInput
  | DescribeApplicationStatusCheckAssociationsCommandInput
  | DescribeApplicationStatusChecksCommandInput
  | DescribeApplicationStatusCommandInput
  | DescribeAvailabilityZonesCommandInput
  | DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput
  | DescribeBundleTasksCommandInput
  | DescribeByoipCidrsCommandInput
  | DescribeCapacityBlockExtensionHistoryCommandInput
  | DescribeCapacityBlockExtensionOfferingsCommandInput
  | DescribeCapacityBlockOfferingsCommandInput
  | DescribeCapacityBlockStatusCommandInput
  | DescribeCapacityBlocksCommandInput
  | DescribeCapacityManagerDataExportsCommandInput
  | DescribeCapacityReservationBillingRequestsCommandInput
  | DescribeCapacityReservationCancellationQuotesCommandInput
  | DescribeCapacityReservationDateChangeQuotesCommandInput
  | DescribeCapacityReservationFleetsCommandInput
  | DescribeCapacityReservationTopologyCommandInput
  | DescribeCapacityReservationsCommandInput
  | DescribeCarrierGatewaysCommandInput
  | DescribeClassicLinkInstancesCommandInput
  | DescribeClientVpnAuthorizationRulesCommandInput
  | DescribeClientVpnConnectionsCommandInput
  | DescribeClientVpnEndpointsCommandInput
  | DescribeClientVpnRoutesCommandInput
  | DescribeClientVpnTargetNetworksCommandInput
  | DescribeCoipPoolsCommandInput
  | DescribeConversionTasksCommandInput
  | DescribeCustomerGatewaysCommandInput
  | DescribeDeclarativePoliciesReportsCommandInput
  | DescribeDhcpOptionsCommandInput
  | DescribeEgressOnlyInternetGatewaysCommandInput
  | DescribeElasticGpusCommandInput
  | DescribeExportImageTasksCommandInput
  | DescribeExportTasksCommandInput
  | DescribeFastLaunchImagesCommandInput
  | DescribeFastSnapshotRestoresCommandInput
  | DescribeFleetHistoryCommandInput
  | DescribeFleetInstancesCommandInput
  | DescribeFleetsCommandInput
  | DescribeFlowLogsCommandInput
  | DescribeFpgaImageAttributeCommandInput
  | DescribeFpgaImagesCommandInput
  | DescribeHostReservationOfferingsCommandInput
  | DescribeHostReservationsCommandInput
  | DescribeHostsCommandInput
  | DescribeIamInstanceProfileAssociationsCommandInput
  | DescribeIdFormatCommandInput
  | DescribeIdentityIdFormatCommandInput
  | DescribeImageAttributeCommandInput
  | DescribeImageReferencesCommandInput
  | DescribeImageUsageReportEntriesCommandInput
  | DescribeImageUsageReportsCommandInput
  | DescribeImagesCommandInput
  | DescribeImportImageTasksCommandInput
  | DescribeImportSnapshotTasksCommandInput
  | DescribeInstanceAttributeCommandInput
  | DescribeInstanceConnectEndpointsCommandInput
  | DescribeInstanceCreditSpecificationsCommandInput
  | DescribeInstanceEventNotificationAttributesCommandInput
  | DescribeInstanceEventWindowsCommandInput
  | DescribeInstanceImageMetadataCommandInput
  | DescribeInstanceSqlHaHistoryStatesCommandInput
  | DescribeInstanceSqlHaStatesCommandInput
  | DescribeInstanceStatusCommandInput
  | DescribeInstanceTopologyCommandInput
  | DescribeInstanceTypeOfferingsCommandInput
  | DescribeInstanceTypesCommandInput
  | DescribeInstancesCommandInput
  | DescribeInternetGatewaysCommandInput
  | DescribeIpamByoasnCommandInput
  | DescribeIpamExternalResourceVerificationTokensCommandInput
  | DescribeIpamInternetRegistryAssociationsCommandInput
  | DescribeIpamPoliciesCommandInput
  | DescribeIpamPoolAllocationsCommandInput
  | DescribeIpamPoolsCommandInput
  | DescribeIpamPrefixListResolverTargetsCommandInput
  | DescribeIpamPrefixListResolversCommandInput
  | DescribeIpamResourceDiscoveriesCommandInput
  | DescribeIpamResourceDiscoveryAssociationsCommandInput
  | DescribeIpamScopesCommandInput
  | DescribeIpamsCommandInput
  | DescribeIpv6PoolsCommandInput
  | DescribeKeyPairsCommandInput
  | DescribeLaunchTemplateVersionsCommandInput
  | DescribeLaunchTemplatesCommandInput
  | DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput
  | DescribeLocalGatewayRouteTableVpcAssociationsCommandInput
  | DescribeLocalGatewayRouteTablesCommandInput
  | DescribeLocalGatewayVirtualInterfaceGroupsCommandInput
  | DescribeLocalGatewayVirtualInterfacesCommandInput
  | DescribeLocalGatewaysCommandInput
  | DescribeLockedSnapshotsCommandInput
  | DescribeMacHostsCommandInput
  | DescribeMacModificationTasksCommandInput
  | DescribeManagedPrefixListsCommandInput
  | DescribeMetricCategoriesCommandInput
  | DescribeMovingAddressesCommandInput
  | DescribeNatGatewaysCommandInput
  | DescribeNetworkAclsCommandInput
  | DescribeNetworkInsightsAccessScopeAnalysesCommandInput
  | DescribeNetworkInsightsAccessScopesCommandInput
  | DescribeNetworkInsightsAnalysesCommandInput
  | DescribeNetworkInsightsPathsCommandInput
  | DescribeNetworkInterfaceAttributeCommandInput
  | DescribeNetworkInterfacePermissionsCommandInput
  | DescribeNetworkInterfacesCommandInput
  | DescribeNetworkingFlexCostAllocationPoliciesCommandInput
  | DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput
  | DescribeOutpostLagsCommandInput
  | DescribePlacementGroupsCommandInput
  | DescribePrefixListsCommandInput
  | DescribePrincipalIdFormatCommandInput
  | DescribePublicIpv4PoolsCommandInput
  | DescribeRegionsCommandInput
  | DescribeReplaceRootVolumeTasksCommandInput
  | DescribeReservedInstancesCommandInput
  | DescribeReservedInstancesListingsCommandInput
  | DescribeReservedInstancesModificationsCommandInput
  | DescribeReservedInstancesOfferingsCommandInput
  | DescribeRouteServerEndpointsCommandInput
  | DescribeRouteServerPeersCommandInput
  | DescribeRouteServersCommandInput
  | DescribeRouteTablesCommandInput
  | DescribeScheduledInstanceAvailabilityCommandInput
  | DescribeScheduledInstancesCommandInput
  | DescribeSecondaryInterfacesCommandInput
  | DescribeSecondaryNetworkAclAssociationsCommandInput
  | DescribeSecondaryNetworkAclEntriesCommandInput
  | DescribeSecondaryNetworkAclsCommandInput
  | DescribeSecondaryNetworksCommandInput
  | DescribeSecondarySubnetsCommandInput
  | DescribeSecurityGroupReferencesCommandInput
  | DescribeSecurityGroupRulesCommandInput
  | DescribeSecurityGroupVpcAssociationsCommandInput
  | DescribeSecurityGroupsCommandInput
  | DescribeServiceLinkVirtualInterfacesCommandInput
  | DescribeSnapshotAttributeCommandInput
  | DescribeSnapshotTierStatusCommandInput
  | DescribeSnapshotsCommandInput
  | DescribeSpotDatafeedSubscriptionCommandInput
  | DescribeSpotFleetInstancesCommandInput
  | DescribeSpotFleetRequestHistoryCommandInput
  | DescribeSpotFleetRequestsCommandInput
  | DescribeSpotInstanceRequestsCommandInput
  | DescribeSpotPriceHistoryCommandInput
  | DescribeStaleSecurityGroupsCommandInput
  | DescribeStoreImageTasksCommandInput
  | DescribeSubnetsCommandInput
  | DescribeTagsCommandInput
  | DescribeTrafficMirrorFilterRulesCommandInput
  | DescribeTrafficMirrorFiltersCommandInput
  | DescribeTrafficMirrorSessionsCommandInput
  | DescribeTrafficMirrorTargetsCommandInput
  | DescribeTransitGatewayAttachmentsCommandInput
  | DescribeTransitGatewayConnectPeersCommandInput
  | DescribeTransitGatewayConnectsCommandInput
  | DescribeTransitGatewayMeteringPoliciesCommandInput
  | DescribeTransitGatewayMulticastDomainsCommandInput
  | DescribeTransitGatewayNetworkFunctionAttachmentsCommandInput
  | DescribeTransitGatewayPeeringAttachmentsCommandInput
  | DescribeTransitGatewayPolicyTablesCommandInput
  | DescribeTransitGatewayRouteTableAnnouncementsCommandInput
  | DescribeTransitGatewayRouteTablesCommandInput
  | DescribeTransitGatewayVpcAttachmentsCommandInput
  | DescribeTransitGatewaysCommandInput
  | DescribeTrunkInterfaceAssociationsCommandInput
  | DescribeVerifiedAccessEndpointsCommandInput
  | DescribeVerifiedAccessGroupsCommandInput
  | DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput
  | DescribeVerifiedAccessInstancesCommandInput
  | DescribeVerifiedAccessTrustProvidersCommandInput
  | DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput
  | DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput
  | DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput
  | DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput
  | DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput
  | DescribeVirtualEdgeNetworkGatewayRoutesCommandInput
  | DescribeVirtualEdgeNetworkGatewaysCommandInput
  | DescribeVirtualEdgeNetworkRouteServerPeersCommandInput
  | DescribeVolumeAttributeCommandInput
  | DescribeVolumeStatusCommandInput
  | DescribeVolumesCommandInput
  | DescribeVolumesModificationsCommandInput
  | DescribeVpcAttributeCommandInput
  | DescribeVpcBlockPublicAccessExclusionsCommandInput
  | DescribeVpcBlockPublicAccessOptionsCommandInput
  | DescribeVpcClassicLinkCommandInput
  | DescribeVpcClassicLinkDnsSupportCommandInput
  | DescribeVpcEncryptionControlsCommandInput
  | DescribeVpcEndpointAssociationsCommandInput
  | DescribeVpcEndpointConnectionNotificationsCommandInput
  | DescribeVpcEndpointConnectionsCommandInput
  | DescribeVpcEndpointServiceConfigurationsCommandInput
  | DescribeVpcEndpointServicePermissionsCommandInput
  | DescribeVpcEndpointServicesCommandInput
  | DescribeVpcEndpointsCommandInput
  | DescribeVpcPeeringConnectionsCommandInput
  | DescribeVpcsCommandInput
  | DescribeVpnConcentratorsCommandInput
  | DescribeVpnConnectionsCommandInput
  | DescribeVpnGatewaysCommandInput
  | DetachClassicLinkVpcCommandInput
  | DetachImageWatermarkCommandInput
  | DetachInternetGatewayCommandInput
  | DetachNetworkInterfaceCommandInput
  | DetachVerifiedAccessTrustProviderCommandInput
  | DetachVolumeCommandInput
  | DetachVpnGatewayCommandInput
  | DisableAddressTransferCommandInput
  | DisableAllowedImagesSettingsCommandInput
  | DisableApplicationStatusCheckSuppressionCommandInput
  | DisableAwsNetworkPerformanceMetricSubscriptionCommandInput
  | DisableAwsOrganizationsFeatureCommandInput
  | DisableAwsOrganizationsManagementCommandInput
  | DisableCapacityManagerCommandInput
  | DisableEbsEncryptionByDefaultCommandInput
  | DisableFastLaunchCommandInput
  | DisableFastSnapshotRestoresCommandInput
  | DisableImageBlockPublicAccessCommandInput
  | DisableImageCommandInput
  | DisableImageDeprecationCommandInput
  | DisableImageDeregistrationProtectionCommandInput
  | DisableInstanceSqlHaStandbyDetectionsCommandInput
  | DisableIpamOrganizationAdminAccountCommandInput
  | DisableIpamPolicyCommandInput
  | DisableRouteServerPropagationCommandInput
  | DisableSerialConsoleAccessCommandInput
  | DisableSnapshotBlockPublicAccessCommandInput
  | DisableTransitGatewayRouteTablePropagationCommandInput
  | DisableVgwRoutePropagationCommandInput
  | DisableVpcClassicLinkCommandInput
  | DisableVpcClassicLinkDnsSupportCommandInput
  | DisassociateAddressCommandInput
  | DisassociateApplicationStatusCheckCommandInput
  | DisassociateCapacityReservationBillingOwnerCommandInput
  | DisassociateClientVpnTargetNetworkCommandInput
  | DisassociateEnclaveCertificateIamRoleCommandInput
  | DisassociateIamInstanceProfileCommandInput
  | DisassociateInstanceEventWindowCommandInput
  | DisassociateIpamByoasnCommandInput
  | DisassociateIpamResourceDiscoveryCommandInput
  | DisassociateKmsKeyIdCommandInput
  | DisassociateNatGatewayAddressCommandInput
  | DisassociateNetworkingFlexCostAllocationPolicyCommandInput
  | DisassociateRouteServerCommandInput
  | DisassociateRouteTableCommandInput
  | DisassociateSecurityGroupVpcCommandInput
  | DisassociateSubnetCidrBlockCommandInput
  | DisassociateTransitGatewayMulticastDomainCommandInput
  | DisassociateTransitGatewayPolicyTableCommandInput
  | DisassociateTransitGatewayRouteTableCommandInput
  | DisassociateTrunkInterfaceCommandInput
  | DisassociateVpcCidrBlockCommandInput
  | EnableAddressTransferCommandInput
  | EnableAllowedImagesSettingsCommandInput
  | EnableApplicationStatusCheckSuppressionCommandInput
  | EnableAwsNetworkPerformanceMetricSubscriptionCommandInput
  | EnableAwsOrganizationsFeatureCommandInput
  | EnableAwsOrganizationsManagementCommandInput
  | EnableCapacityManagerCommandInput
  | EnableEbsEncryptionByDefaultCommandInput
  | EnableFastLaunchCommandInput
  | EnableFastSnapshotRestoresCommandInput
  | EnableImageBlockPublicAccessCommandInput
  | EnableImageCommandInput
  | EnableImageDeprecationCommandInput
  | EnableImageDeregistrationProtectionCommandInput
  | EnableInstanceSqlHaStandbyDetectionsCommandInput
  | EnableIpamInternetRegistryAssociationCommandInput
  | EnableIpamOrganizationAdminAccountCommandInput
  | EnableIpamPolicyCommandInput
  | EnableReachabilityAnalyzerOrganizationSharingCommandInput
  | EnableRouteServerPropagationCommandInput
  | EnableSerialConsoleAccessCommandInput
  | EnableSnapshotBlockPublicAccessCommandInput
  | EnableTransitGatewayRouteTablePropagationCommandInput
  | EnableVgwRoutePropagationCommandInput
  | EnableVolumeIOCommandInput
  | EnableVpcClassicLinkCommandInput
  | EnableVpcClassicLinkDnsSupportCommandInput
  | ExportClientVpnClientCertificateRevocationListCommandInput
  | ExportClientVpnClientConfigurationCommandInput
  | ExportImageCommandInput
  | ExportTransitGatewayRoutesCommandInput
  | ExportVerifiedAccessInstanceClientConfigurationCommandInput
  | FailoverVolumesCommandInput
  | GetActiveVpnTunnelStatusCommandInput
  | GetAllowedImagesSettingsCommandInput
  | GetAssociatedEnclaveCertificateIamRolesCommandInput
  | GetAssociatedIpv6PoolCidrsCommandInput
  | GetAwsNetworkPerformanceDataCommandInput
  | GetAwsOrganizationsFeatureStateCommandInput
  | GetCapacityManagerAttributesCommandInput
  | GetCapacityManagerMetricDataCommandInput
  | GetCapacityManagerMetricDimensionsCommandInput
  | GetCapacityManagerMonitoredTagKeysCommandInput
  | GetCapacityManagerSupportabilityScoresCommandInput
  | GetCapacityReservationUsageCommandInput
  | GetClientVpnEndpointAuthorizationPolicyCommandInput
  | GetCoipPoolUsageCommandInput
  | GetConsoleOutputCommandInput
  | GetConsoleScreenshotCommandInput
  | GetDeclarativePoliciesReportSummaryCommandInput
  | GetDefaultCreditSpecificationCommandInput
  | GetEbsDefaultKmsKeyIdCommandInput
  | GetEbsEncryptionByDefaultCommandInput
  | GetEnabledIpamPolicyCommandInput
  | GetFlowLogsIntegrationTemplateCommandInput
  | GetGroupsForCapacityReservationCommandInput
  | GetHostReservationPurchasePreviewCommandInput
  | GetImageAncestryCommandInput
  | GetImageBlockPublicAccessStateCommandInput
  | GetImageFindingsCommandInput
  | GetInstanceMetadataDefaultsCommandInput
  | GetInstanceTpmEkPubCommandInput
  | GetInstanceTypesFromInstanceRequirementsCommandInput
  | GetInstanceUefiDataCommandInput
  | GetIpamAddressHistoryCommandInput
  | GetIpamDiscoveredAccountsCommandInput
  | GetIpamDiscoveredPublicAddressesCommandInput
  | GetIpamDiscoveredResourceCidrsCommandInput
  | GetIpamDiscoveredRoutesCommandInput
  | GetIpamInternetRegistryAssociationAsnsCommandInput
  | GetIpamInternetRegistryAssociationCidrsCommandInput
  | GetIpamPolicyAllocationRulesCommandInput
  | GetIpamPolicyOrganizationTargetsCommandInput
  | GetIpamPoolAllocationsCommandInput
  | GetIpamPoolCidrsCommandInput
  | GetIpamPrefixListResolverRulesCommandInput
  | GetIpamPrefixListResolverVersionEntriesCommandInput
  | GetIpamPrefixListResolverVersionsCommandInput
  | GetIpamResourceCidrsCommandInput
  | GetIpamRouteOriginAuthorizationsCommandInput
  | GetIpamRouteProtectionFindingsCommandInput
  | GetIpamRoutingPolicyRegistrationDeltasCommandInput
  | GetIpamRoutingPolicyRegistrationsCommandInput
  | GetLaunchTemplateDataCommandInput
  | GetManagedPrefixListAssociationsCommandInput
  | GetManagedPrefixListEntriesCommandInput
  | GetManagedResourceVisibilityCommandInput
  | GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput
  | GetNetworkInsightsAccessScopeContentCommandInput
  | GetNetworkingFlexCostAllocationPolicyVersionsCommandInput
  | GetPasswordDataCommandInput
  | GetReservedInstancesExchangeQuoteCommandInput
  | GetRouteServerAssociationsCommandInput
  | GetRouteServerPropagationsCommandInput
  | GetRouteServerRoutingDatabaseCommandInput
  | GetSecurityGroupsForVpcCommandInput
  | GetSerialConsoleAccessStatusCommandInput
  | GetSnapshotBlockPublicAccessStateCommandInput
  | GetSpotPlacementScoresCommandInput
  | GetSubnetCidrReservationsCommandInput
  | GetTransitGatewayAttachmentNatConfigurationCommandInput
  | GetTransitGatewayAttachmentPropagationsCommandInput
  | GetTransitGatewayMeteringPolicyEntriesCommandInput
  | GetTransitGatewayMulticastDomainAssociationsCommandInput
  | GetTransitGatewayPolicyTableAssociationsCommandInput
  | GetTransitGatewayPolicyTableEntriesCommandInput
  | GetTransitGatewayPrefixListReferencesCommandInput
  | GetTransitGatewayRouteTableAssociationsCommandInput
  | GetTransitGatewayRouteTablePropagationsCommandInput
  | GetVerifiedAccessEndpointPolicyCommandInput
  | GetVerifiedAccessEndpointTargetsCommandInput
  | GetVerifiedAccessGroupPolicyCommandInput
  | GetVpcResourcesBlockingEncryptionEnforcementCommandInput
  | GetVpnConnectionDeviceSampleConfigurationCommandInput
  | GetVpnConnectionDeviceTypesCommandInput
  | GetVpnTunnelReplacementStatusCommandInput
  | ImportClientVpnClientCertificateRevocationListCommandInput
  | ImportImageCommandInput
  | ImportInstanceCommandInput
  | ImportKeyPairCommandInput
  | ImportSnapshotCommandInput
  | ImportVolumeCommandInput
  | ListImagesInRecycleBinCommandInput
  | ListSnapshotsInRecycleBinCommandInput
  | ListVolumesInRecycleBinCommandInput
  | LockSnapshotCommandInput
  | ModifyAccountVpcEncryptionControlCommandInput
  | ModifyAddressAttributeCommandInput
  | ModifyApplicationStatusCheckCommandInput
  | ModifyAvailabilityZoneGroupCommandInput
  | ModifyCapacityReservationCommandInput
  | ModifyCapacityReservationFleetCommandInput
  | ModifyClientVpnEndpointAuthorizationPolicyCommandInput
  | ModifyClientVpnEndpointCommandInput
  | ModifyDefaultCreditSpecificationCommandInput
  | ModifyEbsDefaultKmsKeyIdCommandInput
  | ModifyFleetCommandInput
  | ModifyFpgaImageAttributeCommandInput
  | ModifyHostsCommandInput
  | ModifyIdFormatCommandInput
  | ModifyIdentityIdFormatCommandInput
  | ModifyImageAttributeCommandInput
  | ModifyInstanceAttributeCommandInput
  | ModifyInstanceCapacityReservationAttributesCommandInput
  | ModifyInstanceConnectEndpointCommandInput
  | ModifyInstanceCpuOptionsCommandInput
  | ModifyInstanceCreditSpecificationCommandInput
  | ModifyInstanceEventStartTimeCommandInput
  | ModifyInstanceEventWindowCommandInput
  | ModifyInstanceMaintenanceOptionsCommandInput
  | ModifyInstanceMetadataDefaultsCommandInput
  | ModifyInstanceMetadataOptionsCommandInput
  | ModifyInstanceNetworkPerformanceOptionsCommandInput
  | ModifyInstancePlacementCommandInput
  | ModifyIpamCommandInput
  | ModifyIpamPolicyAllocationRulesCommandInput
  | ModifyIpamPoolAllocationCommandInput
  | ModifyIpamPoolCommandInput
  | ModifyIpamPrefixListResolverCommandInput
  | ModifyIpamPrefixListResolverTargetCommandInput
  | ModifyIpamResourceCidrCommandInput
  | ModifyIpamResourceDiscoveryCommandInput
  | ModifyIpamRoutingPolicyRegistrationCommandInput
  | ModifyIpamScopeCommandInput
  | ModifyLaunchTemplateCommandInput
  | ModifyLocalGatewayRouteCommandInput
  | ModifyManagedPrefixListCommandInput
  | ModifyManagedResourceVisibilityCommandInput
  | ModifyMetricCategoryCommandInput
  | ModifyNetworkInterfaceAttributeCommandInput
  | ModifyNetworkingFlexCostAllocationPolicyCommandInput
  | ModifyPrivateDnsNameOptionsCommandInput
  | ModifyPublicIpDnsNameOptionsCommandInput
  | ModifyReservedInstancesCommandInput
  | ModifyRouteServerCommandInput
  | ModifySecurityGroupRulesCommandInput
  | ModifySnapshotAttributeCommandInput
  | ModifySnapshotTierCommandInput
  | ModifySpotFleetRequestCommandInput
  | ModifySubnetAttributeCommandInput
  | ModifyTrafficMirrorFilterNetworkServicesCommandInput
  | ModifyTrafficMirrorFilterRuleCommandInput
  | ModifyTrafficMirrorSessionCommandInput
  | ModifyTransitGatewayAttachmentNatConfigurationCommandInput
  | ModifyTransitGatewayCommandInput
  | ModifyTransitGatewayMeteringPolicyCommandInput
  | ModifyTransitGatewayNetworkFunctionAttachmentCommandInput
  | ModifyTransitGatewayPeeringAttachmentCommandInput
  | ModifyTransitGatewayPolicyTableEntryCommandInput
  | ModifyTransitGatewayPrefixListReferenceCommandInput
  | ModifyTransitGatewayVpcAttachmentCommandInput
  | ModifyVerifiedAccessEndpointCommandInput
  | ModifyVerifiedAccessEndpointPolicyCommandInput
  | ModifyVerifiedAccessGroupCommandInput
  | ModifyVerifiedAccessGroupPolicyCommandInput
  | ModifyVerifiedAccessInstanceCommandInput
  | ModifyVerifiedAccessInstanceLoggingConfigurationCommandInput
  | ModifyVerifiedAccessTrustProviderCommandInput
  | ModifyVolumeAttributeCommandInput
  | ModifyVolumeCommandInput
  | ModifyVpcAttributeCommandInput
  | ModifyVpcBlockPublicAccessExclusionCommandInput
  | ModifyVpcBlockPublicAccessOptionsCommandInput
  | ModifyVpcEncryptionControlCommandInput
  | ModifyVpcEndpointCommandInput
  | ModifyVpcEndpointConnectionNotificationCommandInput
  | ModifyVpcEndpointPayerResponsibilityCommandInput
  | ModifyVpcEndpointServiceConfigurationCommandInput
  | ModifyVpcEndpointServicePayerResponsibilityCommandInput
  | ModifyVpcEndpointServicePermissionsCommandInput
  | ModifyVpcPeeringConnectionOptionsCommandInput
  | ModifyVpcTenancyCommandInput
  | ModifyVpnConnectionCommandInput
  | ModifyVpnConnectionOptionsCommandInput
  | ModifyVpnTunnelCertificateCommandInput
  | ModifyVpnTunnelOptionsCommandInput
  | MonitorInstancesCommandInput
  | MoveAddressToVpcCommandInput
  | MoveByoipCidrToIpamCommandInput
  | MoveCapacityReservationInstancesCommandInput
  | ProvisionByoipCidrCommandInput
  | ProvisionIpamByoasnCommandInput
  | ProvisionIpamPoolCidrCommandInput
  | ProvisionPublicIpv4PoolCidrCommandInput
  | PurchaseCapacityBlockCommandInput
  | PurchaseCapacityBlockExtensionCommandInput
  | PurchaseHostReservationCommandInput
  | PurchaseReservedInstancesOfferingCommandInput
  | PurchaseScheduledInstancesCommandInput
  | RebootInstancesCommandInput
  | RegisterImageCommandInput
  | RegisterInstanceEventNotificationAttributesCommandInput
  | RegisterTransitGatewayMulticastGroupMembersCommandInput
  | RegisterTransitGatewayMulticastGroupSourcesCommandInput
  | RejectCapacityReservationBillingOwnershipCommandInput
  | RejectTransitGatewayClientVpnAttachmentCommandInput
  | RejectTransitGatewayMulticastDomainAssociationsCommandInput
  | RejectTransitGatewayPeeringAttachmentCommandInput
  | RejectTransitGatewaySseConnectAttachmentCommandInput
  | RejectTransitGatewayVpcAttachmentCommandInput
  | RejectVpcEndpointConnectionsCommandInput
  | RejectVpcPeeringConnectionCommandInput
  | ReleaseAddressCommandInput
  | ReleaseHostsCommandInput
  | ReleaseIpamPoolAllocationCommandInput
  | ReplaceIamInstanceProfileAssociationCommandInput
  | ReplaceImageCriteriaInAllowedImagesSettingsCommandInput
  | ReplaceImageInstanceTypeSpecificationCommandInput
  | ReplaceNetworkAclAssociationCommandInput
  | ReplaceNetworkAclEntryCommandInput
  | ReplaceRouteCommandInput
  | ReplaceRouteTableAssociationCommandInput
  | ReplaceTransitGatewayRouteCommandInput
  | ReplaceVpnTunnelCommandInput
  | ReportInstanceStatusCommandInput
  | RequestSpotFleetCommandInput
  | RequestSpotInstancesCommandInput
  | ResetAddressAttributeCommandInput
  | ResetEbsDefaultKmsKeyIdCommandInput
  | ResetFpgaImageAttributeCommandInput
  | ResetImageAttributeCommandInput
  | ResetInstanceAttributeCommandInput
  | ResetNetworkInterfaceAttributeCommandInput
  | ResetSnapshotAttributeCommandInput
  | RestoreAddressToClassicCommandInput
  | RestoreImageFromRecycleBinCommandInput
  | RestoreManagedPrefixListVersionCommandInput
  | RestoreSnapshotFromRecycleBinCommandInput
  | RestoreSnapshotTierCommandInput
  | RestoreVolumeFromRecycleBinCommandInput
  | RevokeClientVpnIngressCommandInput
  | RevokeSecurityGroupEgressCommandInput
  | RevokeSecurityGroupIngressCommandInput
  | RunInstancesCommandInput
  | RunScheduledInstancesCommandInput
  | SearchLocalGatewayRoutesCommandInput
  | SearchTransitGatewayMulticastGroupsCommandInput
  | SearchTransitGatewayRoutesCommandInput
  | SendDiagnosticInterruptCommandInput
  | StartDeclarativePoliciesReportCommandInput
  | StartInstancesCommandInput
  | StartNetworkInsightsAccessScopeAnalysisCommandInput
  | StartNetworkInsightsAnalysisCommandInput
  | StartVpcEndpointServicePrivateDnsVerificationCommandInput
  | StopInstancesCommandInput
  | TerminateClientVpnConnectionsCommandInput
  | TerminateInstancesCommandInput
  | UnassignIpv6AddressesCommandInput
  | UnassignPrivateIpAddressesCommandInput
  | UnassignPrivateNatGatewayAddressCommandInput
  | UnlockSnapshotCommandInput
  | UnmonitorInstancesCommandInput
  | UpdateCapacityManagerMonitoredTagKeysCommandInput
  | UpdateCapacityManagerOrganizationsAccessCommandInput
  | UpdateInterruptibleCapacityReservationAllocationCommandInput
  | UpdateSecurityGroupRuleDescriptionsEgressCommandInput
  | UpdateSecurityGroupRuleDescriptionsIngressCommandInput
  | ValidateSecurityGroupQuotasForInterfaceCommandInput
  | WithdrawByoipCidrCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptAddressTransferCommandOutput
  | AcceptCapacityReservationBillingOwnershipCommandOutput
  | AcceptReservedInstancesExchangeQuoteCommandOutput
  | AcceptTransitGatewayClientVpnAttachmentCommandOutput
  | AcceptTransitGatewayMulticastDomainAssociationsCommandOutput
  | AcceptTransitGatewayPeeringAttachmentCommandOutput
  | AcceptTransitGatewaySseConnectAttachmentCommandOutput
  | AcceptTransitGatewayVpcAttachmentCommandOutput
  | AcceptVpcEndpointConnectionsCommandOutput
  | AcceptVpcPeeringConnectionCommandOutput
  | AdvertiseByoipCidrCommandOutput
  | AllocateAddressCommandOutput
  | AllocateHostsCommandOutput
  | AllocateIpamPoolCidrCommandOutput
  | ApplySecurityGroupsToClientVpnTargetNetworkCommandOutput
  | AssignIpv6AddressesCommandOutput
  | AssignPrivateIpAddressesCommandOutput
  | AssignPrivateNatGatewayAddressCommandOutput
  | AssociateAddressCommandOutput
  | AssociateApplicationStatusCheckCommandOutput
  | AssociateCapacityReservationBillingOwnerCommandOutput
  | AssociateClientVpnTargetNetworkCommandOutput
  | AssociateDhcpOptionsCommandOutput
  | AssociateEnclaveCertificateIamRoleCommandOutput
  | AssociateIamInstanceProfileCommandOutput
  | AssociateInstanceEventWindowCommandOutput
  | AssociateIpamByoasnCommandOutput
  | AssociateIpamResourceDiscoveryCommandOutput
  | AssociateKmsKeyIdCommandOutput
  | AssociateNatGatewayAddressCommandOutput
  | AssociateNetworkingFlexCostAllocationPolicyCommandOutput
  | AssociateRouteServerCommandOutput
  | AssociateRouteTableCommandOutput
  | AssociateSecurityGroupVpcCommandOutput
  | AssociateSubnetCidrBlockCommandOutput
  | AssociateTransitGatewayMulticastDomainCommandOutput
  | AssociateTransitGatewayPolicyTableCommandOutput
  | AssociateTransitGatewayRouteTableCommandOutput
  | AssociateTrunkInterfaceCommandOutput
  | AssociateVpcCidrBlockCommandOutput
  | AttachClassicLinkVpcCommandOutput
  | AttachImageWatermarkCommandOutput
  | AttachInternetGatewayCommandOutput
  | AttachNetworkInterfaceCommandOutput
  | AttachVerifiedAccessTrustProviderCommandOutput
  | AttachVolumeCommandOutput
  | AttachVpnGatewayCommandOutput
  | AuthorizeClientVpnIngressCommandOutput
  | AuthorizeSecurityGroupEgressCommandOutput
  | AuthorizeSecurityGroupIngressCommandOutput
  | BatchModifyIpamRoutingPolicyRegistrationsCommandOutput
  | BundleInstanceCommandOutput
  | CancelBundleTaskCommandOutput
  | CancelCapacityReservationCommandOutput
  | CancelCapacityReservationFleetsCommandOutput
  | CancelConversionTaskCommandOutput
  | CancelDeclarativePoliciesReportCommandOutput
  | CancelExportTaskCommandOutput
  | CancelImageLaunchPermissionCommandOutput
  | CancelImportTaskCommandOutput
  | CancelReservedInstancesListingCommandOutput
  | CancelSpotFleetRequestsCommandOutput
  | CancelSpotInstanceRequestsCommandOutput
  | ConfirmProductInstanceCommandOutput
  | CopyFpgaImageCommandOutput
  | CopyImageCommandOutput
  | CopySnapshotCommandOutput
  | CopyVolumesCommandOutput
  | CreateApplicationStatusCheckCommandOutput
  | CreateCapacityManagerDataExportCommandOutput
  | CreateCapacityReservationBySplittingCommandOutput
  | CreateCapacityReservationCancellationQuoteCommandOutput
  | CreateCapacityReservationCommandOutput
  | CreateCapacityReservationDateChangeQuoteCommandOutput
  | CreateCapacityReservationFleetCommandOutput
  | CreateCarrierGatewayCommandOutput
  | CreateClientVpnEndpointCommandOutput
  | CreateClientVpnRouteCommandOutput
  | CreateCoipCidrCommandOutput
  | CreateCoipPoolCommandOutput
  | CreateCustomerGatewayCommandOutput
  | CreateDefaultSubnetCommandOutput
  | CreateDefaultVpcCommandOutput
  | CreateDelegateMacVolumeOwnershipTaskCommandOutput
  | CreateDhcpOptionsCommandOutput
  | CreateEgressOnlyInternetGatewayCommandOutput
  | CreateFleetCommandOutput
  | CreateFlowLogsCommandOutput
  | CreateFpgaImageCommandOutput
  | CreateImageCommandOutput
  | CreateImageUsageReportCommandOutput
  | CreateInstanceConnectEndpointCommandOutput
  | CreateInstanceEventWindowCommandOutput
  | CreateInstanceExportTaskCommandOutput
  | CreateInternetGatewayCommandOutput
  | CreateInterruptibleCapacityReservationAllocationCommandOutput
  | CreateIpamCommandOutput
  | CreateIpamExternalResourceVerificationTokenCommandOutput
  | CreateIpamInternetRegistryAssociationCommandOutput
  | CreateIpamPolicyCommandOutput
  | CreateIpamPoolCommandOutput
  | CreateIpamPrefixListResolverCommandOutput
  | CreateIpamPrefixListResolverTargetCommandOutput
  | CreateIpamResourceDiscoveryCommandOutput
  | CreateIpamRoutingPolicyRegistrationCommandOutput
  | CreateIpamScopeCommandOutput
  | CreateKeyPairCommandOutput
  | CreateLaunchTemplateCommandOutput
  | CreateLaunchTemplateVersionCommandOutput
  | CreateLocalGatewayRouteCommandOutput
  | CreateLocalGatewayRouteTableCommandOutput
  | CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput
  | CreateLocalGatewayRouteTableVpcAssociationCommandOutput
  | CreateLocalGatewayVirtualInterfaceCommandOutput
  | CreateLocalGatewayVirtualInterfaceGroupCommandOutput
  | CreateMacSystemIntegrityProtectionModificationTaskCommandOutput
  | CreateManagedPrefixListCommandOutput
  | CreateMetricCategoryCommandOutput
  | CreateNatGatewayCommandOutput
  | CreateNetworkAclCommandOutput
  | CreateNetworkAclEntryCommandOutput
  | CreateNetworkInsightsAccessScopeCommandOutput
  | CreateNetworkInsightsPathCommandOutput
  | CreateNetworkInterfaceCommandOutput
  | CreateNetworkInterfacePermissionCommandOutput
  | CreateNetworkingFlexCostAllocationPolicyCommandOutput
  | CreatePlacementGroupCommandOutput
  | CreatePublicIpv4PoolCommandOutput
  | CreateReplaceRootVolumeTaskCommandOutput
  | CreateReservedInstancesListingCommandOutput
  | CreateRestoreImageTaskCommandOutput
  | CreateRouteCommandOutput
  | CreateRouteServerCommandOutput
  | CreateRouteServerEndpointCommandOutput
  | CreateRouteServerPeerCommandOutput
  | CreateRouteTableCommandOutput
  | CreateSecondaryNetworkAclAssociationCommandOutput
  | CreateSecondaryNetworkAclCommandOutput
  | CreateSecondaryNetworkAclEntriesCommandOutput
  | CreateSecondaryNetworkCommandOutput
  | CreateSecondarySubnetCommandOutput
  | CreateSecurityGroupCommandOutput
  | CreateSnapshotCommandOutput
  | CreateSnapshotsCommandOutput
  | CreateSpotDatafeedSubscriptionCommandOutput
  | CreateStoreImageTaskCommandOutput
  | CreateSubnetCidrReservationCommandOutput
  | CreateSubnetCommandOutput
  | CreateTagsCommandOutput
  | CreateTrafficMirrorFilterCommandOutput
  | CreateTrafficMirrorFilterRuleCommandOutput
  | CreateTrafficMirrorSessionCommandOutput
  | CreateTrafficMirrorTargetCommandOutput
  | CreateTransitGatewayCommandOutput
  | CreateTransitGatewayConnectCommandOutput
  | CreateTransitGatewayConnectPeerCommandOutput
  | CreateTransitGatewayMeteringPolicyCommandOutput
  | CreateTransitGatewayMeteringPolicyEntryCommandOutput
  | CreateTransitGatewayMulticastDomainCommandOutput
  | CreateTransitGatewayNetworkFunctionAttachmentCommandOutput
  | CreateTransitGatewayPeeringAttachmentCommandOutput
  | CreateTransitGatewayPolicyTableCommandOutput
  | CreateTransitGatewayPolicyTableEntryCommandOutput
  | CreateTransitGatewayPrefixListReferenceCommandOutput
  | CreateTransitGatewayRouteCommandOutput
  | CreateTransitGatewayRouteTableAnnouncementCommandOutput
  | CreateTransitGatewayRouteTableCommandOutput
  | CreateTransitGatewayVpcAttachmentCommandOutput
  | CreateVerifiedAccessEndpointCommandOutput
  | CreateVerifiedAccessGroupCommandOutput
  | CreateVerifiedAccessInstanceCommandOutput
  | CreateVerifiedAccessTrustProviderCommandOutput
  | CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput
  | CreateVirtualEdgeNetworkGatewayCommandOutput
  | CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput
  | CreateVirtualEdgeNetworkGatewayRouteTableCommandOutput
  | CreateVirtualEdgeNetworkGatewayRoutesCommandOutput
  | CreateVirtualEdgeNetworkRouteServerPeerCommandOutput
  | CreateVolumeCommandOutput
  | CreateVpcBlockPublicAccessExclusionCommandOutput
  | CreateVpcCommandOutput
  | CreateVpcEncryptionControlCommandOutput
  | CreateVpcEndpointCommandOutput
  | CreateVpcEndpointConnectionNotificationCommandOutput
  | CreateVpcEndpointServiceConfigurationCommandOutput
  | CreateVpcPeeringConnectionCommandOutput
  | CreateVpnConcentratorCommandOutput
  | CreateVpnConnectionCommandOutput
  | CreateVpnConnectionRouteCommandOutput
  | CreateVpnGatewayCommandOutput
  | DeleteApplicationStatusCheckCommandOutput
  | DeleteCapacityManagerDataExportCommandOutput
  | DeleteCarrierGatewayCommandOutput
  | DeleteClientVpnEndpointAuthorizationPolicyCommandOutput
  | DeleteClientVpnEndpointCommandOutput
  | DeleteClientVpnRouteCommandOutput
  | DeleteCoipCidrCommandOutput
  | DeleteCoipPoolCommandOutput
  | DeleteCustomerGatewayCommandOutput
  | DeleteDhcpOptionsCommandOutput
  | DeleteEgressOnlyInternetGatewayCommandOutput
  | DeleteFleetsCommandOutput
  | DeleteFlowLogsCommandOutput
  | DeleteFpgaImageCommandOutput
  | DeleteImageUsageReportCommandOutput
  | DeleteInstanceConnectEndpointCommandOutput
  | DeleteInstanceEventWindowCommandOutput
  | DeleteInternetGatewayCommandOutput
  | DeleteIpamCommandOutput
  | DeleteIpamExternalResourceVerificationTokenCommandOutput
  | DeleteIpamInternetRegistryAssociationCommandOutput
  | DeleteIpamPolicyCommandOutput
  | DeleteIpamPoolCommandOutput
  | DeleteIpamPrefixListResolverCommandOutput
  | DeleteIpamPrefixListResolverTargetCommandOutput
  | DeleteIpamResourceDiscoveryCommandOutput
  | DeleteIpamRoutingPolicyRegistrationCommandOutput
  | DeleteIpamScopeCommandOutput
  | DeleteKeyPairCommandOutput
  | DeleteLaunchTemplateCommandOutput
  | DeleteLaunchTemplateVersionsCommandOutput
  | DeleteLocalGatewayRouteCommandOutput
  | DeleteLocalGatewayRouteTableCommandOutput
  | DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput
  | DeleteLocalGatewayRouteTableVpcAssociationCommandOutput
  | DeleteLocalGatewayVirtualInterfaceCommandOutput
  | DeleteLocalGatewayVirtualInterfaceGroupCommandOutput
  | DeleteManagedPrefixListCommandOutput
  | DeleteMetricCategoryCommandOutput
  | DeleteNatGatewayCommandOutput
  | DeleteNetworkAclCommandOutput
  | DeleteNetworkAclEntryCommandOutput
  | DeleteNetworkInsightsAccessScopeAnalysisCommandOutput
  | DeleteNetworkInsightsAccessScopeCommandOutput
  | DeleteNetworkInsightsAnalysisCommandOutput
  | DeleteNetworkInsightsPathCommandOutput
  | DeleteNetworkInterfaceCommandOutput
  | DeleteNetworkInterfacePermissionCommandOutput
  | DeleteNetworkingFlexCostAllocationPoliciesCommandOutput
  | DeletePlacementGroupCommandOutput
  | DeletePublicIpv4PoolCommandOutput
  | DeleteQueuedReservedInstancesCommandOutput
  | DeleteRouteCommandOutput
  | DeleteRouteServerCommandOutput
  | DeleteRouteServerEndpointCommandOutput
  | DeleteRouteServerPeerCommandOutput
  | DeleteRouteTableCommandOutput
  | DeleteSecondaryNetworkAclAssociationCommandOutput
  | DeleteSecondaryNetworkAclCommandOutput
  | DeleteSecondaryNetworkAclEntriesCommandOutput
  | DeleteSecondaryNetworkCommandOutput
  | DeleteSecondarySubnetCommandOutput
  | DeleteSecurityGroupCommandOutput
  | DeleteSnapshotCommandOutput
  | DeleteSpotDatafeedSubscriptionCommandOutput
  | DeleteSubnetCidrReservationCommandOutput
  | DeleteSubnetCommandOutput
  | DeleteTagsCommandOutput
  | DeleteTrafficMirrorFilterCommandOutput
  | DeleteTrafficMirrorFilterRuleCommandOutput
  | DeleteTrafficMirrorSessionCommandOutput
  | DeleteTrafficMirrorTargetCommandOutput
  | DeleteTransitGatewayClientVpnAttachmentCommandOutput
  | DeleteTransitGatewayCommandOutput
  | DeleteTransitGatewayConnectCommandOutput
  | DeleteTransitGatewayConnectPeerCommandOutput
  | DeleteTransitGatewayMeteringPolicyCommandOutput
  | DeleteTransitGatewayMeteringPolicyEntryCommandOutput
  | DeleteTransitGatewayMulticastDomainCommandOutput
  | DeleteTransitGatewayNetworkFunctionAttachmentCommandOutput
  | DeleteTransitGatewayPeeringAttachmentCommandOutput
  | DeleteTransitGatewayPolicyTableCommandOutput
  | DeleteTransitGatewayPolicyTableEntryCommandOutput
  | DeleteTransitGatewayPrefixListReferenceCommandOutput
  | DeleteTransitGatewayRouteCommandOutput
  | DeleteTransitGatewayRouteTableAnnouncementCommandOutput
  | DeleteTransitGatewayRouteTableCommandOutput
  | DeleteTransitGatewayVpcAttachmentCommandOutput
  | DeleteVerifiedAccessEndpointCommandOutput
  | DeleteVerifiedAccessGroupCommandOutput
  | DeleteVerifiedAccessInstanceCommandOutput
  | DeleteVerifiedAccessTrustProviderCommandOutput
  | DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput
  | DeleteVirtualEdgeNetworkGatewayCommandOutput
  | DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput
  | DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput
  | DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput
  | DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput
  | DeleteVolumeCommandOutput
  | DeleteVpcBlockPublicAccessExclusionCommandOutput
  | DeleteVpcCommandOutput
  | DeleteVpcEncryptionControlCommandOutput
  | DeleteVpcEndpointConnectionNotificationsCommandOutput
  | DeleteVpcEndpointServiceConfigurationsCommandOutput
  | DeleteVpcEndpointsCommandOutput
  | DeleteVpcPeeringConnectionCommandOutput
  | DeleteVpnConcentratorCommandOutput
  | DeleteVpnConnectionCommandOutput
  | DeleteVpnConnectionRouteCommandOutput
  | DeleteVpnGatewayCommandOutput
  | DeprovisionByoipCidrCommandOutput
  | DeprovisionIpamByoasnCommandOutput
  | DeprovisionIpamPoolCidrCommandOutput
  | DeprovisionPublicIpv4PoolCidrCommandOutput
  | DeregisterImageCommandOutput
  | DeregisterInstanceEventNotificationAttributesCommandOutput
  | DeregisterTransitGatewayMulticastGroupMembersCommandOutput
  | DeregisterTransitGatewayMulticastGroupSourcesCommandOutput
  | DescribeAccountAttributesCommandOutput
  | DescribeAccountVpcEncryptionControlCommandOutput
  | DescribeAddressTransfersCommandOutput
  | DescribeAddressesAttributeCommandOutput
  | DescribeAddressesCommandOutput
  | DescribeAggregateIdFormatCommandOutput
  | DescribeApplicationStatusCheckAssociationsCommandOutput
  | DescribeApplicationStatusChecksCommandOutput
  | DescribeApplicationStatusCommandOutput
  | DescribeAvailabilityZonesCommandOutput
  | DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput
  | DescribeBundleTasksCommandOutput
  | DescribeByoipCidrsCommandOutput
  | DescribeCapacityBlockExtensionHistoryCommandOutput
  | DescribeCapacityBlockExtensionOfferingsCommandOutput
  | DescribeCapacityBlockOfferingsCommandOutput
  | DescribeCapacityBlockStatusCommandOutput
  | DescribeCapacityBlocksCommandOutput
  | DescribeCapacityManagerDataExportsCommandOutput
  | DescribeCapacityReservationBillingRequestsCommandOutput
  | DescribeCapacityReservationCancellationQuotesCommandOutput
  | DescribeCapacityReservationDateChangeQuotesCommandOutput
  | DescribeCapacityReservationFleetsCommandOutput
  | DescribeCapacityReservationTopologyCommandOutput
  | DescribeCapacityReservationsCommandOutput
  | DescribeCarrierGatewaysCommandOutput
  | DescribeClassicLinkInstancesCommandOutput
  | DescribeClientVpnAuthorizationRulesCommandOutput
  | DescribeClientVpnConnectionsCommandOutput
  | DescribeClientVpnEndpointsCommandOutput
  | DescribeClientVpnRoutesCommandOutput
  | DescribeClientVpnTargetNetworksCommandOutput
  | DescribeCoipPoolsCommandOutput
  | DescribeConversionTasksCommandOutput
  | DescribeCustomerGatewaysCommandOutput
  | DescribeDeclarativePoliciesReportsCommandOutput
  | DescribeDhcpOptionsCommandOutput
  | DescribeEgressOnlyInternetGatewaysCommandOutput
  | DescribeElasticGpusCommandOutput
  | DescribeExportImageTasksCommandOutput
  | DescribeExportTasksCommandOutput
  | DescribeFastLaunchImagesCommandOutput
  | DescribeFastSnapshotRestoresCommandOutput
  | DescribeFleetHistoryCommandOutput
  | DescribeFleetInstancesCommandOutput
  | DescribeFleetsCommandOutput
  | DescribeFlowLogsCommandOutput
  | DescribeFpgaImageAttributeCommandOutput
  | DescribeFpgaImagesCommandOutput
  | DescribeHostReservationOfferingsCommandOutput
  | DescribeHostReservationsCommandOutput
  | DescribeHostsCommandOutput
  | DescribeIamInstanceProfileAssociationsCommandOutput
  | DescribeIdFormatCommandOutput
  | DescribeIdentityIdFormatCommandOutput
  | DescribeImageAttributeCommandOutput
  | DescribeImageReferencesCommandOutput
  | DescribeImageUsageReportEntriesCommandOutput
  | DescribeImageUsageReportsCommandOutput
  | DescribeImagesCommandOutput
  | DescribeImportImageTasksCommandOutput
  | DescribeImportSnapshotTasksCommandOutput
  | DescribeInstanceAttributeCommandOutput
  | DescribeInstanceConnectEndpointsCommandOutput
  | DescribeInstanceCreditSpecificationsCommandOutput
  | DescribeInstanceEventNotificationAttributesCommandOutput
  | DescribeInstanceEventWindowsCommandOutput
  | DescribeInstanceImageMetadataCommandOutput
  | DescribeInstanceSqlHaHistoryStatesCommandOutput
  | DescribeInstanceSqlHaStatesCommandOutput
  | DescribeInstanceStatusCommandOutput
  | DescribeInstanceTopologyCommandOutput
  | DescribeInstanceTypeOfferingsCommandOutput
  | DescribeInstanceTypesCommandOutput
  | DescribeInstancesCommandOutput
  | DescribeInternetGatewaysCommandOutput
  | DescribeIpamByoasnCommandOutput
  | DescribeIpamExternalResourceVerificationTokensCommandOutput
  | DescribeIpamInternetRegistryAssociationsCommandOutput
  | DescribeIpamPoliciesCommandOutput
  | DescribeIpamPoolAllocationsCommandOutput
  | DescribeIpamPoolsCommandOutput
  | DescribeIpamPrefixListResolverTargetsCommandOutput
  | DescribeIpamPrefixListResolversCommandOutput
  | DescribeIpamResourceDiscoveriesCommandOutput
  | DescribeIpamResourceDiscoveryAssociationsCommandOutput
  | DescribeIpamScopesCommandOutput
  | DescribeIpamsCommandOutput
  | DescribeIpv6PoolsCommandOutput
  | DescribeKeyPairsCommandOutput
  | DescribeLaunchTemplateVersionsCommandOutput
  | DescribeLaunchTemplatesCommandOutput
  | DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput
  | DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput
  | DescribeLocalGatewayRouteTablesCommandOutput
  | DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput
  | DescribeLocalGatewayVirtualInterfacesCommandOutput
  | DescribeLocalGatewaysCommandOutput
  | DescribeLockedSnapshotsCommandOutput
  | DescribeMacHostsCommandOutput
  | DescribeMacModificationTasksCommandOutput
  | DescribeManagedPrefixListsCommandOutput
  | DescribeMetricCategoriesCommandOutput
  | DescribeMovingAddressesCommandOutput
  | DescribeNatGatewaysCommandOutput
  | DescribeNetworkAclsCommandOutput
  | DescribeNetworkInsightsAccessScopeAnalysesCommandOutput
  | DescribeNetworkInsightsAccessScopesCommandOutput
  | DescribeNetworkInsightsAnalysesCommandOutput
  | DescribeNetworkInsightsPathsCommandOutput
  | DescribeNetworkInterfaceAttributeCommandOutput
  | DescribeNetworkInterfacePermissionsCommandOutput
  | DescribeNetworkInterfacesCommandOutput
  | DescribeNetworkingFlexCostAllocationPoliciesCommandOutput
  | DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput
  | DescribeOutpostLagsCommandOutput
  | DescribePlacementGroupsCommandOutput
  | DescribePrefixListsCommandOutput
  | DescribePrincipalIdFormatCommandOutput
  | DescribePublicIpv4PoolsCommandOutput
  | DescribeRegionsCommandOutput
  | DescribeReplaceRootVolumeTasksCommandOutput
  | DescribeReservedInstancesCommandOutput
  | DescribeReservedInstancesListingsCommandOutput
  | DescribeReservedInstancesModificationsCommandOutput
  | DescribeReservedInstancesOfferingsCommandOutput
  | DescribeRouteServerEndpointsCommandOutput
  | DescribeRouteServerPeersCommandOutput
  | DescribeRouteServersCommandOutput
  | DescribeRouteTablesCommandOutput
  | DescribeScheduledInstanceAvailabilityCommandOutput
  | DescribeScheduledInstancesCommandOutput
  | DescribeSecondaryInterfacesCommandOutput
  | DescribeSecondaryNetworkAclAssociationsCommandOutput
  | DescribeSecondaryNetworkAclEntriesCommandOutput
  | DescribeSecondaryNetworkAclsCommandOutput
  | DescribeSecondaryNetworksCommandOutput
  | DescribeSecondarySubnetsCommandOutput
  | DescribeSecurityGroupReferencesCommandOutput
  | DescribeSecurityGroupRulesCommandOutput
  | DescribeSecurityGroupVpcAssociationsCommandOutput
  | DescribeSecurityGroupsCommandOutput
  | DescribeServiceLinkVirtualInterfacesCommandOutput
  | DescribeSnapshotAttributeCommandOutput
  | DescribeSnapshotTierStatusCommandOutput
  | DescribeSnapshotsCommandOutput
  | DescribeSpotDatafeedSubscriptionCommandOutput
  | DescribeSpotFleetInstancesCommandOutput
  | DescribeSpotFleetRequestHistoryCommandOutput
  | DescribeSpotFleetRequestsCommandOutput
  | DescribeSpotInstanceRequestsCommandOutput
  | DescribeSpotPriceHistoryCommandOutput
  | DescribeStaleSecurityGroupsCommandOutput
  | DescribeStoreImageTasksCommandOutput
  | DescribeSubnetsCommandOutput
  | DescribeTagsCommandOutput
  | DescribeTrafficMirrorFilterRulesCommandOutput
  | DescribeTrafficMirrorFiltersCommandOutput
  | DescribeTrafficMirrorSessionsCommandOutput
  | DescribeTrafficMirrorTargetsCommandOutput
  | DescribeTransitGatewayAttachmentsCommandOutput
  | DescribeTransitGatewayConnectPeersCommandOutput
  | DescribeTransitGatewayConnectsCommandOutput
  | DescribeTransitGatewayMeteringPoliciesCommandOutput
  | DescribeTransitGatewayMulticastDomainsCommandOutput
  | DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput
  | DescribeTransitGatewayPeeringAttachmentsCommandOutput
  | DescribeTransitGatewayPolicyTablesCommandOutput
  | DescribeTransitGatewayRouteTableAnnouncementsCommandOutput
  | DescribeTransitGatewayRouteTablesCommandOutput
  | DescribeTransitGatewayVpcAttachmentsCommandOutput
  | DescribeTransitGatewaysCommandOutput
  | DescribeTrunkInterfaceAssociationsCommandOutput
  | DescribeVerifiedAccessEndpointsCommandOutput
  | DescribeVerifiedAccessGroupsCommandOutput
  | DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput
  | DescribeVerifiedAccessInstancesCommandOutput
  | DescribeVerifiedAccessTrustProvidersCommandOutput
  | DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput
  | DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput
  | DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput
  | DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput
  | DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput
  | DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput
  | DescribeVirtualEdgeNetworkGatewaysCommandOutput
  | DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput
  | DescribeVolumeAttributeCommandOutput
  | DescribeVolumeStatusCommandOutput
  | DescribeVolumesCommandOutput
  | DescribeVolumesModificationsCommandOutput
  | DescribeVpcAttributeCommandOutput
  | DescribeVpcBlockPublicAccessExclusionsCommandOutput
  | DescribeVpcBlockPublicAccessOptionsCommandOutput
  | DescribeVpcClassicLinkCommandOutput
  | DescribeVpcClassicLinkDnsSupportCommandOutput
  | DescribeVpcEncryptionControlsCommandOutput
  | DescribeVpcEndpointAssociationsCommandOutput
  | DescribeVpcEndpointConnectionNotificationsCommandOutput
  | DescribeVpcEndpointConnectionsCommandOutput
  | DescribeVpcEndpointServiceConfigurationsCommandOutput
  | DescribeVpcEndpointServicePermissionsCommandOutput
  | DescribeVpcEndpointServicesCommandOutput
  | DescribeVpcEndpointsCommandOutput
  | DescribeVpcPeeringConnectionsCommandOutput
  | DescribeVpcsCommandOutput
  | DescribeVpnConcentratorsCommandOutput
  | DescribeVpnConnectionsCommandOutput
  | DescribeVpnGatewaysCommandOutput
  | DetachClassicLinkVpcCommandOutput
  | DetachImageWatermarkCommandOutput
  | DetachInternetGatewayCommandOutput
  | DetachNetworkInterfaceCommandOutput
  | DetachVerifiedAccessTrustProviderCommandOutput
  | DetachVolumeCommandOutput
  | DetachVpnGatewayCommandOutput
  | DisableAddressTransferCommandOutput
  | DisableAllowedImagesSettingsCommandOutput
  | DisableApplicationStatusCheckSuppressionCommandOutput
  | DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput
  | DisableAwsOrganizationsFeatureCommandOutput
  | DisableAwsOrganizationsManagementCommandOutput
  | DisableCapacityManagerCommandOutput
  | DisableEbsEncryptionByDefaultCommandOutput
  | DisableFastLaunchCommandOutput
  | DisableFastSnapshotRestoresCommandOutput
  | DisableImageBlockPublicAccessCommandOutput
  | DisableImageCommandOutput
  | DisableImageDeprecationCommandOutput
  | DisableImageDeregistrationProtectionCommandOutput
  | DisableInstanceSqlHaStandbyDetectionsCommandOutput
  | DisableIpamOrganizationAdminAccountCommandOutput
  | DisableIpamPolicyCommandOutput
  | DisableRouteServerPropagationCommandOutput
  | DisableSerialConsoleAccessCommandOutput
  | DisableSnapshotBlockPublicAccessCommandOutput
  | DisableTransitGatewayRouteTablePropagationCommandOutput
  | DisableVgwRoutePropagationCommandOutput
  | DisableVpcClassicLinkCommandOutput
  | DisableVpcClassicLinkDnsSupportCommandOutput
  | DisassociateAddressCommandOutput
  | DisassociateApplicationStatusCheckCommandOutput
  | DisassociateCapacityReservationBillingOwnerCommandOutput
  | DisassociateClientVpnTargetNetworkCommandOutput
  | DisassociateEnclaveCertificateIamRoleCommandOutput
  | DisassociateIamInstanceProfileCommandOutput
  | DisassociateInstanceEventWindowCommandOutput
  | DisassociateIpamByoasnCommandOutput
  | DisassociateIpamResourceDiscoveryCommandOutput
  | DisassociateKmsKeyIdCommandOutput
  | DisassociateNatGatewayAddressCommandOutput
  | DisassociateNetworkingFlexCostAllocationPolicyCommandOutput
  | DisassociateRouteServerCommandOutput
  | DisassociateRouteTableCommandOutput
  | DisassociateSecurityGroupVpcCommandOutput
  | DisassociateSubnetCidrBlockCommandOutput
  | DisassociateTransitGatewayMulticastDomainCommandOutput
  | DisassociateTransitGatewayPolicyTableCommandOutput
  | DisassociateTransitGatewayRouteTableCommandOutput
  | DisassociateTrunkInterfaceCommandOutput
  | DisassociateVpcCidrBlockCommandOutput
  | EnableAddressTransferCommandOutput
  | EnableAllowedImagesSettingsCommandOutput
  | EnableApplicationStatusCheckSuppressionCommandOutput
  | EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput
  | EnableAwsOrganizationsFeatureCommandOutput
  | EnableAwsOrganizationsManagementCommandOutput
  | EnableCapacityManagerCommandOutput
  | EnableEbsEncryptionByDefaultCommandOutput
  | EnableFastLaunchCommandOutput
  | EnableFastSnapshotRestoresCommandOutput
  | EnableImageBlockPublicAccessCommandOutput
  | EnableImageCommandOutput
  | EnableImageDeprecationCommandOutput
  | EnableImageDeregistrationProtectionCommandOutput
  | EnableInstanceSqlHaStandbyDetectionsCommandOutput
  | EnableIpamInternetRegistryAssociationCommandOutput
  | EnableIpamOrganizationAdminAccountCommandOutput
  | EnableIpamPolicyCommandOutput
  | EnableReachabilityAnalyzerOrganizationSharingCommandOutput
  | EnableRouteServerPropagationCommandOutput
  | EnableSerialConsoleAccessCommandOutput
  | EnableSnapshotBlockPublicAccessCommandOutput
  | EnableTransitGatewayRouteTablePropagationCommandOutput
  | EnableVgwRoutePropagationCommandOutput
  | EnableVolumeIOCommandOutput
  | EnableVpcClassicLinkCommandOutput
  | EnableVpcClassicLinkDnsSupportCommandOutput
  | ExportClientVpnClientCertificateRevocationListCommandOutput
  | ExportClientVpnClientConfigurationCommandOutput
  | ExportImageCommandOutput
  | ExportTransitGatewayRoutesCommandOutput
  | ExportVerifiedAccessInstanceClientConfigurationCommandOutput
  | FailoverVolumesCommandOutput
  | GetActiveVpnTunnelStatusCommandOutput
  | GetAllowedImagesSettingsCommandOutput
  | GetAssociatedEnclaveCertificateIamRolesCommandOutput
  | GetAssociatedIpv6PoolCidrsCommandOutput
  | GetAwsNetworkPerformanceDataCommandOutput
  | GetAwsOrganizationsFeatureStateCommandOutput
  | GetCapacityManagerAttributesCommandOutput
  | GetCapacityManagerMetricDataCommandOutput
  | GetCapacityManagerMetricDimensionsCommandOutput
  | GetCapacityManagerMonitoredTagKeysCommandOutput
  | GetCapacityManagerSupportabilityScoresCommandOutput
  | GetCapacityReservationUsageCommandOutput
  | GetClientVpnEndpointAuthorizationPolicyCommandOutput
  | GetCoipPoolUsageCommandOutput
  | GetConsoleOutputCommandOutput
  | GetConsoleScreenshotCommandOutput
  | GetDeclarativePoliciesReportSummaryCommandOutput
  | GetDefaultCreditSpecificationCommandOutput
  | GetEbsDefaultKmsKeyIdCommandOutput
  | GetEbsEncryptionByDefaultCommandOutput
  | GetEnabledIpamPolicyCommandOutput
  | GetFlowLogsIntegrationTemplateCommandOutput
  | GetGroupsForCapacityReservationCommandOutput
  | GetHostReservationPurchasePreviewCommandOutput
  | GetImageAncestryCommandOutput
  | GetImageBlockPublicAccessStateCommandOutput
  | GetImageFindingsCommandOutput
  | GetInstanceMetadataDefaultsCommandOutput
  | GetInstanceTpmEkPubCommandOutput
  | GetInstanceTypesFromInstanceRequirementsCommandOutput
  | GetInstanceUefiDataCommandOutput
  | GetIpamAddressHistoryCommandOutput
  | GetIpamDiscoveredAccountsCommandOutput
  | GetIpamDiscoveredPublicAddressesCommandOutput
  | GetIpamDiscoveredResourceCidrsCommandOutput
  | GetIpamDiscoveredRoutesCommandOutput
  | GetIpamInternetRegistryAssociationAsnsCommandOutput
  | GetIpamInternetRegistryAssociationCidrsCommandOutput
  | GetIpamPolicyAllocationRulesCommandOutput
  | GetIpamPolicyOrganizationTargetsCommandOutput
  | GetIpamPoolAllocationsCommandOutput
  | GetIpamPoolCidrsCommandOutput
  | GetIpamPrefixListResolverRulesCommandOutput
  | GetIpamPrefixListResolverVersionEntriesCommandOutput
  | GetIpamPrefixListResolverVersionsCommandOutput
  | GetIpamResourceCidrsCommandOutput
  | GetIpamRouteOriginAuthorizationsCommandOutput
  | GetIpamRouteProtectionFindingsCommandOutput
  | GetIpamRoutingPolicyRegistrationDeltasCommandOutput
  | GetIpamRoutingPolicyRegistrationsCommandOutput
  | GetLaunchTemplateDataCommandOutput
  | GetManagedPrefixListAssociationsCommandOutput
  | GetManagedPrefixListEntriesCommandOutput
  | GetManagedResourceVisibilityCommandOutput
  | GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput
  | GetNetworkInsightsAccessScopeContentCommandOutput
  | GetNetworkingFlexCostAllocationPolicyVersionsCommandOutput
  | GetPasswordDataCommandOutput
  | GetReservedInstancesExchangeQuoteCommandOutput
  | GetRouteServerAssociationsCommandOutput
  | GetRouteServerPropagationsCommandOutput
  | GetRouteServerRoutingDatabaseCommandOutput
  | GetSecurityGroupsForVpcCommandOutput
  | GetSerialConsoleAccessStatusCommandOutput
  | GetSnapshotBlockPublicAccessStateCommandOutput
  | GetSpotPlacementScoresCommandOutput
  | GetSubnetCidrReservationsCommandOutput
  | GetTransitGatewayAttachmentNatConfigurationCommandOutput
  | GetTransitGatewayAttachmentPropagationsCommandOutput
  | GetTransitGatewayMeteringPolicyEntriesCommandOutput
  | GetTransitGatewayMulticastDomainAssociationsCommandOutput
  | GetTransitGatewayPolicyTableAssociationsCommandOutput
  | GetTransitGatewayPolicyTableEntriesCommandOutput
  | GetTransitGatewayPrefixListReferencesCommandOutput
  | GetTransitGatewayRouteTableAssociationsCommandOutput
  | GetTransitGatewayRouteTablePropagationsCommandOutput
  | GetVerifiedAccessEndpointPolicyCommandOutput
  | GetVerifiedAccessEndpointTargetsCommandOutput
  | GetVerifiedAccessGroupPolicyCommandOutput
  | GetVpcResourcesBlockingEncryptionEnforcementCommandOutput
  | GetVpnConnectionDeviceSampleConfigurationCommandOutput
  | GetVpnConnectionDeviceTypesCommandOutput
  | GetVpnTunnelReplacementStatusCommandOutput
  | ImportClientVpnClientCertificateRevocationListCommandOutput
  | ImportImageCommandOutput
  | ImportInstanceCommandOutput
  | ImportKeyPairCommandOutput
  | ImportSnapshotCommandOutput
  | ImportVolumeCommandOutput
  | ListImagesInRecycleBinCommandOutput
  | ListSnapshotsInRecycleBinCommandOutput
  | ListVolumesInRecycleBinCommandOutput
  | LockSnapshotCommandOutput
  | ModifyAccountVpcEncryptionControlCommandOutput
  | ModifyAddressAttributeCommandOutput
  | ModifyApplicationStatusCheckCommandOutput
  | ModifyAvailabilityZoneGroupCommandOutput
  | ModifyCapacityReservationCommandOutput
  | ModifyCapacityReservationFleetCommandOutput
  | ModifyClientVpnEndpointAuthorizationPolicyCommandOutput
  | ModifyClientVpnEndpointCommandOutput
  | ModifyDefaultCreditSpecificationCommandOutput
  | ModifyEbsDefaultKmsKeyIdCommandOutput
  | ModifyFleetCommandOutput
  | ModifyFpgaImageAttributeCommandOutput
  | ModifyHostsCommandOutput
  | ModifyIdFormatCommandOutput
  | ModifyIdentityIdFormatCommandOutput
  | ModifyImageAttributeCommandOutput
  | ModifyInstanceAttributeCommandOutput
  | ModifyInstanceCapacityReservationAttributesCommandOutput
  | ModifyInstanceConnectEndpointCommandOutput
  | ModifyInstanceCpuOptionsCommandOutput
  | ModifyInstanceCreditSpecificationCommandOutput
  | ModifyInstanceEventStartTimeCommandOutput
  | ModifyInstanceEventWindowCommandOutput
  | ModifyInstanceMaintenanceOptionsCommandOutput
  | ModifyInstanceMetadataDefaultsCommandOutput
  | ModifyInstanceMetadataOptionsCommandOutput
  | ModifyInstanceNetworkPerformanceOptionsCommandOutput
  | ModifyInstancePlacementCommandOutput
  | ModifyIpamCommandOutput
  | ModifyIpamPolicyAllocationRulesCommandOutput
  | ModifyIpamPoolAllocationCommandOutput
  | ModifyIpamPoolCommandOutput
  | ModifyIpamPrefixListResolverCommandOutput
  | ModifyIpamPrefixListResolverTargetCommandOutput
  | ModifyIpamResourceCidrCommandOutput
  | ModifyIpamResourceDiscoveryCommandOutput
  | ModifyIpamRoutingPolicyRegistrationCommandOutput
  | ModifyIpamScopeCommandOutput
  | ModifyLaunchTemplateCommandOutput
  | ModifyLocalGatewayRouteCommandOutput
  | ModifyManagedPrefixListCommandOutput
  | ModifyManagedResourceVisibilityCommandOutput
  | ModifyMetricCategoryCommandOutput
  | ModifyNetworkInterfaceAttributeCommandOutput
  | ModifyNetworkingFlexCostAllocationPolicyCommandOutput
  | ModifyPrivateDnsNameOptionsCommandOutput
  | ModifyPublicIpDnsNameOptionsCommandOutput
  | ModifyReservedInstancesCommandOutput
  | ModifyRouteServerCommandOutput
  | ModifySecurityGroupRulesCommandOutput
  | ModifySnapshotAttributeCommandOutput
  | ModifySnapshotTierCommandOutput
  | ModifySpotFleetRequestCommandOutput
  | ModifySubnetAttributeCommandOutput
  | ModifyTrafficMirrorFilterNetworkServicesCommandOutput
  | ModifyTrafficMirrorFilterRuleCommandOutput
  | ModifyTrafficMirrorSessionCommandOutput
  | ModifyTransitGatewayAttachmentNatConfigurationCommandOutput
  | ModifyTransitGatewayCommandOutput
  | ModifyTransitGatewayMeteringPolicyCommandOutput
  | ModifyTransitGatewayNetworkFunctionAttachmentCommandOutput
  | ModifyTransitGatewayPeeringAttachmentCommandOutput
  | ModifyTransitGatewayPolicyTableEntryCommandOutput
  | ModifyTransitGatewayPrefixListReferenceCommandOutput
  | ModifyTransitGatewayVpcAttachmentCommandOutput
  | ModifyVerifiedAccessEndpointCommandOutput
  | ModifyVerifiedAccessEndpointPolicyCommandOutput
  | ModifyVerifiedAccessGroupCommandOutput
  | ModifyVerifiedAccessGroupPolicyCommandOutput
  | ModifyVerifiedAccessInstanceCommandOutput
  | ModifyVerifiedAccessInstanceLoggingConfigurationCommandOutput
  | ModifyVerifiedAccessTrustProviderCommandOutput
  | ModifyVolumeAttributeCommandOutput
  | ModifyVolumeCommandOutput
  | ModifyVpcAttributeCommandOutput
  | ModifyVpcBlockPublicAccessExclusionCommandOutput
  | ModifyVpcBlockPublicAccessOptionsCommandOutput
  | ModifyVpcEncryptionControlCommandOutput
  | ModifyVpcEndpointCommandOutput
  | ModifyVpcEndpointConnectionNotificationCommandOutput
  | ModifyVpcEndpointPayerResponsibilityCommandOutput
  | ModifyVpcEndpointServiceConfigurationCommandOutput
  | ModifyVpcEndpointServicePayerResponsibilityCommandOutput
  | ModifyVpcEndpointServicePermissionsCommandOutput
  | ModifyVpcPeeringConnectionOptionsCommandOutput
  | ModifyVpcTenancyCommandOutput
  | ModifyVpnConnectionCommandOutput
  | ModifyVpnConnectionOptionsCommandOutput
  | ModifyVpnTunnelCertificateCommandOutput
  | ModifyVpnTunnelOptionsCommandOutput
  | MonitorInstancesCommandOutput
  | MoveAddressToVpcCommandOutput
  | MoveByoipCidrToIpamCommandOutput
  | MoveCapacityReservationInstancesCommandOutput
  | ProvisionByoipCidrCommandOutput
  | ProvisionIpamByoasnCommandOutput
  | ProvisionIpamPoolCidrCommandOutput
  | ProvisionPublicIpv4PoolCidrCommandOutput
  | PurchaseCapacityBlockCommandOutput
  | PurchaseCapacityBlockExtensionCommandOutput
  | PurchaseHostReservationCommandOutput
  | PurchaseReservedInstancesOfferingCommandOutput
  | PurchaseScheduledInstancesCommandOutput
  | RebootInstancesCommandOutput
  | RegisterImageCommandOutput
  | RegisterInstanceEventNotificationAttributesCommandOutput
  | RegisterTransitGatewayMulticastGroupMembersCommandOutput
  | RegisterTransitGatewayMulticastGroupSourcesCommandOutput
  | RejectCapacityReservationBillingOwnershipCommandOutput
  | RejectTransitGatewayClientVpnAttachmentCommandOutput
  | RejectTransitGatewayMulticastDomainAssociationsCommandOutput
  | RejectTransitGatewayPeeringAttachmentCommandOutput
  | RejectTransitGatewaySseConnectAttachmentCommandOutput
  | RejectTransitGatewayVpcAttachmentCommandOutput
  | RejectVpcEndpointConnectionsCommandOutput
  | RejectVpcPeeringConnectionCommandOutput
  | ReleaseAddressCommandOutput
  | ReleaseHostsCommandOutput
  | ReleaseIpamPoolAllocationCommandOutput
  | ReplaceIamInstanceProfileAssociationCommandOutput
  | ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput
  | ReplaceImageInstanceTypeSpecificationCommandOutput
  | ReplaceNetworkAclAssociationCommandOutput
  | ReplaceNetworkAclEntryCommandOutput
  | ReplaceRouteCommandOutput
  | ReplaceRouteTableAssociationCommandOutput
  | ReplaceTransitGatewayRouteCommandOutput
  | ReplaceVpnTunnelCommandOutput
  | ReportInstanceStatusCommandOutput
  | RequestSpotFleetCommandOutput
  | RequestSpotInstancesCommandOutput
  | ResetAddressAttributeCommandOutput
  | ResetEbsDefaultKmsKeyIdCommandOutput
  | ResetFpgaImageAttributeCommandOutput
  | ResetImageAttributeCommandOutput
  | ResetInstanceAttributeCommandOutput
  | ResetNetworkInterfaceAttributeCommandOutput
  | ResetSnapshotAttributeCommandOutput
  | RestoreAddressToClassicCommandOutput
  | RestoreImageFromRecycleBinCommandOutput
  | RestoreManagedPrefixListVersionCommandOutput
  | RestoreSnapshotFromRecycleBinCommandOutput
  | RestoreSnapshotTierCommandOutput
  | RestoreVolumeFromRecycleBinCommandOutput
  | RevokeClientVpnIngressCommandOutput
  | RevokeSecurityGroupEgressCommandOutput
  | RevokeSecurityGroupIngressCommandOutput
  | RunInstancesCommandOutput
  | RunScheduledInstancesCommandOutput
  | SearchLocalGatewayRoutesCommandOutput
  | SearchTransitGatewayMulticastGroupsCommandOutput
  | SearchTransitGatewayRoutesCommandOutput
  | SendDiagnosticInterruptCommandOutput
  | StartDeclarativePoliciesReportCommandOutput
  | StartInstancesCommandOutput
  | StartNetworkInsightsAccessScopeAnalysisCommandOutput
  | StartNetworkInsightsAnalysisCommandOutput
  | StartVpcEndpointServicePrivateDnsVerificationCommandOutput
  | StopInstancesCommandOutput
  | TerminateClientVpnConnectionsCommandOutput
  | TerminateInstancesCommandOutput
  | UnassignIpv6AddressesCommandOutput
  | UnassignPrivateIpAddressesCommandOutput
  | UnassignPrivateNatGatewayAddressCommandOutput
  | UnlockSnapshotCommandOutput
  | UnmonitorInstancesCommandOutput
  | UpdateCapacityManagerMonitoredTagKeysCommandOutput
  | UpdateCapacityManagerOrganizationsAccessCommandOutput
  | UpdateInterruptibleCapacityReservationAllocationCommandOutput
  | UpdateSecurityGroupRuleDescriptionsEgressCommandOutput
  | UpdateSecurityGroupRuleDescriptionsIngressCommandOutput
  | ValidateSecurityGroupQuotasForInterfaceCommandOutput
  | WithdrawByoipCidrCommandOutput;

/**
 * @public
 */
export interface ClientDefaults extends Partial<__SmithyConfiguration<__HttpHandlerOptions>> {
  /**
   * The HTTP handler to use or its constructor options. Fetch in browser and Https in Nodejs.
   */
  requestHandler?: __HttpHandlerUserInput;

  /**
   * A constructor for a class implementing the {@link @smithy/types#ChecksumConstructor} interface
   * that computes the SHA-256 HMAC or checksum of a string or binary buffer.
   * @internal
   */
  sha256?: __ChecksumConstructor | __HashConstructor;

  /**
   * The function that will be used to convert strings into HTTP endpoints.
   * @internal
   */
  urlParser?: __UrlParser;

  /**
   * A function that can calculate the length of a request body.
   * @internal
   */
  bodyLengthChecker?: __BodyLengthCalculator;

  /**
   * A function that converts a stream into an array of bytes.
   * @internal
   */
  streamCollector?: __StreamCollector;

  /**
   * The function that will be used to convert a base64-encoded string to a byte array.
   * @internal
   */
  base64Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a base64-encoded string.
   * @internal
   */
  base64Encoder?: __Encoder;

  /**
   * The function that will be used to convert a UTF8-encoded string to a byte array.
   * @internal
   */
  utf8Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a UTF-8 encoded string.
   * @internal
   */
  utf8Encoder?: __Encoder;

  /**
   * The runtime environment.
   * @internal
   */
  runtime?: string;

  /**
   * Disable dynamically changing the endpoint of the client based on the hostPrefix
   * trait of an operation.
   */
  disableHostPrefix?: boolean;

  /**
   * Unique service identifier.
   * @internal
   */
  serviceId?: string;

  /**
   * Enables IPv6/IPv4 dualstack endpoint.
   */
  useDualstackEndpoint?: boolean | __Provider<boolean>;

  /**
   * Enables FIPS compatible endpoints.
   */
  useFipsEndpoint?: boolean | __Provider<boolean>;

  /**
   * The AWS region to which this client will send requests
   */
  region?: string | __Provider<string>;

  /**
   * Setting a client profile is similar to setting a value for the
   * AWS_PROFILE environment variable. Setting a profile on a client
   * in code only affects the single client instance, unlike AWS_PROFILE.
   *
   * When set, and only for environments where an AWS configuration
   * file exists, fields configurable by this file will be retrieved
   * from the specified profile within that file.
   * Conflicting code configuration and environment variables will
   * still have higher priority.
   *
   * For client credential resolution that involves checking the AWS
   * configuration file, the client's profile (this value) will be
   * used unless a different profile is set in the credential
   * provider options.
   *
   */
  profile?: string;

  /**
   * The provider populating default tracking information to be sent with `user-agent`, `x-amz-user-agent` header
   * @internal
   */
  defaultUserAgentProvider?: __Provider<__UserAgent>;

  /**
   * Default credentials provider; Not available in browser runtime.
   * @deprecated
   * @internal
   */
  credentialDefaultProvider?: (input: any) => AwsCredentialIdentityProvider;

  /**
   * Value for how many times a request will be made at most in case of retry.
   */
  maxAttempts?: number | __Provider<number>;

  /**
   * Specifies which retry algorithm to use.
   * Accepted values are "standard" and "adaptive".
   * @see https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
   *
   */
  retryMode?: string | __Provider<string>;

  /**
   * Optional logger for logging debug/info/warn/error.
   */
  logger?: __Logger;

  /**
   * Optional extensions
   */
  extensions?: RuntimeExtension[];

  /**
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type EC2ClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
  ClientDefaults &
  UserAgentInputConfig &
  RetryInputConfig &
  RegionInputConfig &
  HostHeaderInputConfig &
  EndpointInputConfig<EndpointParameters> &
  HttpAuthSchemeInputConfig &
  ClientInputEndpointParameters;
/**
 * @public
 *
 *  The configuration interface of EC2Client class constructor that set the region, credentials and other options.
 */
export interface EC2ClientConfig extends EC2ClientConfigType {}

/**
 * @public
 */
export type EC2ClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
  Required<ClientDefaults> &
  RuntimeExtensionsConfig &
  UserAgentResolvedConfig &
  RetryResolvedConfig &
  RegionResolvedConfig &
  HostHeaderResolvedConfig &
  EndpointResolvedConfig<EndpointParameters> &
  HttpAuthSchemeResolvedConfig &
  ClientResolvedEndpointParameters;
/**
 * @public
 *
 *  The resolved configuration interface of EC2Client class. This is resolved and normalized from the {@link EC2ClientConfig | constructor configuration interface}.
 */
export interface EC2ClientResolvedConfig extends EC2ClientResolvedConfigType {}

/**
 * <fullname>Amazon Elastic Compute Cloud</fullname>
 *          <p>This is the <i>Amazon EC2 API Reference</i>. It provides descriptions, API request
 *             parameters, and the XML response for each of the Amazon EC2 Query API actions. Note that the
 *             Amazon EC2 API includes actions for Amazon EC2 plus additional services, such as Amazon EBS and Amazon VPC.</p>
 *          <p class="title">
 *             <b>Learn more</b>
 *          </p>
 *          <ul>
 *             <li>
 *                <p>To learn about using the Query API, see
 *                 <a href="https://docs.aws.amazon.com/ec2/latest/devguide/ec2-low-level-api.html">Using the API for Amazon EC2</a>.</p>
 *             </li>
 *             <li>
 *                <p>To learn about the permissions required to call an Amazon EC2 API action, see
 *                 <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonec2.html">Actions, resources, and condition keys for Amazon EC2</a>.</p>
 *             </li>
 *             <li>
 *                <p>To get the list of API actions by service and resource, see
 *                 <a href="https://docs.aws.amazon.com/ec2/latest/devguide/OperationList-query.html">Actions by service</a>.</p>
 *             </li>
 *             <li>
 *                <p>To get the alphabetical list of API actions, see
 *                 .</p>
 *             </li>
 *             <li>
 *                <p>To get descriptions of the API error codes, see
 *                 <a href="https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html">Error codes for the Amazon EC2 API</a>.</p>
 *             </li>
 *          </ul>
 *          <p>Alternatively, use one of the following methods to access the Amazon EC2 API, instead of using
 *             the Query API directly:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/">Amazon Web Services CLI Command Reference - ec2 commands</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/AWS_EC2.html">CloudFormation - Amazon EC2 resource type reference</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/powershell/v5/reference/items/EC2_cmdlets.html">Amazon Web Services Tools for PowerShell Cmdlet Reference - Amazon EC2 cmdlets</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://builder.aws.com/build/tools">Amazon Web Services SDKs</a>
 *                </p>
 *             </li>
 *          </ul>
 * @public
 */
export class EC2Client extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  EC2ClientResolvedConfig
> {
  /**
   * The resolved configuration of EC2Client class. This is resolved and normalized from the {@link EC2ClientConfig | constructor configuration interface}.
   */
  readonly config: EC2ClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<EC2ClientConfig>) {
    const _config_0 = __getRuntimeConfig(configuration || {});
    super(_config_0 as any);
    this.initConfig = _config_0;
    const _config_1 = resolveClientEndpointParameters(_config_0);
    const _config_2 = resolveUserAgentConfig(_config_1);
    const _config_3 = resolveRetryConfig(_config_2);
    const _config_4 = resolveRegionConfig(_config_3);
    const _config_5 = resolveHostHeaderConfig(_config_4);
    const _config_6 = resolveEndpointConfig(_config_5);
    const _config_7 = resolveHttpAuthSchemeConfig(_config_6);
    const _config_8 = resolveRuntimeExtensions(_config_7, configuration?.extensions || []);
    this.config = _config_8;
    this.middlewareStack.use(getSchemaSerdePlugin(this.config));
    this.middlewareStack.use(getUserAgentPlugin(this.config));
    this.middlewareStack.use(getRetryPlugin(this.config));
    this.middlewareStack.use(getContentLengthPlugin(this.config));
    this.middlewareStack.use(getHostHeaderPlugin(this.config));
    this.middlewareStack.use(getLoggerPlugin(this.config));
    this.middlewareStack.use(getRecursionDetectionPlugin(this.config));
    this.middlewareStack.use(
      getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: defaultEC2HttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: EC2ClientResolvedConfig) =>
          new DefaultIdentityProviderConfig({
            "aws.auth#sigv4": config.credentials,
          }),
      })
    );
    this.middlewareStack.use(getHttpSigningPlugin(this.config));
  }

  /**
   * Destroy underlying resources, like sockets. It's usually not necessary to do this.
   * However in Node.js, it's best to explicitly shut down the client's agent when it is no longer needed.
   * Otherwise, sockets might stay open for quite a long time before the server terminates them.
   */
  destroy(): void {
    super.destroy();
  }
}
