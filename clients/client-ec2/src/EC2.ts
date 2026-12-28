// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AcceptAddressTransferCommandInput,
  type AcceptAddressTransferCommandOutput,
  AcceptAddressTransferCommand,
} from "./commands/AcceptAddressTransferCommand";
import {
  type AcceptCapacityReservationBillingOwnershipCommandInput,
  type AcceptCapacityReservationBillingOwnershipCommandOutput,
  AcceptCapacityReservationBillingOwnershipCommand,
} from "./commands/AcceptCapacityReservationBillingOwnershipCommand";
import {
  type AcceptReservedInstancesExchangeQuoteCommandInput,
  type AcceptReservedInstancesExchangeQuoteCommandOutput,
  AcceptReservedInstancesExchangeQuoteCommand,
} from "./commands/AcceptReservedInstancesExchangeQuoteCommand";
import {
  type AcceptTransitGatewayClientVpnAttachmentCommandInput,
  type AcceptTransitGatewayClientVpnAttachmentCommandOutput,
  AcceptTransitGatewayClientVpnAttachmentCommand,
} from "./commands/AcceptTransitGatewayClientVpnAttachmentCommand";
import {
  type AcceptTransitGatewayMulticastDomainAssociationsCommandInput,
  type AcceptTransitGatewayMulticastDomainAssociationsCommandOutput,
  AcceptTransitGatewayMulticastDomainAssociationsCommand,
} from "./commands/AcceptTransitGatewayMulticastDomainAssociationsCommand";
import {
  type AcceptTransitGatewayPeeringAttachmentCommandInput,
  type AcceptTransitGatewayPeeringAttachmentCommandOutput,
  AcceptTransitGatewayPeeringAttachmentCommand,
} from "./commands/AcceptTransitGatewayPeeringAttachmentCommand";
import {
  type AcceptTransitGatewaySseConnectAttachmentCommandInput,
  type AcceptTransitGatewaySseConnectAttachmentCommandOutput,
  AcceptTransitGatewaySseConnectAttachmentCommand,
} from "./commands/AcceptTransitGatewaySseConnectAttachmentCommand";
import {
  type AcceptTransitGatewayVpcAttachmentCommandInput,
  type AcceptTransitGatewayVpcAttachmentCommandOutput,
  AcceptTransitGatewayVpcAttachmentCommand,
} from "./commands/AcceptTransitGatewayVpcAttachmentCommand";
import {
  type AcceptVpcEndpointConnectionsCommandInput,
  type AcceptVpcEndpointConnectionsCommandOutput,
  AcceptVpcEndpointConnectionsCommand,
} from "./commands/AcceptVpcEndpointConnectionsCommand";
import {
  type AcceptVpcPeeringConnectionCommandInput,
  type AcceptVpcPeeringConnectionCommandOutput,
  AcceptVpcPeeringConnectionCommand,
} from "./commands/AcceptVpcPeeringConnectionCommand";
import {
  type AdvertiseByoipCidrCommandInput,
  type AdvertiseByoipCidrCommandOutput,
  AdvertiseByoipCidrCommand,
} from "./commands/AdvertiseByoipCidrCommand";
import {
  type AllocateAddressCommandInput,
  type AllocateAddressCommandOutput,
  AllocateAddressCommand,
} from "./commands/AllocateAddressCommand";
import {
  type AllocateHostsCommandInput,
  type AllocateHostsCommandOutput,
  AllocateHostsCommand,
} from "./commands/AllocateHostsCommand";
import {
  type AllocateIpamPoolCidrCommandInput,
  type AllocateIpamPoolCidrCommandOutput,
  AllocateIpamPoolCidrCommand,
} from "./commands/AllocateIpamPoolCidrCommand";
import {
  type ApplySecurityGroupsToClientVpnTargetNetworkCommandInput,
  type ApplySecurityGroupsToClientVpnTargetNetworkCommandOutput,
  ApplySecurityGroupsToClientVpnTargetNetworkCommand,
} from "./commands/ApplySecurityGroupsToClientVpnTargetNetworkCommand";
import {
  type AssignIpv6AddressesCommandInput,
  type AssignIpv6AddressesCommandOutput,
  AssignIpv6AddressesCommand,
} from "./commands/AssignIpv6AddressesCommand";
import {
  type AssignPrivateIpAddressesCommandInput,
  type AssignPrivateIpAddressesCommandOutput,
  AssignPrivateIpAddressesCommand,
} from "./commands/AssignPrivateIpAddressesCommand";
import {
  type AssignPrivateNatGatewayAddressCommandInput,
  type AssignPrivateNatGatewayAddressCommandOutput,
  AssignPrivateNatGatewayAddressCommand,
} from "./commands/AssignPrivateNatGatewayAddressCommand";
import {
  type AssociateAddressCommandInput,
  type AssociateAddressCommandOutput,
  AssociateAddressCommand,
} from "./commands/AssociateAddressCommand";
import {
  type AssociateApplicationStatusCheckCommandInput,
  type AssociateApplicationStatusCheckCommandOutput,
  AssociateApplicationStatusCheckCommand,
} from "./commands/AssociateApplicationStatusCheckCommand";
import {
  type AssociateCapacityReservationBillingOwnerCommandInput,
  type AssociateCapacityReservationBillingOwnerCommandOutput,
  AssociateCapacityReservationBillingOwnerCommand,
} from "./commands/AssociateCapacityReservationBillingOwnerCommand";
import {
  type AssociateClientVpnTargetNetworkCommandInput,
  type AssociateClientVpnTargetNetworkCommandOutput,
  AssociateClientVpnTargetNetworkCommand,
} from "./commands/AssociateClientVpnTargetNetworkCommand";
import {
  type AssociateDhcpOptionsCommandInput,
  type AssociateDhcpOptionsCommandOutput,
  AssociateDhcpOptionsCommand,
} from "./commands/AssociateDhcpOptionsCommand";
import {
  type AssociateEnclaveCertificateIamRoleCommandInput,
  type AssociateEnclaveCertificateIamRoleCommandOutput,
  AssociateEnclaveCertificateIamRoleCommand,
} from "./commands/AssociateEnclaveCertificateIamRoleCommand";
import {
  type AssociateIamInstanceProfileCommandInput,
  type AssociateIamInstanceProfileCommandOutput,
  AssociateIamInstanceProfileCommand,
} from "./commands/AssociateIamInstanceProfileCommand";
import {
  type AssociateInstanceEventWindowCommandInput,
  type AssociateInstanceEventWindowCommandOutput,
  AssociateInstanceEventWindowCommand,
} from "./commands/AssociateInstanceEventWindowCommand";
import {
  type AssociateIpamByoasnCommandInput,
  type AssociateIpamByoasnCommandOutput,
  AssociateIpamByoasnCommand,
} from "./commands/AssociateIpamByoasnCommand";
import {
  type AssociateIpamResourceDiscoveryCommandInput,
  type AssociateIpamResourceDiscoveryCommandOutput,
  AssociateIpamResourceDiscoveryCommand,
} from "./commands/AssociateIpamResourceDiscoveryCommand";
import {
  type AssociateKmsKeyIdCommandInput,
  type AssociateKmsKeyIdCommandOutput,
  AssociateKmsKeyIdCommand,
} from "./commands/AssociateKmsKeyIdCommand";
import {
  type AssociateNatGatewayAddressCommandInput,
  type AssociateNatGatewayAddressCommandOutput,
  AssociateNatGatewayAddressCommand,
} from "./commands/AssociateNatGatewayAddressCommand";
import {
  type AssociateNetworkingFlexCostAllocationPolicyCommandInput,
  type AssociateNetworkingFlexCostAllocationPolicyCommandOutput,
  AssociateNetworkingFlexCostAllocationPolicyCommand,
} from "./commands/AssociateNetworkingFlexCostAllocationPolicyCommand";
import {
  type AssociateRouteServerCommandInput,
  type AssociateRouteServerCommandOutput,
  AssociateRouteServerCommand,
} from "./commands/AssociateRouteServerCommand";
import {
  type AssociateRouteTableCommandInput,
  type AssociateRouteTableCommandOutput,
  AssociateRouteTableCommand,
} from "./commands/AssociateRouteTableCommand";
import {
  type AssociateSecurityGroupVpcCommandInput,
  type AssociateSecurityGroupVpcCommandOutput,
  AssociateSecurityGroupVpcCommand,
} from "./commands/AssociateSecurityGroupVpcCommand";
import {
  type AssociateSubnetCidrBlockCommandInput,
  type AssociateSubnetCidrBlockCommandOutput,
  AssociateSubnetCidrBlockCommand,
} from "./commands/AssociateSubnetCidrBlockCommand";
import {
  type AssociateTransitGatewayMulticastDomainCommandInput,
  type AssociateTransitGatewayMulticastDomainCommandOutput,
  AssociateTransitGatewayMulticastDomainCommand,
} from "./commands/AssociateTransitGatewayMulticastDomainCommand";
import {
  type AssociateTransitGatewayPolicyTableCommandInput,
  type AssociateTransitGatewayPolicyTableCommandOutput,
  AssociateTransitGatewayPolicyTableCommand,
} from "./commands/AssociateTransitGatewayPolicyTableCommand";
import {
  type AssociateTransitGatewayRouteTableCommandInput,
  type AssociateTransitGatewayRouteTableCommandOutput,
  AssociateTransitGatewayRouteTableCommand,
} from "./commands/AssociateTransitGatewayRouteTableCommand";
import {
  type AssociateTrunkInterfaceCommandInput,
  type AssociateTrunkInterfaceCommandOutput,
  AssociateTrunkInterfaceCommand,
} from "./commands/AssociateTrunkInterfaceCommand";
import {
  type AssociateVpcCidrBlockCommandInput,
  type AssociateVpcCidrBlockCommandOutput,
  AssociateVpcCidrBlockCommand,
} from "./commands/AssociateVpcCidrBlockCommand";
import {
  type AttachClassicLinkVpcCommandInput,
  type AttachClassicLinkVpcCommandOutput,
  AttachClassicLinkVpcCommand,
} from "./commands/AttachClassicLinkVpcCommand";
import {
  type AttachImageWatermarkCommandInput,
  type AttachImageWatermarkCommandOutput,
  AttachImageWatermarkCommand,
} from "./commands/AttachImageWatermarkCommand";
import {
  type AttachInternetGatewayCommandInput,
  type AttachInternetGatewayCommandOutput,
  AttachInternetGatewayCommand,
} from "./commands/AttachInternetGatewayCommand";
import {
  type AttachNetworkInterfaceCommandInput,
  type AttachNetworkInterfaceCommandOutput,
  AttachNetworkInterfaceCommand,
} from "./commands/AttachNetworkInterfaceCommand";
import {
  type AttachVerifiedAccessTrustProviderCommandInput,
  type AttachVerifiedAccessTrustProviderCommandOutput,
  AttachVerifiedAccessTrustProviderCommand,
} from "./commands/AttachVerifiedAccessTrustProviderCommand";
import {
  type AttachVolumeCommandInput,
  type AttachVolumeCommandOutput,
  AttachVolumeCommand,
} from "./commands/AttachVolumeCommand";
import {
  type AttachVpnGatewayCommandInput,
  type AttachVpnGatewayCommandOutput,
  AttachVpnGatewayCommand,
} from "./commands/AttachVpnGatewayCommand";
import {
  type AuthorizeClientVpnIngressCommandInput,
  type AuthorizeClientVpnIngressCommandOutput,
  AuthorizeClientVpnIngressCommand,
} from "./commands/AuthorizeClientVpnIngressCommand";
import {
  type AuthorizeSecurityGroupEgressCommandInput,
  type AuthorizeSecurityGroupEgressCommandOutput,
  AuthorizeSecurityGroupEgressCommand,
} from "./commands/AuthorizeSecurityGroupEgressCommand";
import {
  type AuthorizeSecurityGroupIngressCommandInput,
  type AuthorizeSecurityGroupIngressCommandOutput,
  AuthorizeSecurityGroupIngressCommand,
} from "./commands/AuthorizeSecurityGroupIngressCommand";
import {
  type BatchModifyIpamRoutingPolicyRegistrationsCommandInput,
  type BatchModifyIpamRoutingPolicyRegistrationsCommandOutput,
  BatchModifyIpamRoutingPolicyRegistrationsCommand,
} from "./commands/BatchModifyIpamRoutingPolicyRegistrationsCommand";
import {
  type BundleInstanceCommandInput,
  type BundleInstanceCommandOutput,
  BundleInstanceCommand,
} from "./commands/BundleInstanceCommand";
import {
  type CancelBundleTaskCommandInput,
  type CancelBundleTaskCommandOutput,
  CancelBundleTaskCommand,
} from "./commands/CancelBundleTaskCommand";
import {
  type CancelCapacityReservationCommandInput,
  type CancelCapacityReservationCommandOutput,
  CancelCapacityReservationCommand,
} from "./commands/CancelCapacityReservationCommand";
import {
  type CancelCapacityReservationFleetsCommandInput,
  type CancelCapacityReservationFleetsCommandOutput,
  CancelCapacityReservationFleetsCommand,
} from "./commands/CancelCapacityReservationFleetsCommand";
import {
  type CancelConversionTaskCommandInput,
  type CancelConversionTaskCommandOutput,
  CancelConversionTaskCommand,
} from "./commands/CancelConversionTaskCommand";
import {
  type CancelDeclarativePoliciesReportCommandInput,
  type CancelDeclarativePoliciesReportCommandOutput,
  CancelDeclarativePoliciesReportCommand,
} from "./commands/CancelDeclarativePoliciesReportCommand";
import {
  type CancelExportTaskCommandInput,
  type CancelExportTaskCommandOutput,
  CancelExportTaskCommand,
} from "./commands/CancelExportTaskCommand";
import {
  type CancelImageLaunchPermissionCommandInput,
  type CancelImageLaunchPermissionCommandOutput,
  CancelImageLaunchPermissionCommand,
} from "./commands/CancelImageLaunchPermissionCommand";
import {
  type CancelImportTaskCommandInput,
  type CancelImportTaskCommandOutput,
  CancelImportTaskCommand,
} from "./commands/CancelImportTaskCommand";
import {
  type CancelReservedInstancesListingCommandInput,
  type CancelReservedInstancesListingCommandOutput,
  CancelReservedInstancesListingCommand,
} from "./commands/CancelReservedInstancesListingCommand";
import {
  type CancelSpotFleetRequestsCommandInput,
  type CancelSpotFleetRequestsCommandOutput,
  CancelSpotFleetRequestsCommand,
} from "./commands/CancelSpotFleetRequestsCommand";
import {
  type CancelSpotInstanceRequestsCommandInput,
  type CancelSpotInstanceRequestsCommandOutput,
  CancelSpotInstanceRequestsCommand,
} from "./commands/CancelSpotInstanceRequestsCommand";
import {
  type ConfirmProductInstanceCommandInput,
  type ConfirmProductInstanceCommandOutput,
  ConfirmProductInstanceCommand,
} from "./commands/ConfirmProductInstanceCommand";
import {
  type CopyFpgaImageCommandInput,
  type CopyFpgaImageCommandOutput,
  CopyFpgaImageCommand,
} from "./commands/CopyFpgaImageCommand";
import { type CopyImageCommandInput, type CopyImageCommandOutput, CopyImageCommand } from "./commands/CopyImageCommand";
import {
  type CopySnapshotCommandInput,
  type CopySnapshotCommandOutput,
  CopySnapshotCommand,
} from "./commands/CopySnapshotCommand";
import {
  type CopyVolumesCommandInput,
  type CopyVolumesCommandOutput,
  CopyVolumesCommand,
} from "./commands/CopyVolumesCommand";
import {
  type CreateApplicationStatusCheckCommandInput,
  type CreateApplicationStatusCheckCommandOutput,
  CreateApplicationStatusCheckCommand,
} from "./commands/CreateApplicationStatusCheckCommand";
import {
  type CreateCapacityManagerDataExportCommandInput,
  type CreateCapacityManagerDataExportCommandOutput,
  CreateCapacityManagerDataExportCommand,
} from "./commands/CreateCapacityManagerDataExportCommand";
import {
  type CreateCapacityReservationBySplittingCommandInput,
  type CreateCapacityReservationBySplittingCommandOutput,
  CreateCapacityReservationBySplittingCommand,
} from "./commands/CreateCapacityReservationBySplittingCommand";
import {
  type CreateCapacityReservationCancellationQuoteCommandInput,
  type CreateCapacityReservationCancellationQuoteCommandOutput,
  CreateCapacityReservationCancellationQuoteCommand,
} from "./commands/CreateCapacityReservationCancellationQuoteCommand";
import {
  type CreateCapacityReservationCommandInput,
  type CreateCapacityReservationCommandOutput,
  CreateCapacityReservationCommand,
} from "./commands/CreateCapacityReservationCommand";
import {
  type CreateCapacityReservationDateChangeQuoteCommandInput,
  type CreateCapacityReservationDateChangeQuoteCommandOutput,
  CreateCapacityReservationDateChangeQuoteCommand,
} from "./commands/CreateCapacityReservationDateChangeQuoteCommand";
import {
  type CreateCapacityReservationFleetCommandInput,
  type CreateCapacityReservationFleetCommandOutput,
  CreateCapacityReservationFleetCommand,
} from "./commands/CreateCapacityReservationFleetCommand";
import {
  type CreateCarrierGatewayCommandInput,
  type CreateCarrierGatewayCommandOutput,
  CreateCarrierGatewayCommand,
} from "./commands/CreateCarrierGatewayCommand";
import {
  type CreateClientVpnEndpointCommandInput,
  type CreateClientVpnEndpointCommandOutput,
  CreateClientVpnEndpointCommand,
} from "./commands/CreateClientVpnEndpointCommand";
import {
  type CreateClientVpnRouteCommandInput,
  type CreateClientVpnRouteCommandOutput,
  CreateClientVpnRouteCommand,
} from "./commands/CreateClientVpnRouteCommand";
import {
  type CreateCoipCidrCommandInput,
  type CreateCoipCidrCommandOutput,
  CreateCoipCidrCommand,
} from "./commands/CreateCoipCidrCommand";
import {
  type CreateCoipPoolCommandInput,
  type CreateCoipPoolCommandOutput,
  CreateCoipPoolCommand,
} from "./commands/CreateCoipPoolCommand";
import {
  type CreateCustomerGatewayCommandInput,
  type CreateCustomerGatewayCommandOutput,
  CreateCustomerGatewayCommand,
} from "./commands/CreateCustomerGatewayCommand";
import {
  type CreateDefaultSubnetCommandInput,
  type CreateDefaultSubnetCommandOutput,
  CreateDefaultSubnetCommand,
} from "./commands/CreateDefaultSubnetCommand";
import {
  type CreateDefaultVpcCommandInput,
  type CreateDefaultVpcCommandOutput,
  CreateDefaultVpcCommand,
} from "./commands/CreateDefaultVpcCommand";
import {
  type CreateDelegateMacVolumeOwnershipTaskCommandInput,
  type CreateDelegateMacVolumeOwnershipTaskCommandOutput,
  CreateDelegateMacVolumeOwnershipTaskCommand,
} from "./commands/CreateDelegateMacVolumeOwnershipTaskCommand";
import {
  type CreateDhcpOptionsCommandInput,
  type CreateDhcpOptionsCommandOutput,
  CreateDhcpOptionsCommand,
} from "./commands/CreateDhcpOptionsCommand";
import {
  type CreateEgressOnlyInternetGatewayCommandInput,
  type CreateEgressOnlyInternetGatewayCommandOutput,
  CreateEgressOnlyInternetGatewayCommand,
} from "./commands/CreateEgressOnlyInternetGatewayCommand";
import {
  type CreateFleetCommandInput,
  type CreateFleetCommandOutput,
  CreateFleetCommand,
} from "./commands/CreateFleetCommand";
import {
  type CreateFlowLogsCommandInput,
  type CreateFlowLogsCommandOutput,
  CreateFlowLogsCommand,
} from "./commands/CreateFlowLogsCommand";
import {
  type CreateFpgaImageCommandInput,
  type CreateFpgaImageCommandOutput,
  CreateFpgaImageCommand,
} from "./commands/CreateFpgaImageCommand";
import {
  type CreateImageCommandInput,
  type CreateImageCommandOutput,
  CreateImageCommand,
} from "./commands/CreateImageCommand";
import {
  type CreateImageUsageReportCommandInput,
  type CreateImageUsageReportCommandOutput,
  CreateImageUsageReportCommand,
} from "./commands/CreateImageUsageReportCommand";
import {
  type CreateInstanceConnectEndpointCommandInput,
  type CreateInstanceConnectEndpointCommandOutput,
  CreateInstanceConnectEndpointCommand,
} from "./commands/CreateInstanceConnectEndpointCommand";
import {
  type CreateInstanceEventWindowCommandInput,
  type CreateInstanceEventWindowCommandOutput,
  CreateInstanceEventWindowCommand,
} from "./commands/CreateInstanceEventWindowCommand";
import {
  type CreateInstanceExportTaskCommandInput,
  type CreateInstanceExportTaskCommandOutput,
  CreateInstanceExportTaskCommand,
} from "./commands/CreateInstanceExportTaskCommand";
import {
  type CreateInternetGatewayCommandInput,
  type CreateInternetGatewayCommandOutput,
  CreateInternetGatewayCommand,
} from "./commands/CreateInternetGatewayCommand";
import {
  type CreateInterruptibleCapacityReservationAllocationCommandInput,
  type CreateInterruptibleCapacityReservationAllocationCommandOutput,
  CreateInterruptibleCapacityReservationAllocationCommand,
} from "./commands/CreateInterruptibleCapacityReservationAllocationCommand";
import {
  type CreateIpamCommandInput,
  type CreateIpamCommandOutput,
  CreateIpamCommand,
} from "./commands/CreateIpamCommand";
import {
  type CreateIpamExternalResourceVerificationTokenCommandInput,
  type CreateIpamExternalResourceVerificationTokenCommandOutput,
  CreateIpamExternalResourceVerificationTokenCommand,
} from "./commands/CreateIpamExternalResourceVerificationTokenCommand";
import {
  type CreateIpamInternetRegistryAssociationCommandInput,
  type CreateIpamInternetRegistryAssociationCommandOutput,
  CreateIpamInternetRegistryAssociationCommand,
} from "./commands/CreateIpamInternetRegistryAssociationCommand";
import {
  type CreateIpamPolicyCommandInput,
  type CreateIpamPolicyCommandOutput,
  CreateIpamPolicyCommand,
} from "./commands/CreateIpamPolicyCommand";
import {
  type CreateIpamPoolCommandInput,
  type CreateIpamPoolCommandOutput,
  CreateIpamPoolCommand,
} from "./commands/CreateIpamPoolCommand";
import {
  type CreateIpamPrefixListResolverCommandInput,
  type CreateIpamPrefixListResolverCommandOutput,
  CreateIpamPrefixListResolverCommand,
} from "./commands/CreateIpamPrefixListResolverCommand";
import {
  type CreateIpamPrefixListResolverTargetCommandInput,
  type CreateIpamPrefixListResolverTargetCommandOutput,
  CreateIpamPrefixListResolverTargetCommand,
} from "./commands/CreateIpamPrefixListResolverTargetCommand";
import {
  type CreateIpamResourceDiscoveryCommandInput,
  type CreateIpamResourceDiscoveryCommandOutput,
  CreateIpamResourceDiscoveryCommand,
} from "./commands/CreateIpamResourceDiscoveryCommand";
import {
  type CreateIpamRoutingPolicyRegistrationCommandInput,
  type CreateIpamRoutingPolicyRegistrationCommandOutput,
  CreateIpamRoutingPolicyRegistrationCommand,
} from "./commands/CreateIpamRoutingPolicyRegistrationCommand";
import {
  type CreateIpamScopeCommandInput,
  type CreateIpamScopeCommandOutput,
  CreateIpamScopeCommand,
} from "./commands/CreateIpamScopeCommand";
import {
  type CreateKeyPairCommandInput,
  type CreateKeyPairCommandOutput,
  CreateKeyPairCommand,
} from "./commands/CreateKeyPairCommand";
import {
  type CreateLaunchTemplateCommandInput,
  type CreateLaunchTemplateCommandOutput,
  CreateLaunchTemplateCommand,
} from "./commands/CreateLaunchTemplateCommand";
import {
  type CreateLaunchTemplateVersionCommandInput,
  type CreateLaunchTemplateVersionCommandOutput,
  CreateLaunchTemplateVersionCommand,
} from "./commands/CreateLaunchTemplateVersionCommand";
import {
  type CreateLocalGatewayRouteCommandInput,
  type CreateLocalGatewayRouteCommandOutput,
  CreateLocalGatewayRouteCommand,
} from "./commands/CreateLocalGatewayRouteCommand";
import {
  type CreateLocalGatewayRouteTableCommandInput,
  type CreateLocalGatewayRouteTableCommandOutput,
  CreateLocalGatewayRouteTableCommand,
} from "./commands/CreateLocalGatewayRouteTableCommand";
import {
  type CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
  type CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput,
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand,
} from "./commands/CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand";
import {
  type CreateLocalGatewayRouteTableVpcAssociationCommandInput,
  type CreateLocalGatewayRouteTableVpcAssociationCommandOutput,
  CreateLocalGatewayRouteTableVpcAssociationCommand,
} from "./commands/CreateLocalGatewayRouteTableVpcAssociationCommand";
import {
  type CreateLocalGatewayVirtualInterfaceCommandInput,
  type CreateLocalGatewayVirtualInterfaceCommandOutput,
  CreateLocalGatewayVirtualInterfaceCommand,
} from "./commands/CreateLocalGatewayVirtualInterfaceCommand";
import {
  type CreateLocalGatewayVirtualInterfaceGroupCommandInput,
  type CreateLocalGatewayVirtualInterfaceGroupCommandOutput,
  CreateLocalGatewayVirtualInterfaceGroupCommand,
} from "./commands/CreateLocalGatewayVirtualInterfaceGroupCommand";
import {
  type CreateMacSystemIntegrityProtectionModificationTaskCommandInput,
  type CreateMacSystemIntegrityProtectionModificationTaskCommandOutput,
  CreateMacSystemIntegrityProtectionModificationTaskCommand,
} from "./commands/CreateMacSystemIntegrityProtectionModificationTaskCommand";
import {
  type CreateManagedPrefixListCommandInput,
  type CreateManagedPrefixListCommandOutput,
  CreateManagedPrefixListCommand,
} from "./commands/CreateManagedPrefixListCommand";
import {
  type CreateMetricCategoryCommandInput,
  type CreateMetricCategoryCommandOutput,
  CreateMetricCategoryCommand,
} from "./commands/CreateMetricCategoryCommand";
import {
  type CreateNatGatewayCommandInput,
  type CreateNatGatewayCommandOutput,
  CreateNatGatewayCommand,
} from "./commands/CreateNatGatewayCommand";
import {
  type CreateNetworkAclCommandInput,
  type CreateNetworkAclCommandOutput,
  CreateNetworkAclCommand,
} from "./commands/CreateNetworkAclCommand";
import {
  type CreateNetworkAclEntryCommandInput,
  type CreateNetworkAclEntryCommandOutput,
  CreateNetworkAclEntryCommand,
} from "./commands/CreateNetworkAclEntryCommand";
import {
  type CreateNetworkingFlexCostAllocationPolicyCommandInput,
  type CreateNetworkingFlexCostAllocationPolicyCommandOutput,
  CreateNetworkingFlexCostAllocationPolicyCommand,
} from "./commands/CreateNetworkingFlexCostAllocationPolicyCommand";
import {
  type CreateNetworkInsightsAccessScopeCommandInput,
  type CreateNetworkInsightsAccessScopeCommandOutput,
  CreateNetworkInsightsAccessScopeCommand,
} from "./commands/CreateNetworkInsightsAccessScopeCommand";
import {
  type CreateNetworkInsightsPathCommandInput,
  type CreateNetworkInsightsPathCommandOutput,
  CreateNetworkInsightsPathCommand,
} from "./commands/CreateNetworkInsightsPathCommand";
import {
  type CreateNetworkInterfaceCommandInput,
  type CreateNetworkInterfaceCommandOutput,
  CreateNetworkInterfaceCommand,
} from "./commands/CreateNetworkInterfaceCommand";
import {
  type CreateNetworkInterfacePermissionCommandInput,
  type CreateNetworkInterfacePermissionCommandOutput,
  CreateNetworkInterfacePermissionCommand,
} from "./commands/CreateNetworkInterfacePermissionCommand";
import {
  type CreatePlacementGroupCommandInput,
  type CreatePlacementGroupCommandOutput,
  CreatePlacementGroupCommand,
} from "./commands/CreatePlacementGroupCommand";
import {
  type CreatePublicIpv4PoolCommandInput,
  type CreatePublicIpv4PoolCommandOutput,
  CreatePublicIpv4PoolCommand,
} from "./commands/CreatePublicIpv4PoolCommand";
import {
  type CreateReplaceRootVolumeTaskCommandInput,
  type CreateReplaceRootVolumeTaskCommandOutput,
  CreateReplaceRootVolumeTaskCommand,
} from "./commands/CreateReplaceRootVolumeTaskCommand";
import {
  type CreateReservedInstancesListingCommandInput,
  type CreateReservedInstancesListingCommandOutput,
  CreateReservedInstancesListingCommand,
} from "./commands/CreateReservedInstancesListingCommand";
import {
  type CreateRestoreImageTaskCommandInput,
  type CreateRestoreImageTaskCommandOutput,
  CreateRestoreImageTaskCommand,
} from "./commands/CreateRestoreImageTaskCommand";
import {
  type CreateRouteCommandInput,
  type CreateRouteCommandOutput,
  CreateRouteCommand,
} from "./commands/CreateRouteCommand";
import {
  type CreateRouteServerCommandInput,
  type CreateRouteServerCommandOutput,
  CreateRouteServerCommand,
} from "./commands/CreateRouteServerCommand";
import {
  type CreateRouteServerEndpointCommandInput,
  type CreateRouteServerEndpointCommandOutput,
  CreateRouteServerEndpointCommand,
} from "./commands/CreateRouteServerEndpointCommand";
import {
  type CreateRouteServerPeerCommandInput,
  type CreateRouteServerPeerCommandOutput,
  CreateRouteServerPeerCommand,
} from "./commands/CreateRouteServerPeerCommand";
import {
  type CreateRouteTableCommandInput,
  type CreateRouteTableCommandOutput,
  CreateRouteTableCommand,
} from "./commands/CreateRouteTableCommand";
import {
  type CreateSecondaryNetworkAclAssociationCommandInput,
  type CreateSecondaryNetworkAclAssociationCommandOutput,
  CreateSecondaryNetworkAclAssociationCommand,
} from "./commands/CreateSecondaryNetworkAclAssociationCommand";
import {
  type CreateSecondaryNetworkAclCommandInput,
  type CreateSecondaryNetworkAclCommandOutput,
  CreateSecondaryNetworkAclCommand,
} from "./commands/CreateSecondaryNetworkAclCommand";
import {
  type CreateSecondaryNetworkAclEntriesCommandInput,
  type CreateSecondaryNetworkAclEntriesCommandOutput,
  CreateSecondaryNetworkAclEntriesCommand,
} from "./commands/CreateSecondaryNetworkAclEntriesCommand";
import {
  type CreateSecondaryNetworkCommandInput,
  type CreateSecondaryNetworkCommandOutput,
  CreateSecondaryNetworkCommand,
} from "./commands/CreateSecondaryNetworkCommand";
import {
  type CreateSecondarySubnetCommandInput,
  type CreateSecondarySubnetCommandOutput,
  CreateSecondarySubnetCommand,
} from "./commands/CreateSecondarySubnetCommand";
import {
  type CreateSecurityGroupCommandInput,
  type CreateSecurityGroupCommandOutput,
  CreateSecurityGroupCommand,
} from "./commands/CreateSecurityGroupCommand";
import {
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateSnapshotCommand,
} from "./commands/CreateSnapshotCommand";
import {
  type CreateSnapshotsCommandInput,
  type CreateSnapshotsCommandOutput,
  CreateSnapshotsCommand,
} from "./commands/CreateSnapshotsCommand";
import {
  type CreateSpotDatafeedSubscriptionCommandInput,
  type CreateSpotDatafeedSubscriptionCommandOutput,
  CreateSpotDatafeedSubscriptionCommand,
} from "./commands/CreateSpotDatafeedSubscriptionCommand";
import {
  type CreateStoreImageTaskCommandInput,
  type CreateStoreImageTaskCommandOutput,
  CreateStoreImageTaskCommand,
} from "./commands/CreateStoreImageTaskCommand";
import {
  type CreateSubnetCidrReservationCommandInput,
  type CreateSubnetCidrReservationCommandOutput,
  CreateSubnetCidrReservationCommand,
} from "./commands/CreateSubnetCidrReservationCommand";
import {
  type CreateSubnetCommandInput,
  type CreateSubnetCommandOutput,
  CreateSubnetCommand,
} from "./commands/CreateSubnetCommand";
import {
  type CreateTagsCommandInput,
  type CreateTagsCommandOutput,
  CreateTagsCommand,
} from "./commands/CreateTagsCommand";
import {
  type CreateTrafficMirrorFilterCommandInput,
  type CreateTrafficMirrorFilterCommandOutput,
  CreateTrafficMirrorFilterCommand,
} from "./commands/CreateTrafficMirrorFilterCommand";
import {
  type CreateTrafficMirrorFilterRuleCommandInput,
  type CreateTrafficMirrorFilterRuleCommandOutput,
  CreateTrafficMirrorFilterRuleCommand,
} from "./commands/CreateTrafficMirrorFilterRuleCommand";
import {
  type CreateTrafficMirrorSessionCommandInput,
  type CreateTrafficMirrorSessionCommandOutput,
  CreateTrafficMirrorSessionCommand,
} from "./commands/CreateTrafficMirrorSessionCommand";
import {
  type CreateTrafficMirrorTargetCommandInput,
  type CreateTrafficMirrorTargetCommandOutput,
  CreateTrafficMirrorTargetCommand,
} from "./commands/CreateTrafficMirrorTargetCommand";
import {
  type CreateTransitGatewayCommandInput,
  type CreateTransitGatewayCommandOutput,
  CreateTransitGatewayCommand,
} from "./commands/CreateTransitGatewayCommand";
import {
  type CreateTransitGatewayConnectCommandInput,
  type CreateTransitGatewayConnectCommandOutput,
  CreateTransitGatewayConnectCommand,
} from "./commands/CreateTransitGatewayConnectCommand";
import {
  type CreateTransitGatewayConnectPeerCommandInput,
  type CreateTransitGatewayConnectPeerCommandOutput,
  CreateTransitGatewayConnectPeerCommand,
} from "./commands/CreateTransitGatewayConnectPeerCommand";
import {
  type CreateTransitGatewayMeteringPolicyCommandInput,
  type CreateTransitGatewayMeteringPolicyCommandOutput,
  CreateTransitGatewayMeteringPolicyCommand,
} from "./commands/CreateTransitGatewayMeteringPolicyCommand";
import {
  type CreateTransitGatewayMeteringPolicyEntryCommandInput,
  type CreateTransitGatewayMeteringPolicyEntryCommandOutput,
  CreateTransitGatewayMeteringPolicyEntryCommand,
} from "./commands/CreateTransitGatewayMeteringPolicyEntryCommand";
import {
  type CreateTransitGatewayMulticastDomainCommandInput,
  type CreateTransitGatewayMulticastDomainCommandOutput,
  CreateTransitGatewayMulticastDomainCommand,
} from "./commands/CreateTransitGatewayMulticastDomainCommand";
import {
  type CreateTransitGatewayNetworkFunctionAttachmentCommandInput,
  type CreateTransitGatewayNetworkFunctionAttachmentCommandOutput,
  CreateTransitGatewayNetworkFunctionAttachmentCommand,
} from "./commands/CreateTransitGatewayNetworkFunctionAttachmentCommand";
import {
  type CreateTransitGatewayPeeringAttachmentCommandInput,
  type CreateTransitGatewayPeeringAttachmentCommandOutput,
  CreateTransitGatewayPeeringAttachmentCommand,
} from "./commands/CreateTransitGatewayPeeringAttachmentCommand";
import {
  type CreateTransitGatewayPolicyTableCommandInput,
  type CreateTransitGatewayPolicyTableCommandOutput,
  CreateTransitGatewayPolicyTableCommand,
} from "./commands/CreateTransitGatewayPolicyTableCommand";
import {
  type CreateTransitGatewayPolicyTableEntryCommandInput,
  type CreateTransitGatewayPolicyTableEntryCommandOutput,
  CreateTransitGatewayPolicyTableEntryCommand,
} from "./commands/CreateTransitGatewayPolicyTableEntryCommand";
import {
  type CreateTransitGatewayPrefixListReferenceCommandInput,
  type CreateTransitGatewayPrefixListReferenceCommandOutput,
  CreateTransitGatewayPrefixListReferenceCommand,
} from "./commands/CreateTransitGatewayPrefixListReferenceCommand";
import {
  type CreateTransitGatewayRouteCommandInput,
  type CreateTransitGatewayRouteCommandOutput,
  CreateTransitGatewayRouteCommand,
} from "./commands/CreateTransitGatewayRouteCommand";
import {
  type CreateTransitGatewayRouteTableAnnouncementCommandInput,
  type CreateTransitGatewayRouteTableAnnouncementCommandOutput,
  CreateTransitGatewayRouteTableAnnouncementCommand,
} from "./commands/CreateTransitGatewayRouteTableAnnouncementCommand";
import {
  type CreateTransitGatewayRouteTableCommandInput,
  type CreateTransitGatewayRouteTableCommandOutput,
  CreateTransitGatewayRouteTableCommand,
} from "./commands/CreateTransitGatewayRouteTableCommand";
import {
  type CreateTransitGatewayVpcAttachmentCommandInput,
  type CreateTransitGatewayVpcAttachmentCommandOutput,
  CreateTransitGatewayVpcAttachmentCommand,
} from "./commands/CreateTransitGatewayVpcAttachmentCommand";
import {
  type CreateVerifiedAccessEndpointCommandInput,
  type CreateVerifiedAccessEndpointCommandOutput,
  CreateVerifiedAccessEndpointCommand,
} from "./commands/CreateVerifiedAccessEndpointCommand";
import {
  type CreateVerifiedAccessGroupCommandInput,
  type CreateVerifiedAccessGroupCommandOutput,
  CreateVerifiedAccessGroupCommand,
} from "./commands/CreateVerifiedAccessGroupCommand";
import {
  type CreateVerifiedAccessInstanceCommandInput,
  type CreateVerifiedAccessInstanceCommandOutput,
  CreateVerifiedAccessInstanceCommand,
} from "./commands/CreateVerifiedAccessInstanceCommand";
import {
  type CreateVerifiedAccessTrustProviderCommandInput,
  type CreateVerifiedAccessTrustProviderCommandOutput,
  CreateVerifiedAccessTrustProviderCommand,
} from "./commands/CreateVerifiedAccessTrustProviderCommand";
import {
  type CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
  type CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput,
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand,
} from "./commands/CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand";
import {
  type CreateVirtualEdgeNetworkGatewayCommandInput,
  type CreateVirtualEdgeNetworkGatewayCommandOutput,
  CreateVirtualEdgeNetworkGatewayCommand,
} from "./commands/CreateVirtualEdgeNetworkGatewayCommand";
import {
  type CreateVirtualEdgeNetworkGatewayRoutesCommandInput,
  type CreateVirtualEdgeNetworkGatewayRoutesCommandOutput,
  CreateVirtualEdgeNetworkGatewayRoutesCommand,
} from "./commands/CreateVirtualEdgeNetworkGatewayRoutesCommand";
import {
  type CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
  type CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput,
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand,
} from "./commands/CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand";
import {
  type CreateVirtualEdgeNetworkGatewayRouteTableCommandInput,
  type CreateVirtualEdgeNetworkGatewayRouteTableCommandOutput,
  CreateVirtualEdgeNetworkGatewayRouteTableCommand,
} from "./commands/CreateVirtualEdgeNetworkGatewayRouteTableCommand";
import {
  type CreateVirtualEdgeNetworkRouteServerPeerCommandInput,
  type CreateVirtualEdgeNetworkRouteServerPeerCommandOutput,
  CreateVirtualEdgeNetworkRouteServerPeerCommand,
} from "./commands/CreateVirtualEdgeNetworkRouteServerPeerCommand";
import {
  type CreateVolumeCommandInput,
  type CreateVolumeCommandOutput,
  CreateVolumeCommand,
} from "./commands/CreateVolumeCommand";
import {
  type CreateVpcBlockPublicAccessExclusionCommandInput,
  type CreateVpcBlockPublicAccessExclusionCommandOutput,
  CreateVpcBlockPublicAccessExclusionCommand,
} from "./commands/CreateVpcBlockPublicAccessExclusionCommand";
import { type CreateVpcCommandInput, type CreateVpcCommandOutput, CreateVpcCommand } from "./commands/CreateVpcCommand";
import {
  type CreateVpcEncryptionControlCommandInput,
  type CreateVpcEncryptionControlCommandOutput,
  CreateVpcEncryptionControlCommand,
} from "./commands/CreateVpcEncryptionControlCommand";
import {
  type CreateVpcEndpointCommandInput,
  type CreateVpcEndpointCommandOutput,
  CreateVpcEndpointCommand,
} from "./commands/CreateVpcEndpointCommand";
import {
  type CreateVpcEndpointConnectionNotificationCommandInput,
  type CreateVpcEndpointConnectionNotificationCommandOutput,
  CreateVpcEndpointConnectionNotificationCommand,
} from "./commands/CreateVpcEndpointConnectionNotificationCommand";
import {
  type CreateVpcEndpointServiceConfigurationCommandInput,
  type CreateVpcEndpointServiceConfigurationCommandOutput,
  CreateVpcEndpointServiceConfigurationCommand,
} from "./commands/CreateVpcEndpointServiceConfigurationCommand";
import {
  type CreateVpcPeeringConnectionCommandInput,
  type CreateVpcPeeringConnectionCommandOutput,
  CreateVpcPeeringConnectionCommand,
} from "./commands/CreateVpcPeeringConnectionCommand";
import {
  type CreateVpnConcentratorCommandInput,
  type CreateVpnConcentratorCommandOutput,
  CreateVpnConcentratorCommand,
} from "./commands/CreateVpnConcentratorCommand";
import {
  type CreateVpnConnectionCommandInput,
  type CreateVpnConnectionCommandOutput,
  CreateVpnConnectionCommand,
} from "./commands/CreateVpnConnectionCommand";
import {
  type CreateVpnConnectionRouteCommandInput,
  type CreateVpnConnectionRouteCommandOutput,
  CreateVpnConnectionRouteCommand,
} from "./commands/CreateVpnConnectionRouteCommand";
import {
  type CreateVpnGatewayCommandInput,
  type CreateVpnGatewayCommandOutput,
  CreateVpnGatewayCommand,
} from "./commands/CreateVpnGatewayCommand";
import {
  type DeleteApplicationStatusCheckCommandInput,
  type DeleteApplicationStatusCheckCommandOutput,
  DeleteApplicationStatusCheckCommand,
} from "./commands/DeleteApplicationStatusCheckCommand";
import {
  type DeleteCapacityManagerDataExportCommandInput,
  type DeleteCapacityManagerDataExportCommandOutput,
  DeleteCapacityManagerDataExportCommand,
} from "./commands/DeleteCapacityManagerDataExportCommand";
import {
  type DeleteCarrierGatewayCommandInput,
  type DeleteCarrierGatewayCommandOutput,
  DeleteCarrierGatewayCommand,
} from "./commands/DeleteCarrierGatewayCommand";
import {
  type DeleteClientVpnEndpointAuthorizationPolicyCommandInput,
  type DeleteClientVpnEndpointAuthorizationPolicyCommandOutput,
  DeleteClientVpnEndpointAuthorizationPolicyCommand,
} from "./commands/DeleteClientVpnEndpointAuthorizationPolicyCommand";
import {
  type DeleteClientVpnEndpointCommandInput,
  type DeleteClientVpnEndpointCommandOutput,
  DeleteClientVpnEndpointCommand,
} from "./commands/DeleteClientVpnEndpointCommand";
import {
  type DeleteClientVpnRouteCommandInput,
  type DeleteClientVpnRouteCommandOutput,
  DeleteClientVpnRouteCommand,
} from "./commands/DeleteClientVpnRouteCommand";
import {
  type DeleteCoipCidrCommandInput,
  type DeleteCoipCidrCommandOutput,
  DeleteCoipCidrCommand,
} from "./commands/DeleteCoipCidrCommand";
import {
  type DeleteCoipPoolCommandInput,
  type DeleteCoipPoolCommandOutput,
  DeleteCoipPoolCommand,
} from "./commands/DeleteCoipPoolCommand";
import {
  type DeleteCustomerGatewayCommandInput,
  type DeleteCustomerGatewayCommandOutput,
  DeleteCustomerGatewayCommand,
} from "./commands/DeleteCustomerGatewayCommand";
import {
  type DeleteDhcpOptionsCommandInput,
  type DeleteDhcpOptionsCommandOutput,
  DeleteDhcpOptionsCommand,
} from "./commands/DeleteDhcpOptionsCommand";
import {
  type DeleteEgressOnlyInternetGatewayCommandInput,
  type DeleteEgressOnlyInternetGatewayCommandOutput,
  DeleteEgressOnlyInternetGatewayCommand,
} from "./commands/DeleteEgressOnlyInternetGatewayCommand";
import {
  type DeleteFleetsCommandInput,
  type DeleteFleetsCommandOutput,
  DeleteFleetsCommand,
} from "./commands/DeleteFleetsCommand";
import {
  type DeleteFlowLogsCommandInput,
  type DeleteFlowLogsCommandOutput,
  DeleteFlowLogsCommand,
} from "./commands/DeleteFlowLogsCommand";
import {
  type DeleteFpgaImageCommandInput,
  type DeleteFpgaImageCommandOutput,
  DeleteFpgaImageCommand,
} from "./commands/DeleteFpgaImageCommand";
import {
  type DeleteImageUsageReportCommandInput,
  type DeleteImageUsageReportCommandOutput,
  DeleteImageUsageReportCommand,
} from "./commands/DeleteImageUsageReportCommand";
import {
  type DeleteInstanceConnectEndpointCommandInput,
  type DeleteInstanceConnectEndpointCommandOutput,
  DeleteInstanceConnectEndpointCommand,
} from "./commands/DeleteInstanceConnectEndpointCommand";
import {
  type DeleteInstanceEventWindowCommandInput,
  type DeleteInstanceEventWindowCommandOutput,
  DeleteInstanceEventWindowCommand,
} from "./commands/DeleteInstanceEventWindowCommand";
import {
  type DeleteInternetGatewayCommandInput,
  type DeleteInternetGatewayCommandOutput,
  DeleteInternetGatewayCommand,
} from "./commands/DeleteInternetGatewayCommand";
import {
  type DeleteIpamCommandInput,
  type DeleteIpamCommandOutput,
  DeleteIpamCommand,
} from "./commands/DeleteIpamCommand";
import {
  type DeleteIpamExternalResourceVerificationTokenCommandInput,
  type DeleteIpamExternalResourceVerificationTokenCommandOutput,
  DeleteIpamExternalResourceVerificationTokenCommand,
} from "./commands/DeleteIpamExternalResourceVerificationTokenCommand";
import {
  type DeleteIpamInternetRegistryAssociationCommandInput,
  type DeleteIpamInternetRegistryAssociationCommandOutput,
  DeleteIpamInternetRegistryAssociationCommand,
} from "./commands/DeleteIpamInternetRegistryAssociationCommand";
import {
  type DeleteIpamPolicyCommandInput,
  type DeleteIpamPolicyCommandOutput,
  DeleteIpamPolicyCommand,
} from "./commands/DeleteIpamPolicyCommand";
import {
  type DeleteIpamPoolCommandInput,
  type DeleteIpamPoolCommandOutput,
  DeleteIpamPoolCommand,
} from "./commands/DeleteIpamPoolCommand";
import {
  type DeleteIpamPrefixListResolverCommandInput,
  type DeleteIpamPrefixListResolverCommandOutput,
  DeleteIpamPrefixListResolverCommand,
} from "./commands/DeleteIpamPrefixListResolverCommand";
import {
  type DeleteIpamPrefixListResolverTargetCommandInput,
  type DeleteIpamPrefixListResolverTargetCommandOutput,
  DeleteIpamPrefixListResolverTargetCommand,
} from "./commands/DeleteIpamPrefixListResolverTargetCommand";
import {
  type DeleteIpamResourceDiscoveryCommandInput,
  type DeleteIpamResourceDiscoveryCommandOutput,
  DeleteIpamResourceDiscoveryCommand,
} from "./commands/DeleteIpamResourceDiscoveryCommand";
import {
  type DeleteIpamRoutingPolicyRegistrationCommandInput,
  type DeleteIpamRoutingPolicyRegistrationCommandOutput,
  DeleteIpamRoutingPolicyRegistrationCommand,
} from "./commands/DeleteIpamRoutingPolicyRegistrationCommand";
import {
  type DeleteIpamScopeCommandInput,
  type DeleteIpamScopeCommandOutput,
  DeleteIpamScopeCommand,
} from "./commands/DeleteIpamScopeCommand";
import {
  type DeleteKeyPairCommandInput,
  type DeleteKeyPairCommandOutput,
  DeleteKeyPairCommand,
} from "./commands/DeleteKeyPairCommand";
import {
  type DeleteLaunchTemplateCommandInput,
  type DeleteLaunchTemplateCommandOutput,
  DeleteLaunchTemplateCommand,
} from "./commands/DeleteLaunchTemplateCommand";
import {
  type DeleteLaunchTemplateVersionsCommandInput,
  type DeleteLaunchTemplateVersionsCommandOutput,
  DeleteLaunchTemplateVersionsCommand,
} from "./commands/DeleteLaunchTemplateVersionsCommand";
import {
  type DeleteLocalGatewayRouteCommandInput,
  type DeleteLocalGatewayRouteCommandOutput,
  DeleteLocalGatewayRouteCommand,
} from "./commands/DeleteLocalGatewayRouteCommand";
import {
  type DeleteLocalGatewayRouteTableCommandInput,
  type DeleteLocalGatewayRouteTableCommandOutput,
  DeleteLocalGatewayRouteTableCommand,
} from "./commands/DeleteLocalGatewayRouteTableCommand";
import {
  type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
  type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput,
  DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand,
} from "./commands/DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand";
import {
  type DeleteLocalGatewayRouteTableVpcAssociationCommandInput,
  type DeleteLocalGatewayRouteTableVpcAssociationCommandOutput,
  DeleteLocalGatewayRouteTableVpcAssociationCommand,
} from "./commands/DeleteLocalGatewayRouteTableVpcAssociationCommand";
import {
  type DeleteLocalGatewayVirtualInterfaceCommandInput,
  type DeleteLocalGatewayVirtualInterfaceCommandOutput,
  DeleteLocalGatewayVirtualInterfaceCommand,
} from "./commands/DeleteLocalGatewayVirtualInterfaceCommand";
import {
  type DeleteLocalGatewayVirtualInterfaceGroupCommandInput,
  type DeleteLocalGatewayVirtualInterfaceGroupCommandOutput,
  DeleteLocalGatewayVirtualInterfaceGroupCommand,
} from "./commands/DeleteLocalGatewayVirtualInterfaceGroupCommand";
import {
  type DeleteManagedPrefixListCommandInput,
  type DeleteManagedPrefixListCommandOutput,
  DeleteManagedPrefixListCommand,
} from "./commands/DeleteManagedPrefixListCommand";
import {
  type DeleteMetricCategoryCommandInput,
  type DeleteMetricCategoryCommandOutput,
  DeleteMetricCategoryCommand,
} from "./commands/DeleteMetricCategoryCommand";
import {
  type DeleteNatGatewayCommandInput,
  type DeleteNatGatewayCommandOutput,
  DeleteNatGatewayCommand,
} from "./commands/DeleteNatGatewayCommand";
import {
  type DeleteNetworkAclCommandInput,
  type DeleteNetworkAclCommandOutput,
  DeleteNetworkAclCommand,
} from "./commands/DeleteNetworkAclCommand";
import {
  type DeleteNetworkAclEntryCommandInput,
  type DeleteNetworkAclEntryCommandOutput,
  DeleteNetworkAclEntryCommand,
} from "./commands/DeleteNetworkAclEntryCommand";
import {
  type DeleteNetworkingFlexCostAllocationPoliciesCommandInput,
  type DeleteNetworkingFlexCostAllocationPoliciesCommandOutput,
  DeleteNetworkingFlexCostAllocationPoliciesCommand,
} from "./commands/DeleteNetworkingFlexCostAllocationPoliciesCommand";
import {
  type DeleteNetworkInsightsAccessScopeAnalysisCommandInput,
  type DeleteNetworkInsightsAccessScopeAnalysisCommandOutput,
  DeleteNetworkInsightsAccessScopeAnalysisCommand,
} from "./commands/DeleteNetworkInsightsAccessScopeAnalysisCommand";
import {
  type DeleteNetworkInsightsAccessScopeCommandInput,
  type DeleteNetworkInsightsAccessScopeCommandOutput,
  DeleteNetworkInsightsAccessScopeCommand,
} from "./commands/DeleteNetworkInsightsAccessScopeCommand";
import {
  type DeleteNetworkInsightsAnalysisCommandInput,
  type DeleteNetworkInsightsAnalysisCommandOutput,
  DeleteNetworkInsightsAnalysisCommand,
} from "./commands/DeleteNetworkInsightsAnalysisCommand";
import {
  type DeleteNetworkInsightsPathCommandInput,
  type DeleteNetworkInsightsPathCommandOutput,
  DeleteNetworkInsightsPathCommand,
} from "./commands/DeleteNetworkInsightsPathCommand";
import {
  type DeleteNetworkInterfaceCommandInput,
  type DeleteNetworkInterfaceCommandOutput,
  DeleteNetworkInterfaceCommand,
} from "./commands/DeleteNetworkInterfaceCommand";
import {
  type DeleteNetworkInterfacePermissionCommandInput,
  type DeleteNetworkInterfacePermissionCommandOutput,
  DeleteNetworkInterfacePermissionCommand,
} from "./commands/DeleteNetworkInterfacePermissionCommand";
import {
  type DeletePlacementGroupCommandInput,
  type DeletePlacementGroupCommandOutput,
  DeletePlacementGroupCommand,
} from "./commands/DeletePlacementGroupCommand";
import {
  type DeletePublicIpv4PoolCommandInput,
  type DeletePublicIpv4PoolCommandOutput,
  DeletePublicIpv4PoolCommand,
} from "./commands/DeletePublicIpv4PoolCommand";
import {
  type DeleteQueuedReservedInstancesCommandInput,
  type DeleteQueuedReservedInstancesCommandOutput,
  DeleteQueuedReservedInstancesCommand,
} from "./commands/DeleteQueuedReservedInstancesCommand";
import {
  type DeleteRouteCommandInput,
  type DeleteRouteCommandOutput,
  DeleteRouteCommand,
} from "./commands/DeleteRouteCommand";
import {
  type DeleteRouteServerCommandInput,
  type DeleteRouteServerCommandOutput,
  DeleteRouteServerCommand,
} from "./commands/DeleteRouteServerCommand";
import {
  type DeleteRouteServerEndpointCommandInput,
  type DeleteRouteServerEndpointCommandOutput,
  DeleteRouteServerEndpointCommand,
} from "./commands/DeleteRouteServerEndpointCommand";
import {
  type DeleteRouteServerPeerCommandInput,
  type DeleteRouteServerPeerCommandOutput,
  DeleteRouteServerPeerCommand,
} from "./commands/DeleteRouteServerPeerCommand";
import {
  type DeleteRouteTableCommandInput,
  type DeleteRouteTableCommandOutput,
  DeleteRouteTableCommand,
} from "./commands/DeleteRouteTableCommand";
import {
  type DeleteSecondaryNetworkAclAssociationCommandInput,
  type DeleteSecondaryNetworkAclAssociationCommandOutput,
  DeleteSecondaryNetworkAclAssociationCommand,
} from "./commands/DeleteSecondaryNetworkAclAssociationCommand";
import {
  type DeleteSecondaryNetworkAclCommandInput,
  type DeleteSecondaryNetworkAclCommandOutput,
  DeleteSecondaryNetworkAclCommand,
} from "./commands/DeleteSecondaryNetworkAclCommand";
import {
  type DeleteSecondaryNetworkAclEntriesCommandInput,
  type DeleteSecondaryNetworkAclEntriesCommandOutput,
  DeleteSecondaryNetworkAclEntriesCommand,
} from "./commands/DeleteSecondaryNetworkAclEntriesCommand";
import {
  type DeleteSecondaryNetworkCommandInput,
  type DeleteSecondaryNetworkCommandOutput,
  DeleteSecondaryNetworkCommand,
} from "./commands/DeleteSecondaryNetworkCommand";
import {
  type DeleteSecondarySubnetCommandInput,
  type DeleteSecondarySubnetCommandOutput,
  DeleteSecondarySubnetCommand,
} from "./commands/DeleteSecondarySubnetCommand";
import {
  type DeleteSecurityGroupCommandInput,
  type DeleteSecurityGroupCommandOutput,
  DeleteSecurityGroupCommand,
} from "./commands/DeleteSecurityGroupCommand";
import {
  type DeleteSnapshotCommandInput,
  type DeleteSnapshotCommandOutput,
  DeleteSnapshotCommand,
} from "./commands/DeleteSnapshotCommand";
import {
  type DeleteSpotDatafeedSubscriptionCommandInput,
  type DeleteSpotDatafeedSubscriptionCommandOutput,
  DeleteSpotDatafeedSubscriptionCommand,
} from "./commands/DeleteSpotDatafeedSubscriptionCommand";
import {
  type DeleteSubnetCidrReservationCommandInput,
  type DeleteSubnetCidrReservationCommandOutput,
  DeleteSubnetCidrReservationCommand,
} from "./commands/DeleteSubnetCidrReservationCommand";
import {
  type DeleteSubnetCommandInput,
  type DeleteSubnetCommandOutput,
  DeleteSubnetCommand,
} from "./commands/DeleteSubnetCommand";
import {
  type DeleteTagsCommandInput,
  type DeleteTagsCommandOutput,
  DeleteTagsCommand,
} from "./commands/DeleteTagsCommand";
import {
  type DeleteTrafficMirrorFilterCommandInput,
  type DeleteTrafficMirrorFilterCommandOutput,
  DeleteTrafficMirrorFilterCommand,
} from "./commands/DeleteTrafficMirrorFilterCommand";
import {
  type DeleteTrafficMirrorFilterRuleCommandInput,
  type DeleteTrafficMirrorFilterRuleCommandOutput,
  DeleteTrafficMirrorFilterRuleCommand,
} from "./commands/DeleteTrafficMirrorFilterRuleCommand";
import {
  type DeleteTrafficMirrorSessionCommandInput,
  type DeleteTrafficMirrorSessionCommandOutput,
  DeleteTrafficMirrorSessionCommand,
} from "./commands/DeleteTrafficMirrorSessionCommand";
import {
  type DeleteTrafficMirrorTargetCommandInput,
  type DeleteTrafficMirrorTargetCommandOutput,
  DeleteTrafficMirrorTargetCommand,
} from "./commands/DeleteTrafficMirrorTargetCommand";
import {
  type DeleteTransitGatewayClientVpnAttachmentCommandInput,
  type DeleteTransitGatewayClientVpnAttachmentCommandOutput,
  DeleteTransitGatewayClientVpnAttachmentCommand,
} from "./commands/DeleteTransitGatewayClientVpnAttachmentCommand";
import {
  type DeleteTransitGatewayCommandInput,
  type DeleteTransitGatewayCommandOutput,
  DeleteTransitGatewayCommand,
} from "./commands/DeleteTransitGatewayCommand";
import {
  type DeleteTransitGatewayConnectCommandInput,
  type DeleteTransitGatewayConnectCommandOutput,
  DeleteTransitGatewayConnectCommand,
} from "./commands/DeleteTransitGatewayConnectCommand";
import {
  type DeleteTransitGatewayConnectPeerCommandInput,
  type DeleteTransitGatewayConnectPeerCommandOutput,
  DeleteTransitGatewayConnectPeerCommand,
} from "./commands/DeleteTransitGatewayConnectPeerCommand";
import {
  type DeleteTransitGatewayMeteringPolicyCommandInput,
  type DeleteTransitGatewayMeteringPolicyCommandOutput,
  DeleteTransitGatewayMeteringPolicyCommand,
} from "./commands/DeleteTransitGatewayMeteringPolicyCommand";
import {
  type DeleteTransitGatewayMeteringPolicyEntryCommandInput,
  type DeleteTransitGatewayMeteringPolicyEntryCommandOutput,
  DeleteTransitGatewayMeteringPolicyEntryCommand,
} from "./commands/DeleteTransitGatewayMeteringPolicyEntryCommand";
import {
  type DeleteTransitGatewayMulticastDomainCommandInput,
  type DeleteTransitGatewayMulticastDomainCommandOutput,
  DeleteTransitGatewayMulticastDomainCommand,
} from "./commands/DeleteTransitGatewayMulticastDomainCommand";
import {
  type DeleteTransitGatewayNetworkFunctionAttachmentCommandInput,
  type DeleteTransitGatewayNetworkFunctionAttachmentCommandOutput,
  DeleteTransitGatewayNetworkFunctionAttachmentCommand,
} from "./commands/DeleteTransitGatewayNetworkFunctionAttachmentCommand";
import {
  type DeleteTransitGatewayPeeringAttachmentCommandInput,
  type DeleteTransitGatewayPeeringAttachmentCommandOutput,
  DeleteTransitGatewayPeeringAttachmentCommand,
} from "./commands/DeleteTransitGatewayPeeringAttachmentCommand";
import {
  type DeleteTransitGatewayPolicyTableCommandInput,
  type DeleteTransitGatewayPolicyTableCommandOutput,
  DeleteTransitGatewayPolicyTableCommand,
} from "./commands/DeleteTransitGatewayPolicyTableCommand";
import {
  type DeleteTransitGatewayPolicyTableEntryCommandInput,
  type DeleteTransitGatewayPolicyTableEntryCommandOutput,
  DeleteTransitGatewayPolicyTableEntryCommand,
} from "./commands/DeleteTransitGatewayPolicyTableEntryCommand";
import {
  type DeleteTransitGatewayPrefixListReferenceCommandInput,
  type DeleteTransitGatewayPrefixListReferenceCommandOutput,
  DeleteTransitGatewayPrefixListReferenceCommand,
} from "./commands/DeleteTransitGatewayPrefixListReferenceCommand";
import {
  type DeleteTransitGatewayRouteCommandInput,
  type DeleteTransitGatewayRouteCommandOutput,
  DeleteTransitGatewayRouteCommand,
} from "./commands/DeleteTransitGatewayRouteCommand";
import {
  type DeleteTransitGatewayRouteTableAnnouncementCommandInput,
  type DeleteTransitGatewayRouteTableAnnouncementCommandOutput,
  DeleteTransitGatewayRouteTableAnnouncementCommand,
} from "./commands/DeleteTransitGatewayRouteTableAnnouncementCommand";
import {
  type DeleteTransitGatewayRouteTableCommandInput,
  type DeleteTransitGatewayRouteTableCommandOutput,
  DeleteTransitGatewayRouteTableCommand,
} from "./commands/DeleteTransitGatewayRouteTableCommand";
import {
  type DeleteTransitGatewayVpcAttachmentCommandInput,
  type DeleteTransitGatewayVpcAttachmentCommandOutput,
  DeleteTransitGatewayVpcAttachmentCommand,
} from "./commands/DeleteTransitGatewayVpcAttachmentCommand";
import {
  type DeleteVerifiedAccessEndpointCommandInput,
  type DeleteVerifiedAccessEndpointCommandOutput,
  DeleteVerifiedAccessEndpointCommand,
} from "./commands/DeleteVerifiedAccessEndpointCommand";
import {
  type DeleteVerifiedAccessGroupCommandInput,
  type DeleteVerifiedAccessGroupCommandOutput,
  DeleteVerifiedAccessGroupCommand,
} from "./commands/DeleteVerifiedAccessGroupCommand";
import {
  type DeleteVerifiedAccessInstanceCommandInput,
  type DeleteVerifiedAccessInstanceCommandOutput,
  DeleteVerifiedAccessInstanceCommand,
} from "./commands/DeleteVerifiedAccessInstanceCommand";
import {
  type DeleteVerifiedAccessTrustProviderCommandInput,
  type DeleteVerifiedAccessTrustProviderCommandOutput,
  DeleteVerifiedAccessTrustProviderCommand,
} from "./commands/DeleteVerifiedAccessTrustProviderCommand";
import {
  type DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
  type DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput,
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand,
} from "./commands/DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand";
import {
  type DeleteVirtualEdgeNetworkGatewayCommandInput,
  type DeleteVirtualEdgeNetworkGatewayCommandOutput,
  DeleteVirtualEdgeNetworkGatewayCommand,
} from "./commands/DeleteVirtualEdgeNetworkGatewayCommand";
import {
  type DeleteVirtualEdgeNetworkGatewayRoutesCommandInput,
  type DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput,
  DeleteVirtualEdgeNetworkGatewayRoutesCommand,
} from "./commands/DeleteVirtualEdgeNetworkGatewayRoutesCommand";
import {
  type DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
  type DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput,
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand,
} from "./commands/DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand";
import {
  type DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput,
  type DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput,
  DeleteVirtualEdgeNetworkGatewayRouteTableCommand,
} from "./commands/DeleteVirtualEdgeNetworkGatewayRouteTableCommand";
import {
  type DeleteVirtualEdgeNetworkRouteServerPeerCommandInput,
  type DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput,
  DeleteVirtualEdgeNetworkRouteServerPeerCommand,
} from "./commands/DeleteVirtualEdgeNetworkRouteServerPeerCommand";
import {
  type DeleteVolumeCommandInput,
  type DeleteVolumeCommandOutput,
  DeleteVolumeCommand,
} from "./commands/DeleteVolumeCommand";
import {
  type DeleteVpcBlockPublicAccessExclusionCommandInput,
  type DeleteVpcBlockPublicAccessExclusionCommandOutput,
  DeleteVpcBlockPublicAccessExclusionCommand,
} from "./commands/DeleteVpcBlockPublicAccessExclusionCommand";
import { type DeleteVpcCommandInput, type DeleteVpcCommandOutput, DeleteVpcCommand } from "./commands/DeleteVpcCommand";
import {
  type DeleteVpcEncryptionControlCommandInput,
  type DeleteVpcEncryptionControlCommandOutput,
  DeleteVpcEncryptionControlCommand,
} from "./commands/DeleteVpcEncryptionControlCommand";
import {
  type DeleteVpcEndpointConnectionNotificationsCommandInput,
  type DeleteVpcEndpointConnectionNotificationsCommandOutput,
  DeleteVpcEndpointConnectionNotificationsCommand,
} from "./commands/DeleteVpcEndpointConnectionNotificationsCommand";
import {
  type DeleteVpcEndpointsCommandInput,
  type DeleteVpcEndpointsCommandOutput,
  DeleteVpcEndpointsCommand,
} from "./commands/DeleteVpcEndpointsCommand";
import {
  type DeleteVpcEndpointServiceConfigurationsCommandInput,
  type DeleteVpcEndpointServiceConfigurationsCommandOutput,
  DeleteVpcEndpointServiceConfigurationsCommand,
} from "./commands/DeleteVpcEndpointServiceConfigurationsCommand";
import {
  type DeleteVpcPeeringConnectionCommandInput,
  type DeleteVpcPeeringConnectionCommandOutput,
  DeleteVpcPeeringConnectionCommand,
} from "./commands/DeleteVpcPeeringConnectionCommand";
import {
  type DeleteVpnConcentratorCommandInput,
  type DeleteVpnConcentratorCommandOutput,
  DeleteVpnConcentratorCommand,
} from "./commands/DeleteVpnConcentratorCommand";
import {
  type DeleteVpnConnectionCommandInput,
  type DeleteVpnConnectionCommandOutput,
  DeleteVpnConnectionCommand,
} from "./commands/DeleteVpnConnectionCommand";
import {
  type DeleteVpnConnectionRouteCommandInput,
  type DeleteVpnConnectionRouteCommandOutput,
  DeleteVpnConnectionRouteCommand,
} from "./commands/DeleteVpnConnectionRouteCommand";
import {
  type DeleteVpnGatewayCommandInput,
  type DeleteVpnGatewayCommandOutput,
  DeleteVpnGatewayCommand,
} from "./commands/DeleteVpnGatewayCommand";
import {
  type DeprovisionByoipCidrCommandInput,
  type DeprovisionByoipCidrCommandOutput,
  DeprovisionByoipCidrCommand,
} from "./commands/DeprovisionByoipCidrCommand";
import {
  type DeprovisionIpamByoasnCommandInput,
  type DeprovisionIpamByoasnCommandOutput,
  DeprovisionIpamByoasnCommand,
} from "./commands/DeprovisionIpamByoasnCommand";
import {
  type DeprovisionIpamPoolCidrCommandInput,
  type DeprovisionIpamPoolCidrCommandOutput,
  DeprovisionIpamPoolCidrCommand,
} from "./commands/DeprovisionIpamPoolCidrCommand";
import {
  type DeprovisionPublicIpv4PoolCidrCommandInput,
  type DeprovisionPublicIpv4PoolCidrCommandOutput,
  DeprovisionPublicIpv4PoolCidrCommand,
} from "./commands/DeprovisionPublicIpv4PoolCidrCommand";
import {
  type DeregisterImageCommandInput,
  type DeregisterImageCommandOutput,
  DeregisterImageCommand,
} from "./commands/DeregisterImageCommand";
import {
  type DeregisterInstanceEventNotificationAttributesCommandInput,
  type DeregisterInstanceEventNotificationAttributesCommandOutput,
  DeregisterInstanceEventNotificationAttributesCommand,
} from "./commands/DeregisterInstanceEventNotificationAttributesCommand";
import {
  type DeregisterTransitGatewayMulticastGroupMembersCommandInput,
  type DeregisterTransitGatewayMulticastGroupMembersCommandOutput,
  DeregisterTransitGatewayMulticastGroupMembersCommand,
} from "./commands/DeregisterTransitGatewayMulticastGroupMembersCommand";
import {
  type DeregisterTransitGatewayMulticastGroupSourcesCommandInput,
  type DeregisterTransitGatewayMulticastGroupSourcesCommandOutput,
  DeregisterTransitGatewayMulticastGroupSourcesCommand,
} from "./commands/DeregisterTransitGatewayMulticastGroupSourcesCommand";
import {
  type DescribeAccountAttributesCommandInput,
  type DescribeAccountAttributesCommandOutput,
  DescribeAccountAttributesCommand,
} from "./commands/DescribeAccountAttributesCommand";
import {
  type DescribeAccountVpcEncryptionControlCommandInput,
  type DescribeAccountVpcEncryptionControlCommandOutput,
  DescribeAccountVpcEncryptionControlCommand,
} from "./commands/DescribeAccountVpcEncryptionControlCommand";
import {
  type DescribeAddressesAttributeCommandInput,
  type DescribeAddressesAttributeCommandOutput,
  DescribeAddressesAttributeCommand,
} from "./commands/DescribeAddressesAttributeCommand";
import {
  type DescribeAddressesCommandInput,
  type DescribeAddressesCommandOutput,
  DescribeAddressesCommand,
} from "./commands/DescribeAddressesCommand";
import {
  type DescribeAddressTransfersCommandInput,
  type DescribeAddressTransfersCommandOutput,
  DescribeAddressTransfersCommand,
} from "./commands/DescribeAddressTransfersCommand";
import {
  type DescribeAggregateIdFormatCommandInput,
  type DescribeAggregateIdFormatCommandOutput,
  DescribeAggregateIdFormatCommand,
} from "./commands/DescribeAggregateIdFormatCommand";
import {
  type DescribeApplicationStatusCheckAssociationsCommandInput,
  type DescribeApplicationStatusCheckAssociationsCommandOutput,
  DescribeApplicationStatusCheckAssociationsCommand,
} from "./commands/DescribeApplicationStatusCheckAssociationsCommand";
import {
  type DescribeApplicationStatusChecksCommandInput,
  type DescribeApplicationStatusChecksCommandOutput,
  DescribeApplicationStatusChecksCommand,
} from "./commands/DescribeApplicationStatusChecksCommand";
import {
  type DescribeApplicationStatusCommandInput,
  type DescribeApplicationStatusCommandOutput,
  DescribeApplicationStatusCommand,
} from "./commands/DescribeApplicationStatusCommand";
import {
  type DescribeAvailabilityZonesCommandInput,
  type DescribeAvailabilityZonesCommandOutput,
  DescribeAvailabilityZonesCommand,
} from "./commands/DescribeAvailabilityZonesCommand";
import {
  type DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
  type DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommand,
} from "./commands/DescribeAwsNetworkPerformanceMetricSubscriptionsCommand";
import {
  type DescribeBundleTasksCommandInput,
  type DescribeBundleTasksCommandOutput,
  DescribeBundleTasksCommand,
} from "./commands/DescribeBundleTasksCommand";
import {
  type DescribeByoipCidrsCommandInput,
  type DescribeByoipCidrsCommandOutput,
  DescribeByoipCidrsCommand,
} from "./commands/DescribeByoipCidrsCommand";
import {
  type DescribeCapacityBlockExtensionHistoryCommandInput,
  type DescribeCapacityBlockExtensionHistoryCommandOutput,
  DescribeCapacityBlockExtensionHistoryCommand,
} from "./commands/DescribeCapacityBlockExtensionHistoryCommand";
import {
  type DescribeCapacityBlockExtensionOfferingsCommandInput,
  type DescribeCapacityBlockExtensionOfferingsCommandOutput,
  DescribeCapacityBlockExtensionOfferingsCommand,
} from "./commands/DescribeCapacityBlockExtensionOfferingsCommand";
import {
  type DescribeCapacityBlockOfferingsCommandInput,
  type DescribeCapacityBlockOfferingsCommandOutput,
  DescribeCapacityBlockOfferingsCommand,
} from "./commands/DescribeCapacityBlockOfferingsCommand";
import {
  type DescribeCapacityBlocksCommandInput,
  type DescribeCapacityBlocksCommandOutput,
  DescribeCapacityBlocksCommand,
} from "./commands/DescribeCapacityBlocksCommand";
import {
  type DescribeCapacityBlockStatusCommandInput,
  type DescribeCapacityBlockStatusCommandOutput,
  DescribeCapacityBlockStatusCommand,
} from "./commands/DescribeCapacityBlockStatusCommand";
import {
  type DescribeCapacityManagerDataExportsCommandInput,
  type DescribeCapacityManagerDataExportsCommandOutput,
  DescribeCapacityManagerDataExportsCommand,
} from "./commands/DescribeCapacityManagerDataExportsCommand";
import {
  type DescribeCapacityReservationBillingRequestsCommandInput,
  type DescribeCapacityReservationBillingRequestsCommandOutput,
  DescribeCapacityReservationBillingRequestsCommand,
} from "./commands/DescribeCapacityReservationBillingRequestsCommand";
import {
  type DescribeCapacityReservationCancellationQuotesCommandInput,
  type DescribeCapacityReservationCancellationQuotesCommandOutput,
  DescribeCapacityReservationCancellationQuotesCommand,
} from "./commands/DescribeCapacityReservationCancellationQuotesCommand";
import {
  type DescribeCapacityReservationDateChangeQuotesCommandInput,
  type DescribeCapacityReservationDateChangeQuotesCommandOutput,
  DescribeCapacityReservationDateChangeQuotesCommand,
} from "./commands/DescribeCapacityReservationDateChangeQuotesCommand";
import {
  type DescribeCapacityReservationFleetsCommandInput,
  type DescribeCapacityReservationFleetsCommandOutput,
  DescribeCapacityReservationFleetsCommand,
} from "./commands/DescribeCapacityReservationFleetsCommand";
import {
  type DescribeCapacityReservationsCommandInput,
  type DescribeCapacityReservationsCommandOutput,
  DescribeCapacityReservationsCommand,
} from "./commands/DescribeCapacityReservationsCommand";
import {
  type DescribeCapacityReservationTopologyCommandInput,
  type DescribeCapacityReservationTopologyCommandOutput,
  DescribeCapacityReservationTopologyCommand,
} from "./commands/DescribeCapacityReservationTopologyCommand";
import {
  type DescribeCarrierGatewaysCommandInput,
  type DescribeCarrierGatewaysCommandOutput,
  DescribeCarrierGatewaysCommand,
} from "./commands/DescribeCarrierGatewaysCommand";
import {
  type DescribeClassicLinkInstancesCommandInput,
  type DescribeClassicLinkInstancesCommandOutput,
  DescribeClassicLinkInstancesCommand,
} from "./commands/DescribeClassicLinkInstancesCommand";
import {
  type DescribeClientVpnAuthorizationRulesCommandInput,
  type DescribeClientVpnAuthorizationRulesCommandOutput,
  DescribeClientVpnAuthorizationRulesCommand,
} from "./commands/DescribeClientVpnAuthorizationRulesCommand";
import {
  type DescribeClientVpnConnectionsCommandInput,
  type DescribeClientVpnConnectionsCommandOutput,
  DescribeClientVpnConnectionsCommand,
} from "./commands/DescribeClientVpnConnectionsCommand";
import {
  type DescribeClientVpnEndpointsCommandInput,
  type DescribeClientVpnEndpointsCommandOutput,
  DescribeClientVpnEndpointsCommand,
} from "./commands/DescribeClientVpnEndpointsCommand";
import {
  type DescribeClientVpnRoutesCommandInput,
  type DescribeClientVpnRoutesCommandOutput,
  DescribeClientVpnRoutesCommand,
} from "./commands/DescribeClientVpnRoutesCommand";
import {
  type DescribeClientVpnTargetNetworksCommandInput,
  type DescribeClientVpnTargetNetworksCommandOutput,
  DescribeClientVpnTargetNetworksCommand,
} from "./commands/DescribeClientVpnTargetNetworksCommand";
import {
  type DescribeCoipPoolsCommandInput,
  type DescribeCoipPoolsCommandOutput,
  DescribeCoipPoolsCommand,
} from "./commands/DescribeCoipPoolsCommand";
import {
  type DescribeConversionTasksCommandInput,
  type DescribeConversionTasksCommandOutput,
  DescribeConversionTasksCommand,
} from "./commands/DescribeConversionTasksCommand";
import {
  type DescribeCustomerGatewaysCommandInput,
  type DescribeCustomerGatewaysCommandOutput,
  DescribeCustomerGatewaysCommand,
} from "./commands/DescribeCustomerGatewaysCommand";
import {
  type DescribeDeclarativePoliciesReportsCommandInput,
  type DescribeDeclarativePoliciesReportsCommandOutput,
  DescribeDeclarativePoliciesReportsCommand,
} from "./commands/DescribeDeclarativePoliciesReportsCommand";
import {
  type DescribeDhcpOptionsCommandInput,
  type DescribeDhcpOptionsCommandOutput,
  DescribeDhcpOptionsCommand,
} from "./commands/DescribeDhcpOptionsCommand";
import {
  type DescribeEgressOnlyInternetGatewaysCommandInput,
  type DescribeEgressOnlyInternetGatewaysCommandOutput,
  DescribeEgressOnlyInternetGatewaysCommand,
} from "./commands/DescribeEgressOnlyInternetGatewaysCommand";
import {
  type DescribeElasticGpusCommandInput,
  type DescribeElasticGpusCommandOutput,
  DescribeElasticGpusCommand,
} from "./commands/DescribeElasticGpusCommand";
import {
  type DescribeExportImageTasksCommandInput,
  type DescribeExportImageTasksCommandOutput,
  DescribeExportImageTasksCommand,
} from "./commands/DescribeExportImageTasksCommand";
import {
  type DescribeExportTasksCommandInput,
  type DescribeExportTasksCommandOutput,
  DescribeExportTasksCommand,
} from "./commands/DescribeExportTasksCommand";
import {
  type DescribeFastLaunchImagesCommandInput,
  type DescribeFastLaunchImagesCommandOutput,
  DescribeFastLaunchImagesCommand,
} from "./commands/DescribeFastLaunchImagesCommand";
import {
  type DescribeFastSnapshotRestoresCommandInput,
  type DescribeFastSnapshotRestoresCommandOutput,
  DescribeFastSnapshotRestoresCommand,
} from "./commands/DescribeFastSnapshotRestoresCommand";
import {
  type DescribeFleetHistoryCommandInput,
  type DescribeFleetHistoryCommandOutput,
  DescribeFleetHistoryCommand,
} from "./commands/DescribeFleetHistoryCommand";
import {
  type DescribeFleetInstancesCommandInput,
  type DescribeFleetInstancesCommandOutput,
  DescribeFleetInstancesCommand,
} from "./commands/DescribeFleetInstancesCommand";
import {
  type DescribeFleetsCommandInput,
  type DescribeFleetsCommandOutput,
  DescribeFleetsCommand,
} from "./commands/DescribeFleetsCommand";
import {
  type DescribeFlowLogsCommandInput,
  type DescribeFlowLogsCommandOutput,
  DescribeFlowLogsCommand,
} from "./commands/DescribeFlowLogsCommand";
import {
  type DescribeFpgaImageAttributeCommandInput,
  type DescribeFpgaImageAttributeCommandOutput,
  DescribeFpgaImageAttributeCommand,
} from "./commands/DescribeFpgaImageAttributeCommand";
import {
  type DescribeFpgaImagesCommandInput,
  type DescribeFpgaImagesCommandOutput,
  DescribeFpgaImagesCommand,
} from "./commands/DescribeFpgaImagesCommand";
import {
  type DescribeHostReservationOfferingsCommandInput,
  type DescribeHostReservationOfferingsCommandOutput,
  DescribeHostReservationOfferingsCommand,
} from "./commands/DescribeHostReservationOfferingsCommand";
import {
  type DescribeHostReservationsCommandInput,
  type DescribeHostReservationsCommandOutput,
  DescribeHostReservationsCommand,
} from "./commands/DescribeHostReservationsCommand";
import {
  type DescribeHostsCommandInput,
  type DescribeHostsCommandOutput,
  DescribeHostsCommand,
} from "./commands/DescribeHostsCommand";
import {
  type DescribeIamInstanceProfileAssociationsCommandInput,
  type DescribeIamInstanceProfileAssociationsCommandOutput,
  DescribeIamInstanceProfileAssociationsCommand,
} from "./commands/DescribeIamInstanceProfileAssociationsCommand";
import {
  type DescribeIdentityIdFormatCommandInput,
  type DescribeIdentityIdFormatCommandOutput,
  DescribeIdentityIdFormatCommand,
} from "./commands/DescribeIdentityIdFormatCommand";
import {
  type DescribeIdFormatCommandInput,
  type DescribeIdFormatCommandOutput,
  DescribeIdFormatCommand,
} from "./commands/DescribeIdFormatCommand";
import {
  type DescribeImageAttributeCommandInput,
  type DescribeImageAttributeCommandOutput,
  DescribeImageAttributeCommand,
} from "./commands/DescribeImageAttributeCommand";
import {
  type DescribeImageReferencesCommandInput,
  type DescribeImageReferencesCommandOutput,
  DescribeImageReferencesCommand,
} from "./commands/DescribeImageReferencesCommand";
import {
  type DescribeImagesCommandInput,
  type DescribeImagesCommandOutput,
  DescribeImagesCommand,
} from "./commands/DescribeImagesCommand";
import {
  type DescribeImageUsageReportEntriesCommandInput,
  type DescribeImageUsageReportEntriesCommandOutput,
  DescribeImageUsageReportEntriesCommand,
} from "./commands/DescribeImageUsageReportEntriesCommand";
import {
  type DescribeImageUsageReportsCommandInput,
  type DescribeImageUsageReportsCommandOutput,
  DescribeImageUsageReportsCommand,
} from "./commands/DescribeImageUsageReportsCommand";
import {
  type DescribeImportImageTasksCommandInput,
  type DescribeImportImageTasksCommandOutput,
  DescribeImportImageTasksCommand,
} from "./commands/DescribeImportImageTasksCommand";
import {
  type DescribeImportSnapshotTasksCommandInput,
  type DescribeImportSnapshotTasksCommandOutput,
  DescribeImportSnapshotTasksCommand,
} from "./commands/DescribeImportSnapshotTasksCommand";
import {
  type DescribeInstanceAttributeCommandInput,
  type DescribeInstanceAttributeCommandOutput,
  DescribeInstanceAttributeCommand,
} from "./commands/DescribeInstanceAttributeCommand";
import {
  type DescribeInstanceConnectEndpointsCommandInput,
  type DescribeInstanceConnectEndpointsCommandOutput,
  DescribeInstanceConnectEndpointsCommand,
} from "./commands/DescribeInstanceConnectEndpointsCommand";
import {
  type DescribeInstanceCreditSpecificationsCommandInput,
  type DescribeInstanceCreditSpecificationsCommandOutput,
  DescribeInstanceCreditSpecificationsCommand,
} from "./commands/DescribeInstanceCreditSpecificationsCommand";
import {
  type DescribeInstanceEventNotificationAttributesCommandInput,
  type DescribeInstanceEventNotificationAttributesCommandOutput,
  DescribeInstanceEventNotificationAttributesCommand,
} from "./commands/DescribeInstanceEventNotificationAttributesCommand";
import {
  type DescribeInstanceEventWindowsCommandInput,
  type DescribeInstanceEventWindowsCommandOutput,
  DescribeInstanceEventWindowsCommand,
} from "./commands/DescribeInstanceEventWindowsCommand";
import {
  type DescribeInstanceImageMetadataCommandInput,
  type DescribeInstanceImageMetadataCommandOutput,
  DescribeInstanceImageMetadataCommand,
} from "./commands/DescribeInstanceImageMetadataCommand";
import {
  type DescribeInstancesCommandInput,
  type DescribeInstancesCommandOutput,
  DescribeInstancesCommand,
} from "./commands/DescribeInstancesCommand";
import {
  type DescribeInstanceSqlHaHistoryStatesCommandInput,
  type DescribeInstanceSqlHaHistoryStatesCommandOutput,
  DescribeInstanceSqlHaHistoryStatesCommand,
} from "./commands/DescribeInstanceSqlHaHistoryStatesCommand";
import {
  type DescribeInstanceSqlHaStatesCommandInput,
  type DescribeInstanceSqlHaStatesCommandOutput,
  DescribeInstanceSqlHaStatesCommand,
} from "./commands/DescribeInstanceSqlHaStatesCommand";
import {
  type DescribeInstanceStatusCommandInput,
  type DescribeInstanceStatusCommandOutput,
  DescribeInstanceStatusCommand,
} from "./commands/DescribeInstanceStatusCommand";
import {
  type DescribeInstanceTopologyCommandInput,
  type DescribeInstanceTopologyCommandOutput,
  DescribeInstanceTopologyCommand,
} from "./commands/DescribeInstanceTopologyCommand";
import {
  type DescribeInstanceTypeOfferingsCommandInput,
  type DescribeInstanceTypeOfferingsCommandOutput,
  DescribeInstanceTypeOfferingsCommand,
} from "./commands/DescribeInstanceTypeOfferingsCommand";
import {
  type DescribeInstanceTypesCommandInput,
  type DescribeInstanceTypesCommandOutput,
  DescribeInstanceTypesCommand,
} from "./commands/DescribeInstanceTypesCommand";
import {
  type DescribeInternetGatewaysCommandInput,
  type DescribeInternetGatewaysCommandOutput,
  DescribeInternetGatewaysCommand,
} from "./commands/DescribeInternetGatewaysCommand";
import {
  type DescribeIpamByoasnCommandInput,
  type DescribeIpamByoasnCommandOutput,
  DescribeIpamByoasnCommand,
} from "./commands/DescribeIpamByoasnCommand";
import {
  type DescribeIpamExternalResourceVerificationTokensCommandInput,
  type DescribeIpamExternalResourceVerificationTokensCommandOutput,
  DescribeIpamExternalResourceVerificationTokensCommand,
} from "./commands/DescribeIpamExternalResourceVerificationTokensCommand";
import {
  type DescribeIpamInternetRegistryAssociationsCommandInput,
  type DescribeIpamInternetRegistryAssociationsCommandOutput,
  DescribeIpamInternetRegistryAssociationsCommand,
} from "./commands/DescribeIpamInternetRegistryAssociationsCommand";
import {
  type DescribeIpamPoliciesCommandInput,
  type DescribeIpamPoliciesCommandOutput,
  DescribeIpamPoliciesCommand,
} from "./commands/DescribeIpamPoliciesCommand";
import {
  type DescribeIpamPoolAllocationsCommandInput,
  type DescribeIpamPoolAllocationsCommandOutput,
  DescribeIpamPoolAllocationsCommand,
} from "./commands/DescribeIpamPoolAllocationsCommand";
import {
  type DescribeIpamPoolsCommandInput,
  type DescribeIpamPoolsCommandOutput,
  DescribeIpamPoolsCommand,
} from "./commands/DescribeIpamPoolsCommand";
import {
  type DescribeIpamPrefixListResolversCommandInput,
  type DescribeIpamPrefixListResolversCommandOutput,
  DescribeIpamPrefixListResolversCommand,
} from "./commands/DescribeIpamPrefixListResolversCommand";
import {
  type DescribeIpamPrefixListResolverTargetsCommandInput,
  type DescribeIpamPrefixListResolverTargetsCommandOutput,
  DescribeIpamPrefixListResolverTargetsCommand,
} from "./commands/DescribeIpamPrefixListResolverTargetsCommand";
import {
  type DescribeIpamResourceDiscoveriesCommandInput,
  type DescribeIpamResourceDiscoveriesCommandOutput,
  DescribeIpamResourceDiscoveriesCommand,
} from "./commands/DescribeIpamResourceDiscoveriesCommand";
import {
  type DescribeIpamResourceDiscoveryAssociationsCommandInput,
  type DescribeIpamResourceDiscoveryAssociationsCommandOutput,
  DescribeIpamResourceDiscoveryAssociationsCommand,
} from "./commands/DescribeIpamResourceDiscoveryAssociationsCommand";
import {
  type DescribeIpamsCommandInput,
  type DescribeIpamsCommandOutput,
  DescribeIpamsCommand,
} from "./commands/DescribeIpamsCommand";
import {
  type DescribeIpamScopesCommandInput,
  type DescribeIpamScopesCommandOutput,
  DescribeIpamScopesCommand,
} from "./commands/DescribeIpamScopesCommand";
import {
  type DescribeIpv6PoolsCommandInput,
  type DescribeIpv6PoolsCommandOutput,
  DescribeIpv6PoolsCommand,
} from "./commands/DescribeIpv6PoolsCommand";
import {
  type DescribeKeyPairsCommandInput,
  type DescribeKeyPairsCommandOutput,
  DescribeKeyPairsCommand,
} from "./commands/DescribeKeyPairsCommand";
import {
  type DescribeLaunchTemplatesCommandInput,
  type DescribeLaunchTemplatesCommandOutput,
  DescribeLaunchTemplatesCommand,
} from "./commands/DescribeLaunchTemplatesCommand";
import {
  type DescribeLaunchTemplateVersionsCommandInput,
  type DescribeLaunchTemplateVersionsCommandOutput,
  DescribeLaunchTemplateVersionsCommand,
} from "./commands/DescribeLaunchTemplateVersionsCommand";
import {
  type DescribeLocalGatewayRouteTablesCommandInput,
  type DescribeLocalGatewayRouteTablesCommandOutput,
  DescribeLocalGatewayRouteTablesCommand,
} from "./commands/DescribeLocalGatewayRouteTablesCommand";
import {
  type DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
  type DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand,
} from "./commands/DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand";
import {
  type DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
  type DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput,
  DescribeLocalGatewayRouteTableVpcAssociationsCommand,
} from "./commands/DescribeLocalGatewayRouteTableVpcAssociationsCommand";
import {
  type DescribeLocalGatewaysCommandInput,
  type DescribeLocalGatewaysCommandOutput,
  DescribeLocalGatewaysCommand,
} from "./commands/DescribeLocalGatewaysCommand";
import {
  type DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
  type DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput,
  DescribeLocalGatewayVirtualInterfaceGroupsCommand,
} from "./commands/DescribeLocalGatewayVirtualInterfaceGroupsCommand";
import {
  type DescribeLocalGatewayVirtualInterfacesCommandInput,
  type DescribeLocalGatewayVirtualInterfacesCommandOutput,
  DescribeLocalGatewayVirtualInterfacesCommand,
} from "./commands/DescribeLocalGatewayVirtualInterfacesCommand";
import {
  type DescribeLockedSnapshotsCommandInput,
  type DescribeLockedSnapshotsCommandOutput,
  DescribeLockedSnapshotsCommand,
} from "./commands/DescribeLockedSnapshotsCommand";
import {
  type DescribeMacHostsCommandInput,
  type DescribeMacHostsCommandOutput,
  DescribeMacHostsCommand,
} from "./commands/DescribeMacHostsCommand";
import {
  type DescribeMacModificationTasksCommandInput,
  type DescribeMacModificationTasksCommandOutput,
  DescribeMacModificationTasksCommand,
} from "./commands/DescribeMacModificationTasksCommand";
import {
  type DescribeManagedPrefixListsCommandInput,
  type DescribeManagedPrefixListsCommandOutput,
  DescribeManagedPrefixListsCommand,
} from "./commands/DescribeManagedPrefixListsCommand";
import {
  type DescribeMetricCategoriesCommandInput,
  type DescribeMetricCategoriesCommandOutput,
  DescribeMetricCategoriesCommand,
} from "./commands/DescribeMetricCategoriesCommand";
import {
  type DescribeMovingAddressesCommandInput,
  type DescribeMovingAddressesCommandOutput,
  DescribeMovingAddressesCommand,
} from "./commands/DescribeMovingAddressesCommand";
import {
  type DescribeNatGatewaysCommandInput,
  type DescribeNatGatewaysCommandOutput,
  DescribeNatGatewaysCommand,
} from "./commands/DescribeNatGatewaysCommand";
import {
  type DescribeNetworkAclsCommandInput,
  type DescribeNetworkAclsCommandOutput,
  DescribeNetworkAclsCommand,
} from "./commands/DescribeNetworkAclsCommand";
import {
  type DescribeNetworkingFlexCostAllocationPoliciesCommandInput,
  type DescribeNetworkingFlexCostAllocationPoliciesCommandOutput,
  DescribeNetworkingFlexCostAllocationPoliciesCommand,
} from "./commands/DescribeNetworkingFlexCostAllocationPoliciesCommand";
import {
  type DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
  type DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand,
} from "./commands/DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand";
import {
  type DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
  type DescribeNetworkInsightsAccessScopeAnalysesCommandOutput,
  DescribeNetworkInsightsAccessScopeAnalysesCommand,
} from "./commands/DescribeNetworkInsightsAccessScopeAnalysesCommand";
import {
  type DescribeNetworkInsightsAccessScopesCommandInput,
  type DescribeNetworkInsightsAccessScopesCommandOutput,
  DescribeNetworkInsightsAccessScopesCommand,
} from "./commands/DescribeNetworkInsightsAccessScopesCommand";
import {
  type DescribeNetworkInsightsAnalysesCommandInput,
  type DescribeNetworkInsightsAnalysesCommandOutput,
  DescribeNetworkInsightsAnalysesCommand,
} from "./commands/DescribeNetworkInsightsAnalysesCommand";
import {
  type DescribeNetworkInsightsPathsCommandInput,
  type DescribeNetworkInsightsPathsCommandOutput,
  DescribeNetworkInsightsPathsCommand,
} from "./commands/DescribeNetworkInsightsPathsCommand";
import {
  type DescribeNetworkInterfaceAttributeCommandInput,
  type DescribeNetworkInterfaceAttributeCommandOutput,
  DescribeNetworkInterfaceAttributeCommand,
} from "./commands/DescribeNetworkInterfaceAttributeCommand";
import {
  type DescribeNetworkInterfacePermissionsCommandInput,
  type DescribeNetworkInterfacePermissionsCommandOutput,
  DescribeNetworkInterfacePermissionsCommand,
} from "./commands/DescribeNetworkInterfacePermissionsCommand";
import {
  type DescribeNetworkInterfacesCommandInput,
  type DescribeNetworkInterfacesCommandOutput,
  DescribeNetworkInterfacesCommand,
} from "./commands/DescribeNetworkInterfacesCommand";
import {
  type DescribeOutpostLagsCommandInput,
  type DescribeOutpostLagsCommandOutput,
  DescribeOutpostLagsCommand,
} from "./commands/DescribeOutpostLagsCommand";
import {
  type DescribePlacementGroupsCommandInput,
  type DescribePlacementGroupsCommandOutput,
  DescribePlacementGroupsCommand,
} from "./commands/DescribePlacementGroupsCommand";
import {
  type DescribePrefixListsCommandInput,
  type DescribePrefixListsCommandOutput,
  DescribePrefixListsCommand,
} from "./commands/DescribePrefixListsCommand";
import {
  type DescribePrincipalIdFormatCommandInput,
  type DescribePrincipalIdFormatCommandOutput,
  DescribePrincipalIdFormatCommand,
} from "./commands/DescribePrincipalIdFormatCommand";
import {
  type DescribePublicIpv4PoolsCommandInput,
  type DescribePublicIpv4PoolsCommandOutput,
  DescribePublicIpv4PoolsCommand,
} from "./commands/DescribePublicIpv4PoolsCommand";
import {
  type DescribeRegionsCommandInput,
  type DescribeRegionsCommandOutput,
  DescribeRegionsCommand,
} from "./commands/DescribeRegionsCommand";
import {
  type DescribeReplaceRootVolumeTasksCommandInput,
  type DescribeReplaceRootVolumeTasksCommandOutput,
  DescribeReplaceRootVolumeTasksCommand,
} from "./commands/DescribeReplaceRootVolumeTasksCommand";
import {
  type DescribeReservedInstancesCommandInput,
  type DescribeReservedInstancesCommandOutput,
  DescribeReservedInstancesCommand,
} from "./commands/DescribeReservedInstancesCommand";
import {
  type DescribeReservedInstancesListingsCommandInput,
  type DescribeReservedInstancesListingsCommandOutput,
  DescribeReservedInstancesListingsCommand,
} from "./commands/DescribeReservedInstancesListingsCommand";
import {
  type DescribeReservedInstancesModificationsCommandInput,
  type DescribeReservedInstancesModificationsCommandOutput,
  DescribeReservedInstancesModificationsCommand,
} from "./commands/DescribeReservedInstancesModificationsCommand";
import {
  type DescribeReservedInstancesOfferingsCommandInput,
  type DescribeReservedInstancesOfferingsCommandOutput,
  DescribeReservedInstancesOfferingsCommand,
} from "./commands/DescribeReservedInstancesOfferingsCommand";
import {
  type DescribeRouteServerEndpointsCommandInput,
  type DescribeRouteServerEndpointsCommandOutput,
  DescribeRouteServerEndpointsCommand,
} from "./commands/DescribeRouteServerEndpointsCommand";
import {
  type DescribeRouteServerPeersCommandInput,
  type DescribeRouteServerPeersCommandOutput,
  DescribeRouteServerPeersCommand,
} from "./commands/DescribeRouteServerPeersCommand";
import {
  type DescribeRouteServersCommandInput,
  type DescribeRouteServersCommandOutput,
  DescribeRouteServersCommand,
} from "./commands/DescribeRouteServersCommand";
import {
  type DescribeRouteTablesCommandInput,
  type DescribeRouteTablesCommandOutput,
  DescribeRouteTablesCommand,
} from "./commands/DescribeRouteTablesCommand";
import {
  type DescribeScheduledInstanceAvailabilityCommandInput,
  type DescribeScheduledInstanceAvailabilityCommandOutput,
  DescribeScheduledInstanceAvailabilityCommand,
} from "./commands/DescribeScheduledInstanceAvailabilityCommand";
import {
  type DescribeScheduledInstancesCommandInput,
  type DescribeScheduledInstancesCommandOutput,
  DescribeScheduledInstancesCommand,
} from "./commands/DescribeScheduledInstancesCommand";
import {
  type DescribeSecondaryInterfacesCommandInput,
  type DescribeSecondaryInterfacesCommandOutput,
  DescribeSecondaryInterfacesCommand,
} from "./commands/DescribeSecondaryInterfacesCommand";
import {
  type DescribeSecondaryNetworkAclAssociationsCommandInput,
  type DescribeSecondaryNetworkAclAssociationsCommandOutput,
  DescribeSecondaryNetworkAclAssociationsCommand,
} from "./commands/DescribeSecondaryNetworkAclAssociationsCommand";
import {
  type DescribeSecondaryNetworkAclEntriesCommandInput,
  type DescribeSecondaryNetworkAclEntriesCommandOutput,
  DescribeSecondaryNetworkAclEntriesCommand,
} from "./commands/DescribeSecondaryNetworkAclEntriesCommand";
import {
  type DescribeSecondaryNetworkAclsCommandInput,
  type DescribeSecondaryNetworkAclsCommandOutput,
  DescribeSecondaryNetworkAclsCommand,
} from "./commands/DescribeSecondaryNetworkAclsCommand";
import {
  type DescribeSecondaryNetworksCommandInput,
  type DescribeSecondaryNetworksCommandOutput,
  DescribeSecondaryNetworksCommand,
} from "./commands/DescribeSecondaryNetworksCommand";
import {
  type DescribeSecondarySubnetsCommandInput,
  type DescribeSecondarySubnetsCommandOutput,
  DescribeSecondarySubnetsCommand,
} from "./commands/DescribeSecondarySubnetsCommand";
import {
  type DescribeSecurityGroupReferencesCommandInput,
  type DescribeSecurityGroupReferencesCommandOutput,
  DescribeSecurityGroupReferencesCommand,
} from "./commands/DescribeSecurityGroupReferencesCommand";
import {
  type DescribeSecurityGroupRulesCommandInput,
  type DescribeSecurityGroupRulesCommandOutput,
  DescribeSecurityGroupRulesCommand,
} from "./commands/DescribeSecurityGroupRulesCommand";
import {
  type DescribeSecurityGroupsCommandInput,
  type DescribeSecurityGroupsCommandOutput,
  DescribeSecurityGroupsCommand,
} from "./commands/DescribeSecurityGroupsCommand";
import {
  type DescribeSecurityGroupVpcAssociationsCommandInput,
  type DescribeSecurityGroupVpcAssociationsCommandOutput,
  DescribeSecurityGroupVpcAssociationsCommand,
} from "./commands/DescribeSecurityGroupVpcAssociationsCommand";
import {
  type DescribeServiceLinkVirtualInterfacesCommandInput,
  type DescribeServiceLinkVirtualInterfacesCommandOutput,
  DescribeServiceLinkVirtualInterfacesCommand,
} from "./commands/DescribeServiceLinkVirtualInterfacesCommand";
import {
  type DescribeSnapshotAttributeCommandInput,
  type DescribeSnapshotAttributeCommandOutput,
  DescribeSnapshotAttributeCommand,
} from "./commands/DescribeSnapshotAttributeCommand";
import {
  type DescribeSnapshotsCommandInput,
  type DescribeSnapshotsCommandOutput,
  DescribeSnapshotsCommand,
} from "./commands/DescribeSnapshotsCommand";
import {
  type DescribeSnapshotTierStatusCommandInput,
  type DescribeSnapshotTierStatusCommandOutput,
  DescribeSnapshotTierStatusCommand,
} from "./commands/DescribeSnapshotTierStatusCommand";
import {
  type DescribeSpotDatafeedSubscriptionCommandInput,
  type DescribeSpotDatafeedSubscriptionCommandOutput,
  DescribeSpotDatafeedSubscriptionCommand,
} from "./commands/DescribeSpotDatafeedSubscriptionCommand";
import {
  type DescribeSpotFleetInstancesCommandInput,
  type DescribeSpotFleetInstancesCommandOutput,
  DescribeSpotFleetInstancesCommand,
} from "./commands/DescribeSpotFleetInstancesCommand";
import {
  type DescribeSpotFleetRequestHistoryCommandInput,
  type DescribeSpotFleetRequestHistoryCommandOutput,
  DescribeSpotFleetRequestHistoryCommand,
} from "./commands/DescribeSpotFleetRequestHistoryCommand";
import {
  type DescribeSpotFleetRequestsCommandInput,
  type DescribeSpotFleetRequestsCommandOutput,
  DescribeSpotFleetRequestsCommand,
} from "./commands/DescribeSpotFleetRequestsCommand";
import {
  type DescribeSpotInstanceRequestsCommandInput,
  type DescribeSpotInstanceRequestsCommandOutput,
  DescribeSpotInstanceRequestsCommand,
} from "./commands/DescribeSpotInstanceRequestsCommand";
import {
  type DescribeSpotPriceHistoryCommandInput,
  type DescribeSpotPriceHistoryCommandOutput,
  DescribeSpotPriceHistoryCommand,
} from "./commands/DescribeSpotPriceHistoryCommand";
import {
  type DescribeStaleSecurityGroupsCommandInput,
  type DescribeStaleSecurityGroupsCommandOutput,
  DescribeStaleSecurityGroupsCommand,
} from "./commands/DescribeStaleSecurityGroupsCommand";
import {
  type DescribeStoreImageTasksCommandInput,
  type DescribeStoreImageTasksCommandOutput,
  DescribeStoreImageTasksCommand,
} from "./commands/DescribeStoreImageTasksCommand";
import {
  type DescribeSubnetsCommandInput,
  type DescribeSubnetsCommandOutput,
  DescribeSubnetsCommand,
} from "./commands/DescribeSubnetsCommand";
import {
  type DescribeTagsCommandInput,
  type DescribeTagsCommandOutput,
  DescribeTagsCommand,
} from "./commands/DescribeTagsCommand";
import {
  type DescribeTrafficMirrorFilterRulesCommandInput,
  type DescribeTrafficMirrorFilterRulesCommandOutput,
  DescribeTrafficMirrorFilterRulesCommand,
} from "./commands/DescribeTrafficMirrorFilterRulesCommand";
import {
  type DescribeTrafficMirrorFiltersCommandInput,
  type DescribeTrafficMirrorFiltersCommandOutput,
  DescribeTrafficMirrorFiltersCommand,
} from "./commands/DescribeTrafficMirrorFiltersCommand";
import {
  type DescribeTrafficMirrorSessionsCommandInput,
  type DescribeTrafficMirrorSessionsCommandOutput,
  DescribeTrafficMirrorSessionsCommand,
} from "./commands/DescribeTrafficMirrorSessionsCommand";
import {
  type DescribeTrafficMirrorTargetsCommandInput,
  type DescribeTrafficMirrorTargetsCommandOutput,
  DescribeTrafficMirrorTargetsCommand,
} from "./commands/DescribeTrafficMirrorTargetsCommand";
import {
  type DescribeTransitGatewayAttachmentsCommandInput,
  type DescribeTransitGatewayAttachmentsCommandOutput,
  DescribeTransitGatewayAttachmentsCommand,
} from "./commands/DescribeTransitGatewayAttachmentsCommand";
import {
  type DescribeTransitGatewayConnectPeersCommandInput,
  type DescribeTransitGatewayConnectPeersCommandOutput,
  DescribeTransitGatewayConnectPeersCommand,
} from "./commands/DescribeTransitGatewayConnectPeersCommand";
import {
  type DescribeTransitGatewayConnectsCommandInput,
  type DescribeTransitGatewayConnectsCommandOutput,
  DescribeTransitGatewayConnectsCommand,
} from "./commands/DescribeTransitGatewayConnectsCommand";
import {
  type DescribeTransitGatewayMeteringPoliciesCommandInput,
  type DescribeTransitGatewayMeteringPoliciesCommandOutput,
  DescribeTransitGatewayMeteringPoliciesCommand,
} from "./commands/DescribeTransitGatewayMeteringPoliciesCommand";
import {
  type DescribeTransitGatewayMulticastDomainsCommandInput,
  type DescribeTransitGatewayMulticastDomainsCommandOutput,
  DescribeTransitGatewayMulticastDomainsCommand,
} from "./commands/DescribeTransitGatewayMulticastDomainsCommand";
import {
  type DescribeTransitGatewayNetworkFunctionAttachmentsCommandInput,
  type DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput,
  DescribeTransitGatewayNetworkFunctionAttachmentsCommand,
} from "./commands/DescribeTransitGatewayNetworkFunctionAttachmentsCommand";
import {
  type DescribeTransitGatewayPeeringAttachmentsCommandInput,
  type DescribeTransitGatewayPeeringAttachmentsCommandOutput,
  DescribeTransitGatewayPeeringAttachmentsCommand,
} from "./commands/DescribeTransitGatewayPeeringAttachmentsCommand";
import {
  type DescribeTransitGatewayPolicyTablesCommandInput,
  type DescribeTransitGatewayPolicyTablesCommandOutput,
  DescribeTransitGatewayPolicyTablesCommand,
} from "./commands/DescribeTransitGatewayPolicyTablesCommand";
import {
  type DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
  type DescribeTransitGatewayRouteTableAnnouncementsCommandOutput,
  DescribeTransitGatewayRouteTableAnnouncementsCommand,
} from "./commands/DescribeTransitGatewayRouteTableAnnouncementsCommand";
import {
  type DescribeTransitGatewayRouteTablesCommandInput,
  type DescribeTransitGatewayRouteTablesCommandOutput,
  DescribeTransitGatewayRouteTablesCommand,
} from "./commands/DescribeTransitGatewayRouteTablesCommand";
import {
  type DescribeTransitGatewaysCommandInput,
  type DescribeTransitGatewaysCommandOutput,
  DescribeTransitGatewaysCommand,
} from "./commands/DescribeTransitGatewaysCommand";
import {
  type DescribeTransitGatewayVpcAttachmentsCommandInput,
  type DescribeTransitGatewayVpcAttachmentsCommandOutput,
  DescribeTransitGatewayVpcAttachmentsCommand,
} from "./commands/DescribeTransitGatewayVpcAttachmentsCommand";
import {
  type DescribeTrunkInterfaceAssociationsCommandInput,
  type DescribeTrunkInterfaceAssociationsCommandOutput,
  DescribeTrunkInterfaceAssociationsCommand,
} from "./commands/DescribeTrunkInterfaceAssociationsCommand";
import {
  type DescribeVerifiedAccessEndpointsCommandInput,
  type DescribeVerifiedAccessEndpointsCommandOutput,
  DescribeVerifiedAccessEndpointsCommand,
} from "./commands/DescribeVerifiedAccessEndpointsCommand";
import {
  type DescribeVerifiedAccessGroupsCommandInput,
  type DescribeVerifiedAccessGroupsCommandOutput,
  DescribeVerifiedAccessGroupsCommand,
} from "./commands/DescribeVerifiedAccessGroupsCommand";
import {
  type DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
  type DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommand,
} from "./commands/DescribeVerifiedAccessInstanceLoggingConfigurationsCommand";
import {
  type DescribeVerifiedAccessInstancesCommandInput,
  type DescribeVerifiedAccessInstancesCommandOutput,
  DescribeVerifiedAccessInstancesCommand,
} from "./commands/DescribeVerifiedAccessInstancesCommand";
import {
  type DescribeVerifiedAccessTrustProvidersCommandInput,
  type DescribeVerifiedAccessTrustProvidersCommandOutput,
  DescribeVerifiedAccessTrustProvidersCommand,
} from "./commands/DescribeVerifiedAccessTrustProvidersCommand";
import {
  type DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
  type DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand";
import {
  type DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
  type DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput,
  DescribeVirtualEdgeNetworkGatewayRoutesCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRoutesCommand";
import {
  type DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
  type DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand";
import {
  type DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
  type DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand";
import {
  type DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
  type DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand";
import {
  type DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
  type DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewayRouteTablesCommand";
import {
  type DescribeVirtualEdgeNetworkGatewaysCommandInput,
  type DescribeVirtualEdgeNetworkGatewaysCommandOutput,
  DescribeVirtualEdgeNetworkGatewaysCommand,
} from "./commands/DescribeVirtualEdgeNetworkGatewaysCommand";
import {
  type DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
  type DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput,
  DescribeVirtualEdgeNetworkRouteServerPeersCommand,
} from "./commands/DescribeVirtualEdgeNetworkRouteServerPeersCommand";
import {
  type DescribeVolumeAttributeCommandInput,
  type DescribeVolumeAttributeCommandOutput,
  DescribeVolumeAttributeCommand,
} from "./commands/DescribeVolumeAttributeCommand";
import {
  type DescribeVolumesCommandInput,
  type DescribeVolumesCommandOutput,
  DescribeVolumesCommand,
} from "./commands/DescribeVolumesCommand";
import {
  type DescribeVolumesModificationsCommandInput,
  type DescribeVolumesModificationsCommandOutput,
  DescribeVolumesModificationsCommand,
} from "./commands/DescribeVolumesModificationsCommand";
import {
  type DescribeVolumeStatusCommandInput,
  type DescribeVolumeStatusCommandOutput,
  DescribeVolumeStatusCommand,
} from "./commands/DescribeVolumeStatusCommand";
import {
  type DescribeVpcAttributeCommandInput,
  type DescribeVpcAttributeCommandOutput,
  DescribeVpcAttributeCommand,
} from "./commands/DescribeVpcAttributeCommand";
import {
  type DescribeVpcBlockPublicAccessExclusionsCommandInput,
  type DescribeVpcBlockPublicAccessExclusionsCommandOutput,
  DescribeVpcBlockPublicAccessExclusionsCommand,
} from "./commands/DescribeVpcBlockPublicAccessExclusionsCommand";
import {
  type DescribeVpcBlockPublicAccessOptionsCommandInput,
  type DescribeVpcBlockPublicAccessOptionsCommandOutput,
  DescribeVpcBlockPublicAccessOptionsCommand,
} from "./commands/DescribeVpcBlockPublicAccessOptionsCommand";
import {
  type DescribeVpcClassicLinkCommandInput,
  type DescribeVpcClassicLinkCommandOutput,
  DescribeVpcClassicLinkCommand,
} from "./commands/DescribeVpcClassicLinkCommand";
import {
  type DescribeVpcClassicLinkDnsSupportCommandInput,
  type DescribeVpcClassicLinkDnsSupportCommandOutput,
  DescribeVpcClassicLinkDnsSupportCommand,
} from "./commands/DescribeVpcClassicLinkDnsSupportCommand";
import {
  type DescribeVpcEncryptionControlsCommandInput,
  type DescribeVpcEncryptionControlsCommandOutput,
  DescribeVpcEncryptionControlsCommand,
} from "./commands/DescribeVpcEncryptionControlsCommand";
import {
  type DescribeVpcEndpointAssociationsCommandInput,
  type DescribeVpcEndpointAssociationsCommandOutput,
  DescribeVpcEndpointAssociationsCommand,
} from "./commands/DescribeVpcEndpointAssociationsCommand";
import {
  type DescribeVpcEndpointConnectionNotificationsCommandInput,
  type DescribeVpcEndpointConnectionNotificationsCommandOutput,
  DescribeVpcEndpointConnectionNotificationsCommand,
} from "./commands/DescribeVpcEndpointConnectionNotificationsCommand";
import {
  type DescribeVpcEndpointConnectionsCommandInput,
  type DescribeVpcEndpointConnectionsCommandOutput,
  DescribeVpcEndpointConnectionsCommand,
} from "./commands/DescribeVpcEndpointConnectionsCommand";
import {
  type DescribeVpcEndpointsCommandInput,
  type DescribeVpcEndpointsCommandOutput,
  DescribeVpcEndpointsCommand,
} from "./commands/DescribeVpcEndpointsCommand";
import {
  type DescribeVpcEndpointServiceConfigurationsCommandInput,
  type DescribeVpcEndpointServiceConfigurationsCommandOutput,
  DescribeVpcEndpointServiceConfigurationsCommand,
} from "./commands/DescribeVpcEndpointServiceConfigurationsCommand";
import {
  type DescribeVpcEndpointServicePermissionsCommandInput,
  type DescribeVpcEndpointServicePermissionsCommandOutput,
  DescribeVpcEndpointServicePermissionsCommand,
} from "./commands/DescribeVpcEndpointServicePermissionsCommand";
import {
  type DescribeVpcEndpointServicesCommandInput,
  type DescribeVpcEndpointServicesCommandOutput,
  DescribeVpcEndpointServicesCommand,
} from "./commands/DescribeVpcEndpointServicesCommand";
import {
  type DescribeVpcPeeringConnectionsCommandInput,
  type DescribeVpcPeeringConnectionsCommandOutput,
  DescribeVpcPeeringConnectionsCommand,
} from "./commands/DescribeVpcPeeringConnectionsCommand";
import {
  type DescribeVpcsCommandInput,
  type DescribeVpcsCommandOutput,
  DescribeVpcsCommand,
} from "./commands/DescribeVpcsCommand";
import {
  type DescribeVpnConcentratorsCommandInput,
  type DescribeVpnConcentratorsCommandOutput,
  DescribeVpnConcentratorsCommand,
} from "./commands/DescribeVpnConcentratorsCommand";
import {
  type DescribeVpnConnectionsCommandInput,
  type DescribeVpnConnectionsCommandOutput,
  DescribeVpnConnectionsCommand,
} from "./commands/DescribeVpnConnectionsCommand";
import {
  type DescribeVpnGatewaysCommandInput,
  type DescribeVpnGatewaysCommandOutput,
  DescribeVpnGatewaysCommand,
} from "./commands/DescribeVpnGatewaysCommand";
import {
  type DetachClassicLinkVpcCommandInput,
  type DetachClassicLinkVpcCommandOutput,
  DetachClassicLinkVpcCommand,
} from "./commands/DetachClassicLinkVpcCommand";
import {
  type DetachImageWatermarkCommandInput,
  type DetachImageWatermarkCommandOutput,
  DetachImageWatermarkCommand,
} from "./commands/DetachImageWatermarkCommand";
import {
  type DetachInternetGatewayCommandInput,
  type DetachInternetGatewayCommandOutput,
  DetachInternetGatewayCommand,
} from "./commands/DetachInternetGatewayCommand";
import {
  type DetachNetworkInterfaceCommandInput,
  type DetachNetworkInterfaceCommandOutput,
  DetachNetworkInterfaceCommand,
} from "./commands/DetachNetworkInterfaceCommand";
import {
  type DetachVerifiedAccessTrustProviderCommandInput,
  type DetachVerifiedAccessTrustProviderCommandOutput,
  DetachVerifiedAccessTrustProviderCommand,
} from "./commands/DetachVerifiedAccessTrustProviderCommand";
import {
  type DetachVolumeCommandInput,
  type DetachVolumeCommandOutput,
  DetachVolumeCommand,
} from "./commands/DetachVolumeCommand";
import {
  type DetachVpnGatewayCommandInput,
  type DetachVpnGatewayCommandOutput,
  DetachVpnGatewayCommand,
} from "./commands/DetachVpnGatewayCommand";
import {
  type DisableAddressTransferCommandInput,
  type DisableAddressTransferCommandOutput,
  DisableAddressTransferCommand,
} from "./commands/DisableAddressTransferCommand";
import {
  type DisableAllowedImagesSettingsCommandInput,
  type DisableAllowedImagesSettingsCommandOutput,
  DisableAllowedImagesSettingsCommand,
} from "./commands/DisableAllowedImagesSettingsCommand";
import {
  type DisableApplicationStatusCheckSuppressionCommandInput,
  type DisableApplicationStatusCheckSuppressionCommandOutput,
  DisableApplicationStatusCheckSuppressionCommand,
} from "./commands/DisableApplicationStatusCheckSuppressionCommand";
import {
  type DisableAwsNetworkPerformanceMetricSubscriptionCommandInput,
  type DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput,
  DisableAwsNetworkPerformanceMetricSubscriptionCommand,
} from "./commands/DisableAwsNetworkPerformanceMetricSubscriptionCommand";
import {
  type DisableAwsOrganizationsFeatureCommandInput,
  type DisableAwsOrganizationsFeatureCommandOutput,
  DisableAwsOrganizationsFeatureCommand,
} from "./commands/DisableAwsOrganizationsFeatureCommand";
import {
  type DisableAwsOrganizationsManagementCommandInput,
  type DisableAwsOrganizationsManagementCommandOutput,
  DisableAwsOrganizationsManagementCommand,
} from "./commands/DisableAwsOrganizationsManagementCommand";
import {
  type DisableCapacityManagerCommandInput,
  type DisableCapacityManagerCommandOutput,
  DisableCapacityManagerCommand,
} from "./commands/DisableCapacityManagerCommand";
import {
  type DisableEbsEncryptionByDefaultCommandInput,
  type DisableEbsEncryptionByDefaultCommandOutput,
  DisableEbsEncryptionByDefaultCommand,
} from "./commands/DisableEbsEncryptionByDefaultCommand";
import {
  type DisableFastLaunchCommandInput,
  type DisableFastLaunchCommandOutput,
  DisableFastLaunchCommand,
} from "./commands/DisableFastLaunchCommand";
import {
  type DisableFastSnapshotRestoresCommandInput,
  type DisableFastSnapshotRestoresCommandOutput,
  DisableFastSnapshotRestoresCommand,
} from "./commands/DisableFastSnapshotRestoresCommand";
import {
  type DisableImageBlockPublicAccessCommandInput,
  type DisableImageBlockPublicAccessCommandOutput,
  DisableImageBlockPublicAccessCommand,
} from "./commands/DisableImageBlockPublicAccessCommand";
import {
  type DisableImageCommandInput,
  type DisableImageCommandOutput,
  DisableImageCommand,
} from "./commands/DisableImageCommand";
import {
  type DisableImageDeprecationCommandInput,
  type DisableImageDeprecationCommandOutput,
  DisableImageDeprecationCommand,
} from "./commands/DisableImageDeprecationCommand";
import {
  type DisableImageDeregistrationProtectionCommandInput,
  type DisableImageDeregistrationProtectionCommandOutput,
  DisableImageDeregistrationProtectionCommand,
} from "./commands/DisableImageDeregistrationProtectionCommand";
import {
  type DisableInstanceSqlHaStandbyDetectionsCommandInput,
  type DisableInstanceSqlHaStandbyDetectionsCommandOutput,
  DisableInstanceSqlHaStandbyDetectionsCommand,
} from "./commands/DisableInstanceSqlHaStandbyDetectionsCommand";
import {
  type DisableIpamOrganizationAdminAccountCommandInput,
  type DisableIpamOrganizationAdminAccountCommandOutput,
  DisableIpamOrganizationAdminAccountCommand,
} from "./commands/DisableIpamOrganizationAdminAccountCommand";
import {
  type DisableIpamPolicyCommandInput,
  type DisableIpamPolicyCommandOutput,
  DisableIpamPolicyCommand,
} from "./commands/DisableIpamPolicyCommand";
import {
  type DisableRouteServerPropagationCommandInput,
  type DisableRouteServerPropagationCommandOutput,
  DisableRouteServerPropagationCommand,
} from "./commands/DisableRouteServerPropagationCommand";
import {
  type DisableSerialConsoleAccessCommandInput,
  type DisableSerialConsoleAccessCommandOutput,
  DisableSerialConsoleAccessCommand,
} from "./commands/DisableSerialConsoleAccessCommand";
import {
  type DisableSnapshotBlockPublicAccessCommandInput,
  type DisableSnapshotBlockPublicAccessCommandOutput,
  DisableSnapshotBlockPublicAccessCommand,
} from "./commands/DisableSnapshotBlockPublicAccessCommand";
import {
  type DisableTransitGatewayRouteTablePropagationCommandInput,
  type DisableTransitGatewayRouteTablePropagationCommandOutput,
  DisableTransitGatewayRouteTablePropagationCommand,
} from "./commands/DisableTransitGatewayRouteTablePropagationCommand";
import {
  type DisableVgwRoutePropagationCommandInput,
  type DisableVgwRoutePropagationCommandOutput,
  DisableVgwRoutePropagationCommand,
} from "./commands/DisableVgwRoutePropagationCommand";
import {
  type DisableVpcClassicLinkCommandInput,
  type DisableVpcClassicLinkCommandOutput,
  DisableVpcClassicLinkCommand,
} from "./commands/DisableVpcClassicLinkCommand";
import {
  type DisableVpcClassicLinkDnsSupportCommandInput,
  type DisableVpcClassicLinkDnsSupportCommandOutput,
  DisableVpcClassicLinkDnsSupportCommand,
} from "./commands/DisableVpcClassicLinkDnsSupportCommand";
import {
  type DisassociateAddressCommandInput,
  type DisassociateAddressCommandOutput,
  DisassociateAddressCommand,
} from "./commands/DisassociateAddressCommand";
import {
  type DisassociateApplicationStatusCheckCommandInput,
  type DisassociateApplicationStatusCheckCommandOutput,
  DisassociateApplicationStatusCheckCommand,
} from "./commands/DisassociateApplicationStatusCheckCommand";
import {
  type DisassociateCapacityReservationBillingOwnerCommandInput,
  type DisassociateCapacityReservationBillingOwnerCommandOutput,
  DisassociateCapacityReservationBillingOwnerCommand,
} from "./commands/DisassociateCapacityReservationBillingOwnerCommand";
import {
  type DisassociateClientVpnTargetNetworkCommandInput,
  type DisassociateClientVpnTargetNetworkCommandOutput,
  DisassociateClientVpnTargetNetworkCommand,
} from "./commands/DisassociateClientVpnTargetNetworkCommand";
import {
  type DisassociateEnclaveCertificateIamRoleCommandInput,
  type DisassociateEnclaveCertificateIamRoleCommandOutput,
  DisassociateEnclaveCertificateIamRoleCommand,
} from "./commands/DisassociateEnclaveCertificateIamRoleCommand";
import {
  type DisassociateIamInstanceProfileCommandInput,
  type DisassociateIamInstanceProfileCommandOutput,
  DisassociateIamInstanceProfileCommand,
} from "./commands/DisassociateIamInstanceProfileCommand";
import {
  type DisassociateInstanceEventWindowCommandInput,
  type DisassociateInstanceEventWindowCommandOutput,
  DisassociateInstanceEventWindowCommand,
} from "./commands/DisassociateInstanceEventWindowCommand";
import {
  type DisassociateIpamByoasnCommandInput,
  type DisassociateIpamByoasnCommandOutput,
  DisassociateIpamByoasnCommand,
} from "./commands/DisassociateIpamByoasnCommand";
import {
  type DisassociateIpamResourceDiscoveryCommandInput,
  type DisassociateIpamResourceDiscoveryCommandOutput,
  DisassociateIpamResourceDiscoveryCommand,
} from "./commands/DisassociateIpamResourceDiscoveryCommand";
import {
  type DisassociateKmsKeyIdCommandInput,
  type DisassociateKmsKeyIdCommandOutput,
  DisassociateKmsKeyIdCommand,
} from "./commands/DisassociateKmsKeyIdCommand";
import {
  type DisassociateNatGatewayAddressCommandInput,
  type DisassociateNatGatewayAddressCommandOutput,
  DisassociateNatGatewayAddressCommand,
} from "./commands/DisassociateNatGatewayAddressCommand";
import {
  type DisassociateNetworkingFlexCostAllocationPolicyCommandInput,
  type DisassociateNetworkingFlexCostAllocationPolicyCommandOutput,
  DisassociateNetworkingFlexCostAllocationPolicyCommand,
} from "./commands/DisassociateNetworkingFlexCostAllocationPolicyCommand";
import {
  type DisassociateRouteServerCommandInput,
  type DisassociateRouteServerCommandOutput,
  DisassociateRouteServerCommand,
} from "./commands/DisassociateRouteServerCommand";
import {
  type DisassociateRouteTableCommandInput,
  type DisassociateRouteTableCommandOutput,
  DisassociateRouteTableCommand,
} from "./commands/DisassociateRouteTableCommand";
import {
  type DisassociateSecurityGroupVpcCommandInput,
  type DisassociateSecurityGroupVpcCommandOutput,
  DisassociateSecurityGroupVpcCommand,
} from "./commands/DisassociateSecurityGroupVpcCommand";
import {
  type DisassociateSubnetCidrBlockCommandInput,
  type DisassociateSubnetCidrBlockCommandOutput,
  DisassociateSubnetCidrBlockCommand,
} from "./commands/DisassociateSubnetCidrBlockCommand";
import {
  type DisassociateTransitGatewayMulticastDomainCommandInput,
  type DisassociateTransitGatewayMulticastDomainCommandOutput,
  DisassociateTransitGatewayMulticastDomainCommand,
} from "./commands/DisassociateTransitGatewayMulticastDomainCommand";
import {
  type DisassociateTransitGatewayPolicyTableCommandInput,
  type DisassociateTransitGatewayPolicyTableCommandOutput,
  DisassociateTransitGatewayPolicyTableCommand,
} from "./commands/DisassociateTransitGatewayPolicyTableCommand";
import {
  type DisassociateTransitGatewayRouteTableCommandInput,
  type DisassociateTransitGatewayRouteTableCommandOutput,
  DisassociateTransitGatewayRouteTableCommand,
} from "./commands/DisassociateTransitGatewayRouteTableCommand";
import {
  type DisassociateTrunkInterfaceCommandInput,
  type DisassociateTrunkInterfaceCommandOutput,
  DisassociateTrunkInterfaceCommand,
} from "./commands/DisassociateTrunkInterfaceCommand";
import {
  type DisassociateVpcCidrBlockCommandInput,
  type DisassociateVpcCidrBlockCommandOutput,
  DisassociateVpcCidrBlockCommand,
} from "./commands/DisassociateVpcCidrBlockCommand";
import {
  type EnableAddressTransferCommandInput,
  type EnableAddressTransferCommandOutput,
  EnableAddressTransferCommand,
} from "./commands/EnableAddressTransferCommand";
import {
  type EnableAllowedImagesSettingsCommandInput,
  type EnableAllowedImagesSettingsCommandOutput,
  EnableAllowedImagesSettingsCommand,
} from "./commands/EnableAllowedImagesSettingsCommand";
import {
  type EnableApplicationStatusCheckSuppressionCommandInput,
  type EnableApplicationStatusCheckSuppressionCommandOutput,
  EnableApplicationStatusCheckSuppressionCommand,
} from "./commands/EnableApplicationStatusCheckSuppressionCommand";
import {
  type EnableAwsNetworkPerformanceMetricSubscriptionCommandInput,
  type EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput,
  EnableAwsNetworkPerformanceMetricSubscriptionCommand,
} from "./commands/EnableAwsNetworkPerformanceMetricSubscriptionCommand";
import {
  type EnableAwsOrganizationsFeatureCommandInput,
  type EnableAwsOrganizationsFeatureCommandOutput,
  EnableAwsOrganizationsFeatureCommand,
} from "./commands/EnableAwsOrganizationsFeatureCommand";
import {
  type EnableAwsOrganizationsManagementCommandInput,
  type EnableAwsOrganizationsManagementCommandOutput,
  EnableAwsOrganizationsManagementCommand,
} from "./commands/EnableAwsOrganizationsManagementCommand";
import {
  type EnableCapacityManagerCommandInput,
  type EnableCapacityManagerCommandOutput,
  EnableCapacityManagerCommand,
} from "./commands/EnableCapacityManagerCommand";
import {
  type EnableEbsEncryptionByDefaultCommandInput,
  type EnableEbsEncryptionByDefaultCommandOutput,
  EnableEbsEncryptionByDefaultCommand,
} from "./commands/EnableEbsEncryptionByDefaultCommand";
import {
  type EnableFastLaunchCommandInput,
  type EnableFastLaunchCommandOutput,
  EnableFastLaunchCommand,
} from "./commands/EnableFastLaunchCommand";
import {
  type EnableFastSnapshotRestoresCommandInput,
  type EnableFastSnapshotRestoresCommandOutput,
  EnableFastSnapshotRestoresCommand,
} from "./commands/EnableFastSnapshotRestoresCommand";
import {
  type EnableImageBlockPublicAccessCommandInput,
  type EnableImageBlockPublicAccessCommandOutput,
  EnableImageBlockPublicAccessCommand,
} from "./commands/EnableImageBlockPublicAccessCommand";
import {
  type EnableImageCommandInput,
  type EnableImageCommandOutput,
  EnableImageCommand,
} from "./commands/EnableImageCommand";
import {
  type EnableImageDeprecationCommandInput,
  type EnableImageDeprecationCommandOutput,
  EnableImageDeprecationCommand,
} from "./commands/EnableImageDeprecationCommand";
import {
  type EnableImageDeregistrationProtectionCommandInput,
  type EnableImageDeregistrationProtectionCommandOutput,
  EnableImageDeregistrationProtectionCommand,
} from "./commands/EnableImageDeregistrationProtectionCommand";
import {
  type EnableInstanceSqlHaStandbyDetectionsCommandInput,
  type EnableInstanceSqlHaStandbyDetectionsCommandOutput,
  EnableInstanceSqlHaStandbyDetectionsCommand,
} from "./commands/EnableInstanceSqlHaStandbyDetectionsCommand";
import {
  type EnableIpamInternetRegistryAssociationCommandInput,
  type EnableIpamInternetRegistryAssociationCommandOutput,
  EnableIpamInternetRegistryAssociationCommand,
} from "./commands/EnableIpamInternetRegistryAssociationCommand";
import {
  type EnableIpamOrganizationAdminAccountCommandInput,
  type EnableIpamOrganizationAdminAccountCommandOutput,
  EnableIpamOrganizationAdminAccountCommand,
} from "./commands/EnableIpamOrganizationAdminAccountCommand";
import {
  type EnableIpamPolicyCommandInput,
  type EnableIpamPolicyCommandOutput,
  EnableIpamPolicyCommand,
} from "./commands/EnableIpamPolicyCommand";
import {
  type EnableReachabilityAnalyzerOrganizationSharingCommandInput,
  type EnableReachabilityAnalyzerOrganizationSharingCommandOutput,
  EnableReachabilityAnalyzerOrganizationSharingCommand,
} from "./commands/EnableReachabilityAnalyzerOrganizationSharingCommand";
import {
  type EnableRouteServerPropagationCommandInput,
  type EnableRouteServerPropagationCommandOutput,
  EnableRouteServerPropagationCommand,
} from "./commands/EnableRouteServerPropagationCommand";
import {
  type EnableSerialConsoleAccessCommandInput,
  type EnableSerialConsoleAccessCommandOutput,
  EnableSerialConsoleAccessCommand,
} from "./commands/EnableSerialConsoleAccessCommand";
import {
  type EnableSnapshotBlockPublicAccessCommandInput,
  type EnableSnapshotBlockPublicAccessCommandOutput,
  EnableSnapshotBlockPublicAccessCommand,
} from "./commands/EnableSnapshotBlockPublicAccessCommand";
import {
  type EnableTransitGatewayRouteTablePropagationCommandInput,
  type EnableTransitGatewayRouteTablePropagationCommandOutput,
  EnableTransitGatewayRouteTablePropagationCommand,
} from "./commands/EnableTransitGatewayRouteTablePropagationCommand";
import {
  type EnableVgwRoutePropagationCommandInput,
  type EnableVgwRoutePropagationCommandOutput,
  EnableVgwRoutePropagationCommand,
} from "./commands/EnableVgwRoutePropagationCommand";
import {
  type EnableVolumeIOCommandInput,
  type EnableVolumeIOCommandOutput,
  EnableVolumeIOCommand,
} from "./commands/EnableVolumeIOCommand";
import {
  type EnableVpcClassicLinkCommandInput,
  type EnableVpcClassicLinkCommandOutput,
  EnableVpcClassicLinkCommand,
} from "./commands/EnableVpcClassicLinkCommand";
import {
  type EnableVpcClassicLinkDnsSupportCommandInput,
  type EnableVpcClassicLinkDnsSupportCommandOutput,
  EnableVpcClassicLinkDnsSupportCommand,
} from "./commands/EnableVpcClassicLinkDnsSupportCommand";
import {
  type ExportClientVpnClientCertificateRevocationListCommandInput,
  type ExportClientVpnClientCertificateRevocationListCommandOutput,
  ExportClientVpnClientCertificateRevocationListCommand,
} from "./commands/ExportClientVpnClientCertificateRevocationListCommand";
import {
  type ExportClientVpnClientConfigurationCommandInput,
  type ExportClientVpnClientConfigurationCommandOutput,
  ExportClientVpnClientConfigurationCommand,
} from "./commands/ExportClientVpnClientConfigurationCommand";
import {
  type ExportImageCommandInput,
  type ExportImageCommandOutput,
  ExportImageCommand,
} from "./commands/ExportImageCommand";
import {
  type ExportTransitGatewayRoutesCommandInput,
  type ExportTransitGatewayRoutesCommandOutput,
  ExportTransitGatewayRoutesCommand,
} from "./commands/ExportTransitGatewayRoutesCommand";
import {
  type ExportVerifiedAccessInstanceClientConfigurationCommandInput,
  type ExportVerifiedAccessInstanceClientConfigurationCommandOutput,
  ExportVerifiedAccessInstanceClientConfigurationCommand,
} from "./commands/ExportVerifiedAccessInstanceClientConfigurationCommand";
import {
  type FailoverVolumesCommandInput,
  type FailoverVolumesCommandOutput,
  FailoverVolumesCommand,
} from "./commands/FailoverVolumesCommand";
import {
  type GetActiveVpnTunnelStatusCommandInput,
  type GetActiveVpnTunnelStatusCommandOutput,
  GetActiveVpnTunnelStatusCommand,
} from "./commands/GetActiveVpnTunnelStatusCommand";
import {
  type GetAllowedImagesSettingsCommandInput,
  type GetAllowedImagesSettingsCommandOutput,
  GetAllowedImagesSettingsCommand,
} from "./commands/GetAllowedImagesSettingsCommand";
import {
  type GetAssociatedEnclaveCertificateIamRolesCommandInput,
  type GetAssociatedEnclaveCertificateIamRolesCommandOutput,
  GetAssociatedEnclaveCertificateIamRolesCommand,
} from "./commands/GetAssociatedEnclaveCertificateIamRolesCommand";
import {
  type GetAssociatedIpv6PoolCidrsCommandInput,
  type GetAssociatedIpv6PoolCidrsCommandOutput,
  GetAssociatedIpv6PoolCidrsCommand,
} from "./commands/GetAssociatedIpv6PoolCidrsCommand";
import {
  type GetAwsNetworkPerformanceDataCommandInput,
  type GetAwsNetworkPerformanceDataCommandOutput,
  GetAwsNetworkPerformanceDataCommand,
} from "./commands/GetAwsNetworkPerformanceDataCommand";
import {
  type GetAwsOrganizationsFeatureStateCommandInput,
  type GetAwsOrganizationsFeatureStateCommandOutput,
  GetAwsOrganizationsFeatureStateCommand,
} from "./commands/GetAwsOrganizationsFeatureStateCommand";
import {
  type GetCapacityManagerAttributesCommandInput,
  type GetCapacityManagerAttributesCommandOutput,
  GetCapacityManagerAttributesCommand,
} from "./commands/GetCapacityManagerAttributesCommand";
import {
  type GetCapacityManagerMetricDataCommandInput,
  type GetCapacityManagerMetricDataCommandOutput,
  GetCapacityManagerMetricDataCommand,
} from "./commands/GetCapacityManagerMetricDataCommand";
import {
  type GetCapacityManagerMetricDimensionsCommandInput,
  type GetCapacityManagerMetricDimensionsCommandOutput,
  GetCapacityManagerMetricDimensionsCommand,
} from "./commands/GetCapacityManagerMetricDimensionsCommand";
import {
  type GetCapacityManagerMonitoredTagKeysCommandInput,
  type GetCapacityManagerMonitoredTagKeysCommandOutput,
  GetCapacityManagerMonitoredTagKeysCommand,
} from "./commands/GetCapacityManagerMonitoredTagKeysCommand";
import {
  type GetCapacityManagerSupportabilityScoresCommandInput,
  type GetCapacityManagerSupportabilityScoresCommandOutput,
  GetCapacityManagerSupportabilityScoresCommand,
} from "./commands/GetCapacityManagerSupportabilityScoresCommand";
import {
  type GetCapacityReservationUsageCommandInput,
  type GetCapacityReservationUsageCommandOutput,
  GetCapacityReservationUsageCommand,
} from "./commands/GetCapacityReservationUsageCommand";
import {
  type GetClientVpnEndpointAuthorizationPolicyCommandInput,
  type GetClientVpnEndpointAuthorizationPolicyCommandOutput,
  GetClientVpnEndpointAuthorizationPolicyCommand,
} from "./commands/GetClientVpnEndpointAuthorizationPolicyCommand";
import {
  type GetCoipPoolUsageCommandInput,
  type GetCoipPoolUsageCommandOutput,
  GetCoipPoolUsageCommand,
} from "./commands/GetCoipPoolUsageCommand";
import {
  type GetConsoleOutputCommandInput,
  type GetConsoleOutputCommandOutput,
  GetConsoleOutputCommand,
} from "./commands/GetConsoleOutputCommand";
import {
  type GetConsoleScreenshotCommandInput,
  type GetConsoleScreenshotCommandOutput,
  GetConsoleScreenshotCommand,
} from "./commands/GetConsoleScreenshotCommand";
import {
  type GetDeclarativePoliciesReportSummaryCommandInput,
  type GetDeclarativePoliciesReportSummaryCommandOutput,
  GetDeclarativePoliciesReportSummaryCommand,
} from "./commands/GetDeclarativePoliciesReportSummaryCommand";
import {
  type GetDefaultCreditSpecificationCommandInput,
  type GetDefaultCreditSpecificationCommandOutput,
  GetDefaultCreditSpecificationCommand,
} from "./commands/GetDefaultCreditSpecificationCommand";
import {
  type GetEbsDefaultKmsKeyIdCommandInput,
  type GetEbsDefaultKmsKeyIdCommandOutput,
  GetEbsDefaultKmsKeyIdCommand,
} from "./commands/GetEbsDefaultKmsKeyIdCommand";
import {
  type GetEbsEncryptionByDefaultCommandInput,
  type GetEbsEncryptionByDefaultCommandOutput,
  GetEbsEncryptionByDefaultCommand,
} from "./commands/GetEbsEncryptionByDefaultCommand";
import {
  type GetEnabledIpamPolicyCommandInput,
  type GetEnabledIpamPolicyCommandOutput,
  GetEnabledIpamPolicyCommand,
} from "./commands/GetEnabledIpamPolicyCommand";
import {
  type GetFlowLogsIntegrationTemplateCommandInput,
  type GetFlowLogsIntegrationTemplateCommandOutput,
  GetFlowLogsIntegrationTemplateCommand,
} from "./commands/GetFlowLogsIntegrationTemplateCommand";
import {
  type GetGroupsForCapacityReservationCommandInput,
  type GetGroupsForCapacityReservationCommandOutput,
  GetGroupsForCapacityReservationCommand,
} from "./commands/GetGroupsForCapacityReservationCommand";
import {
  type GetHostReservationPurchasePreviewCommandInput,
  type GetHostReservationPurchasePreviewCommandOutput,
  GetHostReservationPurchasePreviewCommand,
} from "./commands/GetHostReservationPurchasePreviewCommand";
import {
  type GetImageAncestryCommandInput,
  type GetImageAncestryCommandOutput,
  GetImageAncestryCommand,
} from "./commands/GetImageAncestryCommand";
import {
  type GetImageBlockPublicAccessStateCommandInput,
  type GetImageBlockPublicAccessStateCommandOutput,
  GetImageBlockPublicAccessStateCommand,
} from "./commands/GetImageBlockPublicAccessStateCommand";
import {
  type GetImageFindingsCommandInput,
  type GetImageFindingsCommandOutput,
  GetImageFindingsCommand,
} from "./commands/GetImageFindingsCommand";
import {
  type GetInstanceMetadataDefaultsCommandInput,
  type GetInstanceMetadataDefaultsCommandOutput,
  GetInstanceMetadataDefaultsCommand,
} from "./commands/GetInstanceMetadataDefaultsCommand";
import {
  type GetInstanceTpmEkPubCommandInput,
  type GetInstanceTpmEkPubCommandOutput,
  GetInstanceTpmEkPubCommand,
} from "./commands/GetInstanceTpmEkPubCommand";
import {
  type GetInstanceTypesFromInstanceRequirementsCommandInput,
  type GetInstanceTypesFromInstanceRequirementsCommandOutput,
  GetInstanceTypesFromInstanceRequirementsCommand,
} from "./commands/GetInstanceTypesFromInstanceRequirementsCommand";
import {
  type GetInstanceUefiDataCommandInput,
  type GetInstanceUefiDataCommandOutput,
  GetInstanceUefiDataCommand,
} from "./commands/GetInstanceUefiDataCommand";
import {
  type GetIpamAddressHistoryCommandInput,
  type GetIpamAddressHistoryCommandOutput,
  GetIpamAddressHistoryCommand,
} from "./commands/GetIpamAddressHistoryCommand";
import {
  type GetIpamDiscoveredAccountsCommandInput,
  type GetIpamDiscoveredAccountsCommandOutput,
  GetIpamDiscoveredAccountsCommand,
} from "./commands/GetIpamDiscoveredAccountsCommand";
import {
  type GetIpamDiscoveredPublicAddressesCommandInput,
  type GetIpamDiscoveredPublicAddressesCommandOutput,
  GetIpamDiscoveredPublicAddressesCommand,
} from "./commands/GetIpamDiscoveredPublicAddressesCommand";
import {
  type GetIpamDiscoveredResourceCidrsCommandInput,
  type GetIpamDiscoveredResourceCidrsCommandOutput,
  GetIpamDiscoveredResourceCidrsCommand,
} from "./commands/GetIpamDiscoveredResourceCidrsCommand";
import {
  type GetIpamDiscoveredRoutesCommandInput,
  type GetIpamDiscoveredRoutesCommandOutput,
  GetIpamDiscoveredRoutesCommand,
} from "./commands/GetIpamDiscoveredRoutesCommand";
import {
  type GetIpamInternetRegistryAssociationAsnsCommandInput,
  type GetIpamInternetRegistryAssociationAsnsCommandOutput,
  GetIpamInternetRegistryAssociationAsnsCommand,
} from "./commands/GetIpamInternetRegistryAssociationAsnsCommand";
import {
  type GetIpamInternetRegistryAssociationCidrsCommandInput,
  type GetIpamInternetRegistryAssociationCidrsCommandOutput,
  GetIpamInternetRegistryAssociationCidrsCommand,
} from "./commands/GetIpamInternetRegistryAssociationCidrsCommand";
import {
  type GetIpamPolicyAllocationRulesCommandInput,
  type GetIpamPolicyAllocationRulesCommandOutput,
  GetIpamPolicyAllocationRulesCommand,
} from "./commands/GetIpamPolicyAllocationRulesCommand";
import {
  type GetIpamPolicyOrganizationTargetsCommandInput,
  type GetIpamPolicyOrganizationTargetsCommandOutput,
  GetIpamPolicyOrganizationTargetsCommand,
} from "./commands/GetIpamPolicyOrganizationTargetsCommand";
import {
  type GetIpamPoolAllocationsCommandInput,
  type GetIpamPoolAllocationsCommandOutput,
  GetIpamPoolAllocationsCommand,
} from "./commands/GetIpamPoolAllocationsCommand";
import {
  type GetIpamPoolCidrsCommandInput,
  type GetIpamPoolCidrsCommandOutput,
  GetIpamPoolCidrsCommand,
} from "./commands/GetIpamPoolCidrsCommand";
import {
  type GetIpamPrefixListResolverRulesCommandInput,
  type GetIpamPrefixListResolverRulesCommandOutput,
  GetIpamPrefixListResolverRulesCommand,
} from "./commands/GetIpamPrefixListResolverRulesCommand";
import {
  type GetIpamPrefixListResolverVersionEntriesCommandInput,
  type GetIpamPrefixListResolverVersionEntriesCommandOutput,
  GetIpamPrefixListResolverVersionEntriesCommand,
} from "./commands/GetIpamPrefixListResolverVersionEntriesCommand";
import {
  type GetIpamPrefixListResolverVersionsCommandInput,
  type GetIpamPrefixListResolverVersionsCommandOutput,
  GetIpamPrefixListResolverVersionsCommand,
} from "./commands/GetIpamPrefixListResolverVersionsCommand";
import {
  type GetIpamResourceCidrsCommandInput,
  type GetIpamResourceCidrsCommandOutput,
  GetIpamResourceCidrsCommand,
} from "./commands/GetIpamResourceCidrsCommand";
import {
  type GetIpamRouteOriginAuthorizationsCommandInput,
  type GetIpamRouteOriginAuthorizationsCommandOutput,
  GetIpamRouteOriginAuthorizationsCommand,
} from "./commands/GetIpamRouteOriginAuthorizationsCommand";
import {
  type GetIpamRouteProtectionFindingsCommandInput,
  type GetIpamRouteProtectionFindingsCommandOutput,
  GetIpamRouteProtectionFindingsCommand,
} from "./commands/GetIpamRouteProtectionFindingsCommand";
import {
  type GetIpamRoutingPolicyRegistrationDeltasCommandInput,
  type GetIpamRoutingPolicyRegistrationDeltasCommandOutput,
  GetIpamRoutingPolicyRegistrationDeltasCommand,
} from "./commands/GetIpamRoutingPolicyRegistrationDeltasCommand";
import {
  type GetIpamRoutingPolicyRegistrationsCommandInput,
  type GetIpamRoutingPolicyRegistrationsCommandOutput,
  GetIpamRoutingPolicyRegistrationsCommand,
} from "./commands/GetIpamRoutingPolicyRegistrationsCommand";
import {
  type GetLaunchTemplateDataCommandInput,
  type GetLaunchTemplateDataCommandOutput,
  GetLaunchTemplateDataCommand,
} from "./commands/GetLaunchTemplateDataCommand";
import {
  type GetManagedPrefixListAssociationsCommandInput,
  type GetManagedPrefixListAssociationsCommandOutput,
  GetManagedPrefixListAssociationsCommand,
} from "./commands/GetManagedPrefixListAssociationsCommand";
import {
  type GetManagedPrefixListEntriesCommandInput,
  type GetManagedPrefixListEntriesCommandOutput,
  GetManagedPrefixListEntriesCommand,
} from "./commands/GetManagedPrefixListEntriesCommand";
import {
  type GetManagedResourceVisibilityCommandInput,
  type GetManagedResourceVisibilityCommandOutput,
  GetManagedResourceVisibilityCommand,
} from "./commands/GetManagedResourceVisibilityCommand";
import {
  type GetNetworkingFlexCostAllocationPolicyVersionsCommandInput,
  type GetNetworkingFlexCostAllocationPolicyVersionsCommandOutput,
  GetNetworkingFlexCostAllocationPolicyVersionsCommand,
} from "./commands/GetNetworkingFlexCostAllocationPolicyVersionsCommand";
import {
  type GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
  type GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommand,
} from "./commands/GetNetworkInsightsAccessScopeAnalysisFindingsCommand";
import {
  type GetNetworkInsightsAccessScopeContentCommandInput,
  type GetNetworkInsightsAccessScopeContentCommandOutput,
  GetNetworkInsightsAccessScopeContentCommand,
} from "./commands/GetNetworkInsightsAccessScopeContentCommand";
import {
  type GetPasswordDataCommandInput,
  type GetPasswordDataCommandOutput,
  GetPasswordDataCommand,
} from "./commands/GetPasswordDataCommand";
import {
  type GetReservedInstancesExchangeQuoteCommandInput,
  type GetReservedInstancesExchangeQuoteCommandOutput,
  GetReservedInstancesExchangeQuoteCommand,
} from "./commands/GetReservedInstancesExchangeQuoteCommand";
import {
  type GetRouteServerAssociationsCommandInput,
  type GetRouteServerAssociationsCommandOutput,
  GetRouteServerAssociationsCommand,
} from "./commands/GetRouteServerAssociationsCommand";
import {
  type GetRouteServerPropagationsCommandInput,
  type GetRouteServerPropagationsCommandOutput,
  GetRouteServerPropagationsCommand,
} from "./commands/GetRouteServerPropagationsCommand";
import {
  type GetRouteServerRoutingDatabaseCommandInput,
  type GetRouteServerRoutingDatabaseCommandOutput,
  GetRouteServerRoutingDatabaseCommand,
} from "./commands/GetRouteServerRoutingDatabaseCommand";
import {
  type GetSecurityGroupsForVpcCommandInput,
  type GetSecurityGroupsForVpcCommandOutput,
  GetSecurityGroupsForVpcCommand,
} from "./commands/GetSecurityGroupsForVpcCommand";
import {
  type GetSerialConsoleAccessStatusCommandInput,
  type GetSerialConsoleAccessStatusCommandOutput,
  GetSerialConsoleAccessStatusCommand,
} from "./commands/GetSerialConsoleAccessStatusCommand";
import {
  type GetSnapshotBlockPublicAccessStateCommandInput,
  type GetSnapshotBlockPublicAccessStateCommandOutput,
  GetSnapshotBlockPublicAccessStateCommand,
} from "./commands/GetSnapshotBlockPublicAccessStateCommand";
import {
  type GetSpotPlacementScoresCommandInput,
  type GetSpotPlacementScoresCommandOutput,
  GetSpotPlacementScoresCommand,
} from "./commands/GetSpotPlacementScoresCommand";
import {
  type GetSubnetCidrReservationsCommandInput,
  type GetSubnetCidrReservationsCommandOutput,
  GetSubnetCidrReservationsCommand,
} from "./commands/GetSubnetCidrReservationsCommand";
import {
  type GetTransitGatewayAttachmentNatConfigurationCommandInput,
  type GetTransitGatewayAttachmentNatConfigurationCommandOutput,
  GetTransitGatewayAttachmentNatConfigurationCommand,
} from "./commands/GetTransitGatewayAttachmentNatConfigurationCommand";
import {
  type GetTransitGatewayAttachmentPropagationsCommandInput,
  type GetTransitGatewayAttachmentPropagationsCommandOutput,
  GetTransitGatewayAttachmentPropagationsCommand,
} from "./commands/GetTransitGatewayAttachmentPropagationsCommand";
import {
  type GetTransitGatewayMeteringPolicyEntriesCommandInput,
  type GetTransitGatewayMeteringPolicyEntriesCommandOutput,
  GetTransitGatewayMeteringPolicyEntriesCommand,
} from "./commands/GetTransitGatewayMeteringPolicyEntriesCommand";
import {
  type GetTransitGatewayMulticastDomainAssociationsCommandInput,
  type GetTransitGatewayMulticastDomainAssociationsCommandOutput,
  GetTransitGatewayMulticastDomainAssociationsCommand,
} from "./commands/GetTransitGatewayMulticastDomainAssociationsCommand";
import {
  type GetTransitGatewayPolicyTableAssociationsCommandInput,
  type GetTransitGatewayPolicyTableAssociationsCommandOutput,
  GetTransitGatewayPolicyTableAssociationsCommand,
} from "./commands/GetTransitGatewayPolicyTableAssociationsCommand";
import {
  type GetTransitGatewayPolicyTableEntriesCommandInput,
  type GetTransitGatewayPolicyTableEntriesCommandOutput,
  GetTransitGatewayPolicyTableEntriesCommand,
} from "./commands/GetTransitGatewayPolicyTableEntriesCommand";
import {
  type GetTransitGatewayPrefixListReferencesCommandInput,
  type GetTransitGatewayPrefixListReferencesCommandOutput,
  GetTransitGatewayPrefixListReferencesCommand,
} from "./commands/GetTransitGatewayPrefixListReferencesCommand";
import {
  type GetTransitGatewayRouteTableAssociationsCommandInput,
  type GetTransitGatewayRouteTableAssociationsCommandOutput,
  GetTransitGatewayRouteTableAssociationsCommand,
} from "./commands/GetTransitGatewayRouteTableAssociationsCommand";
import {
  type GetTransitGatewayRouteTablePropagationsCommandInput,
  type GetTransitGatewayRouteTablePropagationsCommandOutput,
  GetTransitGatewayRouteTablePropagationsCommand,
} from "./commands/GetTransitGatewayRouteTablePropagationsCommand";
import {
  type GetVerifiedAccessEndpointPolicyCommandInput,
  type GetVerifiedAccessEndpointPolicyCommandOutput,
  GetVerifiedAccessEndpointPolicyCommand,
} from "./commands/GetVerifiedAccessEndpointPolicyCommand";
import {
  type GetVerifiedAccessEndpointTargetsCommandInput,
  type GetVerifiedAccessEndpointTargetsCommandOutput,
  GetVerifiedAccessEndpointTargetsCommand,
} from "./commands/GetVerifiedAccessEndpointTargetsCommand";
import {
  type GetVerifiedAccessGroupPolicyCommandInput,
  type GetVerifiedAccessGroupPolicyCommandOutput,
  GetVerifiedAccessGroupPolicyCommand,
} from "./commands/GetVerifiedAccessGroupPolicyCommand";
import {
  type GetVpcResourcesBlockingEncryptionEnforcementCommandInput,
  type GetVpcResourcesBlockingEncryptionEnforcementCommandOutput,
  GetVpcResourcesBlockingEncryptionEnforcementCommand,
} from "./commands/GetVpcResourcesBlockingEncryptionEnforcementCommand";
import {
  type GetVpnConnectionDeviceSampleConfigurationCommandInput,
  type GetVpnConnectionDeviceSampleConfigurationCommandOutput,
  GetVpnConnectionDeviceSampleConfigurationCommand,
} from "./commands/GetVpnConnectionDeviceSampleConfigurationCommand";
import {
  type GetVpnConnectionDeviceTypesCommandInput,
  type GetVpnConnectionDeviceTypesCommandOutput,
  GetVpnConnectionDeviceTypesCommand,
} from "./commands/GetVpnConnectionDeviceTypesCommand";
import {
  type GetVpnTunnelReplacementStatusCommandInput,
  type GetVpnTunnelReplacementStatusCommandOutput,
  GetVpnTunnelReplacementStatusCommand,
} from "./commands/GetVpnTunnelReplacementStatusCommand";
import {
  type ImportClientVpnClientCertificateRevocationListCommandInput,
  type ImportClientVpnClientCertificateRevocationListCommandOutput,
  ImportClientVpnClientCertificateRevocationListCommand,
} from "./commands/ImportClientVpnClientCertificateRevocationListCommand";
import {
  type ImportImageCommandInput,
  type ImportImageCommandOutput,
  ImportImageCommand,
} from "./commands/ImportImageCommand";
import {
  type ImportInstanceCommandInput,
  type ImportInstanceCommandOutput,
  ImportInstanceCommand,
} from "./commands/ImportInstanceCommand";
import {
  type ImportKeyPairCommandInput,
  type ImportKeyPairCommandOutput,
  ImportKeyPairCommand,
} from "./commands/ImportKeyPairCommand";
import {
  type ImportSnapshotCommandInput,
  type ImportSnapshotCommandOutput,
  ImportSnapshotCommand,
} from "./commands/ImportSnapshotCommand";
import {
  type ImportVolumeCommandInput,
  type ImportVolumeCommandOutput,
  ImportVolumeCommand,
} from "./commands/ImportVolumeCommand";
import {
  type ListImagesInRecycleBinCommandInput,
  type ListImagesInRecycleBinCommandOutput,
  ListImagesInRecycleBinCommand,
} from "./commands/ListImagesInRecycleBinCommand";
import {
  type ListSnapshotsInRecycleBinCommandInput,
  type ListSnapshotsInRecycleBinCommandOutput,
  ListSnapshotsInRecycleBinCommand,
} from "./commands/ListSnapshotsInRecycleBinCommand";
import {
  type ListVolumesInRecycleBinCommandInput,
  type ListVolumesInRecycleBinCommandOutput,
  ListVolumesInRecycleBinCommand,
} from "./commands/ListVolumesInRecycleBinCommand";
import {
  type LockSnapshotCommandInput,
  type LockSnapshotCommandOutput,
  LockSnapshotCommand,
} from "./commands/LockSnapshotCommand";
import {
  type ModifyAccountVpcEncryptionControlCommandInput,
  type ModifyAccountVpcEncryptionControlCommandOutput,
  ModifyAccountVpcEncryptionControlCommand,
} from "./commands/ModifyAccountVpcEncryptionControlCommand";
import {
  type ModifyAddressAttributeCommandInput,
  type ModifyAddressAttributeCommandOutput,
  ModifyAddressAttributeCommand,
} from "./commands/ModifyAddressAttributeCommand";
import {
  type ModifyApplicationStatusCheckCommandInput,
  type ModifyApplicationStatusCheckCommandOutput,
  ModifyApplicationStatusCheckCommand,
} from "./commands/ModifyApplicationStatusCheckCommand";
import {
  type ModifyAvailabilityZoneGroupCommandInput,
  type ModifyAvailabilityZoneGroupCommandOutput,
  ModifyAvailabilityZoneGroupCommand,
} from "./commands/ModifyAvailabilityZoneGroupCommand";
import {
  type ModifyCapacityReservationCommandInput,
  type ModifyCapacityReservationCommandOutput,
  ModifyCapacityReservationCommand,
} from "./commands/ModifyCapacityReservationCommand";
import {
  type ModifyCapacityReservationFleetCommandInput,
  type ModifyCapacityReservationFleetCommandOutput,
  ModifyCapacityReservationFleetCommand,
} from "./commands/ModifyCapacityReservationFleetCommand";
import {
  type ModifyClientVpnEndpointAuthorizationPolicyCommandInput,
  type ModifyClientVpnEndpointAuthorizationPolicyCommandOutput,
  ModifyClientVpnEndpointAuthorizationPolicyCommand,
} from "./commands/ModifyClientVpnEndpointAuthorizationPolicyCommand";
import {
  type ModifyClientVpnEndpointCommandInput,
  type ModifyClientVpnEndpointCommandOutput,
  ModifyClientVpnEndpointCommand,
} from "./commands/ModifyClientVpnEndpointCommand";
import {
  type ModifyDefaultCreditSpecificationCommandInput,
  type ModifyDefaultCreditSpecificationCommandOutput,
  ModifyDefaultCreditSpecificationCommand,
} from "./commands/ModifyDefaultCreditSpecificationCommand";
import {
  type ModifyEbsDefaultKmsKeyIdCommandInput,
  type ModifyEbsDefaultKmsKeyIdCommandOutput,
  ModifyEbsDefaultKmsKeyIdCommand,
} from "./commands/ModifyEbsDefaultKmsKeyIdCommand";
import {
  type ModifyFleetCommandInput,
  type ModifyFleetCommandOutput,
  ModifyFleetCommand,
} from "./commands/ModifyFleetCommand";
import {
  type ModifyFpgaImageAttributeCommandInput,
  type ModifyFpgaImageAttributeCommandOutput,
  ModifyFpgaImageAttributeCommand,
} from "./commands/ModifyFpgaImageAttributeCommand";
import {
  type ModifyHostsCommandInput,
  type ModifyHostsCommandOutput,
  ModifyHostsCommand,
} from "./commands/ModifyHostsCommand";
import {
  type ModifyIdentityIdFormatCommandInput,
  type ModifyIdentityIdFormatCommandOutput,
  ModifyIdentityIdFormatCommand,
} from "./commands/ModifyIdentityIdFormatCommand";
import {
  type ModifyIdFormatCommandInput,
  type ModifyIdFormatCommandOutput,
  ModifyIdFormatCommand,
} from "./commands/ModifyIdFormatCommand";
import {
  type ModifyImageAttributeCommandInput,
  type ModifyImageAttributeCommandOutput,
  ModifyImageAttributeCommand,
} from "./commands/ModifyImageAttributeCommand";
import {
  type ModifyInstanceAttributeCommandInput,
  type ModifyInstanceAttributeCommandOutput,
  ModifyInstanceAttributeCommand,
} from "./commands/ModifyInstanceAttributeCommand";
import {
  type ModifyInstanceCapacityReservationAttributesCommandInput,
  type ModifyInstanceCapacityReservationAttributesCommandOutput,
  ModifyInstanceCapacityReservationAttributesCommand,
} from "./commands/ModifyInstanceCapacityReservationAttributesCommand";
import {
  type ModifyInstanceConnectEndpointCommandInput,
  type ModifyInstanceConnectEndpointCommandOutput,
  ModifyInstanceConnectEndpointCommand,
} from "./commands/ModifyInstanceConnectEndpointCommand";
import {
  type ModifyInstanceCpuOptionsCommandInput,
  type ModifyInstanceCpuOptionsCommandOutput,
  ModifyInstanceCpuOptionsCommand,
} from "./commands/ModifyInstanceCpuOptionsCommand";
import {
  type ModifyInstanceCreditSpecificationCommandInput,
  type ModifyInstanceCreditSpecificationCommandOutput,
  ModifyInstanceCreditSpecificationCommand,
} from "./commands/ModifyInstanceCreditSpecificationCommand";
import {
  type ModifyInstanceEventStartTimeCommandInput,
  type ModifyInstanceEventStartTimeCommandOutput,
  ModifyInstanceEventStartTimeCommand,
} from "./commands/ModifyInstanceEventStartTimeCommand";
import {
  type ModifyInstanceEventWindowCommandInput,
  type ModifyInstanceEventWindowCommandOutput,
  ModifyInstanceEventWindowCommand,
} from "./commands/ModifyInstanceEventWindowCommand";
import {
  type ModifyInstanceMaintenanceOptionsCommandInput,
  type ModifyInstanceMaintenanceOptionsCommandOutput,
  ModifyInstanceMaintenanceOptionsCommand,
} from "./commands/ModifyInstanceMaintenanceOptionsCommand";
import {
  type ModifyInstanceMetadataDefaultsCommandInput,
  type ModifyInstanceMetadataDefaultsCommandOutput,
  ModifyInstanceMetadataDefaultsCommand,
} from "./commands/ModifyInstanceMetadataDefaultsCommand";
import {
  type ModifyInstanceMetadataOptionsCommandInput,
  type ModifyInstanceMetadataOptionsCommandOutput,
  ModifyInstanceMetadataOptionsCommand,
} from "./commands/ModifyInstanceMetadataOptionsCommand";
import {
  type ModifyInstanceNetworkPerformanceOptionsCommandInput,
  type ModifyInstanceNetworkPerformanceOptionsCommandOutput,
  ModifyInstanceNetworkPerformanceOptionsCommand,
} from "./commands/ModifyInstanceNetworkPerformanceOptionsCommand";
import {
  type ModifyInstancePlacementCommandInput,
  type ModifyInstancePlacementCommandOutput,
  ModifyInstancePlacementCommand,
} from "./commands/ModifyInstancePlacementCommand";
import {
  type ModifyIpamCommandInput,
  type ModifyIpamCommandOutput,
  ModifyIpamCommand,
} from "./commands/ModifyIpamCommand";
import {
  type ModifyIpamPolicyAllocationRulesCommandInput,
  type ModifyIpamPolicyAllocationRulesCommandOutput,
  ModifyIpamPolicyAllocationRulesCommand,
} from "./commands/ModifyIpamPolicyAllocationRulesCommand";
import {
  type ModifyIpamPoolAllocationCommandInput,
  type ModifyIpamPoolAllocationCommandOutput,
  ModifyIpamPoolAllocationCommand,
} from "./commands/ModifyIpamPoolAllocationCommand";
import {
  type ModifyIpamPoolCommandInput,
  type ModifyIpamPoolCommandOutput,
  ModifyIpamPoolCommand,
} from "./commands/ModifyIpamPoolCommand";
import {
  type ModifyIpamPrefixListResolverCommandInput,
  type ModifyIpamPrefixListResolverCommandOutput,
  ModifyIpamPrefixListResolverCommand,
} from "./commands/ModifyIpamPrefixListResolverCommand";
import {
  type ModifyIpamPrefixListResolverTargetCommandInput,
  type ModifyIpamPrefixListResolverTargetCommandOutput,
  ModifyIpamPrefixListResolverTargetCommand,
} from "./commands/ModifyIpamPrefixListResolverTargetCommand";
import {
  type ModifyIpamResourceCidrCommandInput,
  type ModifyIpamResourceCidrCommandOutput,
  ModifyIpamResourceCidrCommand,
} from "./commands/ModifyIpamResourceCidrCommand";
import {
  type ModifyIpamResourceDiscoveryCommandInput,
  type ModifyIpamResourceDiscoveryCommandOutput,
  ModifyIpamResourceDiscoveryCommand,
} from "./commands/ModifyIpamResourceDiscoveryCommand";
import {
  type ModifyIpamRoutingPolicyRegistrationCommandInput,
  type ModifyIpamRoutingPolicyRegistrationCommandOutput,
  ModifyIpamRoutingPolicyRegistrationCommand,
} from "./commands/ModifyIpamRoutingPolicyRegistrationCommand";
import {
  type ModifyIpamScopeCommandInput,
  type ModifyIpamScopeCommandOutput,
  ModifyIpamScopeCommand,
} from "./commands/ModifyIpamScopeCommand";
import {
  type ModifyLaunchTemplateCommandInput,
  type ModifyLaunchTemplateCommandOutput,
  ModifyLaunchTemplateCommand,
} from "./commands/ModifyLaunchTemplateCommand";
import {
  type ModifyLocalGatewayRouteCommandInput,
  type ModifyLocalGatewayRouteCommandOutput,
  ModifyLocalGatewayRouteCommand,
} from "./commands/ModifyLocalGatewayRouteCommand";
import {
  type ModifyManagedPrefixListCommandInput,
  type ModifyManagedPrefixListCommandOutput,
  ModifyManagedPrefixListCommand,
} from "./commands/ModifyManagedPrefixListCommand";
import {
  type ModifyManagedResourceVisibilityCommandInput,
  type ModifyManagedResourceVisibilityCommandOutput,
  ModifyManagedResourceVisibilityCommand,
} from "./commands/ModifyManagedResourceVisibilityCommand";
import {
  type ModifyMetricCategoryCommandInput,
  type ModifyMetricCategoryCommandOutput,
  ModifyMetricCategoryCommand,
} from "./commands/ModifyMetricCategoryCommand";
import {
  type ModifyNetworkingFlexCostAllocationPolicyCommandInput,
  type ModifyNetworkingFlexCostAllocationPolicyCommandOutput,
  ModifyNetworkingFlexCostAllocationPolicyCommand,
} from "./commands/ModifyNetworkingFlexCostAllocationPolicyCommand";
import {
  type ModifyNetworkInterfaceAttributeCommandInput,
  type ModifyNetworkInterfaceAttributeCommandOutput,
  ModifyNetworkInterfaceAttributeCommand,
} from "./commands/ModifyNetworkInterfaceAttributeCommand";
import {
  type ModifyPrivateDnsNameOptionsCommandInput,
  type ModifyPrivateDnsNameOptionsCommandOutput,
  ModifyPrivateDnsNameOptionsCommand,
} from "./commands/ModifyPrivateDnsNameOptionsCommand";
import {
  type ModifyPublicIpDnsNameOptionsCommandInput,
  type ModifyPublicIpDnsNameOptionsCommandOutput,
  ModifyPublicIpDnsNameOptionsCommand,
} from "./commands/ModifyPublicIpDnsNameOptionsCommand";
import {
  type ModifyReservedInstancesCommandInput,
  type ModifyReservedInstancesCommandOutput,
  ModifyReservedInstancesCommand,
} from "./commands/ModifyReservedInstancesCommand";
import {
  type ModifyRouteServerCommandInput,
  type ModifyRouteServerCommandOutput,
  ModifyRouteServerCommand,
} from "./commands/ModifyRouteServerCommand";
import {
  type ModifySecurityGroupAttributeCommandInput,
  type ModifySecurityGroupAttributeCommandOutput,
  ModifySecurityGroupAttributeCommand,
} from "./commands/ModifySecurityGroupAttributeCommand";
import {
  type ModifySecurityGroupRulesCommandInput,
  type ModifySecurityGroupRulesCommandOutput,
  ModifySecurityGroupRulesCommand,
} from "./commands/ModifySecurityGroupRulesCommand";
import {
  type ModifySnapshotAttributeCommandInput,
  type ModifySnapshotAttributeCommandOutput,
  ModifySnapshotAttributeCommand,
} from "./commands/ModifySnapshotAttributeCommand";
import {
  type ModifySnapshotTierCommandInput,
  type ModifySnapshotTierCommandOutput,
  ModifySnapshotTierCommand,
} from "./commands/ModifySnapshotTierCommand";
import {
  type ModifySpotFleetRequestCommandInput,
  type ModifySpotFleetRequestCommandOutput,
  ModifySpotFleetRequestCommand,
} from "./commands/ModifySpotFleetRequestCommand";
import {
  type ModifySubnetAttributeCommandInput,
  type ModifySubnetAttributeCommandOutput,
  ModifySubnetAttributeCommand,
} from "./commands/ModifySubnetAttributeCommand";
import {
  type ModifyTrafficMirrorFilterNetworkServicesCommandInput,
  type ModifyTrafficMirrorFilterNetworkServicesCommandOutput,
  ModifyTrafficMirrorFilterNetworkServicesCommand,
} from "./commands/ModifyTrafficMirrorFilterNetworkServicesCommand";
import {
  type ModifyTrafficMirrorFilterRuleCommandInput,
  type ModifyTrafficMirrorFilterRuleCommandOutput,
  ModifyTrafficMirrorFilterRuleCommand,
} from "./commands/ModifyTrafficMirrorFilterRuleCommand";
import {
  type ModifyTrafficMirrorSessionCommandInput,
  type ModifyTrafficMirrorSessionCommandOutput,
  ModifyTrafficMirrorSessionCommand,
} from "./commands/ModifyTrafficMirrorSessionCommand";
import {
  type ModifyTransitGatewayAttachmentNatConfigurationCommandInput,
  type ModifyTransitGatewayAttachmentNatConfigurationCommandOutput,
  ModifyTransitGatewayAttachmentNatConfigurationCommand,
} from "./commands/ModifyTransitGatewayAttachmentNatConfigurationCommand";
import {
  type ModifyTransitGatewayCommandInput,
  type ModifyTransitGatewayCommandOutput,
  ModifyTransitGatewayCommand,
} from "./commands/ModifyTransitGatewayCommand";
import {
  type ModifyTransitGatewayMeteringPolicyCommandInput,
  type ModifyTransitGatewayMeteringPolicyCommandOutput,
  ModifyTransitGatewayMeteringPolicyCommand,
} from "./commands/ModifyTransitGatewayMeteringPolicyCommand";
import {
  type ModifyTransitGatewayNetworkFunctionAttachmentCommandInput,
  type ModifyTransitGatewayNetworkFunctionAttachmentCommandOutput,
  ModifyTransitGatewayNetworkFunctionAttachmentCommand,
} from "./commands/ModifyTransitGatewayNetworkFunctionAttachmentCommand";
import {
  type ModifyTransitGatewayPeeringAttachmentCommandInput,
  type ModifyTransitGatewayPeeringAttachmentCommandOutput,
  ModifyTransitGatewayPeeringAttachmentCommand,
} from "./commands/ModifyTransitGatewayPeeringAttachmentCommand";
import {
  type ModifyTransitGatewayPolicyTableEntryCommandInput,
  type ModifyTransitGatewayPolicyTableEntryCommandOutput,
  ModifyTransitGatewayPolicyTableEntryCommand,
} from "./commands/ModifyTransitGatewayPolicyTableEntryCommand";
import {
  type ModifyTransitGatewayPrefixListReferenceCommandInput,
  type ModifyTransitGatewayPrefixListReferenceCommandOutput,
  ModifyTransitGatewayPrefixListReferenceCommand,
} from "./commands/ModifyTransitGatewayPrefixListReferenceCommand";
import {
  type ModifyTransitGatewayVpcAttachmentCommandInput,
  type ModifyTransitGatewayVpcAttachmentCommandOutput,
  ModifyTransitGatewayVpcAttachmentCommand,
} from "./commands/ModifyTransitGatewayVpcAttachmentCommand";
import {
  type ModifyVerifiedAccessEndpointCommandInput,
  type ModifyVerifiedAccessEndpointCommandOutput,
  ModifyVerifiedAccessEndpointCommand,
} from "./commands/ModifyVerifiedAccessEndpointCommand";
import {
  type ModifyVerifiedAccessEndpointPolicyCommandInput,
  type ModifyVerifiedAccessEndpointPolicyCommandOutput,
  ModifyVerifiedAccessEndpointPolicyCommand,
} from "./commands/ModifyVerifiedAccessEndpointPolicyCommand";
import {
  type ModifyVerifiedAccessGroupCommandInput,
  type ModifyVerifiedAccessGroupCommandOutput,
  ModifyVerifiedAccessGroupCommand,
} from "./commands/ModifyVerifiedAccessGroupCommand";
import {
  type ModifyVerifiedAccessGroupPolicyCommandInput,
  type ModifyVerifiedAccessGroupPolicyCommandOutput,
  ModifyVerifiedAccessGroupPolicyCommand,
} from "./commands/ModifyVerifiedAccessGroupPolicyCommand";
import {
  type ModifyVerifiedAccessInstanceCommandInput,
  type ModifyVerifiedAccessInstanceCommandOutput,
  ModifyVerifiedAccessInstanceCommand,
} from "./commands/ModifyVerifiedAccessInstanceCommand";
import {
  type ModifyVerifiedAccessInstanceLoggingConfigurationCommandInput,
  type ModifyVerifiedAccessInstanceLoggingConfigurationCommandOutput,
  ModifyVerifiedAccessInstanceLoggingConfigurationCommand,
} from "./commands/ModifyVerifiedAccessInstanceLoggingConfigurationCommand";
import {
  type ModifyVerifiedAccessTrustProviderCommandInput,
  type ModifyVerifiedAccessTrustProviderCommandOutput,
  ModifyVerifiedAccessTrustProviderCommand,
} from "./commands/ModifyVerifiedAccessTrustProviderCommand";
import {
  type ModifyVolumeAttributeCommandInput,
  type ModifyVolumeAttributeCommandOutput,
  ModifyVolumeAttributeCommand,
} from "./commands/ModifyVolumeAttributeCommand";
import {
  type ModifyVolumeCommandInput,
  type ModifyVolumeCommandOutput,
  ModifyVolumeCommand,
} from "./commands/ModifyVolumeCommand";
import {
  type ModifyVpcAttributeCommandInput,
  type ModifyVpcAttributeCommandOutput,
  ModifyVpcAttributeCommand,
} from "./commands/ModifyVpcAttributeCommand";
import {
  type ModifyVpcBlockPublicAccessExclusionCommandInput,
  type ModifyVpcBlockPublicAccessExclusionCommandOutput,
  ModifyVpcBlockPublicAccessExclusionCommand,
} from "./commands/ModifyVpcBlockPublicAccessExclusionCommand";
import {
  type ModifyVpcBlockPublicAccessOptionsCommandInput,
  type ModifyVpcBlockPublicAccessOptionsCommandOutput,
  ModifyVpcBlockPublicAccessOptionsCommand,
} from "./commands/ModifyVpcBlockPublicAccessOptionsCommand";
import {
  type ModifyVpcEncryptionControlCommandInput,
  type ModifyVpcEncryptionControlCommandOutput,
  ModifyVpcEncryptionControlCommand,
} from "./commands/ModifyVpcEncryptionControlCommand";
import {
  type ModifyVpcEndpointCommandInput,
  type ModifyVpcEndpointCommandOutput,
  ModifyVpcEndpointCommand,
} from "./commands/ModifyVpcEndpointCommand";
import {
  type ModifyVpcEndpointConnectionNotificationCommandInput,
  type ModifyVpcEndpointConnectionNotificationCommandOutput,
  ModifyVpcEndpointConnectionNotificationCommand,
} from "./commands/ModifyVpcEndpointConnectionNotificationCommand";
import {
  type ModifyVpcEndpointPayerResponsibilityCommandInput,
  type ModifyVpcEndpointPayerResponsibilityCommandOutput,
  ModifyVpcEndpointPayerResponsibilityCommand,
} from "./commands/ModifyVpcEndpointPayerResponsibilityCommand";
import {
  type ModifyVpcEndpointServiceConfigurationCommandInput,
  type ModifyVpcEndpointServiceConfigurationCommandOutput,
  ModifyVpcEndpointServiceConfigurationCommand,
} from "./commands/ModifyVpcEndpointServiceConfigurationCommand";
import {
  type ModifyVpcEndpointServicePayerResponsibilityCommandInput,
  type ModifyVpcEndpointServicePayerResponsibilityCommandOutput,
  ModifyVpcEndpointServicePayerResponsibilityCommand,
} from "./commands/ModifyVpcEndpointServicePayerResponsibilityCommand";
import {
  type ModifyVpcEndpointServicePermissionsCommandInput,
  type ModifyVpcEndpointServicePermissionsCommandOutput,
  ModifyVpcEndpointServicePermissionsCommand,
} from "./commands/ModifyVpcEndpointServicePermissionsCommand";
import {
  type ModifyVpcPeeringConnectionOptionsCommandInput,
  type ModifyVpcPeeringConnectionOptionsCommandOutput,
  ModifyVpcPeeringConnectionOptionsCommand,
} from "./commands/ModifyVpcPeeringConnectionOptionsCommand";
import {
  type ModifyVpcTenancyCommandInput,
  type ModifyVpcTenancyCommandOutput,
  ModifyVpcTenancyCommand,
} from "./commands/ModifyVpcTenancyCommand";
import {
  type ModifyVpnConnectionCommandInput,
  type ModifyVpnConnectionCommandOutput,
  ModifyVpnConnectionCommand,
} from "./commands/ModifyVpnConnectionCommand";
import {
  type ModifyVpnConnectionOptionsCommandInput,
  type ModifyVpnConnectionOptionsCommandOutput,
  ModifyVpnConnectionOptionsCommand,
} from "./commands/ModifyVpnConnectionOptionsCommand";
import {
  type ModifyVpnTunnelCertificateCommandInput,
  type ModifyVpnTunnelCertificateCommandOutput,
  ModifyVpnTunnelCertificateCommand,
} from "./commands/ModifyVpnTunnelCertificateCommand";
import {
  type ModifyVpnTunnelOptionsCommandInput,
  type ModifyVpnTunnelOptionsCommandOutput,
  ModifyVpnTunnelOptionsCommand,
} from "./commands/ModifyVpnTunnelOptionsCommand";
import {
  type MonitorInstancesCommandInput,
  type MonitorInstancesCommandOutput,
  MonitorInstancesCommand,
} from "./commands/MonitorInstancesCommand";
import {
  type MoveAddressToVpcCommandInput,
  type MoveAddressToVpcCommandOutput,
  MoveAddressToVpcCommand,
} from "./commands/MoveAddressToVpcCommand";
import {
  type MoveByoipCidrToIpamCommandInput,
  type MoveByoipCidrToIpamCommandOutput,
  MoveByoipCidrToIpamCommand,
} from "./commands/MoveByoipCidrToIpamCommand";
import {
  type MoveCapacityReservationInstancesCommandInput,
  type MoveCapacityReservationInstancesCommandOutput,
  MoveCapacityReservationInstancesCommand,
} from "./commands/MoveCapacityReservationInstancesCommand";
import {
  type ProvisionByoipCidrCommandInput,
  type ProvisionByoipCidrCommandOutput,
  ProvisionByoipCidrCommand,
} from "./commands/ProvisionByoipCidrCommand";
import {
  type ProvisionIpamByoasnCommandInput,
  type ProvisionIpamByoasnCommandOutput,
  ProvisionIpamByoasnCommand,
} from "./commands/ProvisionIpamByoasnCommand";
import {
  type ProvisionIpamPoolCidrCommandInput,
  type ProvisionIpamPoolCidrCommandOutput,
  ProvisionIpamPoolCidrCommand,
} from "./commands/ProvisionIpamPoolCidrCommand";
import {
  type ProvisionPublicIpv4PoolCidrCommandInput,
  type ProvisionPublicIpv4PoolCidrCommandOutput,
  ProvisionPublicIpv4PoolCidrCommand,
} from "./commands/ProvisionPublicIpv4PoolCidrCommand";
import {
  type PurchaseCapacityBlockCommandInput,
  type PurchaseCapacityBlockCommandOutput,
  PurchaseCapacityBlockCommand,
} from "./commands/PurchaseCapacityBlockCommand";
import {
  type PurchaseCapacityBlockExtensionCommandInput,
  type PurchaseCapacityBlockExtensionCommandOutput,
  PurchaseCapacityBlockExtensionCommand,
} from "./commands/PurchaseCapacityBlockExtensionCommand";
import {
  type PurchaseHostReservationCommandInput,
  type PurchaseHostReservationCommandOutput,
  PurchaseHostReservationCommand,
} from "./commands/PurchaseHostReservationCommand";
import {
  type PurchaseReservedInstancesOfferingCommandInput,
  type PurchaseReservedInstancesOfferingCommandOutput,
  PurchaseReservedInstancesOfferingCommand,
} from "./commands/PurchaseReservedInstancesOfferingCommand";
import {
  type PurchaseScheduledInstancesCommandInput,
  type PurchaseScheduledInstancesCommandOutput,
  PurchaseScheduledInstancesCommand,
} from "./commands/PurchaseScheduledInstancesCommand";
import {
  type RebootInstancesCommandInput,
  type RebootInstancesCommandOutput,
  RebootInstancesCommand,
} from "./commands/RebootInstancesCommand";
import {
  type RegisterImageCommandInput,
  type RegisterImageCommandOutput,
  RegisterImageCommand,
} from "./commands/RegisterImageCommand";
import {
  type RegisterInstanceEventNotificationAttributesCommandInput,
  type RegisterInstanceEventNotificationAttributesCommandOutput,
  RegisterInstanceEventNotificationAttributesCommand,
} from "./commands/RegisterInstanceEventNotificationAttributesCommand";
import {
  type RegisterTransitGatewayMulticastGroupMembersCommandInput,
  type RegisterTransitGatewayMulticastGroupMembersCommandOutput,
  RegisterTransitGatewayMulticastGroupMembersCommand,
} from "./commands/RegisterTransitGatewayMulticastGroupMembersCommand";
import {
  type RegisterTransitGatewayMulticastGroupSourcesCommandInput,
  type RegisterTransitGatewayMulticastGroupSourcesCommandOutput,
  RegisterTransitGatewayMulticastGroupSourcesCommand,
} from "./commands/RegisterTransitGatewayMulticastGroupSourcesCommand";
import {
  type RejectCapacityReservationBillingOwnershipCommandInput,
  type RejectCapacityReservationBillingOwnershipCommandOutput,
  RejectCapacityReservationBillingOwnershipCommand,
} from "./commands/RejectCapacityReservationBillingOwnershipCommand";
import {
  type RejectTransitGatewayClientVpnAttachmentCommandInput,
  type RejectTransitGatewayClientVpnAttachmentCommandOutput,
  RejectTransitGatewayClientVpnAttachmentCommand,
} from "./commands/RejectTransitGatewayClientVpnAttachmentCommand";
import {
  type RejectTransitGatewayMulticastDomainAssociationsCommandInput,
  type RejectTransitGatewayMulticastDomainAssociationsCommandOutput,
  RejectTransitGatewayMulticastDomainAssociationsCommand,
} from "./commands/RejectTransitGatewayMulticastDomainAssociationsCommand";
import {
  type RejectTransitGatewayPeeringAttachmentCommandInput,
  type RejectTransitGatewayPeeringAttachmentCommandOutput,
  RejectTransitGatewayPeeringAttachmentCommand,
} from "./commands/RejectTransitGatewayPeeringAttachmentCommand";
import {
  type RejectTransitGatewaySseConnectAttachmentCommandInput,
  type RejectTransitGatewaySseConnectAttachmentCommandOutput,
  RejectTransitGatewaySseConnectAttachmentCommand,
} from "./commands/RejectTransitGatewaySseConnectAttachmentCommand";
import {
  type RejectTransitGatewayVpcAttachmentCommandInput,
  type RejectTransitGatewayVpcAttachmentCommandOutput,
  RejectTransitGatewayVpcAttachmentCommand,
} from "./commands/RejectTransitGatewayVpcAttachmentCommand";
import {
  type RejectVpcEndpointConnectionsCommandInput,
  type RejectVpcEndpointConnectionsCommandOutput,
  RejectVpcEndpointConnectionsCommand,
} from "./commands/RejectVpcEndpointConnectionsCommand";
import {
  type RejectVpcPeeringConnectionCommandInput,
  type RejectVpcPeeringConnectionCommandOutput,
  RejectVpcPeeringConnectionCommand,
} from "./commands/RejectVpcPeeringConnectionCommand";
import {
  type ReleaseAddressCommandInput,
  type ReleaseAddressCommandOutput,
  ReleaseAddressCommand,
} from "./commands/ReleaseAddressCommand";
import {
  type ReleaseHostsCommandInput,
  type ReleaseHostsCommandOutput,
  ReleaseHostsCommand,
} from "./commands/ReleaseHostsCommand";
import {
  type ReleaseIpamPoolAllocationCommandInput,
  type ReleaseIpamPoolAllocationCommandOutput,
  ReleaseIpamPoolAllocationCommand,
} from "./commands/ReleaseIpamPoolAllocationCommand";
import {
  type ReplaceIamInstanceProfileAssociationCommandInput,
  type ReplaceIamInstanceProfileAssociationCommandOutput,
  ReplaceIamInstanceProfileAssociationCommand,
} from "./commands/ReplaceIamInstanceProfileAssociationCommand";
import {
  type ReplaceImageCriteriaInAllowedImagesSettingsCommandInput,
  type ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput,
  ReplaceImageCriteriaInAllowedImagesSettingsCommand,
} from "./commands/ReplaceImageCriteriaInAllowedImagesSettingsCommand";
import {
  type ReplaceImageInstanceTypeSpecificationCommandInput,
  type ReplaceImageInstanceTypeSpecificationCommandOutput,
  ReplaceImageInstanceTypeSpecificationCommand,
} from "./commands/ReplaceImageInstanceTypeSpecificationCommand";
import {
  type ReplaceNetworkAclAssociationCommandInput,
  type ReplaceNetworkAclAssociationCommandOutput,
  ReplaceNetworkAclAssociationCommand,
} from "./commands/ReplaceNetworkAclAssociationCommand";
import {
  type ReplaceNetworkAclEntryCommandInput,
  type ReplaceNetworkAclEntryCommandOutput,
  ReplaceNetworkAclEntryCommand,
} from "./commands/ReplaceNetworkAclEntryCommand";
import {
  type ReplaceRouteCommandInput,
  type ReplaceRouteCommandOutput,
  ReplaceRouteCommand,
} from "./commands/ReplaceRouteCommand";
import {
  type ReplaceRouteTableAssociationCommandInput,
  type ReplaceRouteTableAssociationCommandOutput,
  ReplaceRouteTableAssociationCommand,
} from "./commands/ReplaceRouteTableAssociationCommand";
import {
  type ReplaceTransitGatewayRouteCommandInput,
  type ReplaceTransitGatewayRouteCommandOutput,
  ReplaceTransitGatewayRouteCommand,
} from "./commands/ReplaceTransitGatewayRouteCommand";
import {
  type ReplaceVpnTunnelCommandInput,
  type ReplaceVpnTunnelCommandOutput,
  ReplaceVpnTunnelCommand,
} from "./commands/ReplaceVpnTunnelCommand";
import {
  type ReportInstanceStatusCommandInput,
  type ReportInstanceStatusCommandOutput,
  ReportInstanceStatusCommand,
} from "./commands/ReportInstanceStatusCommand";
import {
  type RequestSpotFleetCommandInput,
  type RequestSpotFleetCommandOutput,
  RequestSpotFleetCommand,
} from "./commands/RequestSpotFleetCommand";
import {
  type RequestSpotInstancesCommandInput,
  type RequestSpotInstancesCommandOutput,
  RequestSpotInstancesCommand,
} from "./commands/RequestSpotInstancesCommand";
import {
  type ResetAddressAttributeCommandInput,
  type ResetAddressAttributeCommandOutput,
  ResetAddressAttributeCommand,
} from "./commands/ResetAddressAttributeCommand";
import {
  type ResetEbsDefaultKmsKeyIdCommandInput,
  type ResetEbsDefaultKmsKeyIdCommandOutput,
  ResetEbsDefaultKmsKeyIdCommand,
} from "./commands/ResetEbsDefaultKmsKeyIdCommand";
import {
  type ResetFpgaImageAttributeCommandInput,
  type ResetFpgaImageAttributeCommandOutput,
  ResetFpgaImageAttributeCommand,
} from "./commands/ResetFpgaImageAttributeCommand";
import {
  type ResetImageAttributeCommandInput,
  type ResetImageAttributeCommandOutput,
  ResetImageAttributeCommand,
} from "./commands/ResetImageAttributeCommand";
import {
  type ResetInstanceAttributeCommandInput,
  type ResetInstanceAttributeCommandOutput,
  ResetInstanceAttributeCommand,
} from "./commands/ResetInstanceAttributeCommand";
import {
  type ResetNetworkInterfaceAttributeCommandInput,
  type ResetNetworkInterfaceAttributeCommandOutput,
  ResetNetworkInterfaceAttributeCommand,
} from "./commands/ResetNetworkInterfaceAttributeCommand";
import {
  type ResetSecurityGroupAttributeCommandInput,
  type ResetSecurityGroupAttributeCommandOutput,
  ResetSecurityGroupAttributeCommand,
} from "./commands/ResetSecurityGroupAttributeCommand";
import {
  type ResetSnapshotAttributeCommandInput,
  type ResetSnapshotAttributeCommandOutput,
  ResetSnapshotAttributeCommand,
} from "./commands/ResetSnapshotAttributeCommand";
import {
  type RestoreAddressToClassicCommandInput,
  type RestoreAddressToClassicCommandOutput,
  RestoreAddressToClassicCommand,
} from "./commands/RestoreAddressToClassicCommand";
import {
  type RestoreImageFromRecycleBinCommandInput,
  type RestoreImageFromRecycleBinCommandOutput,
  RestoreImageFromRecycleBinCommand,
} from "./commands/RestoreImageFromRecycleBinCommand";
import {
  type RestoreManagedPrefixListVersionCommandInput,
  type RestoreManagedPrefixListVersionCommandOutput,
  RestoreManagedPrefixListVersionCommand,
} from "./commands/RestoreManagedPrefixListVersionCommand";
import {
  type RestoreSnapshotFromRecycleBinCommandInput,
  type RestoreSnapshotFromRecycleBinCommandOutput,
  RestoreSnapshotFromRecycleBinCommand,
} from "./commands/RestoreSnapshotFromRecycleBinCommand";
import {
  type RestoreSnapshotTierCommandInput,
  type RestoreSnapshotTierCommandOutput,
  RestoreSnapshotTierCommand,
} from "./commands/RestoreSnapshotTierCommand";
import {
  type RestoreVolumeFromRecycleBinCommandInput,
  type RestoreVolumeFromRecycleBinCommandOutput,
  RestoreVolumeFromRecycleBinCommand,
} from "./commands/RestoreVolumeFromRecycleBinCommand";
import {
  type RevokeClientVpnIngressCommandInput,
  type RevokeClientVpnIngressCommandOutput,
  RevokeClientVpnIngressCommand,
} from "./commands/RevokeClientVpnIngressCommand";
import {
  type RevokeSecurityGroupEgressCommandInput,
  type RevokeSecurityGroupEgressCommandOutput,
  RevokeSecurityGroupEgressCommand,
} from "./commands/RevokeSecurityGroupEgressCommand";
import {
  type RevokeSecurityGroupIngressCommandInput,
  type RevokeSecurityGroupIngressCommandOutput,
  RevokeSecurityGroupIngressCommand,
} from "./commands/RevokeSecurityGroupIngressCommand";
import {
  type RunInstancesCommandInput,
  type RunInstancesCommandOutput,
  RunInstancesCommand,
} from "./commands/RunInstancesCommand";
import {
  type RunScheduledInstancesCommandInput,
  type RunScheduledInstancesCommandOutput,
  RunScheduledInstancesCommand,
} from "./commands/RunScheduledInstancesCommand";
import {
  type SearchLocalGatewayRoutesCommandInput,
  type SearchLocalGatewayRoutesCommandOutput,
  SearchLocalGatewayRoutesCommand,
} from "./commands/SearchLocalGatewayRoutesCommand";
import {
  type SearchTransitGatewayMulticastGroupsCommandInput,
  type SearchTransitGatewayMulticastGroupsCommandOutput,
  SearchTransitGatewayMulticastGroupsCommand,
} from "./commands/SearchTransitGatewayMulticastGroupsCommand";
import {
  type SearchTransitGatewayRoutesCommandInput,
  type SearchTransitGatewayRoutesCommandOutput,
  SearchTransitGatewayRoutesCommand,
} from "./commands/SearchTransitGatewayRoutesCommand";
import {
  type SendDiagnosticInterruptCommandInput,
  type SendDiagnosticInterruptCommandOutput,
  SendDiagnosticInterruptCommand,
} from "./commands/SendDiagnosticInterruptCommand";
import {
  type StartDeclarativePoliciesReportCommandInput,
  type StartDeclarativePoliciesReportCommandOutput,
  StartDeclarativePoliciesReportCommand,
} from "./commands/StartDeclarativePoliciesReportCommand";
import {
  type StartInstancesCommandInput,
  type StartInstancesCommandOutput,
  StartInstancesCommand,
} from "./commands/StartInstancesCommand";
import {
  type StartNetworkInsightsAccessScopeAnalysisCommandInput,
  type StartNetworkInsightsAccessScopeAnalysisCommandOutput,
  StartNetworkInsightsAccessScopeAnalysisCommand,
} from "./commands/StartNetworkInsightsAccessScopeAnalysisCommand";
import {
  type StartNetworkInsightsAnalysisCommandInput,
  type StartNetworkInsightsAnalysisCommandOutput,
  StartNetworkInsightsAnalysisCommand,
} from "./commands/StartNetworkInsightsAnalysisCommand";
import {
  type StartVpcEndpointServicePrivateDnsVerificationCommandInput,
  type StartVpcEndpointServicePrivateDnsVerificationCommandOutput,
  StartVpcEndpointServicePrivateDnsVerificationCommand,
} from "./commands/StartVpcEndpointServicePrivateDnsVerificationCommand";
import {
  type StopInstancesCommandInput,
  type StopInstancesCommandOutput,
  StopInstancesCommand,
} from "./commands/StopInstancesCommand";
import {
  type TerminateClientVpnConnectionsCommandInput,
  type TerminateClientVpnConnectionsCommandOutput,
  TerminateClientVpnConnectionsCommand,
} from "./commands/TerminateClientVpnConnectionsCommand";
import {
  type TerminateInstancesCommandInput,
  type TerminateInstancesCommandOutput,
  TerminateInstancesCommand,
} from "./commands/TerminateInstancesCommand";
import {
  type UnassignIpv6AddressesCommandInput,
  type UnassignIpv6AddressesCommandOutput,
  UnassignIpv6AddressesCommand,
} from "./commands/UnassignIpv6AddressesCommand";
import {
  type UnassignPrivateIpAddressesCommandInput,
  type UnassignPrivateIpAddressesCommandOutput,
  UnassignPrivateIpAddressesCommand,
} from "./commands/UnassignPrivateIpAddressesCommand";
import {
  type UnassignPrivateNatGatewayAddressCommandInput,
  type UnassignPrivateNatGatewayAddressCommandOutput,
  UnassignPrivateNatGatewayAddressCommand,
} from "./commands/UnassignPrivateNatGatewayAddressCommand";
import {
  type UnlockSnapshotCommandInput,
  type UnlockSnapshotCommandOutput,
  UnlockSnapshotCommand,
} from "./commands/UnlockSnapshotCommand";
import {
  type UnmonitorInstancesCommandInput,
  type UnmonitorInstancesCommandOutput,
  UnmonitorInstancesCommand,
} from "./commands/UnmonitorInstancesCommand";
import {
  type UpdateCapacityManagerMonitoredTagKeysCommandInput,
  type UpdateCapacityManagerMonitoredTagKeysCommandOutput,
  UpdateCapacityManagerMonitoredTagKeysCommand,
} from "./commands/UpdateCapacityManagerMonitoredTagKeysCommand";
import {
  type UpdateCapacityManagerOrganizationsAccessCommandInput,
  type UpdateCapacityManagerOrganizationsAccessCommandOutput,
  UpdateCapacityManagerOrganizationsAccessCommand,
} from "./commands/UpdateCapacityManagerOrganizationsAccessCommand";
import {
  type UpdateInterruptibleCapacityReservationAllocationCommandInput,
  type UpdateInterruptibleCapacityReservationAllocationCommandOutput,
  UpdateInterruptibleCapacityReservationAllocationCommand,
} from "./commands/UpdateInterruptibleCapacityReservationAllocationCommand";
import {
  type UpdateSecurityGroupRuleDescriptionsEgressCommandInput,
  type UpdateSecurityGroupRuleDescriptionsEgressCommandOutput,
  UpdateSecurityGroupRuleDescriptionsEgressCommand,
} from "./commands/UpdateSecurityGroupRuleDescriptionsEgressCommand";
import {
  type UpdateSecurityGroupRuleDescriptionsIngressCommandInput,
  type UpdateSecurityGroupRuleDescriptionsIngressCommandOutput,
  UpdateSecurityGroupRuleDescriptionsIngressCommand,
} from "./commands/UpdateSecurityGroupRuleDescriptionsIngressCommand";
import {
  type ValidateSecurityGroupQuotasForInterfaceCommandInput,
  type ValidateSecurityGroupQuotasForInterfaceCommandOutput,
  ValidateSecurityGroupQuotasForInterfaceCommand,
} from "./commands/ValidateSecurityGroupQuotasForInterfaceCommand";
import {
  type WithdrawByoipCidrCommandInput,
  type WithdrawByoipCidrCommandOutput,
  WithdrawByoipCidrCommand,
} from "./commands/WithdrawByoipCidrCommand";
import { EC2Client } from "./EC2Client";
import type { EC2ServiceException } from "./models/EC2ServiceException";
import { paginateDescribeAddressesAttribute } from "./pagination/DescribeAddressesAttributePaginator";
import { paginateDescribeAddressTransfers } from "./pagination/DescribeAddressTransfersPaginator";
import {
  paginateDescribeAwsNetworkPerformanceMetricSubscriptions,
} from "./pagination/DescribeAwsNetworkPerformanceMetricSubscriptionsPaginator";
import { paginateDescribeByoipCidrs } from "./pagination/DescribeByoipCidrsPaginator";
import {
  paginateDescribeCapacityBlockExtensionHistory,
} from "./pagination/DescribeCapacityBlockExtensionHistoryPaginator";
import {
  paginateDescribeCapacityBlockExtensionOfferings,
} from "./pagination/DescribeCapacityBlockExtensionOfferingsPaginator";
import { paginateDescribeCapacityBlockOfferings } from "./pagination/DescribeCapacityBlockOfferingsPaginator";
import { paginateDescribeCapacityBlocks } from "./pagination/DescribeCapacityBlocksPaginator";
import { paginateDescribeCapacityBlockStatus } from "./pagination/DescribeCapacityBlockStatusPaginator";
import { paginateDescribeCapacityManagerDataExports } from "./pagination/DescribeCapacityManagerDataExportsPaginator";
import {
  paginateDescribeCapacityReservationBillingRequests,
} from "./pagination/DescribeCapacityReservationBillingRequestsPaginator";
import {
  paginateDescribeCapacityReservationDateChangeQuotes,
} from "./pagination/DescribeCapacityReservationDateChangeQuotesPaginator";
import { paginateDescribeCapacityReservationFleets } from "./pagination/DescribeCapacityReservationFleetsPaginator";
import { paginateDescribeCapacityReservations } from "./pagination/DescribeCapacityReservationsPaginator";
import { paginateDescribeCarrierGateways } from "./pagination/DescribeCarrierGatewaysPaginator";
import { paginateDescribeClassicLinkInstances } from "./pagination/DescribeClassicLinkInstancesPaginator";
import { paginateDescribeClientVpnAuthorizationRules } from "./pagination/DescribeClientVpnAuthorizationRulesPaginator";
import { paginateDescribeClientVpnConnections } from "./pagination/DescribeClientVpnConnectionsPaginator";
import { paginateDescribeClientVpnEndpoints } from "./pagination/DescribeClientVpnEndpointsPaginator";
import { paginateDescribeClientVpnRoutes } from "./pagination/DescribeClientVpnRoutesPaginator";
import { paginateDescribeClientVpnTargetNetworks } from "./pagination/DescribeClientVpnTargetNetworksPaginator";
import { paginateDescribeCoipPools } from "./pagination/DescribeCoipPoolsPaginator";
import { paginateDescribeDhcpOptions } from "./pagination/DescribeDhcpOptionsPaginator";
import { paginateDescribeEgressOnlyInternetGateways } from "./pagination/DescribeEgressOnlyInternetGatewaysPaginator";
import { paginateDescribeExportImageTasks } from "./pagination/DescribeExportImageTasksPaginator";
import { paginateDescribeFastLaunchImages } from "./pagination/DescribeFastLaunchImagesPaginator";
import { paginateDescribeFastSnapshotRestores } from "./pagination/DescribeFastSnapshotRestoresPaginator";
import { paginateDescribeFleets } from "./pagination/DescribeFleetsPaginator";
import { paginateDescribeFlowLogs } from "./pagination/DescribeFlowLogsPaginator";
import { paginateDescribeFpgaImages } from "./pagination/DescribeFpgaImagesPaginator";
import { paginateDescribeHostReservationOfferings } from "./pagination/DescribeHostReservationOfferingsPaginator";
import { paginateDescribeHostReservations } from "./pagination/DescribeHostReservationsPaginator";
import { paginateDescribeHosts } from "./pagination/DescribeHostsPaginator";
import {
  paginateDescribeIamInstanceProfileAssociations,
} from "./pagination/DescribeIamInstanceProfileAssociationsPaginator";
import { paginateDescribeImageReferences } from "./pagination/DescribeImageReferencesPaginator";
import { paginateDescribeImages } from "./pagination/DescribeImagesPaginator";
import { paginateDescribeImageUsageReportEntries } from "./pagination/DescribeImageUsageReportEntriesPaginator";
import { paginateDescribeImageUsageReports } from "./pagination/DescribeImageUsageReportsPaginator";
import { paginateDescribeImportImageTasks } from "./pagination/DescribeImportImageTasksPaginator";
import { paginateDescribeImportSnapshotTasks } from "./pagination/DescribeImportSnapshotTasksPaginator";
import { paginateDescribeInstanceConnectEndpoints } from "./pagination/DescribeInstanceConnectEndpointsPaginator";
import {
  paginateDescribeInstanceCreditSpecifications,
} from "./pagination/DescribeInstanceCreditSpecificationsPaginator";
import { paginateDescribeInstanceEventWindows } from "./pagination/DescribeInstanceEventWindowsPaginator";
import { paginateDescribeInstanceImageMetadata } from "./pagination/DescribeInstanceImageMetadataPaginator";
import { paginateDescribeInstances } from "./pagination/DescribeInstancesPaginator";
import { paginateDescribeInstanceStatus } from "./pagination/DescribeInstanceStatusPaginator";
import { paginateDescribeInstanceTopology } from "./pagination/DescribeInstanceTopologyPaginator";
import { paginateDescribeInstanceTypeOfferings } from "./pagination/DescribeInstanceTypeOfferingsPaginator";
import { paginateDescribeInstanceTypes } from "./pagination/DescribeInstanceTypesPaginator";
import { paginateDescribeInternetGateways } from "./pagination/DescribeInternetGatewaysPaginator";
import { paginateDescribeIpamPoolAllocations } from "./pagination/DescribeIpamPoolAllocationsPaginator";
import { paginateDescribeIpamPools } from "./pagination/DescribeIpamPoolsPaginator";
import { paginateDescribeIpamPrefixListResolvers } from "./pagination/DescribeIpamPrefixListResolversPaginator";
import {
  paginateDescribeIpamPrefixListResolverTargets,
} from "./pagination/DescribeIpamPrefixListResolverTargetsPaginator";
import { paginateDescribeIpamResourceDiscoveries } from "./pagination/DescribeIpamResourceDiscoveriesPaginator";
import {
  paginateDescribeIpamResourceDiscoveryAssociations,
} from "./pagination/DescribeIpamResourceDiscoveryAssociationsPaginator";
import { paginateDescribeIpamScopes } from "./pagination/DescribeIpamScopesPaginator";
import { paginateDescribeIpams } from "./pagination/DescribeIpamsPaginator";
import { paginateDescribeIpv6Pools } from "./pagination/DescribeIpv6PoolsPaginator";
import { paginateDescribeLaunchTemplates } from "./pagination/DescribeLaunchTemplatesPaginator";
import { paginateDescribeLaunchTemplateVersions } from "./pagination/DescribeLaunchTemplateVersionsPaginator";
import { paginateDescribeLocalGatewayRouteTables } from "./pagination/DescribeLocalGatewayRouteTablesPaginator";
import {
  paginateDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations,
} from "./pagination/DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsPaginator";
import {
  paginateDescribeLocalGatewayRouteTableVpcAssociations,
} from "./pagination/DescribeLocalGatewayRouteTableVpcAssociationsPaginator";
import { paginateDescribeLocalGateways } from "./pagination/DescribeLocalGatewaysPaginator";
import {
  paginateDescribeLocalGatewayVirtualInterfaceGroups,
} from "./pagination/DescribeLocalGatewayVirtualInterfaceGroupsPaginator";
import {
  paginateDescribeLocalGatewayVirtualInterfaces,
} from "./pagination/DescribeLocalGatewayVirtualInterfacesPaginator";
import { paginateDescribeMacHosts } from "./pagination/DescribeMacHostsPaginator";
import { paginateDescribeMacModificationTasks } from "./pagination/DescribeMacModificationTasksPaginator";
import { paginateDescribeManagedPrefixLists } from "./pagination/DescribeManagedPrefixListsPaginator";
import { paginateDescribeMetricCategories } from "./pagination/DescribeMetricCategoriesPaginator";
import { paginateDescribeMovingAddresses } from "./pagination/DescribeMovingAddressesPaginator";
import { paginateDescribeNatGateways } from "./pagination/DescribeNatGatewaysPaginator";
import { paginateDescribeNetworkAcls } from "./pagination/DescribeNetworkAclsPaginator";
import {
  paginateDescribeNetworkingFlexCostAllocationPolicies,
} from "./pagination/DescribeNetworkingFlexCostAllocationPoliciesPaginator";
import {
  paginateDescribeNetworkingFlexCostAllocationPolicyAssociations,
} from "./pagination/DescribeNetworkingFlexCostAllocationPolicyAssociationsPaginator";
import {
  paginateDescribeNetworkInsightsAccessScopeAnalyses,
} from "./pagination/DescribeNetworkInsightsAccessScopeAnalysesPaginator";
import { paginateDescribeNetworkInsightsAccessScopes } from "./pagination/DescribeNetworkInsightsAccessScopesPaginator";
import { paginateDescribeNetworkInsightsAnalyses } from "./pagination/DescribeNetworkInsightsAnalysesPaginator";
import { paginateDescribeNetworkInsightsPaths } from "./pagination/DescribeNetworkInsightsPathsPaginator";
import { paginateDescribeNetworkInterfacePermissions } from "./pagination/DescribeNetworkInterfacePermissionsPaginator";
import { paginateDescribeNetworkInterfaces } from "./pagination/DescribeNetworkInterfacesPaginator";
import { paginateDescribePrefixLists } from "./pagination/DescribePrefixListsPaginator";
import { paginateDescribePrincipalIdFormat } from "./pagination/DescribePrincipalIdFormatPaginator";
import { paginateDescribePublicIpv4Pools } from "./pagination/DescribePublicIpv4PoolsPaginator";
import { paginateDescribeReplaceRootVolumeTasks } from "./pagination/DescribeReplaceRootVolumeTasksPaginator";
import {
  paginateDescribeReservedInstancesModifications,
} from "./pagination/DescribeReservedInstancesModificationsPaginator";
import { paginateDescribeReservedInstancesOfferings } from "./pagination/DescribeReservedInstancesOfferingsPaginator";
import { paginateDescribeRouteServerEndpoints } from "./pagination/DescribeRouteServerEndpointsPaginator";
import { paginateDescribeRouteServerPeers } from "./pagination/DescribeRouteServerPeersPaginator";
import { paginateDescribeRouteServers } from "./pagination/DescribeRouteServersPaginator";
import { paginateDescribeRouteTables } from "./pagination/DescribeRouteTablesPaginator";
import {
  paginateDescribeScheduledInstanceAvailability,
} from "./pagination/DescribeScheduledInstanceAvailabilityPaginator";
import { paginateDescribeScheduledInstances } from "./pagination/DescribeScheduledInstancesPaginator";
import { paginateDescribeSecondaryInterfaces } from "./pagination/DescribeSecondaryInterfacesPaginator";
import {
  paginateDescribeSecondaryNetworkAclAssociations,
} from "./pagination/DescribeSecondaryNetworkAclAssociationsPaginator";
import { paginateDescribeSecondaryNetworkAclEntries } from "./pagination/DescribeSecondaryNetworkAclEntriesPaginator";
import { paginateDescribeSecondaryNetworkAcls } from "./pagination/DescribeSecondaryNetworkAclsPaginator";
import { paginateDescribeSecondaryNetworks } from "./pagination/DescribeSecondaryNetworksPaginator";
import { paginateDescribeSecondarySubnets } from "./pagination/DescribeSecondarySubnetsPaginator";
import { paginateDescribeSecurityGroupRules } from "./pagination/DescribeSecurityGroupRulesPaginator";
import { paginateDescribeSecurityGroups } from "./pagination/DescribeSecurityGroupsPaginator";
import {
  paginateDescribeSecurityGroupVpcAssociations,
} from "./pagination/DescribeSecurityGroupVpcAssociationsPaginator";
import { paginateDescribeSnapshots } from "./pagination/DescribeSnapshotsPaginator";
import { paginateDescribeSnapshotTierStatus } from "./pagination/DescribeSnapshotTierStatusPaginator";
import { paginateDescribeSpotFleetRequests } from "./pagination/DescribeSpotFleetRequestsPaginator";
import { paginateDescribeSpotInstanceRequests } from "./pagination/DescribeSpotInstanceRequestsPaginator";
import { paginateDescribeSpotPriceHistory } from "./pagination/DescribeSpotPriceHistoryPaginator";
import { paginateDescribeStaleSecurityGroups } from "./pagination/DescribeStaleSecurityGroupsPaginator";
import { paginateDescribeStoreImageTasks } from "./pagination/DescribeStoreImageTasksPaginator";
import { paginateDescribeSubnets } from "./pagination/DescribeSubnetsPaginator";
import { paginateDescribeTags } from "./pagination/DescribeTagsPaginator";
import { paginateDescribeTrafficMirrorFilters } from "./pagination/DescribeTrafficMirrorFiltersPaginator";
import { paginateDescribeTrafficMirrorSessions } from "./pagination/DescribeTrafficMirrorSessionsPaginator";
import { paginateDescribeTrafficMirrorTargets } from "./pagination/DescribeTrafficMirrorTargetsPaginator";
import { paginateDescribeTransitGatewayAttachments } from "./pagination/DescribeTransitGatewayAttachmentsPaginator";
import { paginateDescribeTransitGatewayConnectPeers } from "./pagination/DescribeTransitGatewayConnectPeersPaginator";
import { paginateDescribeTransitGatewayConnects } from "./pagination/DescribeTransitGatewayConnectsPaginator";
import {
  paginateDescribeTransitGatewayMulticastDomains,
} from "./pagination/DescribeTransitGatewayMulticastDomainsPaginator";
import {
  paginateDescribeTransitGatewayPeeringAttachments,
} from "./pagination/DescribeTransitGatewayPeeringAttachmentsPaginator";
import { paginateDescribeTransitGatewayPolicyTables } from "./pagination/DescribeTransitGatewayPolicyTablesPaginator";
import {
  paginateDescribeTransitGatewayRouteTableAnnouncements,
} from "./pagination/DescribeTransitGatewayRouteTableAnnouncementsPaginator";
import { paginateDescribeTransitGatewayRouteTables } from "./pagination/DescribeTransitGatewayRouteTablesPaginator";
import { paginateDescribeTransitGateways } from "./pagination/DescribeTransitGatewaysPaginator";
import {
  paginateDescribeTransitGatewayVpcAttachments,
} from "./pagination/DescribeTransitGatewayVpcAttachmentsPaginator";
import { paginateDescribeTrunkInterfaceAssociations } from "./pagination/DescribeTrunkInterfaceAssociationsPaginator";
import { paginateDescribeVerifiedAccessEndpoints } from "./pagination/DescribeVerifiedAccessEndpointsPaginator";
import { paginateDescribeVerifiedAccessGroups } from "./pagination/DescribeVerifiedAccessGroupsPaginator";
import {
  paginateDescribeVerifiedAccessInstanceLoggingConfigurations,
} from "./pagination/DescribeVerifiedAccessInstanceLoggingConfigurationsPaginator";
import { paginateDescribeVerifiedAccessInstances } from "./pagination/DescribeVerifiedAccessInstancesPaginator";
import {
  paginateDescribeVerifiedAccessTrustProviders,
} from "./pagination/DescribeVerifiedAccessTrustProvidersPaginator";
import {
  paginateDescribeVirtualEdgeNetworkGatewayAllowedAdvertisements,
} from "./pagination/DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsPaginator";
import {
  paginateDescribeVirtualEdgeNetworkGatewayRoutes,
} from "./pagination/DescribeVirtualEdgeNetworkGatewayRoutesPaginator";
import {
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableAssociations,
} from "./pagination/DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsPaginator";
import {
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableFib,
} from "./pagination/DescribeVirtualEdgeNetworkGatewayRouteTableFibPaginator";
import {
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableRib,
} from "./pagination/DescribeVirtualEdgeNetworkGatewayRouteTableRibPaginator";
import {
  paginateDescribeVirtualEdgeNetworkGatewayRouteTables,
} from "./pagination/DescribeVirtualEdgeNetworkGatewayRouteTablesPaginator";
import { paginateDescribeVirtualEdgeNetworkGateways } from "./pagination/DescribeVirtualEdgeNetworkGatewaysPaginator";
import {
  paginateDescribeVirtualEdgeNetworkRouteServerPeers,
} from "./pagination/DescribeVirtualEdgeNetworkRouteServerPeersPaginator";
import { paginateDescribeVolumesModifications } from "./pagination/DescribeVolumesModificationsPaginator";
import { paginateDescribeVolumes } from "./pagination/DescribeVolumesPaginator";
import { paginateDescribeVolumeStatus } from "./pagination/DescribeVolumeStatusPaginator";
import { paginateDescribeVpcClassicLinkDnsSupport } from "./pagination/DescribeVpcClassicLinkDnsSupportPaginator";
import {
  paginateDescribeVpcEndpointConnectionNotifications,
} from "./pagination/DescribeVpcEndpointConnectionNotificationsPaginator";
import { paginateDescribeVpcEndpointConnections } from "./pagination/DescribeVpcEndpointConnectionsPaginator";
import {
  paginateDescribeVpcEndpointServiceConfigurations,
} from "./pagination/DescribeVpcEndpointServiceConfigurationsPaginator";
import {
  paginateDescribeVpcEndpointServicePermissions,
} from "./pagination/DescribeVpcEndpointServicePermissionsPaginator";
import { paginateDescribeVpcEndpoints } from "./pagination/DescribeVpcEndpointsPaginator";
import { paginateDescribeVpcPeeringConnections } from "./pagination/DescribeVpcPeeringConnectionsPaginator";
import { paginateDescribeVpcs } from "./pagination/DescribeVpcsPaginator";
import { paginateDescribeVpnConcentrators } from "./pagination/DescribeVpnConcentratorsPaginator";
import { paginateGetAssociatedIpv6PoolCidrs } from "./pagination/GetAssociatedIpv6PoolCidrsPaginator";
import { paginateGetAwsNetworkPerformanceData } from "./pagination/GetAwsNetworkPerformanceDataPaginator";
import { paginateGetCapacityManagerMetricData } from "./pagination/GetCapacityManagerMetricDataPaginator";
import { paginateGetCapacityManagerMetricDimensions } from "./pagination/GetCapacityManagerMetricDimensionsPaginator";
import { paginateGetCapacityManagerMonitoredTagKeys } from "./pagination/GetCapacityManagerMonitoredTagKeysPaginator";
import { paginateGetGroupsForCapacityReservation } from "./pagination/GetGroupsForCapacityReservationPaginator";
import { paginateGetImageFindings } from "./pagination/GetImageFindingsPaginator";
import {
  paginateGetInstanceTypesFromInstanceRequirements,
} from "./pagination/GetInstanceTypesFromInstanceRequirementsPaginator";
import { paginateGetIpamAddressHistory } from "./pagination/GetIpamAddressHistoryPaginator";
import { paginateGetIpamDiscoveredAccounts } from "./pagination/GetIpamDiscoveredAccountsPaginator";
import { paginateGetIpamDiscoveredResourceCidrs } from "./pagination/GetIpamDiscoveredResourceCidrsPaginator";
import { paginateGetIpamPoolAllocations } from "./pagination/GetIpamPoolAllocationsPaginator";
import { paginateGetIpamPoolCidrs } from "./pagination/GetIpamPoolCidrsPaginator";
import { paginateGetIpamPrefixListResolverRules } from "./pagination/GetIpamPrefixListResolverRulesPaginator";
import {
  paginateGetIpamPrefixListResolverVersionEntries,
} from "./pagination/GetIpamPrefixListResolverVersionEntriesPaginator";
import { paginateGetIpamPrefixListResolverVersions } from "./pagination/GetIpamPrefixListResolverVersionsPaginator";
import { paginateGetIpamResourceCidrs } from "./pagination/GetIpamResourceCidrsPaginator";
import { paginateGetManagedPrefixListAssociations } from "./pagination/GetManagedPrefixListAssociationsPaginator";
import { paginateGetManagedPrefixListEntries } from "./pagination/GetManagedPrefixListEntriesPaginator";
import {
  paginateGetNetworkInsightsAccessScopeAnalysisFindings,
} from "./pagination/GetNetworkInsightsAccessScopeAnalysisFindingsPaginator";
import { paginateGetSecurityGroupsForVpc } from "./pagination/GetSecurityGroupsForVpcPaginator";
import { paginateGetSpotPlacementScores } from "./pagination/GetSpotPlacementScoresPaginator";
import {
  paginateGetTransitGatewayAttachmentPropagations,
} from "./pagination/GetTransitGatewayAttachmentPropagationsPaginator";
import {
  paginateGetTransitGatewayMulticastDomainAssociations,
} from "./pagination/GetTransitGatewayMulticastDomainAssociationsPaginator";
import {
  paginateGetTransitGatewayPolicyTableAssociations,
} from "./pagination/GetTransitGatewayPolicyTableAssociationsPaginator";
import { paginateGetTransitGatewayPolicyTableEntries } from "./pagination/GetTransitGatewayPolicyTableEntriesPaginator";
import {
  paginateGetTransitGatewayPrefixListReferences,
} from "./pagination/GetTransitGatewayPrefixListReferencesPaginator";
import {
  paginateGetTransitGatewayRouteTableAssociations,
} from "./pagination/GetTransitGatewayRouteTableAssociationsPaginator";
import {
  paginateGetTransitGatewayRouteTablePropagations,
} from "./pagination/GetTransitGatewayRouteTablePropagationsPaginator";
import { paginateGetVpnConnectionDeviceTypes } from "./pagination/GetVpnConnectionDeviceTypesPaginator";
import { paginateListImagesInRecycleBin } from "./pagination/ListImagesInRecycleBinPaginator";
import { paginateListSnapshotsInRecycleBin } from "./pagination/ListSnapshotsInRecycleBinPaginator";
import { paginateSearchLocalGatewayRoutes } from "./pagination/SearchLocalGatewayRoutesPaginator";
import { paginateSearchTransitGatewayMulticastGroups } from "./pagination/SearchTransitGatewayMulticastGroupsPaginator";
import { paginateSearchTransitGatewayRoutes } from "./pagination/SearchTransitGatewayRoutesPaginator";
import { waitUntilBundleTaskComplete } from "./waiters/waitForBundleTaskComplete";
import { waitUntilConversionTaskCancelled } from "./waiters/waitForConversionTaskCancelled";
import { waitUntilConversionTaskCompleted } from "./waiters/waitForConversionTaskCompleted";
import { waitUntilConversionTaskDeleted } from "./waiters/waitForConversionTaskDeleted";
import { waitUntilCustomerGatewayAvailable } from "./waiters/waitForCustomerGatewayAvailable";
import { waitUntilExportTaskCancelled } from "./waiters/waitForExportTaskCancelled";
import { waitUntilExportTaskCompleted } from "./waiters/waitForExportTaskCompleted";
import { waitUntilImageAvailable } from "./waiters/waitForImageAvailable";
import { waitUntilImageExists } from "./waiters/waitForImageExists";
import { waitUntilImageUsageReportAvailable } from "./waiters/waitForImageUsageReportAvailable";
import { waitUntilInstanceExists } from "./waiters/waitForInstanceExists";
import { waitUntilInstanceRunning } from "./waiters/waitForInstanceRunning";
import { waitUntilInstanceStatusOk } from "./waiters/waitForInstanceStatusOk";
import { waitUntilInstanceStopped } from "./waiters/waitForInstanceStopped";
import { waitUntilInstanceTerminated } from "./waiters/waitForInstanceTerminated";
import { waitUntilInternetGatewayExists } from "./waiters/waitForInternetGatewayExists";
import { waitUntilKeyPairExists } from "./waiters/waitForKeyPairExists";
import { waitUntilNatGatewayAvailable } from "./waiters/waitForNatGatewayAvailable";
import { waitUntilNatGatewayDeleted } from "./waiters/waitForNatGatewayDeleted";
import { waitUntilNetworkInterfaceAvailable } from "./waiters/waitForNetworkInterfaceAvailable";
import { waitUntilPasswordDataAvailable } from "./waiters/waitForPasswordDataAvailable";
import {
  waitUntilSecondaryNetworkAclAssociationCreateComplete,
} from "./waiters/waitForSecondaryNetworkAclAssociationCreateComplete";
import {
  waitUntilSecondaryNetworkAclAssociationDeleteComplete,
} from "./waiters/waitForSecondaryNetworkAclAssociationDeleteComplete";
import { waitUntilSecondaryNetworkAclCreateComplete } from "./waiters/waitForSecondaryNetworkAclCreateComplete";
import { waitUntilSecondaryNetworkAclDeleteComplete } from "./waiters/waitForSecondaryNetworkAclDeleteComplete";
import { waitUntilSecondaryNetworkCreateComplete } from "./waiters/waitForSecondaryNetworkCreateComplete";
import { waitUntilSecondaryNetworkDeleteComplete } from "./waiters/waitForSecondaryNetworkDeleteComplete";
import { waitUntilSecondarySubnetCreateComplete } from "./waiters/waitForSecondarySubnetCreateComplete";
import { waitUntilSecondarySubnetDeleteComplete } from "./waiters/waitForSecondarySubnetDeleteComplete";
import { waitUntilSecurityGroupExists } from "./waiters/waitForSecurityGroupExists";
import { waitUntilSecurityGroupVpcAssociationAssociated } from "./waiters/waitForSecurityGroupVpcAssociationAssociated";
import {
  waitUntilSecurityGroupVpcAssociationDisassociated,
} from "./waiters/waitForSecurityGroupVpcAssociationDisassociated";
import { waitUntilSnapshotCompleted } from "./waiters/waitForSnapshotCompleted";
import { waitUntilSnapshotImported } from "./waiters/waitForSnapshotImported";
import { waitUntilSpotInstanceRequestFulfilled } from "./waiters/waitForSpotInstanceRequestFulfilled";
import { waitUntilStoreImageTaskComplete } from "./waiters/waitForStoreImageTaskComplete";
import { waitUntilSubnetAvailable } from "./waiters/waitForSubnetAvailable";
import { waitUntilSystemStatusOk } from "./waiters/waitForSystemStatusOk";
import {
  waitUntilVirtualEdgeNetworkGatewayCreateComplete,
} from "./waiters/waitForVirtualEdgeNetworkGatewayCreateComplete";
import {
  waitUntilVirtualEdgeNetworkGatewayDeleteComplete,
} from "./waiters/waitForVirtualEdgeNetworkGatewayDeleteComplete";
import {
  waitUntilVirtualEdgeNetworkGatewayRouteTableAssociationCreateComplete,
} from "./waiters/waitForVirtualEdgeNetworkGatewayRouteTableAssociationCreateComplete";
import {
  waitUntilVirtualEdgeNetworkGatewayRouteTableAssociationDeleteComplete,
} from "./waiters/waitForVirtualEdgeNetworkGatewayRouteTableAssociationDeleteComplete";
import {
  waitUntilVirtualEdgeNetworkGatewayRouteTableCreateComplete,
} from "./waiters/waitForVirtualEdgeNetworkGatewayRouteTableCreateComplete";
import {
  waitUntilVirtualEdgeNetworkGatewayRouteTableDeleteComplete,
} from "./waiters/waitForVirtualEdgeNetworkGatewayRouteTableDeleteComplete";
import {
  waitUntilVirtualEdgeNetworkRouteServerPeerCreateComplete,
} from "./waiters/waitForVirtualEdgeNetworkRouteServerPeerCreateComplete";
import {
  waitUntilVirtualEdgeNetworkRouteServerPeerDeleteComplete,
} from "./waiters/waitForVirtualEdgeNetworkRouteServerPeerDeleteComplete";
import { waitUntilVolumeAvailable } from "./waiters/waitForVolumeAvailable";
import { waitUntilVolumeDeleted } from "./waiters/waitForVolumeDeleted";
import { waitUntilVolumeInUse } from "./waiters/waitForVolumeInUse";
import { waitUntilVpcAvailable } from "./waiters/waitForVpcAvailable";
import { waitUntilVpcExists } from "./waiters/waitForVpcExists";
import { waitUntilVpcPeeringConnectionDeleted } from "./waiters/waitForVpcPeeringConnectionDeleted";
import { waitUntilVpcPeeringConnectionExists } from "./waiters/waitForVpcPeeringConnectionExists";
import { waitUntilVpnConnectionAvailable } from "./waiters/waitForVpnConnectionAvailable";
import { waitUntilVpnConnectionDeleted } from "./waiters/waitForVpnConnectionDeleted";

const commands = {
  AcceptAddressTransferCommand,
  AcceptCapacityReservationBillingOwnershipCommand,
  AcceptReservedInstancesExchangeQuoteCommand,
  AcceptTransitGatewayClientVpnAttachmentCommand,
  AcceptTransitGatewayMulticastDomainAssociationsCommand,
  AcceptTransitGatewayPeeringAttachmentCommand,
  AcceptTransitGatewaySseConnectAttachmentCommand,
  AcceptTransitGatewayVpcAttachmentCommand,
  AcceptVpcEndpointConnectionsCommand,
  AcceptVpcPeeringConnectionCommand,
  AdvertiseByoipCidrCommand,
  AllocateAddressCommand,
  AllocateHostsCommand,
  AllocateIpamPoolCidrCommand,
  ApplySecurityGroupsToClientVpnTargetNetworkCommand,
  AssignIpv6AddressesCommand,
  AssignPrivateIpAddressesCommand,
  AssignPrivateNatGatewayAddressCommand,
  AssociateAddressCommand,
  AssociateApplicationStatusCheckCommand,
  AssociateCapacityReservationBillingOwnerCommand,
  AssociateClientVpnTargetNetworkCommand,
  AssociateDhcpOptionsCommand,
  AssociateEnclaveCertificateIamRoleCommand,
  AssociateIamInstanceProfileCommand,
  AssociateInstanceEventWindowCommand,
  AssociateIpamByoasnCommand,
  AssociateIpamResourceDiscoveryCommand,
  AssociateKmsKeyIdCommand,
  AssociateNatGatewayAddressCommand,
  AssociateNetworkingFlexCostAllocationPolicyCommand,
  AssociateRouteServerCommand,
  AssociateRouteTableCommand,
  AssociateSecurityGroupVpcCommand,
  AssociateSubnetCidrBlockCommand,
  AssociateTransitGatewayMulticastDomainCommand,
  AssociateTransitGatewayPolicyTableCommand,
  AssociateTransitGatewayRouteTableCommand,
  AssociateTrunkInterfaceCommand,
  AssociateVpcCidrBlockCommand,
  AttachClassicLinkVpcCommand,
  AttachImageWatermarkCommand,
  AttachInternetGatewayCommand,
  AttachNetworkInterfaceCommand,
  AttachVerifiedAccessTrustProviderCommand,
  AttachVolumeCommand,
  AttachVpnGatewayCommand,
  AuthorizeClientVpnIngressCommand,
  AuthorizeSecurityGroupEgressCommand,
  AuthorizeSecurityGroupIngressCommand,
  BatchModifyIpamRoutingPolicyRegistrationsCommand,
  BundleInstanceCommand,
  CancelBundleTaskCommand,
  CancelCapacityReservationCommand,
  CancelCapacityReservationFleetsCommand,
  CancelConversionTaskCommand,
  CancelDeclarativePoliciesReportCommand,
  CancelExportTaskCommand,
  CancelImageLaunchPermissionCommand,
  CancelImportTaskCommand,
  CancelReservedInstancesListingCommand,
  CancelSpotFleetRequestsCommand,
  CancelSpotInstanceRequestsCommand,
  ConfirmProductInstanceCommand,
  CopyFpgaImageCommand,
  CopyImageCommand,
  CopySnapshotCommand,
  CopyVolumesCommand,
  CreateApplicationStatusCheckCommand,
  CreateCapacityManagerDataExportCommand,
  CreateCapacityReservationCommand,
  CreateCapacityReservationBySplittingCommand,
  CreateCapacityReservationCancellationQuoteCommand,
  CreateCapacityReservationDateChangeQuoteCommand,
  CreateCapacityReservationFleetCommand,
  CreateCarrierGatewayCommand,
  CreateClientVpnEndpointCommand,
  CreateClientVpnRouteCommand,
  CreateCoipCidrCommand,
  CreateCoipPoolCommand,
  CreateCustomerGatewayCommand,
  CreateDefaultSubnetCommand,
  CreateDefaultVpcCommand,
  CreateDelegateMacVolumeOwnershipTaskCommand,
  CreateDhcpOptionsCommand,
  CreateEgressOnlyInternetGatewayCommand,
  CreateFleetCommand,
  CreateFlowLogsCommand,
  CreateFpgaImageCommand,
  CreateImageCommand,
  CreateImageUsageReportCommand,
  CreateInstanceConnectEndpointCommand,
  CreateInstanceEventWindowCommand,
  CreateInstanceExportTaskCommand,
  CreateInternetGatewayCommand,
  CreateInterruptibleCapacityReservationAllocationCommand,
  CreateIpamCommand,
  CreateIpamExternalResourceVerificationTokenCommand,
  CreateIpamInternetRegistryAssociationCommand,
  CreateIpamPolicyCommand,
  CreateIpamPoolCommand,
  CreateIpamPrefixListResolverCommand,
  CreateIpamPrefixListResolverTargetCommand,
  CreateIpamResourceDiscoveryCommand,
  CreateIpamRoutingPolicyRegistrationCommand,
  CreateIpamScopeCommand,
  CreateKeyPairCommand,
  CreateLaunchTemplateCommand,
  CreateLaunchTemplateVersionCommand,
  CreateLocalGatewayRouteCommand,
  CreateLocalGatewayRouteTableCommand,
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand,
  CreateLocalGatewayRouteTableVpcAssociationCommand,
  CreateLocalGatewayVirtualInterfaceCommand,
  CreateLocalGatewayVirtualInterfaceGroupCommand,
  CreateMacSystemIntegrityProtectionModificationTaskCommand,
  CreateManagedPrefixListCommand,
  CreateMetricCategoryCommand,
  CreateNatGatewayCommand,
  CreateNetworkAclCommand,
  CreateNetworkAclEntryCommand,
  CreateNetworkingFlexCostAllocationPolicyCommand,
  CreateNetworkInsightsAccessScopeCommand,
  CreateNetworkInsightsPathCommand,
  CreateNetworkInterfaceCommand,
  CreateNetworkInterfacePermissionCommand,
  CreatePlacementGroupCommand,
  CreatePublicIpv4PoolCommand,
  CreateReplaceRootVolumeTaskCommand,
  CreateReservedInstancesListingCommand,
  CreateRestoreImageTaskCommand,
  CreateRouteCommand,
  CreateRouteServerCommand,
  CreateRouteServerEndpointCommand,
  CreateRouteServerPeerCommand,
  CreateRouteTableCommand,
  CreateSecondaryNetworkCommand,
  CreateSecondaryNetworkAclCommand,
  CreateSecondaryNetworkAclAssociationCommand,
  CreateSecondaryNetworkAclEntriesCommand,
  CreateSecondarySubnetCommand,
  CreateSecurityGroupCommand,
  CreateSnapshotCommand,
  CreateSnapshotsCommand,
  CreateSpotDatafeedSubscriptionCommand,
  CreateStoreImageTaskCommand,
  CreateSubnetCommand,
  CreateSubnetCidrReservationCommand,
  CreateTagsCommand,
  CreateTrafficMirrorFilterCommand,
  CreateTrafficMirrorFilterRuleCommand,
  CreateTrafficMirrorSessionCommand,
  CreateTrafficMirrorTargetCommand,
  CreateTransitGatewayCommand,
  CreateTransitGatewayConnectCommand,
  CreateTransitGatewayConnectPeerCommand,
  CreateTransitGatewayMeteringPolicyCommand,
  CreateTransitGatewayMeteringPolicyEntryCommand,
  CreateTransitGatewayMulticastDomainCommand,
  CreateTransitGatewayNetworkFunctionAttachmentCommand,
  CreateTransitGatewayPeeringAttachmentCommand,
  CreateTransitGatewayPolicyTableCommand,
  CreateTransitGatewayPolicyTableEntryCommand,
  CreateTransitGatewayPrefixListReferenceCommand,
  CreateTransitGatewayRouteCommand,
  CreateTransitGatewayRouteTableCommand,
  CreateTransitGatewayRouteTableAnnouncementCommand,
  CreateTransitGatewayVpcAttachmentCommand,
  CreateVerifiedAccessEndpointCommand,
  CreateVerifiedAccessGroupCommand,
  CreateVerifiedAccessInstanceCommand,
  CreateVerifiedAccessTrustProviderCommand,
  CreateVirtualEdgeNetworkGatewayCommand,
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand,
  CreateVirtualEdgeNetworkGatewayRoutesCommand,
  CreateVirtualEdgeNetworkGatewayRouteTableCommand,
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand,
  CreateVirtualEdgeNetworkRouteServerPeerCommand,
  CreateVolumeCommand,
  CreateVpcCommand,
  CreateVpcBlockPublicAccessExclusionCommand,
  CreateVpcEncryptionControlCommand,
  CreateVpcEndpointCommand,
  CreateVpcEndpointConnectionNotificationCommand,
  CreateVpcEndpointServiceConfigurationCommand,
  CreateVpcPeeringConnectionCommand,
  CreateVpnConcentratorCommand,
  CreateVpnConnectionCommand,
  CreateVpnConnectionRouteCommand,
  CreateVpnGatewayCommand,
  DeleteApplicationStatusCheckCommand,
  DeleteCapacityManagerDataExportCommand,
  DeleteCarrierGatewayCommand,
  DeleteClientVpnEndpointCommand,
  DeleteClientVpnEndpointAuthorizationPolicyCommand,
  DeleteClientVpnRouteCommand,
  DeleteCoipCidrCommand,
  DeleteCoipPoolCommand,
  DeleteCustomerGatewayCommand,
  DeleteDhcpOptionsCommand,
  DeleteEgressOnlyInternetGatewayCommand,
  DeleteFleetsCommand,
  DeleteFlowLogsCommand,
  DeleteFpgaImageCommand,
  DeleteImageUsageReportCommand,
  DeleteInstanceConnectEndpointCommand,
  DeleteInstanceEventWindowCommand,
  DeleteInternetGatewayCommand,
  DeleteIpamCommand,
  DeleteIpamExternalResourceVerificationTokenCommand,
  DeleteIpamInternetRegistryAssociationCommand,
  DeleteIpamPolicyCommand,
  DeleteIpamPoolCommand,
  DeleteIpamPrefixListResolverCommand,
  DeleteIpamPrefixListResolverTargetCommand,
  DeleteIpamResourceDiscoveryCommand,
  DeleteIpamRoutingPolicyRegistrationCommand,
  DeleteIpamScopeCommand,
  DeleteKeyPairCommand,
  DeleteLaunchTemplateCommand,
  DeleteLaunchTemplateVersionsCommand,
  DeleteLocalGatewayRouteCommand,
  DeleteLocalGatewayRouteTableCommand,
  DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand,
  DeleteLocalGatewayRouteTableVpcAssociationCommand,
  DeleteLocalGatewayVirtualInterfaceCommand,
  DeleteLocalGatewayVirtualInterfaceGroupCommand,
  DeleteManagedPrefixListCommand,
  DeleteMetricCategoryCommand,
  DeleteNatGatewayCommand,
  DeleteNetworkAclCommand,
  DeleteNetworkAclEntryCommand,
  DeleteNetworkingFlexCostAllocationPoliciesCommand,
  DeleteNetworkInsightsAccessScopeCommand,
  DeleteNetworkInsightsAccessScopeAnalysisCommand,
  DeleteNetworkInsightsAnalysisCommand,
  DeleteNetworkInsightsPathCommand,
  DeleteNetworkInterfaceCommand,
  DeleteNetworkInterfacePermissionCommand,
  DeletePlacementGroupCommand,
  DeletePublicIpv4PoolCommand,
  DeleteQueuedReservedInstancesCommand,
  DeleteRouteCommand,
  DeleteRouteServerCommand,
  DeleteRouteServerEndpointCommand,
  DeleteRouteServerPeerCommand,
  DeleteRouteTableCommand,
  DeleteSecondaryNetworkCommand,
  DeleteSecondaryNetworkAclCommand,
  DeleteSecondaryNetworkAclAssociationCommand,
  DeleteSecondaryNetworkAclEntriesCommand,
  DeleteSecondarySubnetCommand,
  DeleteSecurityGroupCommand,
  DeleteSnapshotCommand,
  DeleteSpotDatafeedSubscriptionCommand,
  DeleteSubnetCommand,
  DeleteSubnetCidrReservationCommand,
  DeleteTagsCommand,
  DeleteTrafficMirrorFilterCommand,
  DeleteTrafficMirrorFilterRuleCommand,
  DeleteTrafficMirrorSessionCommand,
  DeleteTrafficMirrorTargetCommand,
  DeleteTransitGatewayCommand,
  DeleteTransitGatewayClientVpnAttachmentCommand,
  DeleteTransitGatewayConnectCommand,
  DeleteTransitGatewayConnectPeerCommand,
  DeleteTransitGatewayMeteringPolicyCommand,
  DeleteTransitGatewayMeteringPolicyEntryCommand,
  DeleteTransitGatewayMulticastDomainCommand,
  DeleteTransitGatewayNetworkFunctionAttachmentCommand,
  DeleteTransitGatewayPeeringAttachmentCommand,
  DeleteTransitGatewayPolicyTableCommand,
  DeleteTransitGatewayPolicyTableEntryCommand,
  DeleteTransitGatewayPrefixListReferenceCommand,
  DeleteTransitGatewayRouteCommand,
  DeleteTransitGatewayRouteTableCommand,
  DeleteTransitGatewayRouteTableAnnouncementCommand,
  DeleteTransitGatewayVpcAttachmentCommand,
  DeleteVerifiedAccessEndpointCommand,
  DeleteVerifiedAccessGroupCommand,
  DeleteVerifiedAccessInstanceCommand,
  DeleteVerifiedAccessTrustProviderCommand,
  DeleteVirtualEdgeNetworkGatewayCommand,
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand,
  DeleteVirtualEdgeNetworkGatewayRoutesCommand,
  DeleteVirtualEdgeNetworkGatewayRouteTableCommand,
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand,
  DeleteVirtualEdgeNetworkRouteServerPeerCommand,
  DeleteVolumeCommand,
  DeleteVpcCommand,
  DeleteVpcBlockPublicAccessExclusionCommand,
  DeleteVpcEncryptionControlCommand,
  DeleteVpcEndpointConnectionNotificationsCommand,
  DeleteVpcEndpointsCommand,
  DeleteVpcEndpointServiceConfigurationsCommand,
  DeleteVpcPeeringConnectionCommand,
  DeleteVpnConcentratorCommand,
  DeleteVpnConnectionCommand,
  DeleteVpnConnectionRouteCommand,
  DeleteVpnGatewayCommand,
  DeprovisionByoipCidrCommand,
  DeprovisionIpamByoasnCommand,
  DeprovisionIpamPoolCidrCommand,
  DeprovisionPublicIpv4PoolCidrCommand,
  DeregisterImageCommand,
  DeregisterInstanceEventNotificationAttributesCommand,
  DeregisterTransitGatewayMulticastGroupMembersCommand,
  DeregisterTransitGatewayMulticastGroupSourcesCommand,
  DescribeAccountAttributesCommand,
  DescribeAccountVpcEncryptionControlCommand,
  DescribeAddressesCommand,
  DescribeAddressesAttributeCommand,
  DescribeAddressTransfersCommand,
  DescribeAggregateIdFormatCommand,
  DescribeApplicationStatusCommand,
  DescribeApplicationStatusCheckAssociationsCommand,
  DescribeApplicationStatusChecksCommand,
  DescribeAvailabilityZonesCommand,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommand,
  DescribeBundleTasksCommand,
  DescribeByoipCidrsCommand,
  DescribeCapacityBlockExtensionHistoryCommand,
  DescribeCapacityBlockExtensionOfferingsCommand,
  DescribeCapacityBlockOfferingsCommand,
  DescribeCapacityBlocksCommand,
  DescribeCapacityBlockStatusCommand,
  DescribeCapacityManagerDataExportsCommand,
  DescribeCapacityReservationBillingRequestsCommand,
  DescribeCapacityReservationCancellationQuotesCommand,
  DescribeCapacityReservationDateChangeQuotesCommand,
  DescribeCapacityReservationFleetsCommand,
  DescribeCapacityReservationsCommand,
  DescribeCapacityReservationTopologyCommand,
  DescribeCarrierGatewaysCommand,
  DescribeClassicLinkInstancesCommand,
  DescribeClientVpnAuthorizationRulesCommand,
  DescribeClientVpnConnectionsCommand,
  DescribeClientVpnEndpointsCommand,
  DescribeClientVpnRoutesCommand,
  DescribeClientVpnTargetNetworksCommand,
  DescribeCoipPoolsCommand,
  DescribeConversionTasksCommand,
  DescribeCustomerGatewaysCommand,
  DescribeDeclarativePoliciesReportsCommand,
  DescribeDhcpOptionsCommand,
  DescribeEgressOnlyInternetGatewaysCommand,
  DescribeElasticGpusCommand,
  DescribeExportImageTasksCommand,
  DescribeExportTasksCommand,
  DescribeFastLaunchImagesCommand,
  DescribeFastSnapshotRestoresCommand,
  DescribeFleetHistoryCommand,
  DescribeFleetInstancesCommand,
  DescribeFleetsCommand,
  DescribeFlowLogsCommand,
  DescribeFpgaImageAttributeCommand,
  DescribeFpgaImagesCommand,
  DescribeHostReservationOfferingsCommand,
  DescribeHostReservationsCommand,
  DescribeHostsCommand,
  DescribeIamInstanceProfileAssociationsCommand,
  DescribeIdentityIdFormatCommand,
  DescribeIdFormatCommand,
  DescribeImageAttributeCommand,
  DescribeImageReferencesCommand,
  DescribeImagesCommand,
  DescribeImageUsageReportEntriesCommand,
  DescribeImageUsageReportsCommand,
  DescribeImportImageTasksCommand,
  DescribeImportSnapshotTasksCommand,
  DescribeInstanceAttributeCommand,
  DescribeInstanceConnectEndpointsCommand,
  DescribeInstanceCreditSpecificationsCommand,
  DescribeInstanceEventNotificationAttributesCommand,
  DescribeInstanceEventWindowsCommand,
  DescribeInstanceImageMetadataCommand,
  DescribeInstancesCommand,
  DescribeInstanceSqlHaHistoryStatesCommand,
  DescribeInstanceSqlHaStatesCommand,
  DescribeInstanceStatusCommand,
  DescribeInstanceTopologyCommand,
  DescribeInstanceTypeOfferingsCommand,
  DescribeInstanceTypesCommand,
  DescribeInternetGatewaysCommand,
  DescribeIpamByoasnCommand,
  DescribeIpamExternalResourceVerificationTokensCommand,
  DescribeIpamInternetRegistryAssociationsCommand,
  DescribeIpamPoliciesCommand,
  DescribeIpamPoolAllocationsCommand,
  DescribeIpamPoolsCommand,
  DescribeIpamPrefixListResolversCommand,
  DescribeIpamPrefixListResolverTargetsCommand,
  DescribeIpamResourceDiscoveriesCommand,
  DescribeIpamResourceDiscoveryAssociationsCommand,
  DescribeIpamsCommand,
  DescribeIpamScopesCommand,
  DescribeIpv6PoolsCommand,
  DescribeKeyPairsCommand,
  DescribeLaunchTemplatesCommand,
  DescribeLaunchTemplateVersionsCommand,
  DescribeLocalGatewayRouteTablesCommand,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand,
  DescribeLocalGatewayRouteTableVpcAssociationsCommand,
  DescribeLocalGatewaysCommand,
  DescribeLocalGatewayVirtualInterfaceGroupsCommand,
  DescribeLocalGatewayVirtualInterfacesCommand,
  DescribeLockedSnapshotsCommand,
  DescribeMacHostsCommand,
  DescribeMacModificationTasksCommand,
  DescribeManagedPrefixListsCommand,
  DescribeMetricCategoriesCommand,
  DescribeMovingAddressesCommand,
  DescribeNatGatewaysCommand,
  DescribeNetworkAclsCommand,
  DescribeNetworkingFlexCostAllocationPoliciesCommand,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand,
  DescribeNetworkInsightsAccessScopeAnalysesCommand,
  DescribeNetworkInsightsAccessScopesCommand,
  DescribeNetworkInsightsAnalysesCommand,
  DescribeNetworkInsightsPathsCommand,
  DescribeNetworkInterfaceAttributeCommand,
  DescribeNetworkInterfacePermissionsCommand,
  DescribeNetworkInterfacesCommand,
  DescribeOutpostLagsCommand,
  DescribePlacementGroupsCommand,
  DescribePrefixListsCommand,
  DescribePrincipalIdFormatCommand,
  DescribePublicIpv4PoolsCommand,
  DescribeRegionsCommand,
  DescribeReplaceRootVolumeTasksCommand,
  DescribeReservedInstancesCommand,
  DescribeReservedInstancesListingsCommand,
  DescribeReservedInstancesModificationsCommand,
  DescribeReservedInstancesOfferingsCommand,
  DescribeRouteServerEndpointsCommand,
  DescribeRouteServerPeersCommand,
  DescribeRouteServersCommand,
  DescribeRouteTablesCommand,
  DescribeScheduledInstanceAvailabilityCommand,
  DescribeScheduledInstancesCommand,
  DescribeSecondaryInterfacesCommand,
  DescribeSecondaryNetworkAclAssociationsCommand,
  DescribeSecondaryNetworkAclEntriesCommand,
  DescribeSecondaryNetworkAclsCommand,
  DescribeSecondaryNetworksCommand,
  DescribeSecondarySubnetsCommand,
  DescribeSecurityGroupReferencesCommand,
  DescribeSecurityGroupRulesCommand,
  DescribeSecurityGroupsCommand,
  DescribeSecurityGroupVpcAssociationsCommand,
  DescribeServiceLinkVirtualInterfacesCommand,
  DescribeSnapshotAttributeCommand,
  DescribeSnapshotsCommand,
  DescribeSnapshotTierStatusCommand,
  DescribeSpotDatafeedSubscriptionCommand,
  DescribeSpotFleetInstancesCommand,
  DescribeSpotFleetRequestHistoryCommand,
  DescribeSpotFleetRequestsCommand,
  DescribeSpotInstanceRequestsCommand,
  DescribeSpotPriceHistoryCommand,
  DescribeStaleSecurityGroupsCommand,
  DescribeStoreImageTasksCommand,
  DescribeSubnetsCommand,
  DescribeTagsCommand,
  DescribeTrafficMirrorFilterRulesCommand,
  DescribeTrafficMirrorFiltersCommand,
  DescribeTrafficMirrorSessionsCommand,
  DescribeTrafficMirrorTargetsCommand,
  DescribeTransitGatewayAttachmentsCommand,
  DescribeTransitGatewayConnectPeersCommand,
  DescribeTransitGatewayConnectsCommand,
  DescribeTransitGatewayMeteringPoliciesCommand,
  DescribeTransitGatewayMulticastDomainsCommand,
  DescribeTransitGatewayNetworkFunctionAttachmentsCommand,
  DescribeTransitGatewayPeeringAttachmentsCommand,
  DescribeTransitGatewayPolicyTablesCommand,
  DescribeTransitGatewayRouteTableAnnouncementsCommand,
  DescribeTransitGatewayRouteTablesCommand,
  DescribeTransitGatewaysCommand,
  DescribeTransitGatewayVpcAttachmentsCommand,
  DescribeTrunkInterfaceAssociationsCommand,
  DescribeVerifiedAccessEndpointsCommand,
  DescribeVerifiedAccessGroupsCommand,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommand,
  DescribeVerifiedAccessInstancesCommand,
  DescribeVerifiedAccessTrustProvidersCommand,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand,
  DescribeVirtualEdgeNetworkGatewayRoutesCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand,
  DescribeVirtualEdgeNetworkGatewayRouteTablesCommand,
  DescribeVirtualEdgeNetworkGatewaysCommand,
  DescribeVirtualEdgeNetworkRouteServerPeersCommand,
  DescribeVolumeAttributeCommand,
  DescribeVolumesCommand,
  DescribeVolumesModificationsCommand,
  DescribeVolumeStatusCommand,
  DescribeVpcAttributeCommand,
  DescribeVpcBlockPublicAccessExclusionsCommand,
  DescribeVpcBlockPublicAccessOptionsCommand,
  DescribeVpcClassicLinkCommand,
  DescribeVpcClassicLinkDnsSupportCommand,
  DescribeVpcEncryptionControlsCommand,
  DescribeVpcEndpointAssociationsCommand,
  DescribeVpcEndpointConnectionNotificationsCommand,
  DescribeVpcEndpointConnectionsCommand,
  DescribeVpcEndpointsCommand,
  DescribeVpcEndpointServiceConfigurationsCommand,
  DescribeVpcEndpointServicePermissionsCommand,
  DescribeVpcEndpointServicesCommand,
  DescribeVpcPeeringConnectionsCommand,
  DescribeVpcsCommand,
  DescribeVpnConcentratorsCommand,
  DescribeVpnConnectionsCommand,
  DescribeVpnGatewaysCommand,
  DetachClassicLinkVpcCommand,
  DetachImageWatermarkCommand,
  DetachInternetGatewayCommand,
  DetachNetworkInterfaceCommand,
  DetachVerifiedAccessTrustProviderCommand,
  DetachVolumeCommand,
  DetachVpnGatewayCommand,
  DisableAddressTransferCommand,
  DisableAllowedImagesSettingsCommand,
  DisableApplicationStatusCheckSuppressionCommand,
  DisableAwsNetworkPerformanceMetricSubscriptionCommand,
  DisableAwsOrganizationsFeatureCommand,
  DisableAwsOrganizationsManagementCommand,
  DisableCapacityManagerCommand,
  DisableEbsEncryptionByDefaultCommand,
  DisableFastLaunchCommand,
  DisableFastSnapshotRestoresCommand,
  DisableImageCommand,
  DisableImageBlockPublicAccessCommand,
  DisableImageDeprecationCommand,
  DisableImageDeregistrationProtectionCommand,
  DisableInstanceSqlHaStandbyDetectionsCommand,
  DisableIpamOrganizationAdminAccountCommand,
  DisableIpamPolicyCommand,
  DisableRouteServerPropagationCommand,
  DisableSerialConsoleAccessCommand,
  DisableSnapshotBlockPublicAccessCommand,
  DisableTransitGatewayRouteTablePropagationCommand,
  DisableVgwRoutePropagationCommand,
  DisableVpcClassicLinkCommand,
  DisableVpcClassicLinkDnsSupportCommand,
  DisassociateAddressCommand,
  DisassociateApplicationStatusCheckCommand,
  DisassociateCapacityReservationBillingOwnerCommand,
  DisassociateClientVpnTargetNetworkCommand,
  DisassociateEnclaveCertificateIamRoleCommand,
  DisassociateIamInstanceProfileCommand,
  DisassociateInstanceEventWindowCommand,
  DisassociateIpamByoasnCommand,
  DisassociateIpamResourceDiscoveryCommand,
  DisassociateKmsKeyIdCommand,
  DisassociateNatGatewayAddressCommand,
  DisassociateNetworkingFlexCostAllocationPolicyCommand,
  DisassociateRouteServerCommand,
  DisassociateRouteTableCommand,
  DisassociateSecurityGroupVpcCommand,
  DisassociateSubnetCidrBlockCommand,
  DisassociateTransitGatewayMulticastDomainCommand,
  DisassociateTransitGatewayPolicyTableCommand,
  DisassociateTransitGatewayRouteTableCommand,
  DisassociateTrunkInterfaceCommand,
  DisassociateVpcCidrBlockCommand,
  EnableAddressTransferCommand,
  EnableAllowedImagesSettingsCommand,
  EnableApplicationStatusCheckSuppressionCommand,
  EnableAwsNetworkPerformanceMetricSubscriptionCommand,
  EnableAwsOrganizationsFeatureCommand,
  EnableAwsOrganizationsManagementCommand,
  EnableCapacityManagerCommand,
  EnableEbsEncryptionByDefaultCommand,
  EnableFastLaunchCommand,
  EnableFastSnapshotRestoresCommand,
  EnableImageCommand,
  EnableImageBlockPublicAccessCommand,
  EnableImageDeprecationCommand,
  EnableImageDeregistrationProtectionCommand,
  EnableInstanceSqlHaStandbyDetectionsCommand,
  EnableIpamInternetRegistryAssociationCommand,
  EnableIpamOrganizationAdminAccountCommand,
  EnableIpamPolicyCommand,
  EnableReachabilityAnalyzerOrganizationSharingCommand,
  EnableRouteServerPropagationCommand,
  EnableSerialConsoleAccessCommand,
  EnableSnapshotBlockPublicAccessCommand,
  EnableTransitGatewayRouteTablePropagationCommand,
  EnableVgwRoutePropagationCommand,
  EnableVolumeIOCommand,
  EnableVpcClassicLinkCommand,
  EnableVpcClassicLinkDnsSupportCommand,
  ExportClientVpnClientCertificateRevocationListCommand,
  ExportClientVpnClientConfigurationCommand,
  ExportImageCommand,
  ExportTransitGatewayRoutesCommand,
  ExportVerifiedAccessInstanceClientConfigurationCommand,
  FailoverVolumesCommand,
  GetActiveVpnTunnelStatusCommand,
  GetAllowedImagesSettingsCommand,
  GetAssociatedEnclaveCertificateIamRolesCommand,
  GetAssociatedIpv6PoolCidrsCommand,
  GetAwsNetworkPerformanceDataCommand,
  GetAwsOrganizationsFeatureStateCommand,
  GetCapacityManagerAttributesCommand,
  GetCapacityManagerMetricDataCommand,
  GetCapacityManagerMetricDimensionsCommand,
  GetCapacityManagerMonitoredTagKeysCommand,
  GetCapacityManagerSupportabilityScoresCommand,
  GetCapacityReservationUsageCommand,
  GetClientVpnEndpointAuthorizationPolicyCommand,
  GetCoipPoolUsageCommand,
  GetConsoleOutputCommand,
  GetConsoleScreenshotCommand,
  GetDeclarativePoliciesReportSummaryCommand,
  GetDefaultCreditSpecificationCommand,
  GetEbsDefaultKmsKeyIdCommand,
  GetEbsEncryptionByDefaultCommand,
  GetEnabledIpamPolicyCommand,
  GetFlowLogsIntegrationTemplateCommand,
  GetGroupsForCapacityReservationCommand,
  GetHostReservationPurchasePreviewCommand,
  GetImageAncestryCommand,
  GetImageBlockPublicAccessStateCommand,
  GetImageFindingsCommand,
  GetInstanceMetadataDefaultsCommand,
  GetInstanceTpmEkPubCommand,
  GetInstanceTypesFromInstanceRequirementsCommand,
  GetInstanceUefiDataCommand,
  GetIpamAddressHistoryCommand,
  GetIpamDiscoveredAccountsCommand,
  GetIpamDiscoveredPublicAddressesCommand,
  GetIpamDiscoveredResourceCidrsCommand,
  GetIpamDiscoveredRoutesCommand,
  GetIpamInternetRegistryAssociationAsnsCommand,
  GetIpamInternetRegistryAssociationCidrsCommand,
  GetIpamPolicyAllocationRulesCommand,
  GetIpamPolicyOrganizationTargetsCommand,
  GetIpamPoolAllocationsCommand,
  GetIpamPoolCidrsCommand,
  GetIpamPrefixListResolverRulesCommand,
  GetIpamPrefixListResolverVersionEntriesCommand,
  GetIpamPrefixListResolverVersionsCommand,
  GetIpamResourceCidrsCommand,
  GetIpamRouteOriginAuthorizationsCommand,
  GetIpamRouteProtectionFindingsCommand,
  GetIpamRoutingPolicyRegistrationDeltasCommand,
  GetIpamRoutingPolicyRegistrationsCommand,
  GetLaunchTemplateDataCommand,
  GetManagedPrefixListAssociationsCommand,
  GetManagedPrefixListEntriesCommand,
  GetManagedResourceVisibilityCommand,
  GetNetworkingFlexCostAllocationPolicyVersionsCommand,
  GetNetworkInsightsAccessScopeAnalysisFindingsCommand,
  GetNetworkInsightsAccessScopeContentCommand,
  GetPasswordDataCommand,
  GetReservedInstancesExchangeQuoteCommand,
  GetRouteServerAssociationsCommand,
  GetRouteServerPropagationsCommand,
  GetRouteServerRoutingDatabaseCommand,
  GetSecurityGroupsForVpcCommand,
  GetSerialConsoleAccessStatusCommand,
  GetSnapshotBlockPublicAccessStateCommand,
  GetSpotPlacementScoresCommand,
  GetSubnetCidrReservationsCommand,
  GetTransitGatewayAttachmentNatConfigurationCommand,
  GetTransitGatewayAttachmentPropagationsCommand,
  GetTransitGatewayMeteringPolicyEntriesCommand,
  GetTransitGatewayMulticastDomainAssociationsCommand,
  GetTransitGatewayPolicyTableAssociationsCommand,
  GetTransitGatewayPolicyTableEntriesCommand,
  GetTransitGatewayPrefixListReferencesCommand,
  GetTransitGatewayRouteTableAssociationsCommand,
  GetTransitGatewayRouteTablePropagationsCommand,
  GetVerifiedAccessEndpointPolicyCommand,
  GetVerifiedAccessEndpointTargetsCommand,
  GetVerifiedAccessGroupPolicyCommand,
  GetVpcResourcesBlockingEncryptionEnforcementCommand,
  GetVpnConnectionDeviceSampleConfigurationCommand,
  GetVpnConnectionDeviceTypesCommand,
  GetVpnTunnelReplacementStatusCommand,
  ImportClientVpnClientCertificateRevocationListCommand,
  ImportImageCommand,
  ImportInstanceCommand,
  ImportKeyPairCommand,
  ImportSnapshotCommand,
  ImportVolumeCommand,
  ListImagesInRecycleBinCommand,
  ListSnapshotsInRecycleBinCommand,
  ListVolumesInRecycleBinCommand,
  LockSnapshotCommand,
  ModifyAccountVpcEncryptionControlCommand,
  ModifyAddressAttributeCommand,
  ModifyApplicationStatusCheckCommand,
  ModifyAvailabilityZoneGroupCommand,
  ModifyCapacityReservationCommand,
  ModifyCapacityReservationFleetCommand,
  ModifyClientVpnEndpointCommand,
  ModifyClientVpnEndpointAuthorizationPolicyCommand,
  ModifyDefaultCreditSpecificationCommand,
  ModifyEbsDefaultKmsKeyIdCommand,
  ModifyFleetCommand,
  ModifyFpgaImageAttributeCommand,
  ModifyHostsCommand,
  ModifyIdentityIdFormatCommand,
  ModifyIdFormatCommand,
  ModifyImageAttributeCommand,
  ModifyInstanceAttributeCommand,
  ModifyInstanceCapacityReservationAttributesCommand,
  ModifyInstanceConnectEndpointCommand,
  ModifyInstanceCpuOptionsCommand,
  ModifyInstanceCreditSpecificationCommand,
  ModifyInstanceEventStartTimeCommand,
  ModifyInstanceEventWindowCommand,
  ModifyInstanceMaintenanceOptionsCommand,
  ModifyInstanceMetadataDefaultsCommand,
  ModifyInstanceMetadataOptionsCommand,
  ModifyInstanceNetworkPerformanceOptionsCommand,
  ModifyInstancePlacementCommand,
  ModifyIpamCommand,
  ModifyIpamPolicyAllocationRulesCommand,
  ModifyIpamPoolCommand,
  ModifyIpamPoolAllocationCommand,
  ModifyIpamPrefixListResolverCommand,
  ModifyIpamPrefixListResolverTargetCommand,
  ModifyIpamResourceCidrCommand,
  ModifyIpamResourceDiscoveryCommand,
  ModifyIpamRoutingPolicyRegistrationCommand,
  ModifyIpamScopeCommand,
  ModifyLaunchTemplateCommand,
  ModifyLocalGatewayRouteCommand,
  ModifyManagedPrefixListCommand,
  ModifyManagedResourceVisibilityCommand,
  ModifyMetricCategoryCommand,
  ModifyNetworkingFlexCostAllocationPolicyCommand,
  ModifyNetworkInterfaceAttributeCommand,
  ModifyPrivateDnsNameOptionsCommand,
  ModifyPublicIpDnsNameOptionsCommand,
  ModifyReservedInstancesCommand,
  ModifyRouteServerCommand,
  ModifySecurityGroupAttributeCommand,
  ModifySecurityGroupRulesCommand,
  ModifySnapshotAttributeCommand,
  ModifySnapshotTierCommand,
  ModifySpotFleetRequestCommand,
  ModifySubnetAttributeCommand,
  ModifyTrafficMirrorFilterNetworkServicesCommand,
  ModifyTrafficMirrorFilterRuleCommand,
  ModifyTrafficMirrorSessionCommand,
  ModifyTransitGatewayCommand,
  ModifyTransitGatewayAttachmentNatConfigurationCommand,
  ModifyTransitGatewayMeteringPolicyCommand,
  ModifyTransitGatewayNetworkFunctionAttachmentCommand,
  ModifyTransitGatewayPeeringAttachmentCommand,
  ModifyTransitGatewayPolicyTableEntryCommand,
  ModifyTransitGatewayPrefixListReferenceCommand,
  ModifyTransitGatewayVpcAttachmentCommand,
  ModifyVerifiedAccessEndpointCommand,
  ModifyVerifiedAccessEndpointPolicyCommand,
  ModifyVerifiedAccessGroupCommand,
  ModifyVerifiedAccessGroupPolicyCommand,
  ModifyVerifiedAccessInstanceCommand,
  ModifyVerifiedAccessInstanceLoggingConfigurationCommand,
  ModifyVerifiedAccessTrustProviderCommand,
  ModifyVolumeCommand,
  ModifyVolumeAttributeCommand,
  ModifyVpcAttributeCommand,
  ModifyVpcBlockPublicAccessExclusionCommand,
  ModifyVpcBlockPublicAccessOptionsCommand,
  ModifyVpcEncryptionControlCommand,
  ModifyVpcEndpointCommand,
  ModifyVpcEndpointConnectionNotificationCommand,
  ModifyVpcEndpointPayerResponsibilityCommand,
  ModifyVpcEndpointServiceConfigurationCommand,
  ModifyVpcEndpointServicePayerResponsibilityCommand,
  ModifyVpcEndpointServicePermissionsCommand,
  ModifyVpcPeeringConnectionOptionsCommand,
  ModifyVpcTenancyCommand,
  ModifyVpnConnectionCommand,
  ModifyVpnConnectionOptionsCommand,
  ModifyVpnTunnelCertificateCommand,
  ModifyVpnTunnelOptionsCommand,
  MonitorInstancesCommand,
  MoveAddressToVpcCommand,
  MoveByoipCidrToIpamCommand,
  MoveCapacityReservationInstancesCommand,
  ProvisionByoipCidrCommand,
  ProvisionIpamByoasnCommand,
  ProvisionIpamPoolCidrCommand,
  ProvisionPublicIpv4PoolCidrCommand,
  PurchaseCapacityBlockCommand,
  PurchaseCapacityBlockExtensionCommand,
  PurchaseHostReservationCommand,
  PurchaseReservedInstancesOfferingCommand,
  PurchaseScheduledInstancesCommand,
  RebootInstancesCommand,
  RegisterImageCommand,
  RegisterInstanceEventNotificationAttributesCommand,
  RegisterTransitGatewayMulticastGroupMembersCommand,
  RegisterTransitGatewayMulticastGroupSourcesCommand,
  RejectCapacityReservationBillingOwnershipCommand,
  RejectTransitGatewayClientVpnAttachmentCommand,
  RejectTransitGatewayMulticastDomainAssociationsCommand,
  RejectTransitGatewayPeeringAttachmentCommand,
  RejectTransitGatewaySseConnectAttachmentCommand,
  RejectTransitGatewayVpcAttachmentCommand,
  RejectVpcEndpointConnectionsCommand,
  RejectVpcPeeringConnectionCommand,
  ReleaseAddressCommand,
  ReleaseHostsCommand,
  ReleaseIpamPoolAllocationCommand,
  ReplaceIamInstanceProfileAssociationCommand,
  ReplaceImageCriteriaInAllowedImagesSettingsCommand,
  ReplaceImageInstanceTypeSpecificationCommand,
  ReplaceNetworkAclAssociationCommand,
  ReplaceNetworkAclEntryCommand,
  ReplaceRouteCommand,
  ReplaceRouteTableAssociationCommand,
  ReplaceTransitGatewayRouteCommand,
  ReplaceVpnTunnelCommand,
  ReportInstanceStatusCommand,
  RequestSpotFleetCommand,
  RequestSpotInstancesCommand,
  ResetAddressAttributeCommand,
  ResetEbsDefaultKmsKeyIdCommand,
  ResetFpgaImageAttributeCommand,
  ResetImageAttributeCommand,
  ResetInstanceAttributeCommand,
  ResetNetworkInterfaceAttributeCommand,
  ResetSecurityGroupAttributeCommand,
  ResetSnapshotAttributeCommand,
  RestoreAddressToClassicCommand,
  RestoreImageFromRecycleBinCommand,
  RestoreManagedPrefixListVersionCommand,
  RestoreSnapshotFromRecycleBinCommand,
  RestoreSnapshotTierCommand,
  RestoreVolumeFromRecycleBinCommand,
  RevokeClientVpnIngressCommand,
  RevokeSecurityGroupEgressCommand,
  RevokeSecurityGroupIngressCommand,
  RunInstancesCommand,
  RunScheduledInstancesCommand,
  SearchLocalGatewayRoutesCommand,
  SearchTransitGatewayMulticastGroupsCommand,
  SearchTransitGatewayRoutesCommand,
  SendDiagnosticInterruptCommand,
  StartDeclarativePoliciesReportCommand,
  StartInstancesCommand,
  StartNetworkInsightsAccessScopeAnalysisCommand,
  StartNetworkInsightsAnalysisCommand,
  StartVpcEndpointServicePrivateDnsVerificationCommand,
  StopInstancesCommand,
  TerminateClientVpnConnectionsCommand,
  TerminateInstancesCommand,
  UnassignIpv6AddressesCommand,
  UnassignPrivateIpAddressesCommand,
  UnassignPrivateNatGatewayAddressCommand,
  UnlockSnapshotCommand,
  UnmonitorInstancesCommand,
  UpdateCapacityManagerMonitoredTagKeysCommand,
  UpdateCapacityManagerOrganizationsAccessCommand,
  UpdateInterruptibleCapacityReservationAllocationCommand,
  UpdateSecurityGroupRuleDescriptionsEgressCommand,
  UpdateSecurityGroupRuleDescriptionsIngressCommand,
  ValidateSecurityGroupQuotasForInterfaceCommand,
  WithdrawByoipCidrCommand,
};
const paginators = {
  paginateDescribeAddressesAttribute,
  paginateDescribeAddressTransfers,
  paginateDescribeAwsNetworkPerformanceMetricSubscriptions,
  paginateDescribeByoipCidrs,
  paginateDescribeCapacityBlockExtensionHistory,
  paginateDescribeCapacityBlockExtensionOfferings,
  paginateDescribeCapacityBlockOfferings,
  paginateDescribeCapacityBlocks,
  paginateDescribeCapacityBlockStatus,
  paginateDescribeCapacityManagerDataExports,
  paginateDescribeCapacityReservationBillingRequests,
  paginateDescribeCapacityReservationDateChangeQuotes,
  paginateDescribeCapacityReservationFleets,
  paginateDescribeCapacityReservations,
  paginateDescribeCarrierGateways,
  paginateDescribeClassicLinkInstances,
  paginateDescribeClientVpnAuthorizationRules,
  paginateDescribeClientVpnConnections,
  paginateDescribeClientVpnEndpoints,
  paginateDescribeClientVpnRoutes,
  paginateDescribeClientVpnTargetNetworks,
  paginateDescribeCoipPools,
  paginateDescribeDhcpOptions,
  paginateDescribeEgressOnlyInternetGateways,
  paginateDescribeExportImageTasks,
  paginateDescribeFastLaunchImages,
  paginateDescribeFastSnapshotRestores,
  paginateDescribeFleets,
  paginateDescribeFlowLogs,
  paginateDescribeFpgaImages,
  paginateDescribeHostReservationOfferings,
  paginateDescribeHostReservations,
  paginateDescribeHosts,
  paginateDescribeIamInstanceProfileAssociations,
  paginateDescribeImageReferences,
  paginateDescribeImages,
  paginateDescribeImageUsageReportEntries,
  paginateDescribeImageUsageReports,
  paginateDescribeImportImageTasks,
  paginateDescribeImportSnapshotTasks,
  paginateDescribeInstanceConnectEndpoints,
  paginateDescribeInstanceCreditSpecifications,
  paginateDescribeInstanceEventWindows,
  paginateDescribeInstanceImageMetadata,
  paginateDescribeInstances,
  paginateDescribeInstanceStatus,
  paginateDescribeInstanceTopology,
  paginateDescribeInstanceTypeOfferings,
  paginateDescribeInstanceTypes,
  paginateDescribeInternetGateways,
  paginateDescribeIpamPoolAllocations,
  paginateDescribeIpamPools,
  paginateDescribeIpamPrefixListResolvers,
  paginateDescribeIpamPrefixListResolverTargets,
  paginateDescribeIpamResourceDiscoveries,
  paginateDescribeIpamResourceDiscoveryAssociations,
  paginateDescribeIpams,
  paginateDescribeIpamScopes,
  paginateDescribeIpv6Pools,
  paginateDescribeLaunchTemplates,
  paginateDescribeLaunchTemplateVersions,
  paginateDescribeLocalGatewayRouteTables,
  paginateDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations,
  paginateDescribeLocalGatewayRouteTableVpcAssociations,
  paginateDescribeLocalGateways,
  paginateDescribeLocalGatewayVirtualInterfaceGroups,
  paginateDescribeLocalGatewayVirtualInterfaces,
  paginateDescribeMacHosts,
  paginateDescribeMacModificationTasks,
  paginateDescribeManagedPrefixLists,
  paginateDescribeMetricCategories,
  paginateDescribeMovingAddresses,
  paginateDescribeNatGateways,
  paginateDescribeNetworkAcls,
  paginateDescribeNetworkingFlexCostAllocationPolicies,
  paginateDescribeNetworkingFlexCostAllocationPolicyAssociations,
  paginateDescribeNetworkInsightsAccessScopeAnalyses,
  paginateDescribeNetworkInsightsAccessScopes,
  paginateDescribeNetworkInsightsAnalyses,
  paginateDescribeNetworkInsightsPaths,
  paginateDescribeNetworkInterfacePermissions,
  paginateDescribeNetworkInterfaces,
  paginateDescribePrefixLists,
  paginateDescribePrincipalIdFormat,
  paginateDescribePublicIpv4Pools,
  paginateDescribeReplaceRootVolumeTasks,
  paginateDescribeReservedInstancesModifications,
  paginateDescribeReservedInstancesOfferings,
  paginateDescribeRouteServerEndpoints,
  paginateDescribeRouteServerPeers,
  paginateDescribeRouteServers,
  paginateDescribeRouteTables,
  paginateDescribeScheduledInstanceAvailability,
  paginateDescribeScheduledInstances,
  paginateDescribeSecondaryInterfaces,
  paginateDescribeSecondaryNetworkAclAssociations,
  paginateDescribeSecondaryNetworkAclEntries,
  paginateDescribeSecondaryNetworkAcls,
  paginateDescribeSecondaryNetworks,
  paginateDescribeSecondarySubnets,
  paginateDescribeSecurityGroupRules,
  paginateDescribeSecurityGroups,
  paginateDescribeSecurityGroupVpcAssociations,
  paginateDescribeSnapshots,
  paginateDescribeSnapshotTierStatus,
  paginateDescribeSpotFleetRequests,
  paginateDescribeSpotInstanceRequests,
  paginateDescribeSpotPriceHistory,
  paginateDescribeStaleSecurityGroups,
  paginateDescribeStoreImageTasks,
  paginateDescribeSubnets,
  paginateDescribeTags,
  paginateDescribeTrafficMirrorFilters,
  paginateDescribeTrafficMirrorSessions,
  paginateDescribeTrafficMirrorTargets,
  paginateDescribeTransitGatewayAttachments,
  paginateDescribeTransitGatewayConnectPeers,
  paginateDescribeTransitGatewayConnects,
  paginateDescribeTransitGatewayMulticastDomains,
  paginateDescribeTransitGatewayPeeringAttachments,
  paginateDescribeTransitGatewayPolicyTables,
  paginateDescribeTransitGatewayRouteTableAnnouncements,
  paginateDescribeTransitGatewayRouteTables,
  paginateDescribeTransitGateways,
  paginateDescribeTransitGatewayVpcAttachments,
  paginateDescribeTrunkInterfaceAssociations,
  paginateDescribeVerifiedAccessEndpoints,
  paginateDescribeVerifiedAccessGroups,
  paginateDescribeVerifiedAccessInstanceLoggingConfigurations,
  paginateDescribeVerifiedAccessInstances,
  paginateDescribeVerifiedAccessTrustProviders,
  paginateDescribeVirtualEdgeNetworkGatewayAllowedAdvertisements,
  paginateDescribeVirtualEdgeNetworkGatewayRoutes,
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableAssociations,
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableFib,
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableRib,
  paginateDescribeVirtualEdgeNetworkGatewayRouteTables,
  paginateDescribeVirtualEdgeNetworkGateways,
  paginateDescribeVirtualEdgeNetworkRouteServerPeers,
  paginateDescribeVolumes,
  paginateDescribeVolumesModifications,
  paginateDescribeVolumeStatus,
  paginateDescribeVpcClassicLinkDnsSupport,
  paginateDescribeVpcEndpointConnectionNotifications,
  paginateDescribeVpcEndpointConnections,
  paginateDescribeVpcEndpoints,
  paginateDescribeVpcEndpointServiceConfigurations,
  paginateDescribeVpcEndpointServicePermissions,
  paginateDescribeVpcPeeringConnections,
  paginateDescribeVpcs,
  paginateDescribeVpnConcentrators,
  paginateGetAssociatedIpv6PoolCidrs,
  paginateGetAwsNetworkPerformanceData,
  paginateGetCapacityManagerMetricData,
  paginateGetCapacityManagerMetricDimensions,
  paginateGetCapacityManagerMonitoredTagKeys,
  paginateGetGroupsForCapacityReservation,
  paginateGetImageFindings,
  paginateGetInstanceTypesFromInstanceRequirements,
  paginateGetIpamAddressHistory,
  paginateGetIpamDiscoveredAccounts,
  paginateGetIpamDiscoveredResourceCidrs,
  paginateGetIpamPoolAllocations,
  paginateGetIpamPoolCidrs,
  paginateGetIpamPrefixListResolverRules,
  paginateGetIpamPrefixListResolverVersionEntries,
  paginateGetIpamPrefixListResolverVersions,
  paginateGetIpamResourceCidrs,
  paginateGetManagedPrefixListAssociations,
  paginateGetManagedPrefixListEntries,
  paginateGetNetworkInsightsAccessScopeAnalysisFindings,
  paginateGetSecurityGroupsForVpc,
  paginateGetSpotPlacementScores,
  paginateGetTransitGatewayAttachmentPropagations,
  paginateGetTransitGatewayMulticastDomainAssociations,
  paginateGetTransitGatewayPolicyTableAssociations,
  paginateGetTransitGatewayPolicyTableEntries,
  paginateGetTransitGatewayPrefixListReferences,
  paginateGetTransitGatewayRouteTableAssociations,
  paginateGetTransitGatewayRouteTablePropagations,
  paginateGetVpnConnectionDeviceTypes,
  paginateListImagesInRecycleBin,
  paginateListSnapshotsInRecycleBin,
  paginateSearchLocalGatewayRoutes,
  paginateSearchTransitGatewayMulticastGroups,
  paginateSearchTransitGatewayRoutes,
};
const waiters = {
  waitUntilBundleTaskComplete,
  waitUntilConversionTaskCancelled,
  waitUntilConversionTaskCompleted,
  waitUntilConversionTaskDeleted,
  waitUntilCustomerGatewayAvailable,
  waitUntilExportTaskCancelled,
  waitUntilExportTaskCompleted,
  waitUntilImageAvailable,
  waitUntilImageExists,
  waitUntilImageUsageReportAvailable,
  waitUntilSnapshotImported,
  waitUntilInstanceExists,
  waitUntilInstanceRunning,
  waitUntilInstanceStopped,
  waitUntilInstanceTerminated,
  waitUntilInstanceStatusOk,
  waitUntilSystemStatusOk,
  waitUntilInternetGatewayExists,
  waitUntilKeyPairExists,
  waitUntilNatGatewayAvailable,
  waitUntilNatGatewayDeleted,
  waitUntilNetworkInterfaceAvailable,
  waitUntilSecondaryNetworkAclAssociationCreateComplete,
  waitUntilSecondaryNetworkAclAssociationDeleteComplete,
  waitUntilSecondaryNetworkAclCreateComplete,
  waitUntilSecondaryNetworkAclDeleteComplete,
  waitUntilSecondaryNetworkCreateComplete,
  waitUntilSecondaryNetworkDeleteComplete,
  waitUntilSecondarySubnetCreateComplete,
  waitUntilSecondarySubnetDeleteComplete,
  waitUntilSecurityGroupExists,
  waitUntilSecurityGroupVpcAssociationAssociated,
  waitUntilSecurityGroupVpcAssociationDisassociated,
  waitUntilSnapshotCompleted,
  waitUntilSpotInstanceRequestFulfilled,
  waitUntilStoreImageTaskComplete,
  waitUntilSubnetAvailable,
  waitUntilVirtualEdgeNetworkGatewayRouteTableAssociationCreateComplete,
  waitUntilVirtualEdgeNetworkGatewayRouteTableAssociationDeleteComplete,
  waitUntilVirtualEdgeNetworkGatewayRouteTableCreateComplete,
  waitUntilVirtualEdgeNetworkGatewayRouteTableDeleteComplete,
  waitUntilVirtualEdgeNetworkGatewayCreateComplete,
  waitUntilVirtualEdgeNetworkGatewayDeleteComplete,
  waitUntilVirtualEdgeNetworkRouteServerPeerCreateComplete,
  waitUntilVirtualEdgeNetworkRouteServerPeerDeleteComplete,
  waitUntilVolumeAvailable,
  waitUntilVolumeDeleted,
  waitUntilVolumeInUse,
  waitUntilVpcPeeringConnectionDeleted,
  waitUntilVpcPeeringConnectionExists,
  waitUntilVpcAvailable,
  waitUntilVpcExists,
  waitUntilVpnConnectionAvailable,
  waitUntilVpnConnectionDeleted,
  waitUntilPasswordDataAvailable,
};

/**
 * @public
 */
export interface EC2RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface EC2 {
  /**
   * @see {@link AcceptAddressTransferCommand}
   */
  acceptAddressTransfer(
    args: AcceptAddressTransferCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptAddressTransferCommandOutput>;
  acceptAddressTransfer(
    args: AcceptAddressTransferCommandInput,
    cb: (err: any, data?: AcceptAddressTransferCommandOutput) => void
  ): void;
  acceptAddressTransfer(
    args: AcceptAddressTransferCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptAddressTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptCapacityReservationBillingOwnershipCommand}
   */
  acceptCapacityReservationBillingOwnership(
    args: AcceptCapacityReservationBillingOwnershipCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptCapacityReservationBillingOwnershipCommandOutput>;
  acceptCapacityReservationBillingOwnership(
    args: AcceptCapacityReservationBillingOwnershipCommandInput,
    cb: (err: any, data?: AcceptCapacityReservationBillingOwnershipCommandOutput) => void
  ): void;
  acceptCapacityReservationBillingOwnership(
    args: AcceptCapacityReservationBillingOwnershipCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptCapacityReservationBillingOwnershipCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptReservedInstancesExchangeQuoteCommand}
   */
  acceptReservedInstancesExchangeQuote(
    args: AcceptReservedInstancesExchangeQuoteCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptReservedInstancesExchangeQuoteCommandOutput>;
  acceptReservedInstancesExchangeQuote(
    args: AcceptReservedInstancesExchangeQuoteCommandInput,
    cb: (err: any, data?: AcceptReservedInstancesExchangeQuoteCommandOutput) => void
  ): void;
  acceptReservedInstancesExchangeQuote(
    args: AcceptReservedInstancesExchangeQuoteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptReservedInstancesExchangeQuoteCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptTransitGatewayClientVpnAttachmentCommand}
   */
  acceptTransitGatewayClientVpnAttachment(
    args: AcceptTransitGatewayClientVpnAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptTransitGatewayClientVpnAttachmentCommandOutput>;
  acceptTransitGatewayClientVpnAttachment(
    args: AcceptTransitGatewayClientVpnAttachmentCommandInput,
    cb: (err: any, data?: AcceptTransitGatewayClientVpnAttachmentCommandOutput) => void
  ): void;
  acceptTransitGatewayClientVpnAttachment(
    args: AcceptTransitGatewayClientVpnAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptTransitGatewayClientVpnAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptTransitGatewayMulticastDomainAssociationsCommand}
   */
  acceptTransitGatewayMulticastDomainAssociations(): Promise<AcceptTransitGatewayMulticastDomainAssociationsCommandOutput>;
  acceptTransitGatewayMulticastDomainAssociations(
    args: AcceptTransitGatewayMulticastDomainAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptTransitGatewayMulticastDomainAssociationsCommandOutput>;
  acceptTransitGatewayMulticastDomainAssociations(
    args: AcceptTransitGatewayMulticastDomainAssociationsCommandInput,
    cb: (err: any, data?: AcceptTransitGatewayMulticastDomainAssociationsCommandOutput) => void
  ): void;
  acceptTransitGatewayMulticastDomainAssociations(
    args: AcceptTransitGatewayMulticastDomainAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptTransitGatewayMulticastDomainAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptTransitGatewayPeeringAttachmentCommand}
   */
  acceptTransitGatewayPeeringAttachment(
    args: AcceptTransitGatewayPeeringAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptTransitGatewayPeeringAttachmentCommandOutput>;
  acceptTransitGatewayPeeringAttachment(
    args: AcceptTransitGatewayPeeringAttachmentCommandInput,
    cb: (err: any, data?: AcceptTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;
  acceptTransitGatewayPeeringAttachment(
    args: AcceptTransitGatewayPeeringAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptTransitGatewaySseConnectAttachmentCommand}
   */
  acceptTransitGatewaySseConnectAttachment(
    args: AcceptTransitGatewaySseConnectAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptTransitGatewaySseConnectAttachmentCommandOutput>;
  acceptTransitGatewaySseConnectAttachment(
    args: AcceptTransitGatewaySseConnectAttachmentCommandInput,
    cb: (err: any, data?: AcceptTransitGatewaySseConnectAttachmentCommandOutput) => void
  ): void;
  acceptTransitGatewaySseConnectAttachment(
    args: AcceptTransitGatewaySseConnectAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptTransitGatewaySseConnectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptTransitGatewayVpcAttachmentCommand}
   */
  acceptTransitGatewayVpcAttachment(
    args: AcceptTransitGatewayVpcAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptTransitGatewayVpcAttachmentCommandOutput>;
  acceptTransitGatewayVpcAttachment(
    args: AcceptTransitGatewayVpcAttachmentCommandInput,
    cb: (err: any, data?: AcceptTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;
  acceptTransitGatewayVpcAttachment(
    args: AcceptTransitGatewayVpcAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptVpcEndpointConnectionsCommand}
   */
  acceptVpcEndpointConnections(
    args: AcceptVpcEndpointConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptVpcEndpointConnectionsCommandOutput>;
  acceptVpcEndpointConnections(
    args: AcceptVpcEndpointConnectionsCommandInput,
    cb: (err: any, data?: AcceptVpcEndpointConnectionsCommandOutput) => void
  ): void;
  acceptVpcEndpointConnections(
    args: AcceptVpcEndpointConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptVpcEndpointConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link AcceptVpcPeeringConnectionCommand}
   */
  acceptVpcPeeringConnection(
    args: AcceptVpcPeeringConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<AcceptVpcPeeringConnectionCommandOutput>;
  acceptVpcPeeringConnection(
    args: AcceptVpcPeeringConnectionCommandInput,
    cb: (err: any, data?: AcceptVpcPeeringConnectionCommandOutput) => void
  ): void;
  acceptVpcPeeringConnection(
    args: AcceptVpcPeeringConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AcceptVpcPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link AdvertiseByoipCidrCommand}
   */
  advertiseByoipCidr(
    args: AdvertiseByoipCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<AdvertiseByoipCidrCommandOutput>;
  advertiseByoipCidr(
    args: AdvertiseByoipCidrCommandInput,
    cb: (err: any, data?: AdvertiseByoipCidrCommandOutput) => void
  ): void;
  advertiseByoipCidr(
    args: AdvertiseByoipCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AdvertiseByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link AllocateAddressCommand}
   */
  allocateAddress(): Promise<AllocateAddressCommandOutput>;
  allocateAddress(
    args: AllocateAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AllocateAddressCommandOutput>;
  allocateAddress(
    args: AllocateAddressCommandInput,
    cb: (err: any, data?: AllocateAddressCommandOutput) => void
  ): void;
  allocateAddress(
    args: AllocateAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AllocateAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link AllocateHostsCommand}
   */
  allocateHosts(): Promise<AllocateHostsCommandOutput>;
  allocateHosts(
    args: AllocateHostsCommandInput,
    options?: EC2RequestOptions
  ): Promise<AllocateHostsCommandOutput>;
  allocateHosts(
    args: AllocateHostsCommandInput,
    cb: (err: any, data?: AllocateHostsCommandOutput) => void
  ): void;
  allocateHosts(
    args: AllocateHostsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AllocateHostsCommandOutput) => void
  ): void;

  /**
   * @see {@link AllocateIpamPoolCidrCommand}
   */
  allocateIpamPoolCidr(
    args: AllocateIpamPoolCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<AllocateIpamPoolCidrCommandOutput>;
  allocateIpamPoolCidr(
    args: AllocateIpamPoolCidrCommandInput,
    cb: (err: any, data?: AllocateIpamPoolCidrCommandOutput) => void
  ): void;
  allocateIpamPoolCidr(
    args: AllocateIpamPoolCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AllocateIpamPoolCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link ApplySecurityGroupsToClientVpnTargetNetworkCommand}
   */
  applySecurityGroupsToClientVpnTargetNetwork(
    args: ApplySecurityGroupsToClientVpnTargetNetworkCommandInput,
    options?: EC2RequestOptions
  ): Promise<ApplySecurityGroupsToClientVpnTargetNetworkCommandOutput>;
  applySecurityGroupsToClientVpnTargetNetwork(
    args: ApplySecurityGroupsToClientVpnTargetNetworkCommandInput,
    cb: (err: any, data?: ApplySecurityGroupsToClientVpnTargetNetworkCommandOutput) => void
  ): void;
  applySecurityGroupsToClientVpnTargetNetwork(
    args: ApplySecurityGroupsToClientVpnTargetNetworkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ApplySecurityGroupsToClientVpnTargetNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link AssignIpv6AddressesCommand}
   */
  assignIpv6Addresses(
    args: AssignIpv6AddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssignIpv6AddressesCommandOutput>;
  assignIpv6Addresses(
    args: AssignIpv6AddressesCommandInput,
    cb: (err: any, data?: AssignIpv6AddressesCommandOutput) => void
  ): void;
  assignIpv6Addresses(
    args: AssignIpv6AddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssignIpv6AddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link AssignPrivateIpAddressesCommand}
   */
  assignPrivateIpAddresses(
    args: AssignPrivateIpAddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssignPrivateIpAddressesCommandOutput>;
  assignPrivateIpAddresses(
    args: AssignPrivateIpAddressesCommandInput,
    cb: (err: any, data?: AssignPrivateIpAddressesCommandOutput) => void
  ): void;
  assignPrivateIpAddresses(
    args: AssignPrivateIpAddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssignPrivateIpAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link AssignPrivateNatGatewayAddressCommand}
   */
  assignPrivateNatGatewayAddress(
    args: AssignPrivateNatGatewayAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssignPrivateNatGatewayAddressCommandOutput>;
  assignPrivateNatGatewayAddress(
    args: AssignPrivateNatGatewayAddressCommandInput,
    cb: (err: any, data?: AssignPrivateNatGatewayAddressCommandOutput) => void
  ): void;
  assignPrivateNatGatewayAddress(
    args: AssignPrivateNatGatewayAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssignPrivateNatGatewayAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateAddressCommand}
   */
  associateAddress(): Promise<AssociateAddressCommandOutput>;
  associateAddress(
    args: AssociateAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateAddressCommandOutput>;
  associateAddress(
    args: AssociateAddressCommandInput,
    cb: (err: any, data?: AssociateAddressCommandOutput) => void
  ): void;
  associateAddress(
    args: AssociateAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateApplicationStatusCheckCommand}
   */
  associateApplicationStatusCheck(
    args: AssociateApplicationStatusCheckCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateApplicationStatusCheckCommandOutput>;
  associateApplicationStatusCheck(
    args: AssociateApplicationStatusCheckCommandInput,
    cb: (err: any, data?: AssociateApplicationStatusCheckCommandOutput) => void
  ): void;
  associateApplicationStatusCheck(
    args: AssociateApplicationStatusCheckCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateApplicationStatusCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateCapacityReservationBillingOwnerCommand}
   */
  associateCapacityReservationBillingOwner(
    args: AssociateCapacityReservationBillingOwnerCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateCapacityReservationBillingOwnerCommandOutput>;
  associateCapacityReservationBillingOwner(
    args: AssociateCapacityReservationBillingOwnerCommandInput,
    cb: (err: any, data?: AssociateCapacityReservationBillingOwnerCommandOutput) => void
  ): void;
  associateCapacityReservationBillingOwner(
    args: AssociateCapacityReservationBillingOwnerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateCapacityReservationBillingOwnerCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateClientVpnTargetNetworkCommand}
   */
  associateClientVpnTargetNetwork(
    args: AssociateClientVpnTargetNetworkCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateClientVpnTargetNetworkCommandOutput>;
  associateClientVpnTargetNetwork(
    args: AssociateClientVpnTargetNetworkCommandInput,
    cb: (err: any, data?: AssociateClientVpnTargetNetworkCommandOutput) => void
  ): void;
  associateClientVpnTargetNetwork(
    args: AssociateClientVpnTargetNetworkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateClientVpnTargetNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateDhcpOptionsCommand}
   */
  associateDhcpOptions(
    args: AssociateDhcpOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateDhcpOptionsCommandOutput>;
  associateDhcpOptions(
    args: AssociateDhcpOptionsCommandInput,
    cb: (err: any, data?: AssociateDhcpOptionsCommandOutput) => void
  ): void;
  associateDhcpOptions(
    args: AssociateDhcpOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateDhcpOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateEnclaveCertificateIamRoleCommand}
   */
  associateEnclaveCertificateIamRole(
    args: AssociateEnclaveCertificateIamRoleCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateEnclaveCertificateIamRoleCommandOutput>;
  associateEnclaveCertificateIamRole(
    args: AssociateEnclaveCertificateIamRoleCommandInput,
    cb: (err: any, data?: AssociateEnclaveCertificateIamRoleCommandOutput) => void
  ): void;
  associateEnclaveCertificateIamRole(
    args: AssociateEnclaveCertificateIamRoleCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateEnclaveCertificateIamRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateIamInstanceProfileCommand}
   */
  associateIamInstanceProfile(
    args: AssociateIamInstanceProfileCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateIamInstanceProfileCommandOutput>;
  associateIamInstanceProfile(
    args: AssociateIamInstanceProfileCommandInput,
    cb: (err: any, data?: AssociateIamInstanceProfileCommandOutput) => void
  ): void;
  associateIamInstanceProfile(
    args: AssociateIamInstanceProfileCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateIamInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateInstanceEventWindowCommand}
   */
  associateInstanceEventWindow(
    args: AssociateInstanceEventWindowCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateInstanceEventWindowCommandOutput>;
  associateInstanceEventWindow(
    args: AssociateInstanceEventWindowCommandInput,
    cb: (err: any, data?: AssociateInstanceEventWindowCommandOutput) => void
  ): void;
  associateInstanceEventWindow(
    args: AssociateInstanceEventWindowCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateInstanceEventWindowCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateIpamByoasnCommand}
   */
  associateIpamByoasn(
    args: AssociateIpamByoasnCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateIpamByoasnCommandOutput>;
  associateIpamByoasn(
    args: AssociateIpamByoasnCommandInput,
    cb: (err: any, data?: AssociateIpamByoasnCommandOutput) => void
  ): void;
  associateIpamByoasn(
    args: AssociateIpamByoasnCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateIpamByoasnCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateIpamResourceDiscoveryCommand}
   */
  associateIpamResourceDiscovery(
    args: AssociateIpamResourceDiscoveryCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateIpamResourceDiscoveryCommandOutput>;
  associateIpamResourceDiscovery(
    args: AssociateIpamResourceDiscoveryCommandInput,
    cb: (err: any, data?: AssociateIpamResourceDiscoveryCommandOutput) => void
  ): void;
  associateIpamResourceDiscovery(
    args: AssociateIpamResourceDiscoveryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateIpamResourceDiscoveryCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateKmsKeyIdCommand}
   */
  associateKmsKeyId(
    args: AssociateKmsKeyIdCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateKmsKeyIdCommandOutput>;
  associateKmsKeyId(
    args: AssociateKmsKeyIdCommandInput,
    cb: (err: any, data?: AssociateKmsKeyIdCommandOutput) => void
  ): void;
  associateKmsKeyId(
    args: AssociateKmsKeyIdCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateKmsKeyIdCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateNatGatewayAddressCommand}
   */
  associateNatGatewayAddress(
    args: AssociateNatGatewayAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateNatGatewayAddressCommandOutput>;
  associateNatGatewayAddress(
    args: AssociateNatGatewayAddressCommandInput,
    cb: (err: any, data?: AssociateNatGatewayAddressCommandOutput) => void
  ): void;
  associateNatGatewayAddress(
    args: AssociateNatGatewayAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateNatGatewayAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateNetworkingFlexCostAllocationPolicyCommand}
   */
  associateNetworkingFlexCostAllocationPolicy(
    args: AssociateNetworkingFlexCostAllocationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateNetworkingFlexCostAllocationPolicyCommandOutput>;
  associateNetworkingFlexCostAllocationPolicy(
    args: AssociateNetworkingFlexCostAllocationPolicyCommandInput,
    cb: (err: any, data?: AssociateNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;
  associateNetworkingFlexCostAllocationPolicy(
    args: AssociateNetworkingFlexCostAllocationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateRouteServerCommand}
   */
  associateRouteServer(
    args: AssociateRouteServerCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateRouteServerCommandOutput>;
  associateRouteServer(
    args: AssociateRouteServerCommandInput,
    cb: (err: any, data?: AssociateRouteServerCommandOutput) => void
  ): void;
  associateRouteServer(
    args: AssociateRouteServerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateRouteServerCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateRouteTableCommand}
   */
  associateRouteTable(
    args: AssociateRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateRouteTableCommandOutput>;
  associateRouteTable(
    args: AssociateRouteTableCommandInput,
    cb: (err: any, data?: AssociateRouteTableCommandOutput) => void
  ): void;
  associateRouteTable(
    args: AssociateRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateSecurityGroupVpcCommand}
   */
  associateSecurityGroupVpc(
    args: AssociateSecurityGroupVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateSecurityGroupVpcCommandOutput>;
  associateSecurityGroupVpc(
    args: AssociateSecurityGroupVpcCommandInput,
    cb: (err: any, data?: AssociateSecurityGroupVpcCommandOutput) => void
  ): void;
  associateSecurityGroupVpc(
    args: AssociateSecurityGroupVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateSecurityGroupVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateSubnetCidrBlockCommand}
   */
  associateSubnetCidrBlock(
    args: AssociateSubnetCidrBlockCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateSubnetCidrBlockCommandOutput>;
  associateSubnetCidrBlock(
    args: AssociateSubnetCidrBlockCommandInput,
    cb: (err: any, data?: AssociateSubnetCidrBlockCommandOutput) => void
  ): void;
  associateSubnetCidrBlock(
    args: AssociateSubnetCidrBlockCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateSubnetCidrBlockCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTransitGatewayMulticastDomainCommand}
   */
  associateTransitGatewayMulticastDomain(
    args: AssociateTransitGatewayMulticastDomainCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateTransitGatewayMulticastDomainCommandOutput>;
  associateTransitGatewayMulticastDomain(
    args: AssociateTransitGatewayMulticastDomainCommandInput,
    cb: (err: any, data?: AssociateTransitGatewayMulticastDomainCommandOutput) => void
  ): void;
  associateTransitGatewayMulticastDomain(
    args: AssociateTransitGatewayMulticastDomainCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateTransitGatewayMulticastDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTransitGatewayPolicyTableCommand}
   */
  associateTransitGatewayPolicyTable(
    args: AssociateTransitGatewayPolicyTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateTransitGatewayPolicyTableCommandOutput>;
  associateTransitGatewayPolicyTable(
    args: AssociateTransitGatewayPolicyTableCommandInput,
    cb: (err: any, data?: AssociateTransitGatewayPolicyTableCommandOutput) => void
  ): void;
  associateTransitGatewayPolicyTable(
    args: AssociateTransitGatewayPolicyTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateTransitGatewayPolicyTableCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTransitGatewayRouteTableCommand}
   */
  associateTransitGatewayRouteTable(
    args: AssociateTransitGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateTransitGatewayRouteTableCommandOutput>;
  associateTransitGatewayRouteTable(
    args: AssociateTransitGatewayRouteTableCommandInput,
    cb: (err: any, data?: AssociateTransitGatewayRouteTableCommandOutput) => void
  ): void;
  associateTransitGatewayRouteTable(
    args: AssociateTransitGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateTransitGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTrunkInterfaceCommand}
   */
  associateTrunkInterface(
    args: AssociateTrunkInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateTrunkInterfaceCommandOutput>;
  associateTrunkInterface(
    args: AssociateTrunkInterfaceCommandInput,
    cb: (err: any, data?: AssociateTrunkInterfaceCommandOutput) => void
  ): void;
  associateTrunkInterface(
    args: AssociateTrunkInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateTrunkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateVpcCidrBlockCommand}
   */
  associateVpcCidrBlock(
    args: AssociateVpcCidrBlockCommandInput,
    options?: EC2RequestOptions
  ): Promise<AssociateVpcCidrBlockCommandOutput>;
  associateVpcCidrBlock(
    args: AssociateVpcCidrBlockCommandInput,
    cb: (err: any, data?: AssociateVpcCidrBlockCommandOutput) => void
  ): void;
  associateVpcCidrBlock(
    args: AssociateVpcCidrBlockCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AssociateVpcCidrBlockCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachClassicLinkVpcCommand}
   */
  attachClassicLinkVpc(
    args: AttachClassicLinkVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachClassicLinkVpcCommandOutput>;
  attachClassicLinkVpc(
    args: AttachClassicLinkVpcCommandInput,
    cb: (err: any, data?: AttachClassicLinkVpcCommandOutput) => void
  ): void;
  attachClassicLinkVpc(
    args: AttachClassicLinkVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachClassicLinkVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachImageWatermarkCommand}
   */
  attachImageWatermark(
    args: AttachImageWatermarkCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachImageWatermarkCommandOutput>;
  attachImageWatermark(
    args: AttachImageWatermarkCommandInput,
    cb: (err: any, data?: AttachImageWatermarkCommandOutput) => void
  ): void;
  attachImageWatermark(
    args: AttachImageWatermarkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachImageWatermarkCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachInternetGatewayCommand}
   */
  attachInternetGateway(
    args: AttachInternetGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachInternetGatewayCommandOutput>;
  attachInternetGateway(
    args: AttachInternetGatewayCommandInput,
    cb: (err: any, data?: AttachInternetGatewayCommandOutput) => void
  ): void;
  attachInternetGateway(
    args: AttachInternetGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachInternetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachNetworkInterfaceCommand}
   */
  attachNetworkInterface(
    args: AttachNetworkInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachNetworkInterfaceCommandOutput>;
  attachNetworkInterface(
    args: AttachNetworkInterfaceCommandInput,
    cb: (err: any, data?: AttachNetworkInterfaceCommandOutput) => void
  ): void;
  attachNetworkInterface(
    args: AttachNetworkInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachNetworkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachVerifiedAccessTrustProviderCommand}
   */
  attachVerifiedAccessTrustProvider(
    args: AttachVerifiedAccessTrustProviderCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachVerifiedAccessTrustProviderCommandOutput>;
  attachVerifiedAccessTrustProvider(
    args: AttachVerifiedAccessTrustProviderCommandInput,
    cb: (err: any, data?: AttachVerifiedAccessTrustProviderCommandOutput) => void
  ): void;
  attachVerifiedAccessTrustProvider(
    args: AttachVerifiedAccessTrustProviderCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachVerifiedAccessTrustProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachVolumeCommand}
   */
  attachVolume(
    args: AttachVolumeCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachVolumeCommandOutput>;
  attachVolume(
    args: AttachVolumeCommandInput,
    cb: (err: any, data?: AttachVolumeCommandOutput) => void
  ): void;
  attachVolume(
    args: AttachVolumeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link AttachVpnGatewayCommand}
   */
  attachVpnGateway(
    args: AttachVpnGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<AttachVpnGatewayCommandOutput>;
  attachVpnGateway(
    args: AttachVpnGatewayCommandInput,
    cb: (err: any, data?: AttachVpnGatewayCommandOutput) => void
  ): void;
  attachVpnGateway(
    args: AttachVpnGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AttachVpnGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link AuthorizeClientVpnIngressCommand}
   */
  authorizeClientVpnIngress(
    args: AuthorizeClientVpnIngressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AuthorizeClientVpnIngressCommandOutput>;
  authorizeClientVpnIngress(
    args: AuthorizeClientVpnIngressCommandInput,
    cb: (err: any, data?: AuthorizeClientVpnIngressCommandOutput) => void
  ): void;
  authorizeClientVpnIngress(
    args: AuthorizeClientVpnIngressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AuthorizeClientVpnIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link AuthorizeSecurityGroupEgressCommand}
   */
  authorizeSecurityGroupEgress(
    args: AuthorizeSecurityGroupEgressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AuthorizeSecurityGroupEgressCommandOutput>;
  authorizeSecurityGroupEgress(
    args: AuthorizeSecurityGroupEgressCommandInput,
    cb: (err: any, data?: AuthorizeSecurityGroupEgressCommandOutput) => void
  ): void;
  authorizeSecurityGroupEgress(
    args: AuthorizeSecurityGroupEgressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AuthorizeSecurityGroupEgressCommandOutput) => void
  ): void;

  /**
   * @see {@link AuthorizeSecurityGroupIngressCommand}
   */
  authorizeSecurityGroupIngress(): Promise<AuthorizeSecurityGroupIngressCommandOutput>;
  authorizeSecurityGroupIngress(
    args: AuthorizeSecurityGroupIngressCommandInput,
    options?: EC2RequestOptions
  ): Promise<AuthorizeSecurityGroupIngressCommandOutput>;
  authorizeSecurityGroupIngress(
    args: AuthorizeSecurityGroupIngressCommandInput,
    cb: (err: any, data?: AuthorizeSecurityGroupIngressCommandOutput) => void
  ): void;
  authorizeSecurityGroupIngress(
    args: AuthorizeSecurityGroupIngressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: AuthorizeSecurityGroupIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchModifyIpamRoutingPolicyRegistrationsCommand}
   */
  batchModifyIpamRoutingPolicyRegistrations(
    args: BatchModifyIpamRoutingPolicyRegistrationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<BatchModifyIpamRoutingPolicyRegistrationsCommandOutput>;
  batchModifyIpamRoutingPolicyRegistrations(
    args: BatchModifyIpamRoutingPolicyRegistrationsCommandInput,
    cb: (err: any, data?: BatchModifyIpamRoutingPolicyRegistrationsCommandOutput) => void
  ): void;
  batchModifyIpamRoutingPolicyRegistrations(
    args: BatchModifyIpamRoutingPolicyRegistrationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: BatchModifyIpamRoutingPolicyRegistrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link BundleInstanceCommand}
   */
  bundleInstance(
    args: BundleInstanceCommandInput,
    options?: EC2RequestOptions
  ): Promise<BundleInstanceCommandOutput>;
  bundleInstance(
    args: BundleInstanceCommandInput,
    cb: (err: any, data?: BundleInstanceCommandOutput) => void
  ): void;
  bundleInstance(
    args: BundleInstanceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: BundleInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelBundleTaskCommand}
   */
  cancelBundleTask(
    args: CancelBundleTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelBundleTaskCommandOutput>;
  cancelBundleTask(
    args: CancelBundleTaskCommandInput,
    cb: (err: any, data?: CancelBundleTaskCommandOutput) => void
  ): void;
  cancelBundleTask(
    args: CancelBundleTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelBundleTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelCapacityReservationCommand}
   */
  cancelCapacityReservation(
    args: CancelCapacityReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelCapacityReservationCommandOutput>;
  cancelCapacityReservation(
    args: CancelCapacityReservationCommandInput,
    cb: (err: any, data?: CancelCapacityReservationCommandOutput) => void
  ): void;
  cancelCapacityReservation(
    args: CancelCapacityReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelCapacityReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelCapacityReservationFleetsCommand}
   */
  cancelCapacityReservationFleets(
    args: CancelCapacityReservationFleetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelCapacityReservationFleetsCommandOutput>;
  cancelCapacityReservationFleets(
    args: CancelCapacityReservationFleetsCommandInput,
    cb: (err: any, data?: CancelCapacityReservationFleetsCommandOutput) => void
  ): void;
  cancelCapacityReservationFleets(
    args: CancelCapacityReservationFleetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelCapacityReservationFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelConversionTaskCommand}
   */
  cancelConversionTask(
    args: CancelConversionTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelConversionTaskCommandOutput>;
  cancelConversionTask(
    args: CancelConversionTaskCommandInput,
    cb: (err: any, data?: CancelConversionTaskCommandOutput) => void
  ): void;
  cancelConversionTask(
    args: CancelConversionTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelConversionTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelDeclarativePoliciesReportCommand}
   */
  cancelDeclarativePoliciesReport(
    args: CancelDeclarativePoliciesReportCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelDeclarativePoliciesReportCommandOutput>;
  cancelDeclarativePoliciesReport(
    args: CancelDeclarativePoliciesReportCommandInput,
    cb: (err: any, data?: CancelDeclarativePoliciesReportCommandOutput) => void
  ): void;
  cancelDeclarativePoliciesReport(
    args: CancelDeclarativePoliciesReportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelDeclarativePoliciesReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelExportTaskCommand}
   */
  cancelExportTask(
    args: CancelExportTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelExportTaskCommandOutput>;
  cancelExportTask(
    args: CancelExportTaskCommandInput,
    cb: (err: any, data?: CancelExportTaskCommandOutput) => void
  ): void;
  cancelExportTask(
    args: CancelExportTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelExportTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelImageLaunchPermissionCommand}
   */
  cancelImageLaunchPermission(
    args: CancelImageLaunchPermissionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelImageLaunchPermissionCommandOutput>;
  cancelImageLaunchPermission(
    args: CancelImageLaunchPermissionCommandInput,
    cb: (err: any, data?: CancelImageLaunchPermissionCommandOutput) => void
  ): void;
  cancelImageLaunchPermission(
    args: CancelImageLaunchPermissionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelImageLaunchPermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelImportTaskCommand}
   */
  cancelImportTask(): Promise<CancelImportTaskCommandOutput>;
  cancelImportTask(
    args: CancelImportTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelImportTaskCommandOutput>;
  cancelImportTask(
    args: CancelImportTaskCommandInput,
    cb: (err: any, data?: CancelImportTaskCommandOutput) => void
  ): void;
  cancelImportTask(
    args: CancelImportTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelImportTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelReservedInstancesListingCommand}
   */
  cancelReservedInstancesListing(
    args: CancelReservedInstancesListingCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelReservedInstancesListingCommandOutput>;
  cancelReservedInstancesListing(
    args: CancelReservedInstancesListingCommandInput,
    cb: (err: any, data?: CancelReservedInstancesListingCommandOutput) => void
  ): void;
  cancelReservedInstancesListing(
    args: CancelReservedInstancesListingCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelReservedInstancesListingCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelSpotFleetRequestsCommand}
   */
  cancelSpotFleetRequests(
    args: CancelSpotFleetRequestsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelSpotFleetRequestsCommandOutput>;
  cancelSpotFleetRequests(
    args: CancelSpotFleetRequestsCommandInput,
    cb: (err: any, data?: CancelSpotFleetRequestsCommandOutput) => void
  ): void;
  cancelSpotFleetRequests(
    args: CancelSpotFleetRequestsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelSpotFleetRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelSpotInstanceRequestsCommand}
   */
  cancelSpotInstanceRequests(
    args: CancelSpotInstanceRequestsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CancelSpotInstanceRequestsCommandOutput>;
  cancelSpotInstanceRequests(
    args: CancelSpotInstanceRequestsCommandInput,
    cb: (err: any, data?: CancelSpotInstanceRequestsCommandOutput) => void
  ): void;
  cancelSpotInstanceRequests(
    args: CancelSpotInstanceRequestsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CancelSpotInstanceRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link ConfirmProductInstanceCommand}
   */
  confirmProductInstance(
    args: ConfirmProductInstanceCommandInput,
    options?: EC2RequestOptions
  ): Promise<ConfirmProductInstanceCommandOutput>;
  confirmProductInstance(
    args: ConfirmProductInstanceCommandInput,
    cb: (err: any, data?: ConfirmProductInstanceCommandOutput) => void
  ): void;
  confirmProductInstance(
    args: ConfirmProductInstanceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ConfirmProductInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link CopyFpgaImageCommand}
   */
  copyFpgaImage(
    args: CopyFpgaImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<CopyFpgaImageCommandOutput>;
  copyFpgaImage(
    args: CopyFpgaImageCommandInput,
    cb: (err: any, data?: CopyFpgaImageCommandOutput) => void
  ): void;
  copyFpgaImage(
    args: CopyFpgaImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CopyFpgaImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CopyImageCommand}
   */
  copyImage(
    args: CopyImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<CopyImageCommandOutput>;
  copyImage(
    args: CopyImageCommandInput,
    cb: (err: any, data?: CopyImageCommandOutput) => void
  ): void;
  copyImage(
    args: CopyImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CopyImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CopySnapshotCommand}
   */
  copySnapshot(
    args: CopySnapshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<CopySnapshotCommandOutput>;
  copySnapshot(
    args: CopySnapshotCommandInput,
    cb: (err: any, data?: CopySnapshotCommandOutput) => void
  ): void;
  copySnapshot(
    args: CopySnapshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CopySnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CopyVolumesCommand}
   */
  copyVolumes(
    args: CopyVolumesCommandInput,
    options?: EC2RequestOptions
  ): Promise<CopyVolumesCommandOutput>;
  copyVolumes(
    args: CopyVolumesCommandInput,
    cb: (err: any, data?: CopyVolumesCommandOutput) => void
  ): void;
  copyVolumes(
    args: CopyVolumesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CopyVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateApplicationStatusCheckCommand}
   */
  createApplicationStatusCheck(
    args: CreateApplicationStatusCheckCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateApplicationStatusCheckCommandOutput>;
  createApplicationStatusCheck(
    args: CreateApplicationStatusCheckCommandInput,
    cb: (err: any, data?: CreateApplicationStatusCheckCommandOutput) => void
  ): void;
  createApplicationStatusCheck(
    args: CreateApplicationStatusCheckCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateApplicationStatusCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityManagerDataExportCommand}
   */
  createCapacityManagerDataExport(
    args: CreateCapacityManagerDataExportCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCapacityManagerDataExportCommandOutput>;
  createCapacityManagerDataExport(
    args: CreateCapacityManagerDataExportCommandInput,
    cb: (err: any, data?: CreateCapacityManagerDataExportCommandOutput) => void
  ): void;
  createCapacityManagerDataExport(
    args: CreateCapacityManagerDataExportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCapacityManagerDataExportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityReservationCommand}
   */
  createCapacityReservation(
    args: CreateCapacityReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCapacityReservationCommandOutput>;
  createCapacityReservation(
    args: CreateCapacityReservationCommandInput,
    cb: (err: any, data?: CreateCapacityReservationCommandOutput) => void
  ): void;
  createCapacityReservation(
    args: CreateCapacityReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCapacityReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityReservationBySplittingCommand}
   */
  createCapacityReservationBySplitting(
    args: CreateCapacityReservationBySplittingCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCapacityReservationBySplittingCommandOutput>;
  createCapacityReservationBySplitting(
    args: CreateCapacityReservationBySplittingCommandInput,
    cb: (err: any, data?: CreateCapacityReservationBySplittingCommandOutput) => void
  ): void;
  createCapacityReservationBySplitting(
    args: CreateCapacityReservationBySplittingCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCapacityReservationBySplittingCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityReservationCancellationQuoteCommand}
   */
  createCapacityReservationCancellationQuote(
    args: CreateCapacityReservationCancellationQuoteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCapacityReservationCancellationQuoteCommandOutput>;
  createCapacityReservationCancellationQuote(
    args: CreateCapacityReservationCancellationQuoteCommandInput,
    cb: (err: any, data?: CreateCapacityReservationCancellationQuoteCommandOutput) => void
  ): void;
  createCapacityReservationCancellationQuote(
    args: CreateCapacityReservationCancellationQuoteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCapacityReservationCancellationQuoteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityReservationDateChangeQuoteCommand}
   */
  createCapacityReservationDateChangeQuote(
    args: CreateCapacityReservationDateChangeQuoteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCapacityReservationDateChangeQuoteCommandOutput>;
  createCapacityReservationDateChangeQuote(
    args: CreateCapacityReservationDateChangeQuoteCommandInput,
    cb: (err: any, data?: CreateCapacityReservationDateChangeQuoteCommandOutput) => void
  ): void;
  createCapacityReservationDateChangeQuote(
    args: CreateCapacityReservationDateChangeQuoteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCapacityReservationDateChangeQuoteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCapacityReservationFleetCommand}
   */
  createCapacityReservationFleet(
    args: CreateCapacityReservationFleetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCapacityReservationFleetCommandOutput>;
  createCapacityReservationFleet(
    args: CreateCapacityReservationFleetCommandInput,
    cb: (err: any, data?: CreateCapacityReservationFleetCommandOutput) => void
  ): void;
  createCapacityReservationFleet(
    args: CreateCapacityReservationFleetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCapacityReservationFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCarrierGatewayCommand}
   */
  createCarrierGateway(
    args: CreateCarrierGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCarrierGatewayCommandOutput>;
  createCarrierGateway(
    args: CreateCarrierGatewayCommandInput,
    cb: (err: any, data?: CreateCarrierGatewayCommandOutput) => void
  ): void;
  createCarrierGateway(
    args: CreateCarrierGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCarrierGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClientVpnEndpointCommand}
   */
  createClientVpnEndpoint(
    args: CreateClientVpnEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateClientVpnEndpointCommandOutput>;
  createClientVpnEndpoint(
    args: CreateClientVpnEndpointCommandInput,
    cb: (err: any, data?: CreateClientVpnEndpointCommandOutput) => void
  ): void;
  createClientVpnEndpoint(
    args: CreateClientVpnEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateClientVpnEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateClientVpnRouteCommand}
   */
  createClientVpnRoute(
    args: CreateClientVpnRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateClientVpnRouteCommandOutput>;
  createClientVpnRoute(
    args: CreateClientVpnRouteCommandInput,
    cb: (err: any, data?: CreateClientVpnRouteCommandOutput) => void
  ): void;
  createClientVpnRoute(
    args: CreateClientVpnRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateClientVpnRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCoipCidrCommand}
   */
  createCoipCidr(
    args: CreateCoipCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCoipCidrCommandOutput>;
  createCoipCidr(
    args: CreateCoipCidrCommandInput,
    cb: (err: any, data?: CreateCoipCidrCommandOutput) => void
  ): void;
  createCoipCidr(
    args: CreateCoipCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCoipPoolCommand}
   */
  createCoipPool(
    args: CreateCoipPoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCoipPoolCommandOutput>;
  createCoipPool(
    args: CreateCoipPoolCommandInput,
    cb: (err: any, data?: CreateCoipPoolCommandOutput) => void
  ): void;
  createCoipPool(
    args: CreateCoipPoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCoipPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomerGatewayCommand}
   */
  createCustomerGateway(
    args: CreateCustomerGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateCustomerGatewayCommandOutput>;
  createCustomerGateway(
    args: CreateCustomerGatewayCommandInput,
    cb: (err: any, data?: CreateCustomerGatewayCommandOutput) => void
  ): void;
  createCustomerGateway(
    args: CreateCustomerGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateCustomerGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDefaultSubnetCommand}
   */
  createDefaultSubnet(): Promise<CreateDefaultSubnetCommandOutput>;
  createDefaultSubnet(
    args: CreateDefaultSubnetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateDefaultSubnetCommandOutput>;
  createDefaultSubnet(
    args: CreateDefaultSubnetCommandInput,
    cb: (err: any, data?: CreateDefaultSubnetCommandOutput) => void
  ): void;
  createDefaultSubnet(
    args: CreateDefaultSubnetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateDefaultSubnetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDefaultVpcCommand}
   */
  createDefaultVpc(): Promise<CreateDefaultVpcCommandOutput>;
  createDefaultVpc(
    args: CreateDefaultVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateDefaultVpcCommandOutput>;
  createDefaultVpc(
    args: CreateDefaultVpcCommandInput,
    cb: (err: any, data?: CreateDefaultVpcCommandOutput) => void
  ): void;
  createDefaultVpc(
    args: CreateDefaultVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateDefaultVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDelegateMacVolumeOwnershipTaskCommand}
   */
  createDelegateMacVolumeOwnershipTask(
    args: CreateDelegateMacVolumeOwnershipTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateDelegateMacVolumeOwnershipTaskCommandOutput>;
  createDelegateMacVolumeOwnershipTask(
    args: CreateDelegateMacVolumeOwnershipTaskCommandInput,
    cb: (err: any, data?: CreateDelegateMacVolumeOwnershipTaskCommandOutput) => void
  ): void;
  createDelegateMacVolumeOwnershipTask(
    args: CreateDelegateMacVolumeOwnershipTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateDelegateMacVolumeOwnershipTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDhcpOptionsCommand}
   */
  createDhcpOptions(
    args: CreateDhcpOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateDhcpOptionsCommandOutput>;
  createDhcpOptions(
    args: CreateDhcpOptionsCommandInput,
    cb: (err: any, data?: CreateDhcpOptionsCommandOutput) => void
  ): void;
  createDhcpOptions(
    args: CreateDhcpOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateDhcpOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEgressOnlyInternetGatewayCommand}
   */
  createEgressOnlyInternetGateway(
    args: CreateEgressOnlyInternetGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateEgressOnlyInternetGatewayCommandOutput>;
  createEgressOnlyInternetGateway(
    args: CreateEgressOnlyInternetGatewayCommandInput,
    cb: (err: any, data?: CreateEgressOnlyInternetGatewayCommandOutput) => void
  ): void;
  createEgressOnlyInternetGateway(
    args: CreateEgressOnlyInternetGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateEgressOnlyInternetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFleetCommand}
   */
  createFleet(
    args: CreateFleetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateFleetCommandOutput>;
  createFleet(
    args: CreateFleetCommandInput,
    cb: (err: any, data?: CreateFleetCommandOutput) => void
  ): void;
  createFleet(
    args: CreateFleetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFlowLogsCommand}
   */
  createFlowLogs(
    args: CreateFlowLogsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateFlowLogsCommandOutput>;
  createFlowLogs(
    args: CreateFlowLogsCommandInput,
    cb: (err: any, data?: CreateFlowLogsCommandOutput) => void
  ): void;
  createFlowLogs(
    args: CreateFlowLogsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateFlowLogsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFpgaImageCommand}
   */
  createFpgaImage(
    args: CreateFpgaImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateFpgaImageCommandOutput>;
  createFpgaImage(
    args: CreateFpgaImageCommandInput,
    cb: (err: any, data?: CreateFpgaImageCommandOutput) => void
  ): void;
  createFpgaImage(
    args: CreateFpgaImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateFpgaImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImageCommand}
   */
  createImage(
    args: CreateImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateImageCommandOutput>;
  createImage(
    args: CreateImageCommandInput,
    cb: (err: any, data?: CreateImageCommandOutput) => void
  ): void;
  createImage(
    args: CreateImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateImageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImageUsageReportCommand}
   */
  createImageUsageReport(
    args: CreateImageUsageReportCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateImageUsageReportCommandOutput>;
  createImageUsageReport(
    args: CreateImageUsageReportCommandInput,
    cb: (err: any, data?: CreateImageUsageReportCommandOutput) => void
  ): void;
  createImageUsageReport(
    args: CreateImageUsageReportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateImageUsageReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInstanceConnectEndpointCommand}
   */
  createInstanceConnectEndpoint(
    args: CreateInstanceConnectEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateInstanceConnectEndpointCommandOutput>;
  createInstanceConnectEndpoint(
    args: CreateInstanceConnectEndpointCommandInput,
    cb: (err: any, data?: CreateInstanceConnectEndpointCommandOutput) => void
  ): void;
  createInstanceConnectEndpoint(
    args: CreateInstanceConnectEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateInstanceConnectEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInstanceEventWindowCommand}
   */
  createInstanceEventWindow(): Promise<CreateInstanceEventWindowCommandOutput>;
  createInstanceEventWindow(
    args: CreateInstanceEventWindowCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateInstanceEventWindowCommandOutput>;
  createInstanceEventWindow(
    args: CreateInstanceEventWindowCommandInput,
    cb: (err: any, data?: CreateInstanceEventWindowCommandOutput) => void
  ): void;
  createInstanceEventWindow(
    args: CreateInstanceEventWindowCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateInstanceEventWindowCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInstanceExportTaskCommand}
   */
  createInstanceExportTask(
    args: CreateInstanceExportTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateInstanceExportTaskCommandOutput>;
  createInstanceExportTask(
    args: CreateInstanceExportTaskCommandInput,
    cb: (err: any, data?: CreateInstanceExportTaskCommandOutput) => void
  ): void;
  createInstanceExportTask(
    args: CreateInstanceExportTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateInstanceExportTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInternetGatewayCommand}
   */
  createInternetGateway(): Promise<CreateInternetGatewayCommandOutput>;
  createInternetGateway(
    args: CreateInternetGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateInternetGatewayCommandOutput>;
  createInternetGateway(
    args: CreateInternetGatewayCommandInput,
    cb: (err: any, data?: CreateInternetGatewayCommandOutput) => void
  ): void;
  createInternetGateway(
    args: CreateInternetGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateInternetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInterruptibleCapacityReservationAllocationCommand}
   */
  createInterruptibleCapacityReservationAllocation(
    args: CreateInterruptibleCapacityReservationAllocationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateInterruptibleCapacityReservationAllocationCommandOutput>;
  createInterruptibleCapacityReservationAllocation(
    args: CreateInterruptibleCapacityReservationAllocationCommandInput,
    cb: (err: any, data?: CreateInterruptibleCapacityReservationAllocationCommandOutput) => void
  ): void;
  createInterruptibleCapacityReservationAllocation(
    args: CreateInterruptibleCapacityReservationAllocationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateInterruptibleCapacityReservationAllocationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamCommand}
   */
  createIpam(): Promise<CreateIpamCommandOutput>;
  createIpam(
    args: CreateIpamCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamCommandOutput>;
  createIpam(
    args: CreateIpamCommandInput,
    cb: (err: any, data?: CreateIpamCommandOutput) => void
  ): void;
  createIpam(
    args: CreateIpamCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamExternalResourceVerificationTokenCommand}
   */
  createIpamExternalResourceVerificationToken(
    args: CreateIpamExternalResourceVerificationTokenCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamExternalResourceVerificationTokenCommandOutput>;
  createIpamExternalResourceVerificationToken(
    args: CreateIpamExternalResourceVerificationTokenCommandInput,
    cb: (err: any, data?: CreateIpamExternalResourceVerificationTokenCommandOutput) => void
  ): void;
  createIpamExternalResourceVerificationToken(
    args: CreateIpamExternalResourceVerificationTokenCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamExternalResourceVerificationTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamInternetRegistryAssociationCommand}
   */
  createIpamInternetRegistryAssociation(
    args: CreateIpamInternetRegistryAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamInternetRegistryAssociationCommandOutput>;
  createIpamInternetRegistryAssociation(
    args: CreateIpamInternetRegistryAssociationCommandInput,
    cb: (err: any, data?: CreateIpamInternetRegistryAssociationCommandOutput) => void
  ): void;
  createIpamInternetRegistryAssociation(
    args: CreateIpamInternetRegistryAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamInternetRegistryAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamPolicyCommand}
   */
  createIpamPolicy(
    args: CreateIpamPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamPolicyCommandOutput>;
  createIpamPolicy(
    args: CreateIpamPolicyCommandInput,
    cb: (err: any, data?: CreateIpamPolicyCommandOutput) => void
  ): void;
  createIpamPolicy(
    args: CreateIpamPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamPoolCommand}
   */
  createIpamPool(
    args: CreateIpamPoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamPoolCommandOutput>;
  createIpamPool(
    args: CreateIpamPoolCommandInput,
    cb: (err: any, data?: CreateIpamPoolCommandOutput) => void
  ): void;
  createIpamPool(
    args: CreateIpamPoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamPrefixListResolverCommand}
   */
  createIpamPrefixListResolver(
    args: CreateIpamPrefixListResolverCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamPrefixListResolverCommandOutput>;
  createIpamPrefixListResolver(
    args: CreateIpamPrefixListResolverCommandInput,
    cb: (err: any, data?: CreateIpamPrefixListResolverCommandOutput) => void
  ): void;
  createIpamPrefixListResolver(
    args: CreateIpamPrefixListResolverCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamPrefixListResolverCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamPrefixListResolverTargetCommand}
   */
  createIpamPrefixListResolverTarget(
    args: CreateIpamPrefixListResolverTargetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamPrefixListResolverTargetCommandOutput>;
  createIpamPrefixListResolverTarget(
    args: CreateIpamPrefixListResolverTargetCommandInput,
    cb: (err: any, data?: CreateIpamPrefixListResolverTargetCommandOutput) => void
  ): void;
  createIpamPrefixListResolverTarget(
    args: CreateIpamPrefixListResolverTargetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamPrefixListResolverTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamResourceDiscoveryCommand}
   */
  createIpamResourceDiscovery(): Promise<CreateIpamResourceDiscoveryCommandOutput>;
  createIpamResourceDiscovery(
    args: CreateIpamResourceDiscoveryCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamResourceDiscoveryCommandOutput>;
  createIpamResourceDiscovery(
    args: CreateIpamResourceDiscoveryCommandInput,
    cb: (err: any, data?: CreateIpamResourceDiscoveryCommandOutput) => void
  ): void;
  createIpamResourceDiscovery(
    args: CreateIpamResourceDiscoveryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamResourceDiscoveryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamRoutingPolicyRegistrationCommand}
   */
  createIpamRoutingPolicyRegistration(
    args: CreateIpamRoutingPolicyRegistrationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamRoutingPolicyRegistrationCommandOutput>;
  createIpamRoutingPolicyRegistration(
    args: CreateIpamRoutingPolicyRegistrationCommandInput,
    cb: (err: any, data?: CreateIpamRoutingPolicyRegistrationCommandOutput) => void
  ): void;
  createIpamRoutingPolicyRegistration(
    args: CreateIpamRoutingPolicyRegistrationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamRoutingPolicyRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateIpamScopeCommand}
   */
  createIpamScope(
    args: CreateIpamScopeCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateIpamScopeCommandOutput>;
  createIpamScope(
    args: CreateIpamScopeCommandInput,
    cb: (err: any, data?: CreateIpamScopeCommandOutput) => void
  ): void;
  createIpamScope(
    args: CreateIpamScopeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateIpamScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateKeyPairCommand}
   */
  createKeyPair(
    args: CreateKeyPairCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateKeyPairCommandOutput>;
  createKeyPair(
    args: CreateKeyPairCommandInput,
    cb: (err: any, data?: CreateKeyPairCommandOutput) => void
  ): void;
  createKeyPair(
    args: CreateKeyPairCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateKeyPairCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLaunchTemplateCommand}
   */
  createLaunchTemplate(
    args: CreateLaunchTemplateCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLaunchTemplateCommandOutput>;
  createLaunchTemplate(
    args: CreateLaunchTemplateCommandInput,
    cb: (err: any, data?: CreateLaunchTemplateCommandOutput) => void
  ): void;
  createLaunchTemplate(
    args: CreateLaunchTemplateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLaunchTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLaunchTemplateVersionCommand}
   */
  createLaunchTemplateVersion(
    args: CreateLaunchTemplateVersionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLaunchTemplateVersionCommandOutput>;
  createLaunchTemplateVersion(
    args: CreateLaunchTemplateVersionCommandInput,
    cb: (err: any, data?: CreateLaunchTemplateVersionCommandOutput) => void
  ): void;
  createLaunchTemplateVersion(
    args: CreateLaunchTemplateVersionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLaunchTemplateVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocalGatewayRouteCommand}
   */
  createLocalGatewayRoute(
    args: CreateLocalGatewayRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLocalGatewayRouteCommandOutput>;
  createLocalGatewayRoute(
    args: CreateLocalGatewayRouteCommandInput,
    cb: (err: any, data?: CreateLocalGatewayRouteCommandOutput) => void
  ): void;
  createLocalGatewayRoute(
    args: CreateLocalGatewayRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLocalGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocalGatewayRouteTableCommand}
   */
  createLocalGatewayRouteTable(
    args: CreateLocalGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLocalGatewayRouteTableCommandOutput>;
  createLocalGatewayRouteTable(
    args: CreateLocalGatewayRouteTableCommandInput,
    cb: (err: any, data?: CreateLocalGatewayRouteTableCommandOutput) => void
  ): void;
  createLocalGatewayRouteTable(
    args: CreateLocalGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLocalGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand}
   */
  createLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    args: CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput>;
  createLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    args: CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
    cb: (err: any, data?: CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput) => void
  ): void;
  createLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    args: CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocalGatewayRouteTableVpcAssociationCommand}
   */
  createLocalGatewayRouteTableVpcAssociation(
    args: CreateLocalGatewayRouteTableVpcAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLocalGatewayRouteTableVpcAssociationCommandOutput>;
  createLocalGatewayRouteTableVpcAssociation(
    args: CreateLocalGatewayRouteTableVpcAssociationCommandInput,
    cb: (err: any, data?: CreateLocalGatewayRouteTableVpcAssociationCommandOutput) => void
  ): void;
  createLocalGatewayRouteTableVpcAssociation(
    args: CreateLocalGatewayRouteTableVpcAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLocalGatewayRouteTableVpcAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocalGatewayVirtualInterfaceCommand}
   */
  createLocalGatewayVirtualInterface(
    args: CreateLocalGatewayVirtualInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLocalGatewayVirtualInterfaceCommandOutput>;
  createLocalGatewayVirtualInterface(
    args: CreateLocalGatewayVirtualInterfaceCommandInput,
    cb: (err: any, data?: CreateLocalGatewayVirtualInterfaceCommandOutput) => void
  ): void;
  createLocalGatewayVirtualInterface(
    args: CreateLocalGatewayVirtualInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLocalGatewayVirtualInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLocalGatewayVirtualInterfaceGroupCommand}
   */
  createLocalGatewayVirtualInterfaceGroup(
    args: CreateLocalGatewayVirtualInterfaceGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateLocalGatewayVirtualInterfaceGroupCommandOutput>;
  createLocalGatewayVirtualInterfaceGroup(
    args: CreateLocalGatewayVirtualInterfaceGroupCommandInput,
    cb: (err: any, data?: CreateLocalGatewayVirtualInterfaceGroupCommandOutput) => void
  ): void;
  createLocalGatewayVirtualInterfaceGroup(
    args: CreateLocalGatewayVirtualInterfaceGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateLocalGatewayVirtualInterfaceGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMacSystemIntegrityProtectionModificationTaskCommand}
   */
  createMacSystemIntegrityProtectionModificationTask(
    args: CreateMacSystemIntegrityProtectionModificationTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateMacSystemIntegrityProtectionModificationTaskCommandOutput>;
  createMacSystemIntegrityProtectionModificationTask(
    args: CreateMacSystemIntegrityProtectionModificationTaskCommandInput,
    cb: (err: any, data?: CreateMacSystemIntegrityProtectionModificationTaskCommandOutput) => void
  ): void;
  createMacSystemIntegrityProtectionModificationTask(
    args: CreateMacSystemIntegrityProtectionModificationTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateMacSystemIntegrityProtectionModificationTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateManagedPrefixListCommand}
   */
  createManagedPrefixList(
    args: CreateManagedPrefixListCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateManagedPrefixListCommandOutput>;
  createManagedPrefixList(
    args: CreateManagedPrefixListCommandInput,
    cb: (err: any, data?: CreateManagedPrefixListCommandOutput) => void
  ): void;
  createManagedPrefixList(
    args: CreateManagedPrefixListCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateManagedPrefixListCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMetricCategoryCommand}
   */
  createMetricCategory(
    args: CreateMetricCategoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateMetricCategoryCommandOutput>;
  createMetricCategory(
    args: CreateMetricCategoryCommandInput,
    cb: (err: any, data?: CreateMetricCategoryCommandOutput) => void
  ): void;
  createMetricCategory(
    args: CreateMetricCategoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateMetricCategoryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNatGatewayCommand}
   */
  createNatGateway(): Promise<CreateNatGatewayCommandOutput>;
  createNatGateway(
    args: CreateNatGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNatGatewayCommandOutput>;
  createNatGateway(
    args: CreateNatGatewayCommandInput,
    cb: (err: any, data?: CreateNatGatewayCommandOutput) => void
  ): void;
  createNatGateway(
    args: CreateNatGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNatGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkAclCommand}
   */
  createNetworkAcl(
    args: CreateNetworkAclCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkAclCommandOutput>;
  createNetworkAcl(
    args: CreateNetworkAclCommandInput,
    cb: (err: any, data?: CreateNetworkAclCommandOutput) => void
  ): void;
  createNetworkAcl(
    args: CreateNetworkAclCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkAclCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkAclEntryCommand}
   */
  createNetworkAclEntry(
    args: CreateNetworkAclEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkAclEntryCommandOutput>;
  createNetworkAclEntry(
    args: CreateNetworkAclEntryCommandInput,
    cb: (err: any, data?: CreateNetworkAclEntryCommandOutput) => void
  ): void;
  createNetworkAclEntry(
    args: CreateNetworkAclEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkAclEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkingFlexCostAllocationPolicyCommand}
   */
  createNetworkingFlexCostAllocationPolicy(
    args: CreateNetworkingFlexCostAllocationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkingFlexCostAllocationPolicyCommandOutput>;
  createNetworkingFlexCostAllocationPolicy(
    args: CreateNetworkingFlexCostAllocationPolicyCommandInput,
    cb: (err: any, data?: CreateNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;
  createNetworkingFlexCostAllocationPolicy(
    args: CreateNetworkingFlexCostAllocationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkInsightsAccessScopeCommand}
   */
  createNetworkInsightsAccessScope(
    args: CreateNetworkInsightsAccessScopeCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkInsightsAccessScopeCommandOutput>;
  createNetworkInsightsAccessScope(
    args: CreateNetworkInsightsAccessScopeCommandInput,
    cb: (err: any, data?: CreateNetworkInsightsAccessScopeCommandOutput) => void
  ): void;
  createNetworkInsightsAccessScope(
    args: CreateNetworkInsightsAccessScopeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkInsightsAccessScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkInsightsPathCommand}
   */
  createNetworkInsightsPath(
    args: CreateNetworkInsightsPathCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkInsightsPathCommandOutput>;
  createNetworkInsightsPath(
    args: CreateNetworkInsightsPathCommandInput,
    cb: (err: any, data?: CreateNetworkInsightsPathCommandOutput) => void
  ): void;
  createNetworkInsightsPath(
    args: CreateNetworkInsightsPathCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkInsightsPathCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkInterfaceCommand}
   */
  createNetworkInterface(
    args: CreateNetworkInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkInterfaceCommandOutput>;
  createNetworkInterface(
    args: CreateNetworkInterfaceCommandInput,
    cb: (err: any, data?: CreateNetworkInterfaceCommandOutput) => void
  ): void;
  createNetworkInterface(
    args: CreateNetworkInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkInterfacePermissionCommand}
   */
  createNetworkInterfacePermission(
    args: CreateNetworkInterfacePermissionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateNetworkInterfacePermissionCommandOutput>;
  createNetworkInterfacePermission(
    args: CreateNetworkInterfacePermissionCommandInput,
    cb: (err: any, data?: CreateNetworkInterfacePermissionCommandOutput) => void
  ): void;
  createNetworkInterfacePermission(
    args: CreateNetworkInterfacePermissionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateNetworkInterfacePermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePlacementGroupCommand}
   */
  createPlacementGroup(): Promise<CreatePlacementGroupCommandOutput>;
  createPlacementGroup(
    args: CreatePlacementGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreatePlacementGroupCommandOutput>;
  createPlacementGroup(
    args: CreatePlacementGroupCommandInput,
    cb: (err: any, data?: CreatePlacementGroupCommandOutput) => void
  ): void;
  createPlacementGroup(
    args: CreatePlacementGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreatePlacementGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePublicIpv4PoolCommand}
   */
  createPublicIpv4Pool(): Promise<CreatePublicIpv4PoolCommandOutput>;
  createPublicIpv4Pool(
    args: CreatePublicIpv4PoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreatePublicIpv4PoolCommandOutput>;
  createPublicIpv4Pool(
    args: CreatePublicIpv4PoolCommandInput,
    cb: (err: any, data?: CreatePublicIpv4PoolCommandOutput) => void
  ): void;
  createPublicIpv4Pool(
    args: CreatePublicIpv4PoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreatePublicIpv4PoolCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateReplaceRootVolumeTaskCommand}
   */
  createReplaceRootVolumeTask(
    args: CreateReplaceRootVolumeTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateReplaceRootVolumeTaskCommandOutput>;
  createReplaceRootVolumeTask(
    args: CreateReplaceRootVolumeTaskCommandInput,
    cb: (err: any, data?: CreateReplaceRootVolumeTaskCommandOutput) => void
  ): void;
  createReplaceRootVolumeTask(
    args: CreateReplaceRootVolumeTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateReplaceRootVolumeTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateReservedInstancesListingCommand}
   */
  createReservedInstancesListing(
    args: CreateReservedInstancesListingCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateReservedInstancesListingCommandOutput>;
  createReservedInstancesListing(
    args: CreateReservedInstancesListingCommandInput,
    cb: (err: any, data?: CreateReservedInstancesListingCommandOutput) => void
  ): void;
  createReservedInstancesListing(
    args: CreateReservedInstancesListingCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateReservedInstancesListingCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRestoreImageTaskCommand}
   */
  createRestoreImageTask(
    args: CreateRestoreImageTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateRestoreImageTaskCommandOutput>;
  createRestoreImageTask(
    args: CreateRestoreImageTaskCommandInput,
    cb: (err: any, data?: CreateRestoreImageTaskCommandOutput) => void
  ): void;
  createRestoreImageTask(
    args: CreateRestoreImageTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateRestoreImageTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRouteCommand}
   */
  createRoute(
    args: CreateRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateRouteCommandOutput>;
  createRoute(
    args: CreateRouteCommandInput,
    cb: (err: any, data?: CreateRouteCommandOutput) => void
  ): void;
  createRoute(
    args: CreateRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRouteServerCommand}
   */
  createRouteServer(
    args: CreateRouteServerCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateRouteServerCommandOutput>;
  createRouteServer(
    args: CreateRouteServerCommandInput,
    cb: (err: any, data?: CreateRouteServerCommandOutput) => void
  ): void;
  createRouteServer(
    args: CreateRouteServerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateRouteServerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRouteServerEndpointCommand}
   */
  createRouteServerEndpoint(
    args: CreateRouteServerEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateRouteServerEndpointCommandOutput>;
  createRouteServerEndpoint(
    args: CreateRouteServerEndpointCommandInput,
    cb: (err: any, data?: CreateRouteServerEndpointCommandOutput) => void
  ): void;
  createRouteServerEndpoint(
    args: CreateRouteServerEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateRouteServerEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRouteServerPeerCommand}
   */
  createRouteServerPeer(
    args: CreateRouteServerPeerCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateRouteServerPeerCommandOutput>;
  createRouteServerPeer(
    args: CreateRouteServerPeerCommandInput,
    cb: (err: any, data?: CreateRouteServerPeerCommandOutput) => void
  ): void;
  createRouteServerPeer(
    args: CreateRouteServerPeerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateRouteServerPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRouteTableCommand}
   */
  createRouteTable(
    args: CreateRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateRouteTableCommandOutput>;
  createRouteTable(
    args: CreateRouteTableCommandInput,
    cb: (err: any, data?: CreateRouteTableCommandOutput) => void
  ): void;
  createRouteTable(
    args: CreateRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecondaryNetworkCommand}
   */
  createSecondaryNetwork(
    args: CreateSecondaryNetworkCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSecondaryNetworkCommandOutput>;
  createSecondaryNetwork(
    args: CreateSecondaryNetworkCommandInput,
    cb: (err: any, data?: CreateSecondaryNetworkCommandOutput) => void
  ): void;
  createSecondaryNetwork(
    args: CreateSecondaryNetworkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSecondaryNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecondaryNetworkAclCommand}
   */
  createSecondaryNetworkAcl(
    args: CreateSecondaryNetworkAclCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSecondaryNetworkAclCommandOutput>;
  createSecondaryNetworkAcl(
    args: CreateSecondaryNetworkAclCommandInput,
    cb: (err: any, data?: CreateSecondaryNetworkAclCommandOutput) => void
  ): void;
  createSecondaryNetworkAcl(
    args: CreateSecondaryNetworkAclCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSecondaryNetworkAclCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecondaryNetworkAclAssociationCommand}
   */
  createSecondaryNetworkAclAssociation(
    args: CreateSecondaryNetworkAclAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSecondaryNetworkAclAssociationCommandOutput>;
  createSecondaryNetworkAclAssociation(
    args: CreateSecondaryNetworkAclAssociationCommandInput,
    cb: (err: any, data?: CreateSecondaryNetworkAclAssociationCommandOutput) => void
  ): void;
  createSecondaryNetworkAclAssociation(
    args: CreateSecondaryNetworkAclAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSecondaryNetworkAclAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecondaryNetworkAclEntriesCommand}
   */
  createSecondaryNetworkAclEntries(
    args: CreateSecondaryNetworkAclEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSecondaryNetworkAclEntriesCommandOutput>;
  createSecondaryNetworkAclEntries(
    args: CreateSecondaryNetworkAclEntriesCommandInput,
    cb: (err: any, data?: CreateSecondaryNetworkAclEntriesCommandOutput) => void
  ): void;
  createSecondaryNetworkAclEntries(
    args: CreateSecondaryNetworkAclEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSecondaryNetworkAclEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecondarySubnetCommand}
   */
  createSecondarySubnet(
    args: CreateSecondarySubnetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSecondarySubnetCommandOutput>;
  createSecondarySubnet(
    args: CreateSecondarySubnetCommandInput,
    cb: (err: any, data?: CreateSecondarySubnetCommandOutput) => void
  ): void;
  createSecondarySubnet(
    args: CreateSecondarySubnetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSecondarySubnetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSecurityGroupCommand}
   */
  createSecurityGroup(
    args: CreateSecurityGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSecurityGroupCommandOutput>;
  createSecurityGroup(
    args: CreateSecurityGroupCommandInput,
    cb: (err: any, data?: CreateSecurityGroupCommandOutput) => void
  ): void;
  createSecurityGroup(
    args: CreateSecurityGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSecurityGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSnapshotCommandOutput>;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSnapshotsCommand}
   */
  createSnapshots(
    args: CreateSnapshotsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSnapshotsCommandOutput>;
  createSnapshots(
    args: CreateSnapshotsCommandInput,
    cb: (err: any, data?: CreateSnapshotsCommandOutput) => void
  ): void;
  createSnapshots(
    args: CreateSnapshotsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSpotDatafeedSubscriptionCommand}
   */
  createSpotDatafeedSubscription(
    args: CreateSpotDatafeedSubscriptionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSpotDatafeedSubscriptionCommandOutput>;
  createSpotDatafeedSubscription(
    args: CreateSpotDatafeedSubscriptionCommandInput,
    cb: (err: any, data?: CreateSpotDatafeedSubscriptionCommandOutput) => void
  ): void;
  createSpotDatafeedSubscription(
    args: CreateSpotDatafeedSubscriptionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSpotDatafeedSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateStoreImageTaskCommand}
   */
  createStoreImageTask(
    args: CreateStoreImageTaskCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateStoreImageTaskCommandOutput>;
  createStoreImageTask(
    args: CreateStoreImageTaskCommandInput,
    cb: (err: any, data?: CreateStoreImageTaskCommandOutput) => void
  ): void;
  createStoreImageTask(
    args: CreateStoreImageTaskCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateStoreImageTaskCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubnetCommand}
   */
  createSubnet(
    args: CreateSubnetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSubnetCommandOutput>;
  createSubnet(
    args: CreateSubnetCommandInput,
    cb: (err: any, data?: CreateSubnetCommandOutput) => void
  ): void;
  createSubnet(
    args: CreateSubnetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSubnetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSubnetCidrReservationCommand}
   */
  createSubnetCidrReservation(
    args: CreateSubnetCidrReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateSubnetCidrReservationCommandOutput>;
  createSubnetCidrReservation(
    args: CreateSubnetCidrReservationCommandInput,
    cb: (err: any, data?: CreateSubnetCidrReservationCommandOutput) => void
  ): void;
  createSubnetCidrReservation(
    args: CreateSubnetCidrReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateSubnetCidrReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTagsCommand}
   */
  createTags(
    args: CreateTagsCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTagsCommandOutput>;
  createTags(
    args: CreateTagsCommandInput,
    cb: (err: any, data?: CreateTagsCommandOutput) => void
  ): void;
  createTags(
    args: CreateTagsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrafficMirrorFilterCommand}
   */
  createTrafficMirrorFilter(): Promise<CreateTrafficMirrorFilterCommandOutput>;
  createTrafficMirrorFilter(
    args: CreateTrafficMirrorFilterCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTrafficMirrorFilterCommandOutput>;
  createTrafficMirrorFilter(
    args: CreateTrafficMirrorFilterCommandInput,
    cb: (err: any, data?: CreateTrafficMirrorFilterCommandOutput) => void
  ): void;
  createTrafficMirrorFilter(
    args: CreateTrafficMirrorFilterCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTrafficMirrorFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrafficMirrorFilterRuleCommand}
   */
  createTrafficMirrorFilterRule(
    args: CreateTrafficMirrorFilterRuleCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTrafficMirrorFilterRuleCommandOutput>;
  createTrafficMirrorFilterRule(
    args: CreateTrafficMirrorFilterRuleCommandInput,
    cb: (err: any, data?: CreateTrafficMirrorFilterRuleCommandOutput) => void
  ): void;
  createTrafficMirrorFilterRule(
    args: CreateTrafficMirrorFilterRuleCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTrafficMirrorFilterRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrafficMirrorSessionCommand}
   */
  createTrafficMirrorSession(
    args: CreateTrafficMirrorSessionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTrafficMirrorSessionCommandOutput>;
  createTrafficMirrorSession(
    args: CreateTrafficMirrorSessionCommandInput,
    cb: (err: any, data?: CreateTrafficMirrorSessionCommandOutput) => void
  ): void;
  createTrafficMirrorSession(
    args: CreateTrafficMirrorSessionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTrafficMirrorSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTrafficMirrorTargetCommand}
   */
  createTrafficMirrorTarget(): Promise<CreateTrafficMirrorTargetCommandOutput>;
  createTrafficMirrorTarget(
    args: CreateTrafficMirrorTargetCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTrafficMirrorTargetCommandOutput>;
  createTrafficMirrorTarget(
    args: CreateTrafficMirrorTargetCommandInput,
    cb: (err: any, data?: CreateTrafficMirrorTargetCommandOutput) => void
  ): void;
  createTrafficMirrorTarget(
    args: CreateTrafficMirrorTargetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTrafficMirrorTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayCommand}
   */
  createTransitGateway(): Promise<CreateTransitGatewayCommandOutput>;
  createTransitGateway(
    args: CreateTransitGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayCommandOutput>;
  createTransitGateway(
    args: CreateTransitGatewayCommandInput,
    cb: (err: any, data?: CreateTransitGatewayCommandOutput) => void
  ): void;
  createTransitGateway(
    args: CreateTransitGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayConnectCommand}
   */
  createTransitGatewayConnect(
    args: CreateTransitGatewayConnectCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayConnectCommandOutput>;
  createTransitGatewayConnect(
    args: CreateTransitGatewayConnectCommandInput,
    cb: (err: any, data?: CreateTransitGatewayConnectCommandOutput) => void
  ): void;
  createTransitGatewayConnect(
    args: CreateTransitGatewayConnectCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayConnectPeerCommand}
   */
  createTransitGatewayConnectPeer(
    args: CreateTransitGatewayConnectPeerCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayConnectPeerCommandOutput>;
  createTransitGatewayConnectPeer(
    args: CreateTransitGatewayConnectPeerCommandInput,
    cb: (err: any, data?: CreateTransitGatewayConnectPeerCommandOutput) => void
  ): void;
  createTransitGatewayConnectPeer(
    args: CreateTransitGatewayConnectPeerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayMeteringPolicyCommand}
   */
  createTransitGatewayMeteringPolicy(
    args: CreateTransitGatewayMeteringPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayMeteringPolicyCommandOutput>;
  createTransitGatewayMeteringPolicy(
    args: CreateTransitGatewayMeteringPolicyCommandInput,
    cb: (err: any, data?: CreateTransitGatewayMeteringPolicyCommandOutput) => void
  ): void;
  createTransitGatewayMeteringPolicy(
    args: CreateTransitGatewayMeteringPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayMeteringPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayMeteringPolicyEntryCommand}
   */
  createTransitGatewayMeteringPolicyEntry(
    args: CreateTransitGatewayMeteringPolicyEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayMeteringPolicyEntryCommandOutput>;
  createTransitGatewayMeteringPolicyEntry(
    args: CreateTransitGatewayMeteringPolicyEntryCommandInput,
    cb: (err: any, data?: CreateTransitGatewayMeteringPolicyEntryCommandOutput) => void
  ): void;
  createTransitGatewayMeteringPolicyEntry(
    args: CreateTransitGatewayMeteringPolicyEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayMeteringPolicyEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayMulticastDomainCommand}
   */
  createTransitGatewayMulticastDomain(
    args: CreateTransitGatewayMulticastDomainCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayMulticastDomainCommandOutput>;
  createTransitGatewayMulticastDomain(
    args: CreateTransitGatewayMulticastDomainCommandInput,
    cb: (err: any, data?: CreateTransitGatewayMulticastDomainCommandOutput) => void
  ): void;
  createTransitGatewayMulticastDomain(
    args: CreateTransitGatewayMulticastDomainCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayMulticastDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayNetworkFunctionAttachmentCommand}
   */
  createTransitGatewayNetworkFunctionAttachment(
    args: CreateTransitGatewayNetworkFunctionAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayNetworkFunctionAttachmentCommandOutput>;
  createTransitGatewayNetworkFunctionAttachment(
    args: CreateTransitGatewayNetworkFunctionAttachmentCommandInput,
    cb: (err: any, data?: CreateTransitGatewayNetworkFunctionAttachmentCommandOutput) => void
  ): void;
  createTransitGatewayNetworkFunctionAttachment(
    args: CreateTransitGatewayNetworkFunctionAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayNetworkFunctionAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayPeeringAttachmentCommand}
   */
  createTransitGatewayPeeringAttachment(
    args: CreateTransitGatewayPeeringAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayPeeringAttachmentCommandOutput>;
  createTransitGatewayPeeringAttachment(
    args: CreateTransitGatewayPeeringAttachmentCommandInput,
    cb: (err: any, data?: CreateTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;
  createTransitGatewayPeeringAttachment(
    args: CreateTransitGatewayPeeringAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayPolicyTableCommand}
   */
  createTransitGatewayPolicyTable(
    args: CreateTransitGatewayPolicyTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayPolicyTableCommandOutput>;
  createTransitGatewayPolicyTable(
    args: CreateTransitGatewayPolicyTableCommandInput,
    cb: (err: any, data?: CreateTransitGatewayPolicyTableCommandOutput) => void
  ): void;
  createTransitGatewayPolicyTable(
    args: CreateTransitGatewayPolicyTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayPolicyTableCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayPolicyTableEntryCommand}
   */
  createTransitGatewayPolicyTableEntry(
    args: CreateTransitGatewayPolicyTableEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayPolicyTableEntryCommandOutput>;
  createTransitGatewayPolicyTableEntry(
    args: CreateTransitGatewayPolicyTableEntryCommandInput,
    cb: (err: any, data?: CreateTransitGatewayPolicyTableEntryCommandOutput) => void
  ): void;
  createTransitGatewayPolicyTableEntry(
    args: CreateTransitGatewayPolicyTableEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayPolicyTableEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayPrefixListReferenceCommand}
   */
  createTransitGatewayPrefixListReference(
    args: CreateTransitGatewayPrefixListReferenceCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayPrefixListReferenceCommandOutput>;
  createTransitGatewayPrefixListReference(
    args: CreateTransitGatewayPrefixListReferenceCommandInput,
    cb: (err: any, data?: CreateTransitGatewayPrefixListReferenceCommandOutput) => void
  ): void;
  createTransitGatewayPrefixListReference(
    args: CreateTransitGatewayPrefixListReferenceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayPrefixListReferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayRouteCommand}
   */
  createTransitGatewayRoute(
    args: CreateTransitGatewayRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayRouteCommandOutput>;
  createTransitGatewayRoute(
    args: CreateTransitGatewayRouteCommandInput,
    cb: (err: any, data?: CreateTransitGatewayRouteCommandOutput) => void
  ): void;
  createTransitGatewayRoute(
    args: CreateTransitGatewayRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayRouteTableCommand}
   */
  createTransitGatewayRouteTable(
    args: CreateTransitGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayRouteTableCommandOutput>;
  createTransitGatewayRouteTable(
    args: CreateTransitGatewayRouteTableCommandInput,
    cb: (err: any, data?: CreateTransitGatewayRouteTableCommandOutput) => void
  ): void;
  createTransitGatewayRouteTable(
    args: CreateTransitGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayRouteTableAnnouncementCommand}
   */
  createTransitGatewayRouteTableAnnouncement(
    args: CreateTransitGatewayRouteTableAnnouncementCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayRouteTableAnnouncementCommandOutput>;
  createTransitGatewayRouteTableAnnouncement(
    args: CreateTransitGatewayRouteTableAnnouncementCommandInput,
    cb: (err: any, data?: CreateTransitGatewayRouteTableAnnouncementCommandOutput) => void
  ): void;
  createTransitGatewayRouteTableAnnouncement(
    args: CreateTransitGatewayRouteTableAnnouncementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayRouteTableAnnouncementCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayVpcAttachmentCommand}
   */
  createTransitGatewayVpcAttachment(
    args: CreateTransitGatewayVpcAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateTransitGatewayVpcAttachmentCommandOutput>;
  createTransitGatewayVpcAttachment(
    args: CreateTransitGatewayVpcAttachmentCommandInput,
    cb: (err: any, data?: CreateTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;
  createTransitGatewayVpcAttachment(
    args: CreateTransitGatewayVpcAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVerifiedAccessEndpointCommand}
   */
  createVerifiedAccessEndpoint(
    args: CreateVerifiedAccessEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVerifiedAccessEndpointCommandOutput>;
  createVerifiedAccessEndpoint(
    args: CreateVerifiedAccessEndpointCommandInput,
    cb: (err: any, data?: CreateVerifiedAccessEndpointCommandOutput) => void
  ): void;
  createVerifiedAccessEndpoint(
    args: CreateVerifiedAccessEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVerifiedAccessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVerifiedAccessGroupCommand}
   */
  createVerifiedAccessGroup(
    args: CreateVerifiedAccessGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVerifiedAccessGroupCommandOutput>;
  createVerifiedAccessGroup(
    args: CreateVerifiedAccessGroupCommandInput,
    cb: (err: any, data?: CreateVerifiedAccessGroupCommandOutput) => void
  ): void;
  createVerifiedAccessGroup(
    args: CreateVerifiedAccessGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVerifiedAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVerifiedAccessInstanceCommand}
   */
  createVerifiedAccessInstance(): Promise<CreateVerifiedAccessInstanceCommandOutput>;
  createVerifiedAccessInstance(
    args: CreateVerifiedAccessInstanceCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVerifiedAccessInstanceCommandOutput>;
  createVerifiedAccessInstance(
    args: CreateVerifiedAccessInstanceCommandInput,
    cb: (err: any, data?: CreateVerifiedAccessInstanceCommandOutput) => void
  ): void;
  createVerifiedAccessInstance(
    args: CreateVerifiedAccessInstanceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVerifiedAccessInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVerifiedAccessTrustProviderCommand}
   */
  createVerifiedAccessTrustProvider(
    args: CreateVerifiedAccessTrustProviderCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVerifiedAccessTrustProviderCommandOutput>;
  createVerifiedAccessTrustProvider(
    args: CreateVerifiedAccessTrustProviderCommandInput,
    cb: (err: any, data?: CreateVerifiedAccessTrustProviderCommandOutput) => void
  ): void;
  createVerifiedAccessTrustProvider(
    args: CreateVerifiedAccessTrustProviderCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVerifiedAccessTrustProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualEdgeNetworkGatewayCommand}
   */
  createVirtualEdgeNetworkGateway(
    args: CreateVirtualEdgeNetworkGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVirtualEdgeNetworkGatewayCommandOutput>;
  createVirtualEdgeNetworkGateway(
    args: CreateVirtualEdgeNetworkGatewayCommandInput,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayCommandOutput) => void
  ): void;
  createVirtualEdgeNetworkGateway(
    args: CreateVirtualEdgeNetworkGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommand}
   */
  createVirtualEdgeNetworkGatewayAllowedAdvertisement(
    args: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput>;
  createVirtualEdgeNetworkGatewayAllowedAdvertisement(
    args: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput) => void
  ): void;
  createVirtualEdgeNetworkGatewayAllowedAdvertisement(
    args: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualEdgeNetworkGatewayRoutesCommand}
   */
  createVirtualEdgeNetworkGatewayRoutes(
    args: CreateVirtualEdgeNetworkGatewayRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVirtualEdgeNetworkGatewayRoutesCommandOutput>;
  createVirtualEdgeNetworkGatewayRoutes(
    args: CreateVirtualEdgeNetworkGatewayRoutesCommandInput,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayRoutesCommandOutput) => void
  ): void;
  createVirtualEdgeNetworkGatewayRoutes(
    args: CreateVirtualEdgeNetworkGatewayRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualEdgeNetworkGatewayRouteTableCommand}
   */
  createVirtualEdgeNetworkGatewayRouteTable(
    args: CreateVirtualEdgeNetworkGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVirtualEdgeNetworkGatewayRouteTableCommandOutput>;
  createVirtualEdgeNetworkGatewayRouteTable(
    args: CreateVirtualEdgeNetworkGatewayRouteTableCommandInput,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayRouteTableCommandOutput) => void
  ): void;
  createVirtualEdgeNetworkGatewayRouteTable(
    args: CreateVirtualEdgeNetworkGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommand}
   */
  createVirtualEdgeNetworkGatewayRouteTableAssociation(
    args: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput>;
  createVirtualEdgeNetworkGatewayRouteTableAssociation(
    args: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput) => void
  ): void;
  createVirtualEdgeNetworkGatewayRouteTableAssociation(
    args: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVirtualEdgeNetworkRouteServerPeerCommand}
   */
  createVirtualEdgeNetworkRouteServerPeer(
    args: CreateVirtualEdgeNetworkRouteServerPeerCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVirtualEdgeNetworkRouteServerPeerCommandOutput>;
  createVirtualEdgeNetworkRouteServerPeer(
    args: CreateVirtualEdgeNetworkRouteServerPeerCommandInput,
    cb: (err: any, data?: CreateVirtualEdgeNetworkRouteServerPeerCommandOutput) => void
  ): void;
  createVirtualEdgeNetworkRouteServerPeer(
    args: CreateVirtualEdgeNetworkRouteServerPeerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVirtualEdgeNetworkRouteServerPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVolumeCommand}
   */
  createVolume(): Promise<CreateVolumeCommandOutput>;
  createVolume(
    args: CreateVolumeCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVolumeCommandOutput>;
  createVolume(
    args: CreateVolumeCommandInput,
    cb: (err: any, data?: CreateVolumeCommandOutput) => void
  ): void;
  createVolume(
    args: CreateVolumeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcCommand}
   */
  createVpc(): Promise<CreateVpcCommandOutput>;
  createVpc(
    args: CreateVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcCommandOutput>;
  createVpc(
    args: CreateVpcCommandInput,
    cb: (err: any, data?: CreateVpcCommandOutput) => void
  ): void;
  createVpc(
    args: CreateVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcBlockPublicAccessExclusionCommand}
   */
  createVpcBlockPublicAccessExclusion(
    args: CreateVpcBlockPublicAccessExclusionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcBlockPublicAccessExclusionCommandOutput>;
  createVpcBlockPublicAccessExclusion(
    args: CreateVpcBlockPublicAccessExclusionCommandInput,
    cb: (err: any, data?: CreateVpcBlockPublicAccessExclusionCommandOutput) => void
  ): void;
  createVpcBlockPublicAccessExclusion(
    args: CreateVpcBlockPublicAccessExclusionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcBlockPublicAccessExclusionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcEncryptionControlCommand}
   */
  createVpcEncryptionControl(
    args: CreateVpcEncryptionControlCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcEncryptionControlCommandOutput>;
  createVpcEncryptionControl(
    args: CreateVpcEncryptionControlCommandInput,
    cb: (err: any, data?: CreateVpcEncryptionControlCommandOutput) => void
  ): void;
  createVpcEncryptionControl(
    args: CreateVpcEncryptionControlCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcEncryptionControlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcEndpointCommand}
   */
  createVpcEndpoint(
    args: CreateVpcEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcEndpointCommandOutput>;
  createVpcEndpoint(
    args: CreateVpcEndpointCommandInput,
    cb: (err: any, data?: CreateVpcEndpointCommandOutput) => void
  ): void;
  createVpcEndpoint(
    args: CreateVpcEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcEndpointConnectionNotificationCommand}
   */
  createVpcEndpointConnectionNotification(
    args: CreateVpcEndpointConnectionNotificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcEndpointConnectionNotificationCommandOutput>;
  createVpcEndpointConnectionNotification(
    args: CreateVpcEndpointConnectionNotificationCommandInput,
    cb: (err: any, data?: CreateVpcEndpointConnectionNotificationCommandOutput) => void
  ): void;
  createVpcEndpointConnectionNotification(
    args: CreateVpcEndpointConnectionNotificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcEndpointConnectionNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcEndpointServiceConfigurationCommand}
   */
  createVpcEndpointServiceConfiguration(): Promise<CreateVpcEndpointServiceConfigurationCommandOutput>;
  createVpcEndpointServiceConfiguration(
    args: CreateVpcEndpointServiceConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcEndpointServiceConfigurationCommandOutput>;
  createVpcEndpointServiceConfiguration(
    args: CreateVpcEndpointServiceConfigurationCommandInput,
    cb: (err: any, data?: CreateVpcEndpointServiceConfigurationCommandOutput) => void
  ): void;
  createVpcEndpointServiceConfiguration(
    args: CreateVpcEndpointServiceConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcEndpointServiceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcPeeringConnectionCommand}
   */
  createVpcPeeringConnection(
    args: CreateVpcPeeringConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpcPeeringConnectionCommandOutput>;
  createVpcPeeringConnection(
    args: CreateVpcPeeringConnectionCommandInput,
    cb: (err: any, data?: CreateVpcPeeringConnectionCommandOutput) => void
  ): void;
  createVpcPeeringConnection(
    args: CreateVpcPeeringConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpcPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpnConcentratorCommand}
   */
  createVpnConcentrator(
    args: CreateVpnConcentratorCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpnConcentratorCommandOutput>;
  createVpnConcentrator(
    args: CreateVpnConcentratorCommandInput,
    cb: (err: any, data?: CreateVpnConcentratorCommandOutput) => void
  ): void;
  createVpnConcentrator(
    args: CreateVpnConcentratorCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpnConcentratorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpnConnectionCommand}
   */
  createVpnConnection(
    args: CreateVpnConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpnConnectionCommandOutput>;
  createVpnConnection(
    args: CreateVpnConnectionCommandInput,
    cb: (err: any, data?: CreateVpnConnectionCommandOutput) => void
  ): void;
  createVpnConnection(
    args: CreateVpnConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpnConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpnConnectionRouteCommand}
   */
  createVpnConnectionRoute(
    args: CreateVpnConnectionRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpnConnectionRouteCommandOutput>;
  createVpnConnectionRoute(
    args: CreateVpnConnectionRouteCommandInput,
    cb: (err: any, data?: CreateVpnConnectionRouteCommandOutput) => void
  ): void;
  createVpnConnectionRoute(
    args: CreateVpnConnectionRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpnConnectionRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpnGatewayCommand}
   */
  createVpnGateway(
    args: CreateVpnGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<CreateVpnGatewayCommandOutput>;
  createVpnGateway(
    args: CreateVpnGatewayCommandInput,
    cb: (err: any, data?: CreateVpnGatewayCommandOutput) => void
  ): void;
  createVpnGateway(
    args: CreateVpnGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: CreateVpnGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteApplicationStatusCheckCommand}
   */
  deleteApplicationStatusCheck(
    args: DeleteApplicationStatusCheckCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteApplicationStatusCheckCommandOutput>;
  deleteApplicationStatusCheck(
    args: DeleteApplicationStatusCheckCommandInput,
    cb: (err: any, data?: DeleteApplicationStatusCheckCommandOutput) => void
  ): void;
  deleteApplicationStatusCheck(
    args: DeleteApplicationStatusCheckCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteApplicationStatusCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCapacityManagerDataExportCommand}
   */
  deleteCapacityManagerDataExport(
    args: DeleteCapacityManagerDataExportCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteCapacityManagerDataExportCommandOutput>;
  deleteCapacityManagerDataExport(
    args: DeleteCapacityManagerDataExportCommandInput,
    cb: (err: any, data?: DeleteCapacityManagerDataExportCommandOutput) => void
  ): void;
  deleteCapacityManagerDataExport(
    args: DeleteCapacityManagerDataExportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteCapacityManagerDataExportCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCarrierGatewayCommand}
   */
  deleteCarrierGateway(
    args: DeleteCarrierGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteCarrierGatewayCommandOutput>;
  deleteCarrierGateway(
    args: DeleteCarrierGatewayCommandInput,
    cb: (err: any, data?: DeleteCarrierGatewayCommandOutput) => void
  ): void;
  deleteCarrierGateway(
    args: DeleteCarrierGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteCarrierGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClientVpnEndpointCommand}
   */
  deleteClientVpnEndpoint(
    args: DeleteClientVpnEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteClientVpnEndpointCommandOutput>;
  deleteClientVpnEndpoint(
    args: DeleteClientVpnEndpointCommandInput,
    cb: (err: any, data?: DeleteClientVpnEndpointCommandOutput) => void
  ): void;
  deleteClientVpnEndpoint(
    args: DeleteClientVpnEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteClientVpnEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClientVpnEndpointAuthorizationPolicyCommand}
   */
  deleteClientVpnEndpointAuthorizationPolicy(
    args: DeleteClientVpnEndpointAuthorizationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteClientVpnEndpointAuthorizationPolicyCommandOutput>;
  deleteClientVpnEndpointAuthorizationPolicy(
    args: DeleteClientVpnEndpointAuthorizationPolicyCommandInput,
    cb: (err: any, data?: DeleteClientVpnEndpointAuthorizationPolicyCommandOutput) => void
  ): void;
  deleteClientVpnEndpointAuthorizationPolicy(
    args: DeleteClientVpnEndpointAuthorizationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteClientVpnEndpointAuthorizationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteClientVpnRouteCommand}
   */
  deleteClientVpnRoute(
    args: DeleteClientVpnRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteClientVpnRouteCommandOutput>;
  deleteClientVpnRoute(
    args: DeleteClientVpnRouteCommandInput,
    cb: (err: any, data?: DeleteClientVpnRouteCommandOutput) => void
  ): void;
  deleteClientVpnRoute(
    args: DeleteClientVpnRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteClientVpnRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCoipCidrCommand}
   */
  deleteCoipCidr(
    args: DeleteCoipCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteCoipCidrCommandOutput>;
  deleteCoipCidr(
    args: DeleteCoipCidrCommandInput,
    cb: (err: any, data?: DeleteCoipCidrCommandOutput) => void
  ): void;
  deleteCoipCidr(
    args: DeleteCoipCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteCoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCoipPoolCommand}
   */
  deleteCoipPool(
    args: DeleteCoipPoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteCoipPoolCommandOutput>;
  deleteCoipPool(
    args: DeleteCoipPoolCommandInput,
    cb: (err: any, data?: DeleteCoipPoolCommandOutput) => void
  ): void;
  deleteCoipPool(
    args: DeleteCoipPoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteCoipPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomerGatewayCommand}
   */
  deleteCustomerGateway(
    args: DeleteCustomerGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteCustomerGatewayCommandOutput>;
  deleteCustomerGateway(
    args: DeleteCustomerGatewayCommandInput,
    cb: (err: any, data?: DeleteCustomerGatewayCommandOutput) => void
  ): void;
  deleteCustomerGateway(
    args: DeleteCustomerGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteCustomerGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDhcpOptionsCommand}
   */
  deleteDhcpOptions(
    args: DeleteDhcpOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteDhcpOptionsCommandOutput>;
  deleteDhcpOptions(
    args: DeleteDhcpOptionsCommandInput,
    cb: (err: any, data?: DeleteDhcpOptionsCommandOutput) => void
  ): void;
  deleteDhcpOptions(
    args: DeleteDhcpOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteDhcpOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEgressOnlyInternetGatewayCommand}
   */
  deleteEgressOnlyInternetGateway(
    args: DeleteEgressOnlyInternetGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteEgressOnlyInternetGatewayCommandOutput>;
  deleteEgressOnlyInternetGateway(
    args: DeleteEgressOnlyInternetGatewayCommandInput,
    cb: (err: any, data?: DeleteEgressOnlyInternetGatewayCommandOutput) => void
  ): void;
  deleteEgressOnlyInternetGateway(
    args: DeleteEgressOnlyInternetGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteEgressOnlyInternetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFleetsCommand}
   */
  deleteFleets(
    args: DeleteFleetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteFleetsCommandOutput>;
  deleteFleets(
    args: DeleteFleetsCommandInput,
    cb: (err: any, data?: DeleteFleetsCommandOutput) => void
  ): void;
  deleteFleets(
    args: DeleteFleetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFlowLogsCommand}
   */
  deleteFlowLogs(
    args: DeleteFlowLogsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteFlowLogsCommandOutput>;
  deleteFlowLogs(
    args: DeleteFlowLogsCommandInput,
    cb: (err: any, data?: DeleteFlowLogsCommandOutput) => void
  ): void;
  deleteFlowLogs(
    args: DeleteFlowLogsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteFlowLogsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFpgaImageCommand}
   */
  deleteFpgaImage(
    args: DeleteFpgaImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteFpgaImageCommandOutput>;
  deleteFpgaImage(
    args: DeleteFpgaImageCommandInput,
    cb: (err: any, data?: DeleteFpgaImageCommandOutput) => void
  ): void;
  deleteFpgaImage(
    args: DeleteFpgaImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteFpgaImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteImageUsageReportCommand}
   */
  deleteImageUsageReport(
    args: DeleteImageUsageReportCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteImageUsageReportCommandOutput>;
  deleteImageUsageReport(
    args: DeleteImageUsageReportCommandInput,
    cb: (err: any, data?: DeleteImageUsageReportCommandOutput) => void
  ): void;
  deleteImageUsageReport(
    args: DeleteImageUsageReportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteImageUsageReportCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInstanceConnectEndpointCommand}
   */
  deleteInstanceConnectEndpoint(
    args: DeleteInstanceConnectEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteInstanceConnectEndpointCommandOutput>;
  deleteInstanceConnectEndpoint(
    args: DeleteInstanceConnectEndpointCommandInput,
    cb: (err: any, data?: DeleteInstanceConnectEndpointCommandOutput) => void
  ): void;
  deleteInstanceConnectEndpoint(
    args: DeleteInstanceConnectEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteInstanceConnectEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInstanceEventWindowCommand}
   */
  deleteInstanceEventWindow(
    args: DeleteInstanceEventWindowCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteInstanceEventWindowCommandOutput>;
  deleteInstanceEventWindow(
    args: DeleteInstanceEventWindowCommandInput,
    cb: (err: any, data?: DeleteInstanceEventWindowCommandOutput) => void
  ): void;
  deleteInstanceEventWindow(
    args: DeleteInstanceEventWindowCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteInstanceEventWindowCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInternetGatewayCommand}
   */
  deleteInternetGateway(
    args: DeleteInternetGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteInternetGatewayCommandOutput>;
  deleteInternetGateway(
    args: DeleteInternetGatewayCommandInput,
    cb: (err: any, data?: DeleteInternetGatewayCommandOutput) => void
  ): void;
  deleteInternetGateway(
    args: DeleteInternetGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteInternetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamCommand}
   */
  deleteIpam(
    args: DeleteIpamCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamCommandOutput>;
  deleteIpam(
    args: DeleteIpamCommandInput,
    cb: (err: any, data?: DeleteIpamCommandOutput) => void
  ): void;
  deleteIpam(
    args: DeleteIpamCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamExternalResourceVerificationTokenCommand}
   */
  deleteIpamExternalResourceVerificationToken(
    args: DeleteIpamExternalResourceVerificationTokenCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamExternalResourceVerificationTokenCommandOutput>;
  deleteIpamExternalResourceVerificationToken(
    args: DeleteIpamExternalResourceVerificationTokenCommandInput,
    cb: (err: any, data?: DeleteIpamExternalResourceVerificationTokenCommandOutput) => void
  ): void;
  deleteIpamExternalResourceVerificationToken(
    args: DeleteIpamExternalResourceVerificationTokenCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamExternalResourceVerificationTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamInternetRegistryAssociationCommand}
   */
  deleteIpamInternetRegistryAssociation(
    args: DeleteIpamInternetRegistryAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamInternetRegistryAssociationCommandOutput>;
  deleteIpamInternetRegistryAssociation(
    args: DeleteIpamInternetRegistryAssociationCommandInput,
    cb: (err: any, data?: DeleteIpamInternetRegistryAssociationCommandOutput) => void
  ): void;
  deleteIpamInternetRegistryAssociation(
    args: DeleteIpamInternetRegistryAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamInternetRegistryAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamPolicyCommand}
   */
  deleteIpamPolicy(
    args: DeleteIpamPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamPolicyCommandOutput>;
  deleteIpamPolicy(
    args: DeleteIpamPolicyCommandInput,
    cb: (err: any, data?: DeleteIpamPolicyCommandOutput) => void
  ): void;
  deleteIpamPolicy(
    args: DeleteIpamPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamPoolCommand}
   */
  deleteIpamPool(
    args: DeleteIpamPoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamPoolCommandOutput>;
  deleteIpamPool(
    args: DeleteIpamPoolCommandInput,
    cb: (err: any, data?: DeleteIpamPoolCommandOutput) => void
  ): void;
  deleteIpamPool(
    args: DeleteIpamPoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamPrefixListResolverCommand}
   */
  deleteIpamPrefixListResolver(
    args: DeleteIpamPrefixListResolverCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamPrefixListResolverCommandOutput>;
  deleteIpamPrefixListResolver(
    args: DeleteIpamPrefixListResolverCommandInput,
    cb: (err: any, data?: DeleteIpamPrefixListResolverCommandOutput) => void
  ): void;
  deleteIpamPrefixListResolver(
    args: DeleteIpamPrefixListResolverCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamPrefixListResolverCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamPrefixListResolverTargetCommand}
   */
  deleteIpamPrefixListResolverTarget(
    args: DeleteIpamPrefixListResolverTargetCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamPrefixListResolverTargetCommandOutput>;
  deleteIpamPrefixListResolverTarget(
    args: DeleteIpamPrefixListResolverTargetCommandInput,
    cb: (err: any, data?: DeleteIpamPrefixListResolverTargetCommandOutput) => void
  ): void;
  deleteIpamPrefixListResolverTarget(
    args: DeleteIpamPrefixListResolverTargetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamPrefixListResolverTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamResourceDiscoveryCommand}
   */
  deleteIpamResourceDiscovery(
    args: DeleteIpamResourceDiscoveryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamResourceDiscoveryCommandOutput>;
  deleteIpamResourceDiscovery(
    args: DeleteIpamResourceDiscoveryCommandInput,
    cb: (err: any, data?: DeleteIpamResourceDiscoveryCommandOutput) => void
  ): void;
  deleteIpamResourceDiscovery(
    args: DeleteIpamResourceDiscoveryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamResourceDiscoveryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamRoutingPolicyRegistrationCommand}
   */
  deleteIpamRoutingPolicyRegistration(
    args: DeleteIpamRoutingPolicyRegistrationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamRoutingPolicyRegistrationCommandOutput>;
  deleteIpamRoutingPolicyRegistration(
    args: DeleteIpamRoutingPolicyRegistrationCommandInput,
    cb: (err: any, data?: DeleteIpamRoutingPolicyRegistrationCommandOutput) => void
  ): void;
  deleteIpamRoutingPolicyRegistration(
    args: DeleteIpamRoutingPolicyRegistrationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamRoutingPolicyRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteIpamScopeCommand}
   */
  deleteIpamScope(
    args: DeleteIpamScopeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteIpamScopeCommandOutput>;
  deleteIpamScope(
    args: DeleteIpamScopeCommandInput,
    cb: (err: any, data?: DeleteIpamScopeCommandOutput) => void
  ): void;
  deleteIpamScope(
    args: DeleteIpamScopeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteIpamScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteKeyPairCommand}
   */
  deleteKeyPair(): Promise<DeleteKeyPairCommandOutput>;
  deleteKeyPair(
    args: DeleteKeyPairCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteKeyPairCommandOutput>;
  deleteKeyPair(
    args: DeleteKeyPairCommandInput,
    cb: (err: any, data?: DeleteKeyPairCommandOutput) => void
  ): void;
  deleteKeyPair(
    args: DeleteKeyPairCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteKeyPairCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLaunchTemplateCommand}
   */
  deleteLaunchTemplate(): Promise<DeleteLaunchTemplateCommandOutput>;
  deleteLaunchTemplate(
    args: DeleteLaunchTemplateCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLaunchTemplateCommandOutput>;
  deleteLaunchTemplate(
    args: DeleteLaunchTemplateCommandInput,
    cb: (err: any, data?: DeleteLaunchTemplateCommandOutput) => void
  ): void;
  deleteLaunchTemplate(
    args: DeleteLaunchTemplateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLaunchTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLaunchTemplateVersionsCommand}
   */
  deleteLaunchTemplateVersions(
    args: DeleteLaunchTemplateVersionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLaunchTemplateVersionsCommandOutput>;
  deleteLaunchTemplateVersions(
    args: DeleteLaunchTemplateVersionsCommandInput,
    cb: (err: any, data?: DeleteLaunchTemplateVersionsCommandOutput) => void
  ): void;
  deleteLaunchTemplateVersions(
    args: DeleteLaunchTemplateVersionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLaunchTemplateVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocalGatewayRouteCommand}
   */
  deleteLocalGatewayRoute(
    args: DeleteLocalGatewayRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLocalGatewayRouteCommandOutput>;
  deleteLocalGatewayRoute(
    args: DeleteLocalGatewayRouteCommandInput,
    cb: (err: any, data?: DeleteLocalGatewayRouteCommandOutput) => void
  ): void;
  deleteLocalGatewayRoute(
    args: DeleteLocalGatewayRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLocalGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocalGatewayRouteTableCommand}
   */
  deleteLocalGatewayRouteTable(
    args: DeleteLocalGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLocalGatewayRouteTableCommandOutput>;
  deleteLocalGatewayRouteTable(
    args: DeleteLocalGatewayRouteTableCommandInput,
    cb: (err: any, data?: DeleteLocalGatewayRouteTableCommandOutput) => void
  ): void;
  deleteLocalGatewayRouteTable(
    args: DeleteLocalGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLocalGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommand}
   */
  deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    args: DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput>;
  deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    args: DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
    cb: (err: any, data?: DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput) => void
  ): void;
  deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation(
    args: DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocalGatewayRouteTableVpcAssociationCommand}
   */
  deleteLocalGatewayRouteTableVpcAssociation(
    args: DeleteLocalGatewayRouteTableVpcAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLocalGatewayRouteTableVpcAssociationCommandOutput>;
  deleteLocalGatewayRouteTableVpcAssociation(
    args: DeleteLocalGatewayRouteTableVpcAssociationCommandInput,
    cb: (err: any, data?: DeleteLocalGatewayRouteTableVpcAssociationCommandOutput) => void
  ): void;
  deleteLocalGatewayRouteTableVpcAssociation(
    args: DeleteLocalGatewayRouteTableVpcAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLocalGatewayRouteTableVpcAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocalGatewayVirtualInterfaceCommand}
   */
  deleteLocalGatewayVirtualInterface(
    args: DeleteLocalGatewayVirtualInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLocalGatewayVirtualInterfaceCommandOutput>;
  deleteLocalGatewayVirtualInterface(
    args: DeleteLocalGatewayVirtualInterfaceCommandInput,
    cb: (err: any, data?: DeleteLocalGatewayVirtualInterfaceCommandOutput) => void
  ): void;
  deleteLocalGatewayVirtualInterface(
    args: DeleteLocalGatewayVirtualInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLocalGatewayVirtualInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLocalGatewayVirtualInterfaceGroupCommand}
   */
  deleteLocalGatewayVirtualInterfaceGroup(
    args: DeleteLocalGatewayVirtualInterfaceGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteLocalGatewayVirtualInterfaceGroupCommandOutput>;
  deleteLocalGatewayVirtualInterfaceGroup(
    args: DeleteLocalGatewayVirtualInterfaceGroupCommandInput,
    cb: (err: any, data?: DeleteLocalGatewayVirtualInterfaceGroupCommandOutput) => void
  ): void;
  deleteLocalGatewayVirtualInterfaceGroup(
    args: DeleteLocalGatewayVirtualInterfaceGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteLocalGatewayVirtualInterfaceGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteManagedPrefixListCommand}
   */
  deleteManagedPrefixList(
    args: DeleteManagedPrefixListCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteManagedPrefixListCommandOutput>;
  deleteManagedPrefixList(
    args: DeleteManagedPrefixListCommandInput,
    cb: (err: any, data?: DeleteManagedPrefixListCommandOutput) => void
  ): void;
  deleteManagedPrefixList(
    args: DeleteManagedPrefixListCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteManagedPrefixListCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMetricCategoryCommand}
   */
  deleteMetricCategory(
    args: DeleteMetricCategoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteMetricCategoryCommandOutput>;
  deleteMetricCategory(
    args: DeleteMetricCategoryCommandInput,
    cb: (err: any, data?: DeleteMetricCategoryCommandOutput) => void
  ): void;
  deleteMetricCategory(
    args: DeleteMetricCategoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteMetricCategoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNatGatewayCommand}
   */
  deleteNatGateway(
    args: DeleteNatGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNatGatewayCommandOutput>;
  deleteNatGateway(
    args: DeleteNatGatewayCommandInput,
    cb: (err: any, data?: DeleteNatGatewayCommandOutput) => void
  ): void;
  deleteNatGateway(
    args: DeleteNatGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNatGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkAclCommand}
   */
  deleteNetworkAcl(
    args: DeleteNetworkAclCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkAclCommandOutput>;
  deleteNetworkAcl(
    args: DeleteNetworkAclCommandInput,
    cb: (err: any, data?: DeleteNetworkAclCommandOutput) => void
  ): void;
  deleteNetworkAcl(
    args: DeleteNetworkAclCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkAclCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkAclEntryCommand}
   */
  deleteNetworkAclEntry(
    args: DeleteNetworkAclEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkAclEntryCommandOutput>;
  deleteNetworkAclEntry(
    args: DeleteNetworkAclEntryCommandInput,
    cb: (err: any, data?: DeleteNetworkAclEntryCommandOutput) => void
  ): void;
  deleteNetworkAclEntry(
    args: DeleteNetworkAclEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkAclEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkingFlexCostAllocationPoliciesCommand}
   */
  deleteNetworkingFlexCostAllocationPolicies(
    args: DeleteNetworkingFlexCostAllocationPoliciesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkingFlexCostAllocationPoliciesCommandOutput>;
  deleteNetworkingFlexCostAllocationPolicies(
    args: DeleteNetworkingFlexCostAllocationPoliciesCommandInput,
    cb: (err: any, data?: DeleteNetworkingFlexCostAllocationPoliciesCommandOutput) => void
  ): void;
  deleteNetworkingFlexCostAllocationPolicies(
    args: DeleteNetworkingFlexCostAllocationPoliciesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkingFlexCostAllocationPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkInsightsAccessScopeCommand}
   */
  deleteNetworkInsightsAccessScope(
    args: DeleteNetworkInsightsAccessScopeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkInsightsAccessScopeCommandOutput>;
  deleteNetworkInsightsAccessScope(
    args: DeleteNetworkInsightsAccessScopeCommandInput,
    cb: (err: any, data?: DeleteNetworkInsightsAccessScopeCommandOutput) => void
  ): void;
  deleteNetworkInsightsAccessScope(
    args: DeleteNetworkInsightsAccessScopeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkInsightsAccessScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkInsightsAccessScopeAnalysisCommand}
   */
  deleteNetworkInsightsAccessScopeAnalysis(
    args: DeleteNetworkInsightsAccessScopeAnalysisCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkInsightsAccessScopeAnalysisCommandOutput>;
  deleteNetworkInsightsAccessScopeAnalysis(
    args: DeleteNetworkInsightsAccessScopeAnalysisCommandInput,
    cb: (err: any, data?: DeleteNetworkInsightsAccessScopeAnalysisCommandOutput) => void
  ): void;
  deleteNetworkInsightsAccessScopeAnalysis(
    args: DeleteNetworkInsightsAccessScopeAnalysisCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkInsightsAccessScopeAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkInsightsAnalysisCommand}
   */
  deleteNetworkInsightsAnalysis(
    args: DeleteNetworkInsightsAnalysisCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkInsightsAnalysisCommandOutput>;
  deleteNetworkInsightsAnalysis(
    args: DeleteNetworkInsightsAnalysisCommandInput,
    cb: (err: any, data?: DeleteNetworkInsightsAnalysisCommandOutput) => void
  ): void;
  deleteNetworkInsightsAnalysis(
    args: DeleteNetworkInsightsAnalysisCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkInsightsAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkInsightsPathCommand}
   */
  deleteNetworkInsightsPath(
    args: DeleteNetworkInsightsPathCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkInsightsPathCommandOutput>;
  deleteNetworkInsightsPath(
    args: DeleteNetworkInsightsPathCommandInput,
    cb: (err: any, data?: DeleteNetworkInsightsPathCommandOutput) => void
  ): void;
  deleteNetworkInsightsPath(
    args: DeleteNetworkInsightsPathCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkInsightsPathCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkInterfaceCommand}
   */
  deleteNetworkInterface(
    args: DeleteNetworkInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkInterfaceCommandOutput>;
  deleteNetworkInterface(
    args: DeleteNetworkInterfaceCommandInput,
    cb: (err: any, data?: DeleteNetworkInterfaceCommandOutput) => void
  ): void;
  deleteNetworkInterface(
    args: DeleteNetworkInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkInterfacePermissionCommand}
   */
  deleteNetworkInterfacePermission(
    args: DeleteNetworkInterfacePermissionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteNetworkInterfacePermissionCommandOutput>;
  deleteNetworkInterfacePermission(
    args: DeleteNetworkInterfacePermissionCommandInput,
    cb: (err: any, data?: DeleteNetworkInterfacePermissionCommandOutput) => void
  ): void;
  deleteNetworkInterfacePermission(
    args: DeleteNetworkInterfacePermissionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteNetworkInterfacePermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePlacementGroupCommand}
   */
  deletePlacementGroup(
    args: DeletePlacementGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeletePlacementGroupCommandOutput>;
  deletePlacementGroup(
    args: DeletePlacementGroupCommandInput,
    cb: (err: any, data?: DeletePlacementGroupCommandOutput) => void
  ): void;
  deletePlacementGroup(
    args: DeletePlacementGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeletePlacementGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePublicIpv4PoolCommand}
   */
  deletePublicIpv4Pool(
    args: DeletePublicIpv4PoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeletePublicIpv4PoolCommandOutput>;
  deletePublicIpv4Pool(
    args: DeletePublicIpv4PoolCommandInput,
    cb: (err: any, data?: DeletePublicIpv4PoolCommandOutput) => void
  ): void;
  deletePublicIpv4Pool(
    args: DeletePublicIpv4PoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeletePublicIpv4PoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteQueuedReservedInstancesCommand}
   */
  deleteQueuedReservedInstances(
    args: DeleteQueuedReservedInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteQueuedReservedInstancesCommandOutput>;
  deleteQueuedReservedInstances(
    args: DeleteQueuedReservedInstancesCommandInput,
    cb: (err: any, data?: DeleteQueuedReservedInstancesCommandOutput) => void
  ): void;
  deleteQueuedReservedInstances(
    args: DeleteQueuedReservedInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteQueuedReservedInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRouteCommand}
   */
  deleteRoute(
    args: DeleteRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteRouteCommandOutput>;
  deleteRoute(
    args: DeleteRouteCommandInput,
    cb: (err: any, data?: DeleteRouteCommandOutput) => void
  ): void;
  deleteRoute(
    args: DeleteRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRouteServerCommand}
   */
  deleteRouteServer(
    args: DeleteRouteServerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteRouteServerCommandOutput>;
  deleteRouteServer(
    args: DeleteRouteServerCommandInput,
    cb: (err: any, data?: DeleteRouteServerCommandOutput) => void
  ): void;
  deleteRouteServer(
    args: DeleteRouteServerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteRouteServerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRouteServerEndpointCommand}
   */
  deleteRouteServerEndpoint(
    args: DeleteRouteServerEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteRouteServerEndpointCommandOutput>;
  deleteRouteServerEndpoint(
    args: DeleteRouteServerEndpointCommandInput,
    cb: (err: any, data?: DeleteRouteServerEndpointCommandOutput) => void
  ): void;
  deleteRouteServerEndpoint(
    args: DeleteRouteServerEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteRouteServerEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRouteServerPeerCommand}
   */
  deleteRouteServerPeer(
    args: DeleteRouteServerPeerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteRouteServerPeerCommandOutput>;
  deleteRouteServerPeer(
    args: DeleteRouteServerPeerCommandInput,
    cb: (err: any, data?: DeleteRouteServerPeerCommandOutput) => void
  ): void;
  deleteRouteServerPeer(
    args: DeleteRouteServerPeerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteRouteServerPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRouteTableCommand}
   */
  deleteRouteTable(
    args: DeleteRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteRouteTableCommandOutput>;
  deleteRouteTable(
    args: DeleteRouteTableCommandInput,
    cb: (err: any, data?: DeleteRouteTableCommandOutput) => void
  ): void;
  deleteRouteTable(
    args: DeleteRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecondaryNetworkCommand}
   */
  deleteSecondaryNetwork(
    args: DeleteSecondaryNetworkCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSecondaryNetworkCommandOutput>;
  deleteSecondaryNetwork(
    args: DeleteSecondaryNetworkCommandInput,
    cb: (err: any, data?: DeleteSecondaryNetworkCommandOutput) => void
  ): void;
  deleteSecondaryNetwork(
    args: DeleteSecondaryNetworkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSecondaryNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecondaryNetworkAclCommand}
   */
  deleteSecondaryNetworkAcl(
    args: DeleteSecondaryNetworkAclCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSecondaryNetworkAclCommandOutput>;
  deleteSecondaryNetworkAcl(
    args: DeleteSecondaryNetworkAclCommandInput,
    cb: (err: any, data?: DeleteSecondaryNetworkAclCommandOutput) => void
  ): void;
  deleteSecondaryNetworkAcl(
    args: DeleteSecondaryNetworkAclCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSecondaryNetworkAclCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecondaryNetworkAclAssociationCommand}
   */
  deleteSecondaryNetworkAclAssociation(
    args: DeleteSecondaryNetworkAclAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSecondaryNetworkAclAssociationCommandOutput>;
  deleteSecondaryNetworkAclAssociation(
    args: DeleteSecondaryNetworkAclAssociationCommandInput,
    cb: (err: any, data?: DeleteSecondaryNetworkAclAssociationCommandOutput) => void
  ): void;
  deleteSecondaryNetworkAclAssociation(
    args: DeleteSecondaryNetworkAclAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSecondaryNetworkAclAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecondaryNetworkAclEntriesCommand}
   */
  deleteSecondaryNetworkAclEntries(
    args: DeleteSecondaryNetworkAclEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSecondaryNetworkAclEntriesCommandOutput>;
  deleteSecondaryNetworkAclEntries(
    args: DeleteSecondaryNetworkAclEntriesCommandInput,
    cb: (err: any, data?: DeleteSecondaryNetworkAclEntriesCommandOutput) => void
  ): void;
  deleteSecondaryNetworkAclEntries(
    args: DeleteSecondaryNetworkAclEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSecondaryNetworkAclEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecondarySubnetCommand}
   */
  deleteSecondarySubnet(
    args: DeleteSecondarySubnetCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSecondarySubnetCommandOutput>;
  deleteSecondarySubnet(
    args: DeleteSecondarySubnetCommandInput,
    cb: (err: any, data?: DeleteSecondarySubnetCommandOutput) => void
  ): void;
  deleteSecondarySubnet(
    args: DeleteSecondarySubnetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSecondarySubnetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSecurityGroupCommand}
   */
  deleteSecurityGroup(): Promise<DeleteSecurityGroupCommandOutput>;
  deleteSecurityGroup(
    args: DeleteSecurityGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSecurityGroupCommandOutput>;
  deleteSecurityGroup(
    args: DeleteSecurityGroupCommandInput,
    cb: (err: any, data?: DeleteSecurityGroupCommandOutput) => void
  ): void;
  deleteSecurityGroup(
    args: DeleteSecurityGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSecurityGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSnapshotCommand}
   */
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSnapshotCommandOutput>;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSpotDatafeedSubscriptionCommand}
   */
  deleteSpotDatafeedSubscription(): Promise<DeleteSpotDatafeedSubscriptionCommandOutput>;
  deleteSpotDatafeedSubscription(
    args: DeleteSpotDatafeedSubscriptionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSpotDatafeedSubscriptionCommandOutput>;
  deleteSpotDatafeedSubscription(
    args: DeleteSpotDatafeedSubscriptionCommandInput,
    cb: (err: any, data?: DeleteSpotDatafeedSubscriptionCommandOutput) => void
  ): void;
  deleteSpotDatafeedSubscription(
    args: DeleteSpotDatafeedSubscriptionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSpotDatafeedSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubnetCommand}
   */
  deleteSubnet(
    args: DeleteSubnetCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSubnetCommandOutput>;
  deleteSubnet(
    args: DeleteSubnetCommandInput,
    cb: (err: any, data?: DeleteSubnetCommandOutput) => void
  ): void;
  deleteSubnet(
    args: DeleteSubnetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSubnetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSubnetCidrReservationCommand}
   */
  deleteSubnetCidrReservation(
    args: DeleteSubnetCidrReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteSubnetCidrReservationCommandOutput>;
  deleteSubnetCidrReservation(
    args: DeleteSubnetCidrReservationCommandInput,
    cb: (err: any, data?: DeleteSubnetCidrReservationCommandOutput) => void
  ): void;
  deleteSubnetCidrReservation(
    args: DeleteSubnetCidrReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteSubnetCidrReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTagsCommand}
   */
  deleteTags(
    args: DeleteTagsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTagsCommandOutput>;
  deleteTags(
    args: DeleteTagsCommandInput,
    cb: (err: any, data?: DeleteTagsCommandOutput) => void
  ): void;
  deleteTags(
    args: DeleteTagsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrafficMirrorFilterCommand}
   */
  deleteTrafficMirrorFilter(
    args: DeleteTrafficMirrorFilterCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTrafficMirrorFilterCommandOutput>;
  deleteTrafficMirrorFilter(
    args: DeleteTrafficMirrorFilterCommandInput,
    cb: (err: any, data?: DeleteTrafficMirrorFilterCommandOutput) => void
  ): void;
  deleteTrafficMirrorFilter(
    args: DeleteTrafficMirrorFilterCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTrafficMirrorFilterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrafficMirrorFilterRuleCommand}
   */
  deleteTrafficMirrorFilterRule(
    args: DeleteTrafficMirrorFilterRuleCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTrafficMirrorFilterRuleCommandOutput>;
  deleteTrafficMirrorFilterRule(
    args: DeleteTrafficMirrorFilterRuleCommandInput,
    cb: (err: any, data?: DeleteTrafficMirrorFilterRuleCommandOutput) => void
  ): void;
  deleteTrafficMirrorFilterRule(
    args: DeleteTrafficMirrorFilterRuleCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTrafficMirrorFilterRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrafficMirrorSessionCommand}
   */
  deleteTrafficMirrorSession(
    args: DeleteTrafficMirrorSessionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTrafficMirrorSessionCommandOutput>;
  deleteTrafficMirrorSession(
    args: DeleteTrafficMirrorSessionCommandInput,
    cb: (err: any, data?: DeleteTrafficMirrorSessionCommandOutput) => void
  ): void;
  deleteTrafficMirrorSession(
    args: DeleteTrafficMirrorSessionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTrafficMirrorSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTrafficMirrorTargetCommand}
   */
  deleteTrafficMirrorTarget(
    args: DeleteTrafficMirrorTargetCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTrafficMirrorTargetCommandOutput>;
  deleteTrafficMirrorTarget(
    args: DeleteTrafficMirrorTargetCommandInput,
    cb: (err: any, data?: DeleteTrafficMirrorTargetCommandOutput) => void
  ): void;
  deleteTrafficMirrorTarget(
    args: DeleteTrafficMirrorTargetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTrafficMirrorTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayCommand}
   */
  deleteTransitGateway(
    args: DeleteTransitGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayCommandOutput>;
  deleteTransitGateway(
    args: DeleteTransitGatewayCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayCommandOutput) => void
  ): void;
  deleteTransitGateway(
    args: DeleteTransitGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayClientVpnAttachmentCommand}
   */
  deleteTransitGatewayClientVpnAttachment(
    args: DeleteTransitGatewayClientVpnAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayClientVpnAttachmentCommandOutput>;
  deleteTransitGatewayClientVpnAttachment(
    args: DeleteTransitGatewayClientVpnAttachmentCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayClientVpnAttachmentCommandOutput) => void
  ): void;
  deleteTransitGatewayClientVpnAttachment(
    args: DeleteTransitGatewayClientVpnAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayClientVpnAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayConnectCommand}
   */
  deleteTransitGatewayConnect(
    args: DeleteTransitGatewayConnectCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayConnectCommandOutput>;
  deleteTransitGatewayConnect(
    args: DeleteTransitGatewayConnectCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayConnectCommandOutput) => void
  ): void;
  deleteTransitGatewayConnect(
    args: DeleteTransitGatewayConnectCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayConnectPeerCommand}
   */
  deleteTransitGatewayConnectPeer(
    args: DeleteTransitGatewayConnectPeerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayConnectPeerCommandOutput>;
  deleteTransitGatewayConnectPeer(
    args: DeleteTransitGatewayConnectPeerCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayConnectPeerCommandOutput) => void
  ): void;
  deleteTransitGatewayConnectPeer(
    args: DeleteTransitGatewayConnectPeerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayMeteringPolicyCommand}
   */
  deleteTransitGatewayMeteringPolicy(
    args: DeleteTransitGatewayMeteringPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayMeteringPolicyCommandOutput>;
  deleteTransitGatewayMeteringPolicy(
    args: DeleteTransitGatewayMeteringPolicyCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayMeteringPolicyCommandOutput) => void
  ): void;
  deleteTransitGatewayMeteringPolicy(
    args: DeleteTransitGatewayMeteringPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayMeteringPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayMeteringPolicyEntryCommand}
   */
  deleteTransitGatewayMeteringPolicyEntry(
    args: DeleteTransitGatewayMeteringPolicyEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayMeteringPolicyEntryCommandOutput>;
  deleteTransitGatewayMeteringPolicyEntry(
    args: DeleteTransitGatewayMeteringPolicyEntryCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayMeteringPolicyEntryCommandOutput) => void
  ): void;
  deleteTransitGatewayMeteringPolicyEntry(
    args: DeleteTransitGatewayMeteringPolicyEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayMeteringPolicyEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayMulticastDomainCommand}
   */
  deleteTransitGatewayMulticastDomain(
    args: DeleteTransitGatewayMulticastDomainCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayMulticastDomainCommandOutput>;
  deleteTransitGatewayMulticastDomain(
    args: DeleteTransitGatewayMulticastDomainCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayMulticastDomainCommandOutput) => void
  ): void;
  deleteTransitGatewayMulticastDomain(
    args: DeleteTransitGatewayMulticastDomainCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayMulticastDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayNetworkFunctionAttachmentCommand}
   */
  deleteTransitGatewayNetworkFunctionAttachment(
    args: DeleteTransitGatewayNetworkFunctionAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayNetworkFunctionAttachmentCommandOutput>;
  deleteTransitGatewayNetworkFunctionAttachment(
    args: DeleteTransitGatewayNetworkFunctionAttachmentCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayNetworkFunctionAttachmentCommandOutput) => void
  ): void;
  deleteTransitGatewayNetworkFunctionAttachment(
    args: DeleteTransitGatewayNetworkFunctionAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayNetworkFunctionAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayPeeringAttachmentCommand}
   */
  deleteTransitGatewayPeeringAttachment(
    args: DeleteTransitGatewayPeeringAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayPeeringAttachmentCommandOutput>;
  deleteTransitGatewayPeeringAttachment(
    args: DeleteTransitGatewayPeeringAttachmentCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;
  deleteTransitGatewayPeeringAttachment(
    args: DeleteTransitGatewayPeeringAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayPolicyTableCommand}
   */
  deleteTransitGatewayPolicyTable(
    args: DeleteTransitGatewayPolicyTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayPolicyTableCommandOutput>;
  deleteTransitGatewayPolicyTable(
    args: DeleteTransitGatewayPolicyTableCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayPolicyTableCommandOutput) => void
  ): void;
  deleteTransitGatewayPolicyTable(
    args: DeleteTransitGatewayPolicyTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayPolicyTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayPolicyTableEntryCommand}
   */
  deleteTransitGatewayPolicyTableEntry(
    args: DeleteTransitGatewayPolicyTableEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayPolicyTableEntryCommandOutput>;
  deleteTransitGatewayPolicyTableEntry(
    args: DeleteTransitGatewayPolicyTableEntryCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayPolicyTableEntryCommandOutput) => void
  ): void;
  deleteTransitGatewayPolicyTableEntry(
    args: DeleteTransitGatewayPolicyTableEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayPolicyTableEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayPrefixListReferenceCommand}
   */
  deleteTransitGatewayPrefixListReference(
    args: DeleteTransitGatewayPrefixListReferenceCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayPrefixListReferenceCommandOutput>;
  deleteTransitGatewayPrefixListReference(
    args: DeleteTransitGatewayPrefixListReferenceCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayPrefixListReferenceCommandOutput) => void
  ): void;
  deleteTransitGatewayPrefixListReference(
    args: DeleteTransitGatewayPrefixListReferenceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayPrefixListReferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayRouteCommand}
   */
  deleteTransitGatewayRoute(
    args: DeleteTransitGatewayRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayRouteCommandOutput>;
  deleteTransitGatewayRoute(
    args: DeleteTransitGatewayRouteCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayRouteCommandOutput) => void
  ): void;
  deleteTransitGatewayRoute(
    args: DeleteTransitGatewayRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayRouteTableCommand}
   */
  deleteTransitGatewayRouteTable(
    args: DeleteTransitGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayRouteTableCommandOutput>;
  deleteTransitGatewayRouteTable(
    args: DeleteTransitGatewayRouteTableCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayRouteTableCommandOutput) => void
  ): void;
  deleteTransitGatewayRouteTable(
    args: DeleteTransitGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayRouteTableAnnouncementCommand}
   */
  deleteTransitGatewayRouteTableAnnouncement(
    args: DeleteTransitGatewayRouteTableAnnouncementCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayRouteTableAnnouncementCommandOutput>;
  deleteTransitGatewayRouteTableAnnouncement(
    args: DeleteTransitGatewayRouteTableAnnouncementCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayRouteTableAnnouncementCommandOutput) => void
  ): void;
  deleteTransitGatewayRouteTableAnnouncement(
    args: DeleteTransitGatewayRouteTableAnnouncementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayRouteTableAnnouncementCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTransitGatewayVpcAttachmentCommand}
   */
  deleteTransitGatewayVpcAttachment(
    args: DeleteTransitGatewayVpcAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteTransitGatewayVpcAttachmentCommandOutput>;
  deleteTransitGatewayVpcAttachment(
    args: DeleteTransitGatewayVpcAttachmentCommandInput,
    cb: (err: any, data?: DeleteTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;
  deleteTransitGatewayVpcAttachment(
    args: DeleteTransitGatewayVpcAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVerifiedAccessEndpointCommand}
   */
  deleteVerifiedAccessEndpoint(
    args: DeleteVerifiedAccessEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVerifiedAccessEndpointCommandOutput>;
  deleteVerifiedAccessEndpoint(
    args: DeleteVerifiedAccessEndpointCommandInput,
    cb: (err: any, data?: DeleteVerifiedAccessEndpointCommandOutput) => void
  ): void;
  deleteVerifiedAccessEndpoint(
    args: DeleteVerifiedAccessEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVerifiedAccessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVerifiedAccessGroupCommand}
   */
  deleteVerifiedAccessGroup(
    args: DeleteVerifiedAccessGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVerifiedAccessGroupCommandOutput>;
  deleteVerifiedAccessGroup(
    args: DeleteVerifiedAccessGroupCommandInput,
    cb: (err: any, data?: DeleteVerifiedAccessGroupCommandOutput) => void
  ): void;
  deleteVerifiedAccessGroup(
    args: DeleteVerifiedAccessGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVerifiedAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVerifiedAccessInstanceCommand}
   */
  deleteVerifiedAccessInstance(
    args: DeleteVerifiedAccessInstanceCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVerifiedAccessInstanceCommandOutput>;
  deleteVerifiedAccessInstance(
    args: DeleteVerifiedAccessInstanceCommandInput,
    cb: (err: any, data?: DeleteVerifiedAccessInstanceCommandOutput) => void
  ): void;
  deleteVerifiedAccessInstance(
    args: DeleteVerifiedAccessInstanceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVerifiedAccessInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVerifiedAccessTrustProviderCommand}
   */
  deleteVerifiedAccessTrustProvider(
    args: DeleteVerifiedAccessTrustProviderCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVerifiedAccessTrustProviderCommandOutput>;
  deleteVerifiedAccessTrustProvider(
    args: DeleteVerifiedAccessTrustProviderCommandInput,
    cb: (err: any, data?: DeleteVerifiedAccessTrustProviderCommandOutput) => void
  ): void;
  deleteVerifiedAccessTrustProvider(
    args: DeleteVerifiedAccessTrustProviderCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVerifiedAccessTrustProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualEdgeNetworkGatewayCommand}
   */
  deleteVirtualEdgeNetworkGateway(
    args: DeleteVirtualEdgeNetworkGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVirtualEdgeNetworkGatewayCommandOutput>;
  deleteVirtualEdgeNetworkGateway(
    args: DeleteVirtualEdgeNetworkGatewayCommandInput,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayCommandOutput) => void
  ): void;
  deleteVirtualEdgeNetworkGateway(
    args: DeleteVirtualEdgeNetworkGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand}
   */
  deleteVirtualEdgeNetworkGatewayAllowedAdvertisement(
    args: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput>;
  deleteVirtualEdgeNetworkGatewayAllowedAdvertisement(
    args: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput) => void
  ): void;
  deleteVirtualEdgeNetworkGatewayAllowedAdvertisement(
    args: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualEdgeNetworkGatewayRoutesCommand}
   */
  deleteVirtualEdgeNetworkGatewayRoutes(
    args: DeleteVirtualEdgeNetworkGatewayRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput>;
  deleteVirtualEdgeNetworkGatewayRoutes(
    args: DeleteVirtualEdgeNetworkGatewayRoutesCommandInput,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput) => void
  ): void;
  deleteVirtualEdgeNetworkGatewayRoutes(
    args: DeleteVirtualEdgeNetworkGatewayRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommand}
   */
  deleteVirtualEdgeNetworkGatewayRouteTable(
    args: DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput>;
  deleteVirtualEdgeNetworkGatewayRouteTable(
    args: DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput) => void
  ): void;
  deleteVirtualEdgeNetworkGatewayRouteTable(
    args: DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand}
   */
  deleteVirtualEdgeNetworkGatewayRouteTableAssociation(
    args: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput>;
  deleteVirtualEdgeNetworkGatewayRouteTableAssociation(
    args: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput) => void
  ): void;
  deleteVirtualEdgeNetworkGatewayRouteTableAssociation(
    args: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVirtualEdgeNetworkRouteServerPeerCommand}
   */
  deleteVirtualEdgeNetworkRouteServerPeer(
    args: DeleteVirtualEdgeNetworkRouteServerPeerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput>;
  deleteVirtualEdgeNetworkRouteServerPeer(
    args: DeleteVirtualEdgeNetworkRouteServerPeerCommandInput,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput) => void
  ): void;
  deleteVirtualEdgeNetworkRouteServerPeer(
    args: DeleteVirtualEdgeNetworkRouteServerPeerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVirtualEdgeNetworkRouteServerPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVolumeCommand}
   */
  deleteVolume(
    args: DeleteVolumeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVolumeCommandOutput>;
  deleteVolume(
    args: DeleteVolumeCommandInput,
    cb: (err: any, data?: DeleteVolumeCommandOutput) => void
  ): void;
  deleteVolume(
    args: DeleteVolumeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcCommand}
   */
  deleteVpc(
    args: DeleteVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcCommandOutput>;
  deleteVpc(
    args: DeleteVpcCommandInput,
    cb: (err: any, data?: DeleteVpcCommandOutput) => void
  ): void;
  deleteVpc(
    args: DeleteVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcBlockPublicAccessExclusionCommand}
   */
  deleteVpcBlockPublicAccessExclusion(
    args: DeleteVpcBlockPublicAccessExclusionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcBlockPublicAccessExclusionCommandOutput>;
  deleteVpcBlockPublicAccessExclusion(
    args: DeleteVpcBlockPublicAccessExclusionCommandInput,
    cb: (err: any, data?: DeleteVpcBlockPublicAccessExclusionCommandOutput) => void
  ): void;
  deleteVpcBlockPublicAccessExclusion(
    args: DeleteVpcBlockPublicAccessExclusionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcBlockPublicAccessExclusionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcEncryptionControlCommand}
   */
  deleteVpcEncryptionControl(
    args: DeleteVpcEncryptionControlCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcEncryptionControlCommandOutput>;
  deleteVpcEncryptionControl(
    args: DeleteVpcEncryptionControlCommandInput,
    cb: (err: any, data?: DeleteVpcEncryptionControlCommandOutput) => void
  ): void;
  deleteVpcEncryptionControl(
    args: DeleteVpcEncryptionControlCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcEncryptionControlCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcEndpointConnectionNotificationsCommand}
   */
  deleteVpcEndpointConnectionNotifications(
    args: DeleteVpcEndpointConnectionNotificationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcEndpointConnectionNotificationsCommandOutput>;
  deleteVpcEndpointConnectionNotifications(
    args: DeleteVpcEndpointConnectionNotificationsCommandInput,
    cb: (err: any, data?: DeleteVpcEndpointConnectionNotificationsCommandOutput) => void
  ): void;
  deleteVpcEndpointConnectionNotifications(
    args: DeleteVpcEndpointConnectionNotificationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcEndpointConnectionNotificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcEndpointsCommand}
   */
  deleteVpcEndpoints(
    args: DeleteVpcEndpointsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcEndpointsCommandOutput>;
  deleteVpcEndpoints(
    args: DeleteVpcEndpointsCommandInput,
    cb: (err: any, data?: DeleteVpcEndpointsCommandOutput) => void
  ): void;
  deleteVpcEndpoints(
    args: DeleteVpcEndpointsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcEndpointServiceConfigurationsCommand}
   */
  deleteVpcEndpointServiceConfigurations(
    args: DeleteVpcEndpointServiceConfigurationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcEndpointServiceConfigurationsCommandOutput>;
  deleteVpcEndpointServiceConfigurations(
    args: DeleteVpcEndpointServiceConfigurationsCommandInput,
    cb: (err: any, data?: DeleteVpcEndpointServiceConfigurationsCommandOutput) => void
  ): void;
  deleteVpcEndpointServiceConfigurations(
    args: DeleteVpcEndpointServiceConfigurationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcEndpointServiceConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpcPeeringConnectionCommand}
   */
  deleteVpcPeeringConnection(
    args: DeleteVpcPeeringConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpcPeeringConnectionCommandOutput>;
  deleteVpcPeeringConnection(
    args: DeleteVpcPeeringConnectionCommandInput,
    cb: (err: any, data?: DeleteVpcPeeringConnectionCommandOutput) => void
  ): void;
  deleteVpcPeeringConnection(
    args: DeleteVpcPeeringConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpcPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpnConcentratorCommand}
   */
  deleteVpnConcentrator(
    args: DeleteVpnConcentratorCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpnConcentratorCommandOutput>;
  deleteVpnConcentrator(
    args: DeleteVpnConcentratorCommandInput,
    cb: (err: any, data?: DeleteVpnConcentratorCommandOutput) => void
  ): void;
  deleteVpnConcentrator(
    args: DeleteVpnConcentratorCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpnConcentratorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpnConnectionCommand}
   */
  deleteVpnConnection(
    args: DeleteVpnConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpnConnectionCommandOutput>;
  deleteVpnConnection(
    args: DeleteVpnConnectionCommandInput,
    cb: (err: any, data?: DeleteVpnConnectionCommandOutput) => void
  ): void;
  deleteVpnConnection(
    args: DeleteVpnConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpnConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpnConnectionRouteCommand}
   */
  deleteVpnConnectionRoute(
    args: DeleteVpnConnectionRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpnConnectionRouteCommandOutput>;
  deleteVpnConnectionRoute(
    args: DeleteVpnConnectionRouteCommandInput,
    cb: (err: any, data?: DeleteVpnConnectionRouteCommandOutput) => void
  ): void;
  deleteVpnConnectionRoute(
    args: DeleteVpnConnectionRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpnConnectionRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteVpnGatewayCommand}
   */
  deleteVpnGateway(
    args: DeleteVpnGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeleteVpnGatewayCommandOutput>;
  deleteVpnGateway(
    args: DeleteVpnGatewayCommandInput,
    cb: (err: any, data?: DeleteVpnGatewayCommandOutput) => void
  ): void;
  deleteVpnGateway(
    args: DeleteVpnGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeleteVpnGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprovisionByoipCidrCommand}
   */
  deprovisionByoipCidr(
    args: DeprovisionByoipCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeprovisionByoipCidrCommandOutput>;
  deprovisionByoipCidr(
    args: DeprovisionByoipCidrCommandInput,
    cb: (err: any, data?: DeprovisionByoipCidrCommandOutput) => void
  ): void;
  deprovisionByoipCidr(
    args: DeprovisionByoipCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeprovisionByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprovisionIpamByoasnCommand}
   */
  deprovisionIpamByoasn(
    args: DeprovisionIpamByoasnCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeprovisionIpamByoasnCommandOutput>;
  deprovisionIpamByoasn(
    args: DeprovisionIpamByoasnCommandInput,
    cb: (err: any, data?: DeprovisionIpamByoasnCommandOutput) => void
  ): void;
  deprovisionIpamByoasn(
    args: DeprovisionIpamByoasnCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeprovisionIpamByoasnCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprovisionIpamPoolCidrCommand}
   */
  deprovisionIpamPoolCidr(
    args: DeprovisionIpamPoolCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeprovisionIpamPoolCidrCommandOutput>;
  deprovisionIpamPoolCidr(
    args: DeprovisionIpamPoolCidrCommandInput,
    cb: (err: any, data?: DeprovisionIpamPoolCidrCommandOutput) => void
  ): void;
  deprovisionIpamPoolCidr(
    args: DeprovisionIpamPoolCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeprovisionIpamPoolCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprovisionPublicIpv4PoolCidrCommand}
   */
  deprovisionPublicIpv4PoolCidr(
    args: DeprovisionPublicIpv4PoolCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeprovisionPublicIpv4PoolCidrCommandOutput>;
  deprovisionPublicIpv4PoolCidr(
    args: DeprovisionPublicIpv4PoolCidrCommandInput,
    cb: (err: any, data?: DeprovisionPublicIpv4PoolCidrCommandOutput) => void
  ): void;
  deprovisionPublicIpv4PoolCidr(
    args: DeprovisionPublicIpv4PoolCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeprovisionPublicIpv4PoolCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterImageCommand}
   */
  deregisterImage(
    args: DeregisterImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeregisterImageCommandOutput>;
  deregisterImage(
    args: DeregisterImageCommandInput,
    cb: (err: any, data?: DeregisterImageCommandOutput) => void
  ): void;
  deregisterImage(
    args: DeregisterImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeregisterImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterInstanceEventNotificationAttributesCommand}
   */
  deregisterInstanceEventNotificationAttributes(
    args: DeregisterInstanceEventNotificationAttributesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeregisterInstanceEventNotificationAttributesCommandOutput>;
  deregisterInstanceEventNotificationAttributes(
    args: DeregisterInstanceEventNotificationAttributesCommandInput,
    cb: (err: any, data?: DeregisterInstanceEventNotificationAttributesCommandOutput) => void
  ): void;
  deregisterInstanceEventNotificationAttributes(
    args: DeregisterInstanceEventNotificationAttributesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeregisterInstanceEventNotificationAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterTransitGatewayMulticastGroupMembersCommand}
   */
  deregisterTransitGatewayMulticastGroupMembers(): Promise<DeregisterTransitGatewayMulticastGroupMembersCommandOutput>;
  deregisterTransitGatewayMulticastGroupMembers(
    args: DeregisterTransitGatewayMulticastGroupMembersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeregisterTransitGatewayMulticastGroupMembersCommandOutput>;
  deregisterTransitGatewayMulticastGroupMembers(
    args: DeregisterTransitGatewayMulticastGroupMembersCommandInput,
    cb: (err: any, data?: DeregisterTransitGatewayMulticastGroupMembersCommandOutput) => void
  ): void;
  deregisterTransitGatewayMulticastGroupMembers(
    args: DeregisterTransitGatewayMulticastGroupMembersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeregisterTransitGatewayMulticastGroupMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterTransitGatewayMulticastGroupSourcesCommand}
   */
  deregisterTransitGatewayMulticastGroupSources(): Promise<DeregisterTransitGatewayMulticastGroupSourcesCommandOutput>;
  deregisterTransitGatewayMulticastGroupSources(
    args: DeregisterTransitGatewayMulticastGroupSourcesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DeregisterTransitGatewayMulticastGroupSourcesCommandOutput>;
  deregisterTransitGatewayMulticastGroupSources(
    args: DeregisterTransitGatewayMulticastGroupSourcesCommandInput,
    cb: (err: any, data?: DeregisterTransitGatewayMulticastGroupSourcesCommandOutput) => void
  ): void;
  deregisterTransitGatewayMulticastGroupSources(
    args: DeregisterTransitGatewayMulticastGroupSourcesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DeregisterTransitGatewayMulticastGroupSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountAttributesCommand}
   */
  describeAccountAttributes(): Promise<DescribeAccountAttributesCommandOutput>;
  describeAccountAttributes(
    args: DescribeAccountAttributesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAccountAttributesCommandOutput>;
  describeAccountAttributes(
    args: DescribeAccountAttributesCommandInput,
    cb: (err: any, data?: DescribeAccountAttributesCommandOutput) => void
  ): void;
  describeAccountAttributes(
    args: DescribeAccountAttributesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAccountAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAccountVpcEncryptionControlCommand}
   */
  describeAccountVpcEncryptionControl(): Promise<DescribeAccountVpcEncryptionControlCommandOutput>;
  describeAccountVpcEncryptionControl(
    args: DescribeAccountVpcEncryptionControlCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAccountVpcEncryptionControlCommandOutput>;
  describeAccountVpcEncryptionControl(
    args: DescribeAccountVpcEncryptionControlCommandInput,
    cb: (err: any, data?: DescribeAccountVpcEncryptionControlCommandOutput) => void
  ): void;
  describeAccountVpcEncryptionControl(
    args: DescribeAccountVpcEncryptionControlCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAccountVpcEncryptionControlCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddressesCommand}
   */
  describeAddresses(): Promise<DescribeAddressesCommandOutput>;
  describeAddresses(
    args: DescribeAddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAddressesCommandOutput>;
  describeAddresses(
    args: DescribeAddressesCommandInput,
    cb: (err: any, data?: DescribeAddressesCommandOutput) => void
  ): void;
  describeAddresses(
    args: DescribeAddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddressesAttributeCommand}
   */
  describeAddressesAttribute(): Promise<DescribeAddressesAttributeCommandOutput>;
  describeAddressesAttribute(
    args: DescribeAddressesAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAddressesAttributeCommandOutput>;
  describeAddressesAttribute(
    args: DescribeAddressesAttributeCommandInput,
    cb: (err: any, data?: DescribeAddressesAttributeCommandOutput) => void
  ): void;
  describeAddressesAttribute(
    args: DescribeAddressesAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAddressesAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddressTransfersCommand}
   */
  describeAddressTransfers(): Promise<DescribeAddressTransfersCommandOutput>;
  describeAddressTransfers(
    args: DescribeAddressTransfersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAddressTransfersCommandOutput>;
  describeAddressTransfers(
    args: DescribeAddressTransfersCommandInput,
    cb: (err: any, data?: DescribeAddressTransfersCommandOutput) => void
  ): void;
  describeAddressTransfers(
    args: DescribeAddressTransfersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAddressTransfersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAggregateIdFormatCommand}
   */
  describeAggregateIdFormat(): Promise<DescribeAggregateIdFormatCommandOutput>;
  describeAggregateIdFormat(
    args: DescribeAggregateIdFormatCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAggregateIdFormatCommandOutput>;
  describeAggregateIdFormat(
    args: DescribeAggregateIdFormatCommandInput,
    cb: (err: any, data?: DescribeAggregateIdFormatCommandOutput) => void
  ): void;
  describeAggregateIdFormat(
    args: DescribeAggregateIdFormatCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAggregateIdFormatCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationStatusCommand}
   */
  describeApplicationStatus(): Promise<DescribeApplicationStatusCommandOutput>;
  describeApplicationStatus(
    args: DescribeApplicationStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeApplicationStatusCommandOutput>;
  describeApplicationStatus(
    args: DescribeApplicationStatusCommandInput,
    cb: (err: any, data?: DescribeApplicationStatusCommandOutput) => void
  ): void;
  describeApplicationStatus(
    args: DescribeApplicationStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeApplicationStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationStatusCheckAssociationsCommand}
   */
  describeApplicationStatusCheckAssociations(): Promise<DescribeApplicationStatusCheckAssociationsCommandOutput>;
  describeApplicationStatusCheckAssociations(
    args: DescribeApplicationStatusCheckAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeApplicationStatusCheckAssociationsCommandOutput>;
  describeApplicationStatusCheckAssociations(
    args: DescribeApplicationStatusCheckAssociationsCommandInput,
    cb: (err: any, data?: DescribeApplicationStatusCheckAssociationsCommandOutput) => void
  ): void;
  describeApplicationStatusCheckAssociations(
    args: DescribeApplicationStatusCheckAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeApplicationStatusCheckAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeApplicationStatusChecksCommand}
   */
  describeApplicationStatusChecks(): Promise<DescribeApplicationStatusChecksCommandOutput>;
  describeApplicationStatusChecks(
    args: DescribeApplicationStatusChecksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeApplicationStatusChecksCommandOutput>;
  describeApplicationStatusChecks(
    args: DescribeApplicationStatusChecksCommandInput,
    cb: (err: any, data?: DescribeApplicationStatusChecksCommandOutput) => void
  ): void;
  describeApplicationStatusChecks(
    args: DescribeApplicationStatusChecksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeApplicationStatusChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAvailabilityZonesCommand}
   */
  describeAvailabilityZones(): Promise<DescribeAvailabilityZonesCommandOutput>;
  describeAvailabilityZones(
    args: DescribeAvailabilityZonesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAvailabilityZonesCommandOutput>;
  describeAvailabilityZones(
    args: DescribeAvailabilityZonesCommandInput,
    cb: (err: any, data?: DescribeAvailabilityZonesCommandOutput) => void
  ): void;
  describeAvailabilityZones(
    args: DescribeAvailabilityZonesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAvailabilityZonesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAwsNetworkPerformanceMetricSubscriptionsCommand}
   */
  describeAwsNetworkPerformanceMetricSubscriptions(): Promise<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput>;
  describeAwsNetworkPerformanceMetricSubscriptions(
    args: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput>;
  describeAwsNetworkPerformanceMetricSubscriptions(
    args: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
    cb: (err: any, data?: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput) => void
  ): void;
  describeAwsNetworkPerformanceMetricSubscriptions(
    args: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeBundleTasksCommand}
   */
  describeBundleTasks(): Promise<DescribeBundleTasksCommandOutput>;
  describeBundleTasks(
    args: DescribeBundleTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeBundleTasksCommandOutput>;
  describeBundleTasks(
    args: DescribeBundleTasksCommandInput,
    cb: (err: any, data?: DescribeBundleTasksCommandOutput) => void
  ): void;
  describeBundleTasks(
    args: DescribeBundleTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeBundleTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeByoipCidrsCommand}
   */
  describeByoipCidrs(
    args: DescribeByoipCidrsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeByoipCidrsCommandOutput>;
  describeByoipCidrs(
    args: DescribeByoipCidrsCommandInput,
    cb: (err: any, data?: DescribeByoipCidrsCommandOutput) => void
  ): void;
  describeByoipCidrs(
    args: DescribeByoipCidrsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeByoipCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityBlockExtensionHistoryCommand}
   */
  describeCapacityBlockExtensionHistory(): Promise<DescribeCapacityBlockExtensionHistoryCommandOutput>;
  describeCapacityBlockExtensionHistory(
    args: DescribeCapacityBlockExtensionHistoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityBlockExtensionHistoryCommandOutput>;
  describeCapacityBlockExtensionHistory(
    args: DescribeCapacityBlockExtensionHistoryCommandInput,
    cb: (err: any, data?: DescribeCapacityBlockExtensionHistoryCommandOutput) => void
  ): void;
  describeCapacityBlockExtensionHistory(
    args: DescribeCapacityBlockExtensionHistoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityBlockExtensionHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityBlockExtensionOfferingsCommand}
   */
  describeCapacityBlockExtensionOfferings(
    args: DescribeCapacityBlockExtensionOfferingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityBlockExtensionOfferingsCommandOutput>;
  describeCapacityBlockExtensionOfferings(
    args: DescribeCapacityBlockExtensionOfferingsCommandInput,
    cb: (err: any, data?: DescribeCapacityBlockExtensionOfferingsCommandOutput) => void
  ): void;
  describeCapacityBlockExtensionOfferings(
    args: DescribeCapacityBlockExtensionOfferingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityBlockExtensionOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityBlockOfferingsCommand}
   */
  describeCapacityBlockOfferings(
    args: DescribeCapacityBlockOfferingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityBlockOfferingsCommandOutput>;
  describeCapacityBlockOfferings(
    args: DescribeCapacityBlockOfferingsCommandInput,
    cb: (err: any, data?: DescribeCapacityBlockOfferingsCommandOutput) => void
  ): void;
  describeCapacityBlockOfferings(
    args: DescribeCapacityBlockOfferingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityBlockOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityBlocksCommand}
   */
  describeCapacityBlocks(): Promise<DescribeCapacityBlocksCommandOutput>;
  describeCapacityBlocks(
    args: DescribeCapacityBlocksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityBlocksCommandOutput>;
  describeCapacityBlocks(
    args: DescribeCapacityBlocksCommandInput,
    cb: (err: any, data?: DescribeCapacityBlocksCommandOutput) => void
  ): void;
  describeCapacityBlocks(
    args: DescribeCapacityBlocksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityBlocksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityBlockStatusCommand}
   */
  describeCapacityBlockStatus(): Promise<DescribeCapacityBlockStatusCommandOutput>;
  describeCapacityBlockStatus(
    args: DescribeCapacityBlockStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityBlockStatusCommandOutput>;
  describeCapacityBlockStatus(
    args: DescribeCapacityBlockStatusCommandInput,
    cb: (err: any, data?: DescribeCapacityBlockStatusCommandOutput) => void
  ): void;
  describeCapacityBlockStatus(
    args: DescribeCapacityBlockStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityBlockStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityManagerDataExportsCommand}
   */
  describeCapacityManagerDataExports(): Promise<DescribeCapacityManagerDataExportsCommandOutput>;
  describeCapacityManagerDataExports(
    args: DescribeCapacityManagerDataExportsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityManagerDataExportsCommandOutput>;
  describeCapacityManagerDataExports(
    args: DescribeCapacityManagerDataExportsCommandInput,
    cb: (err: any, data?: DescribeCapacityManagerDataExportsCommandOutput) => void
  ): void;
  describeCapacityManagerDataExports(
    args: DescribeCapacityManagerDataExportsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityManagerDataExportsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationBillingRequestsCommand}
   */
  describeCapacityReservationBillingRequests(
    args: DescribeCapacityReservationBillingRequestsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityReservationBillingRequestsCommandOutput>;
  describeCapacityReservationBillingRequests(
    args: DescribeCapacityReservationBillingRequestsCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationBillingRequestsCommandOutput) => void
  ): void;
  describeCapacityReservationBillingRequests(
    args: DescribeCapacityReservationBillingRequestsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationBillingRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationCancellationQuotesCommand}
   */
  describeCapacityReservationCancellationQuotes(): Promise<DescribeCapacityReservationCancellationQuotesCommandOutput>;
  describeCapacityReservationCancellationQuotes(
    args: DescribeCapacityReservationCancellationQuotesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityReservationCancellationQuotesCommandOutput>;
  describeCapacityReservationCancellationQuotes(
    args: DescribeCapacityReservationCancellationQuotesCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationCancellationQuotesCommandOutput) => void
  ): void;
  describeCapacityReservationCancellationQuotes(
    args: DescribeCapacityReservationCancellationQuotesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationCancellationQuotesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationDateChangeQuotesCommand}
   */
  describeCapacityReservationDateChangeQuotes(): Promise<DescribeCapacityReservationDateChangeQuotesCommandOutput>;
  describeCapacityReservationDateChangeQuotes(
    args: DescribeCapacityReservationDateChangeQuotesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityReservationDateChangeQuotesCommandOutput>;
  describeCapacityReservationDateChangeQuotes(
    args: DescribeCapacityReservationDateChangeQuotesCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationDateChangeQuotesCommandOutput) => void
  ): void;
  describeCapacityReservationDateChangeQuotes(
    args: DescribeCapacityReservationDateChangeQuotesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationDateChangeQuotesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationFleetsCommand}
   */
  describeCapacityReservationFleets(): Promise<DescribeCapacityReservationFleetsCommandOutput>;
  describeCapacityReservationFleets(
    args: DescribeCapacityReservationFleetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityReservationFleetsCommandOutput>;
  describeCapacityReservationFleets(
    args: DescribeCapacityReservationFleetsCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationFleetsCommandOutput) => void
  ): void;
  describeCapacityReservationFleets(
    args: DescribeCapacityReservationFleetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationsCommand}
   */
  describeCapacityReservations(): Promise<DescribeCapacityReservationsCommandOutput>;
  describeCapacityReservations(
    args: DescribeCapacityReservationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityReservationsCommandOutput>;
  describeCapacityReservations(
    args: DescribeCapacityReservationsCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationsCommandOutput) => void
  ): void;
  describeCapacityReservations(
    args: DescribeCapacityReservationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCapacityReservationTopologyCommand}
   */
  describeCapacityReservationTopology(): Promise<DescribeCapacityReservationTopologyCommandOutput>;
  describeCapacityReservationTopology(
    args: DescribeCapacityReservationTopologyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCapacityReservationTopologyCommandOutput>;
  describeCapacityReservationTopology(
    args: DescribeCapacityReservationTopologyCommandInput,
    cb: (err: any, data?: DescribeCapacityReservationTopologyCommandOutput) => void
  ): void;
  describeCapacityReservationTopology(
    args: DescribeCapacityReservationTopologyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCapacityReservationTopologyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCarrierGatewaysCommand}
   */
  describeCarrierGateways(): Promise<DescribeCarrierGatewaysCommandOutput>;
  describeCarrierGateways(
    args: DescribeCarrierGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCarrierGatewaysCommandOutput>;
  describeCarrierGateways(
    args: DescribeCarrierGatewaysCommandInput,
    cb: (err: any, data?: DescribeCarrierGatewaysCommandOutput) => void
  ): void;
  describeCarrierGateways(
    args: DescribeCarrierGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCarrierGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClassicLinkInstancesCommand}
   */
  describeClassicLinkInstances(): Promise<DescribeClassicLinkInstancesCommandOutput>;
  describeClassicLinkInstances(
    args: DescribeClassicLinkInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeClassicLinkInstancesCommandOutput>;
  describeClassicLinkInstances(
    args: DescribeClassicLinkInstancesCommandInput,
    cb: (err: any, data?: DescribeClassicLinkInstancesCommandOutput) => void
  ): void;
  describeClassicLinkInstances(
    args: DescribeClassicLinkInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeClassicLinkInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientVpnAuthorizationRulesCommand}
   */
  describeClientVpnAuthorizationRules(
    args: DescribeClientVpnAuthorizationRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeClientVpnAuthorizationRulesCommandOutput>;
  describeClientVpnAuthorizationRules(
    args: DescribeClientVpnAuthorizationRulesCommandInput,
    cb: (err: any, data?: DescribeClientVpnAuthorizationRulesCommandOutput) => void
  ): void;
  describeClientVpnAuthorizationRules(
    args: DescribeClientVpnAuthorizationRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeClientVpnAuthorizationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientVpnConnectionsCommand}
   */
  describeClientVpnConnections(
    args: DescribeClientVpnConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeClientVpnConnectionsCommandOutput>;
  describeClientVpnConnections(
    args: DescribeClientVpnConnectionsCommandInput,
    cb: (err: any, data?: DescribeClientVpnConnectionsCommandOutput) => void
  ): void;
  describeClientVpnConnections(
    args: DescribeClientVpnConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeClientVpnConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientVpnEndpointsCommand}
   */
  describeClientVpnEndpoints(): Promise<DescribeClientVpnEndpointsCommandOutput>;
  describeClientVpnEndpoints(
    args: DescribeClientVpnEndpointsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeClientVpnEndpointsCommandOutput>;
  describeClientVpnEndpoints(
    args: DescribeClientVpnEndpointsCommandInput,
    cb: (err: any, data?: DescribeClientVpnEndpointsCommandOutput) => void
  ): void;
  describeClientVpnEndpoints(
    args: DescribeClientVpnEndpointsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeClientVpnEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientVpnRoutesCommand}
   */
  describeClientVpnRoutes(
    args: DescribeClientVpnRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeClientVpnRoutesCommandOutput>;
  describeClientVpnRoutes(
    args: DescribeClientVpnRoutesCommandInput,
    cb: (err: any, data?: DescribeClientVpnRoutesCommandOutput) => void
  ): void;
  describeClientVpnRoutes(
    args: DescribeClientVpnRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeClientVpnRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeClientVpnTargetNetworksCommand}
   */
  describeClientVpnTargetNetworks(
    args: DescribeClientVpnTargetNetworksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeClientVpnTargetNetworksCommandOutput>;
  describeClientVpnTargetNetworks(
    args: DescribeClientVpnTargetNetworksCommandInput,
    cb: (err: any, data?: DescribeClientVpnTargetNetworksCommandOutput) => void
  ): void;
  describeClientVpnTargetNetworks(
    args: DescribeClientVpnTargetNetworksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeClientVpnTargetNetworksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCoipPoolsCommand}
   */
  describeCoipPools(): Promise<DescribeCoipPoolsCommandOutput>;
  describeCoipPools(
    args: DescribeCoipPoolsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCoipPoolsCommandOutput>;
  describeCoipPools(
    args: DescribeCoipPoolsCommandInput,
    cb: (err: any, data?: DescribeCoipPoolsCommandOutput) => void
  ): void;
  describeCoipPools(
    args: DescribeCoipPoolsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCoipPoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeConversionTasksCommand}
   */
  describeConversionTasks(): Promise<DescribeConversionTasksCommandOutput>;
  describeConversionTasks(
    args: DescribeConversionTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeConversionTasksCommandOutput>;
  describeConversionTasks(
    args: DescribeConversionTasksCommandInput,
    cb: (err: any, data?: DescribeConversionTasksCommandOutput) => void
  ): void;
  describeConversionTasks(
    args: DescribeConversionTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeConversionTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomerGatewaysCommand}
   */
  describeCustomerGateways(): Promise<DescribeCustomerGatewaysCommandOutput>;
  describeCustomerGateways(
    args: DescribeCustomerGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeCustomerGatewaysCommandOutput>;
  describeCustomerGateways(
    args: DescribeCustomerGatewaysCommandInput,
    cb: (err: any, data?: DescribeCustomerGatewaysCommandOutput) => void
  ): void;
  describeCustomerGateways(
    args: DescribeCustomerGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeCustomerGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDeclarativePoliciesReportsCommand}
   */
  describeDeclarativePoliciesReports(): Promise<DescribeDeclarativePoliciesReportsCommandOutput>;
  describeDeclarativePoliciesReports(
    args: DescribeDeclarativePoliciesReportsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeDeclarativePoliciesReportsCommandOutput>;
  describeDeclarativePoliciesReports(
    args: DescribeDeclarativePoliciesReportsCommandInput,
    cb: (err: any, data?: DescribeDeclarativePoliciesReportsCommandOutput) => void
  ): void;
  describeDeclarativePoliciesReports(
    args: DescribeDeclarativePoliciesReportsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeDeclarativePoliciesReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDhcpOptionsCommand}
   */
  describeDhcpOptions(): Promise<DescribeDhcpOptionsCommandOutput>;
  describeDhcpOptions(
    args: DescribeDhcpOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeDhcpOptionsCommandOutput>;
  describeDhcpOptions(
    args: DescribeDhcpOptionsCommandInput,
    cb: (err: any, data?: DescribeDhcpOptionsCommandOutput) => void
  ): void;
  describeDhcpOptions(
    args: DescribeDhcpOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeDhcpOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEgressOnlyInternetGatewaysCommand}
   */
  describeEgressOnlyInternetGateways(): Promise<DescribeEgressOnlyInternetGatewaysCommandOutput>;
  describeEgressOnlyInternetGateways(
    args: DescribeEgressOnlyInternetGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeEgressOnlyInternetGatewaysCommandOutput>;
  describeEgressOnlyInternetGateways(
    args: DescribeEgressOnlyInternetGatewaysCommandInput,
    cb: (err: any, data?: DescribeEgressOnlyInternetGatewaysCommandOutput) => void
  ): void;
  describeEgressOnlyInternetGateways(
    args: DescribeEgressOnlyInternetGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeEgressOnlyInternetGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeElasticGpusCommand}
   */
  describeElasticGpus(): Promise<DescribeElasticGpusCommandOutput>;
  describeElasticGpus(
    args: DescribeElasticGpusCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeElasticGpusCommandOutput>;
  describeElasticGpus(
    args: DescribeElasticGpusCommandInput,
    cb: (err: any, data?: DescribeElasticGpusCommandOutput) => void
  ): void;
  describeElasticGpus(
    args: DescribeElasticGpusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeElasticGpusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeExportImageTasksCommand}
   */
  describeExportImageTasks(): Promise<DescribeExportImageTasksCommandOutput>;
  describeExportImageTasks(
    args: DescribeExportImageTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeExportImageTasksCommandOutput>;
  describeExportImageTasks(
    args: DescribeExportImageTasksCommandInput,
    cb: (err: any, data?: DescribeExportImageTasksCommandOutput) => void
  ): void;
  describeExportImageTasks(
    args: DescribeExportImageTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeExportImageTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeExportTasksCommand}
   */
  describeExportTasks(): Promise<DescribeExportTasksCommandOutput>;
  describeExportTasks(
    args: DescribeExportTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeExportTasksCommandOutput>;
  describeExportTasks(
    args: DescribeExportTasksCommandInput,
    cb: (err: any, data?: DescribeExportTasksCommandOutput) => void
  ): void;
  describeExportTasks(
    args: DescribeExportTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeExportTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFastLaunchImagesCommand}
   */
  describeFastLaunchImages(): Promise<DescribeFastLaunchImagesCommandOutput>;
  describeFastLaunchImages(
    args: DescribeFastLaunchImagesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFastLaunchImagesCommandOutput>;
  describeFastLaunchImages(
    args: DescribeFastLaunchImagesCommandInput,
    cb: (err: any, data?: DescribeFastLaunchImagesCommandOutput) => void
  ): void;
  describeFastLaunchImages(
    args: DescribeFastLaunchImagesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFastLaunchImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFastSnapshotRestoresCommand}
   */
  describeFastSnapshotRestores(): Promise<DescribeFastSnapshotRestoresCommandOutput>;
  describeFastSnapshotRestores(
    args: DescribeFastSnapshotRestoresCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFastSnapshotRestoresCommandOutput>;
  describeFastSnapshotRestores(
    args: DescribeFastSnapshotRestoresCommandInput,
    cb: (err: any, data?: DescribeFastSnapshotRestoresCommandOutput) => void
  ): void;
  describeFastSnapshotRestores(
    args: DescribeFastSnapshotRestoresCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFastSnapshotRestoresCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetHistoryCommand}
   */
  describeFleetHistory(
    args: DescribeFleetHistoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFleetHistoryCommandOutput>;
  describeFleetHistory(
    args: DescribeFleetHistoryCommandInput,
    cb: (err: any, data?: DescribeFleetHistoryCommandOutput) => void
  ): void;
  describeFleetHistory(
    args: DescribeFleetHistoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFleetHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetInstancesCommand}
   */
  describeFleetInstances(
    args: DescribeFleetInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFleetInstancesCommandOutput>;
  describeFleetInstances(
    args: DescribeFleetInstancesCommandInput,
    cb: (err: any, data?: DescribeFleetInstancesCommandOutput) => void
  ): void;
  describeFleetInstances(
    args: DescribeFleetInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFleetInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFleetsCommand}
   */
  describeFleets(): Promise<DescribeFleetsCommandOutput>;
  describeFleets(
    args: DescribeFleetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFleetsCommandOutput>;
  describeFleets(
    args: DescribeFleetsCommandInput,
    cb: (err: any, data?: DescribeFleetsCommandOutput) => void
  ): void;
  describeFleets(
    args: DescribeFleetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFleetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFlowLogsCommand}
   */
  describeFlowLogs(): Promise<DescribeFlowLogsCommandOutput>;
  describeFlowLogs(
    args: DescribeFlowLogsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFlowLogsCommandOutput>;
  describeFlowLogs(
    args: DescribeFlowLogsCommandInput,
    cb: (err: any, data?: DescribeFlowLogsCommandOutput) => void
  ): void;
  describeFlowLogs(
    args: DescribeFlowLogsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFlowLogsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFpgaImageAttributeCommand}
   */
  describeFpgaImageAttribute(
    args: DescribeFpgaImageAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFpgaImageAttributeCommandOutput>;
  describeFpgaImageAttribute(
    args: DescribeFpgaImageAttributeCommandInput,
    cb: (err: any, data?: DescribeFpgaImageAttributeCommandOutput) => void
  ): void;
  describeFpgaImageAttribute(
    args: DescribeFpgaImageAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFpgaImageAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFpgaImagesCommand}
   */
  describeFpgaImages(): Promise<DescribeFpgaImagesCommandOutput>;
  describeFpgaImages(
    args: DescribeFpgaImagesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeFpgaImagesCommandOutput>;
  describeFpgaImages(
    args: DescribeFpgaImagesCommandInput,
    cb: (err: any, data?: DescribeFpgaImagesCommandOutput) => void
  ): void;
  describeFpgaImages(
    args: DescribeFpgaImagesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeFpgaImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHostReservationOfferingsCommand}
   */
  describeHostReservationOfferings(): Promise<DescribeHostReservationOfferingsCommandOutput>;
  describeHostReservationOfferings(
    args: DescribeHostReservationOfferingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeHostReservationOfferingsCommandOutput>;
  describeHostReservationOfferings(
    args: DescribeHostReservationOfferingsCommandInput,
    cb: (err: any, data?: DescribeHostReservationOfferingsCommandOutput) => void
  ): void;
  describeHostReservationOfferings(
    args: DescribeHostReservationOfferingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeHostReservationOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHostReservationsCommand}
   */
  describeHostReservations(): Promise<DescribeHostReservationsCommandOutput>;
  describeHostReservations(
    args: DescribeHostReservationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeHostReservationsCommandOutput>;
  describeHostReservations(
    args: DescribeHostReservationsCommandInput,
    cb: (err: any, data?: DescribeHostReservationsCommandOutput) => void
  ): void;
  describeHostReservations(
    args: DescribeHostReservationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeHostReservationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeHostsCommand}
   */
  describeHosts(): Promise<DescribeHostsCommandOutput>;
  describeHosts(
    args: DescribeHostsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeHostsCommandOutput>;
  describeHosts(
    args: DescribeHostsCommandInput,
    cb: (err: any, data?: DescribeHostsCommandOutput) => void
  ): void;
  describeHosts(
    args: DescribeHostsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeHostsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIamInstanceProfileAssociationsCommand}
   */
  describeIamInstanceProfileAssociations(): Promise<DescribeIamInstanceProfileAssociationsCommandOutput>;
  describeIamInstanceProfileAssociations(
    args: DescribeIamInstanceProfileAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIamInstanceProfileAssociationsCommandOutput>;
  describeIamInstanceProfileAssociations(
    args: DescribeIamInstanceProfileAssociationsCommandInput,
    cb: (err: any, data?: DescribeIamInstanceProfileAssociationsCommandOutput) => void
  ): void;
  describeIamInstanceProfileAssociations(
    args: DescribeIamInstanceProfileAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIamInstanceProfileAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIdentityIdFormatCommand}
   */
  describeIdentityIdFormat(
    args: DescribeIdentityIdFormatCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIdentityIdFormatCommandOutput>;
  describeIdentityIdFormat(
    args: DescribeIdentityIdFormatCommandInput,
    cb: (err: any, data?: DescribeIdentityIdFormatCommandOutput) => void
  ): void;
  describeIdentityIdFormat(
    args: DescribeIdentityIdFormatCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIdentityIdFormatCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIdFormatCommand}
   */
  describeIdFormat(): Promise<DescribeIdFormatCommandOutput>;
  describeIdFormat(
    args: DescribeIdFormatCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIdFormatCommandOutput>;
  describeIdFormat(
    args: DescribeIdFormatCommandInput,
    cb: (err: any, data?: DescribeIdFormatCommandOutput) => void
  ): void;
  describeIdFormat(
    args: DescribeIdFormatCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIdFormatCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageAttributeCommand}
   */
  describeImageAttribute(
    args: DescribeImageAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImageAttributeCommandOutput>;
  describeImageAttribute(
    args: DescribeImageAttributeCommandInput,
    cb: (err: any, data?: DescribeImageAttributeCommandOutput) => void
  ): void;
  describeImageAttribute(
    args: DescribeImageAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImageAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageReferencesCommand}
   */
  describeImageReferences(
    args: DescribeImageReferencesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImageReferencesCommandOutput>;
  describeImageReferences(
    args: DescribeImageReferencesCommandInput,
    cb: (err: any, data?: DescribeImageReferencesCommandOutput) => void
  ): void;
  describeImageReferences(
    args: DescribeImageReferencesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImageReferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImagesCommand}
   */
  describeImages(): Promise<DescribeImagesCommandOutput>;
  describeImages(
    args: DescribeImagesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImagesCommandOutput>;
  describeImages(
    args: DescribeImagesCommandInput,
    cb: (err: any, data?: DescribeImagesCommandOutput) => void
  ): void;
  describeImages(
    args: DescribeImagesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImagesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageUsageReportEntriesCommand}
   */
  describeImageUsageReportEntries(): Promise<DescribeImageUsageReportEntriesCommandOutput>;
  describeImageUsageReportEntries(
    args: DescribeImageUsageReportEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImageUsageReportEntriesCommandOutput>;
  describeImageUsageReportEntries(
    args: DescribeImageUsageReportEntriesCommandInput,
    cb: (err: any, data?: DescribeImageUsageReportEntriesCommandOutput) => void
  ): void;
  describeImageUsageReportEntries(
    args: DescribeImageUsageReportEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImageUsageReportEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImageUsageReportsCommand}
   */
  describeImageUsageReports(): Promise<DescribeImageUsageReportsCommandOutput>;
  describeImageUsageReports(
    args: DescribeImageUsageReportsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImageUsageReportsCommandOutput>;
  describeImageUsageReports(
    args: DescribeImageUsageReportsCommandInput,
    cb: (err: any, data?: DescribeImageUsageReportsCommandOutput) => void
  ): void;
  describeImageUsageReports(
    args: DescribeImageUsageReportsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImageUsageReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImportImageTasksCommand}
   */
  describeImportImageTasks(): Promise<DescribeImportImageTasksCommandOutput>;
  describeImportImageTasks(
    args: DescribeImportImageTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImportImageTasksCommandOutput>;
  describeImportImageTasks(
    args: DescribeImportImageTasksCommandInput,
    cb: (err: any, data?: DescribeImportImageTasksCommandOutput) => void
  ): void;
  describeImportImageTasks(
    args: DescribeImportImageTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImportImageTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeImportSnapshotTasksCommand}
   */
  describeImportSnapshotTasks(): Promise<DescribeImportSnapshotTasksCommandOutput>;
  describeImportSnapshotTasks(
    args: DescribeImportSnapshotTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeImportSnapshotTasksCommandOutput>;
  describeImportSnapshotTasks(
    args: DescribeImportSnapshotTasksCommandInput,
    cb: (err: any, data?: DescribeImportSnapshotTasksCommandOutput) => void
  ): void;
  describeImportSnapshotTasks(
    args: DescribeImportSnapshotTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeImportSnapshotTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceAttributeCommand}
   */
  describeInstanceAttribute(
    args: DescribeInstanceAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceAttributeCommandOutput>;
  describeInstanceAttribute(
    args: DescribeInstanceAttributeCommandInput,
    cb: (err: any, data?: DescribeInstanceAttributeCommandOutput) => void
  ): void;
  describeInstanceAttribute(
    args: DescribeInstanceAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceConnectEndpointsCommand}
   */
  describeInstanceConnectEndpoints(): Promise<DescribeInstanceConnectEndpointsCommandOutput>;
  describeInstanceConnectEndpoints(
    args: DescribeInstanceConnectEndpointsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceConnectEndpointsCommandOutput>;
  describeInstanceConnectEndpoints(
    args: DescribeInstanceConnectEndpointsCommandInput,
    cb: (err: any, data?: DescribeInstanceConnectEndpointsCommandOutput) => void
  ): void;
  describeInstanceConnectEndpoints(
    args: DescribeInstanceConnectEndpointsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceConnectEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceCreditSpecificationsCommand}
   */
  describeInstanceCreditSpecifications(): Promise<DescribeInstanceCreditSpecificationsCommandOutput>;
  describeInstanceCreditSpecifications(
    args: DescribeInstanceCreditSpecificationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceCreditSpecificationsCommandOutput>;
  describeInstanceCreditSpecifications(
    args: DescribeInstanceCreditSpecificationsCommandInput,
    cb: (err: any, data?: DescribeInstanceCreditSpecificationsCommandOutput) => void
  ): void;
  describeInstanceCreditSpecifications(
    args: DescribeInstanceCreditSpecificationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceCreditSpecificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceEventNotificationAttributesCommand}
   */
  describeInstanceEventNotificationAttributes(): Promise<DescribeInstanceEventNotificationAttributesCommandOutput>;
  describeInstanceEventNotificationAttributes(
    args: DescribeInstanceEventNotificationAttributesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceEventNotificationAttributesCommandOutput>;
  describeInstanceEventNotificationAttributes(
    args: DescribeInstanceEventNotificationAttributesCommandInput,
    cb: (err: any, data?: DescribeInstanceEventNotificationAttributesCommandOutput) => void
  ): void;
  describeInstanceEventNotificationAttributes(
    args: DescribeInstanceEventNotificationAttributesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceEventNotificationAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceEventWindowsCommand}
   */
  describeInstanceEventWindows(): Promise<DescribeInstanceEventWindowsCommandOutput>;
  describeInstanceEventWindows(
    args: DescribeInstanceEventWindowsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceEventWindowsCommandOutput>;
  describeInstanceEventWindows(
    args: DescribeInstanceEventWindowsCommandInput,
    cb: (err: any, data?: DescribeInstanceEventWindowsCommandOutput) => void
  ): void;
  describeInstanceEventWindows(
    args: DescribeInstanceEventWindowsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceEventWindowsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceImageMetadataCommand}
   */
  describeInstanceImageMetadata(): Promise<DescribeInstanceImageMetadataCommandOutput>;
  describeInstanceImageMetadata(
    args: DescribeInstanceImageMetadataCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceImageMetadataCommandOutput>;
  describeInstanceImageMetadata(
    args: DescribeInstanceImageMetadataCommandInput,
    cb: (err: any, data?: DescribeInstanceImageMetadataCommandOutput) => void
  ): void;
  describeInstanceImageMetadata(
    args: DescribeInstanceImageMetadataCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceImageMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstancesCommand}
   */
  describeInstances(): Promise<DescribeInstancesCommandOutput>;
  describeInstances(
    args: DescribeInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstancesCommandOutput>;
  describeInstances(
    args: DescribeInstancesCommandInput,
    cb: (err: any, data?: DescribeInstancesCommandOutput) => void
  ): void;
  describeInstances(
    args: DescribeInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceSqlHaHistoryStatesCommand}
   */
  describeInstanceSqlHaHistoryStates(): Promise<DescribeInstanceSqlHaHistoryStatesCommandOutput>;
  describeInstanceSqlHaHistoryStates(
    args: DescribeInstanceSqlHaHistoryStatesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceSqlHaHistoryStatesCommandOutput>;
  describeInstanceSqlHaHistoryStates(
    args: DescribeInstanceSqlHaHistoryStatesCommandInput,
    cb: (err: any, data?: DescribeInstanceSqlHaHistoryStatesCommandOutput) => void
  ): void;
  describeInstanceSqlHaHistoryStates(
    args: DescribeInstanceSqlHaHistoryStatesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceSqlHaHistoryStatesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceSqlHaStatesCommand}
   */
  describeInstanceSqlHaStates(): Promise<DescribeInstanceSqlHaStatesCommandOutput>;
  describeInstanceSqlHaStates(
    args: DescribeInstanceSqlHaStatesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceSqlHaStatesCommandOutput>;
  describeInstanceSqlHaStates(
    args: DescribeInstanceSqlHaStatesCommandInput,
    cb: (err: any, data?: DescribeInstanceSqlHaStatesCommandOutput) => void
  ): void;
  describeInstanceSqlHaStates(
    args: DescribeInstanceSqlHaStatesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceSqlHaStatesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceStatusCommand}
   */
  describeInstanceStatus(): Promise<DescribeInstanceStatusCommandOutput>;
  describeInstanceStatus(
    args: DescribeInstanceStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceStatusCommandOutput>;
  describeInstanceStatus(
    args: DescribeInstanceStatusCommandInput,
    cb: (err: any, data?: DescribeInstanceStatusCommandOutput) => void
  ): void;
  describeInstanceStatus(
    args: DescribeInstanceStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceTopologyCommand}
   */
  describeInstanceTopology(): Promise<DescribeInstanceTopologyCommandOutput>;
  describeInstanceTopology(
    args: DescribeInstanceTopologyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceTopologyCommandOutput>;
  describeInstanceTopology(
    args: DescribeInstanceTopologyCommandInput,
    cb: (err: any, data?: DescribeInstanceTopologyCommandOutput) => void
  ): void;
  describeInstanceTopology(
    args: DescribeInstanceTopologyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceTopologyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceTypeOfferingsCommand}
   */
  describeInstanceTypeOfferings(): Promise<DescribeInstanceTypeOfferingsCommandOutput>;
  describeInstanceTypeOfferings(
    args: DescribeInstanceTypeOfferingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceTypeOfferingsCommandOutput>;
  describeInstanceTypeOfferings(
    args: DescribeInstanceTypeOfferingsCommandInput,
    cb: (err: any, data?: DescribeInstanceTypeOfferingsCommandOutput) => void
  ): void;
  describeInstanceTypeOfferings(
    args: DescribeInstanceTypeOfferingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceTypeOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInstanceTypesCommand}
   */
  describeInstanceTypes(): Promise<DescribeInstanceTypesCommandOutput>;
  describeInstanceTypes(
    args: DescribeInstanceTypesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInstanceTypesCommandOutput>;
  describeInstanceTypes(
    args: DescribeInstanceTypesCommandInput,
    cb: (err: any, data?: DescribeInstanceTypesCommandOutput) => void
  ): void;
  describeInstanceTypes(
    args: DescribeInstanceTypesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInstanceTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeInternetGatewaysCommand}
   */
  describeInternetGateways(): Promise<DescribeInternetGatewaysCommandOutput>;
  describeInternetGateways(
    args: DescribeInternetGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeInternetGatewaysCommandOutput>;
  describeInternetGateways(
    args: DescribeInternetGatewaysCommandInput,
    cb: (err: any, data?: DescribeInternetGatewaysCommandOutput) => void
  ): void;
  describeInternetGateways(
    args: DescribeInternetGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeInternetGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamByoasnCommand}
   */
  describeIpamByoasn(): Promise<DescribeIpamByoasnCommandOutput>;
  describeIpamByoasn(
    args: DescribeIpamByoasnCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamByoasnCommandOutput>;
  describeIpamByoasn(
    args: DescribeIpamByoasnCommandInput,
    cb: (err: any, data?: DescribeIpamByoasnCommandOutput) => void
  ): void;
  describeIpamByoasn(
    args: DescribeIpamByoasnCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamByoasnCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamExternalResourceVerificationTokensCommand}
   */
  describeIpamExternalResourceVerificationTokens(): Promise<DescribeIpamExternalResourceVerificationTokensCommandOutput>;
  describeIpamExternalResourceVerificationTokens(
    args: DescribeIpamExternalResourceVerificationTokensCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamExternalResourceVerificationTokensCommandOutput>;
  describeIpamExternalResourceVerificationTokens(
    args: DescribeIpamExternalResourceVerificationTokensCommandInput,
    cb: (err: any, data?: DescribeIpamExternalResourceVerificationTokensCommandOutput) => void
  ): void;
  describeIpamExternalResourceVerificationTokens(
    args: DescribeIpamExternalResourceVerificationTokensCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamExternalResourceVerificationTokensCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamInternetRegistryAssociationsCommand}
   */
  describeIpamInternetRegistryAssociations(): Promise<DescribeIpamInternetRegistryAssociationsCommandOutput>;
  describeIpamInternetRegistryAssociations(
    args: DescribeIpamInternetRegistryAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamInternetRegistryAssociationsCommandOutput>;
  describeIpamInternetRegistryAssociations(
    args: DescribeIpamInternetRegistryAssociationsCommandInput,
    cb: (err: any, data?: DescribeIpamInternetRegistryAssociationsCommandOutput) => void
  ): void;
  describeIpamInternetRegistryAssociations(
    args: DescribeIpamInternetRegistryAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamInternetRegistryAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamPoliciesCommand}
   */
  describeIpamPolicies(): Promise<DescribeIpamPoliciesCommandOutput>;
  describeIpamPolicies(
    args: DescribeIpamPoliciesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamPoliciesCommandOutput>;
  describeIpamPolicies(
    args: DescribeIpamPoliciesCommandInput,
    cb: (err: any, data?: DescribeIpamPoliciesCommandOutput) => void
  ): void;
  describeIpamPolicies(
    args: DescribeIpamPoliciesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamPoolAllocationsCommand}
   */
  describeIpamPoolAllocations(): Promise<DescribeIpamPoolAllocationsCommandOutput>;
  describeIpamPoolAllocations(
    args: DescribeIpamPoolAllocationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamPoolAllocationsCommandOutput>;
  describeIpamPoolAllocations(
    args: DescribeIpamPoolAllocationsCommandInput,
    cb: (err: any, data?: DescribeIpamPoolAllocationsCommandOutput) => void
  ): void;
  describeIpamPoolAllocations(
    args: DescribeIpamPoolAllocationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamPoolAllocationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamPoolsCommand}
   */
  describeIpamPools(): Promise<DescribeIpamPoolsCommandOutput>;
  describeIpamPools(
    args: DescribeIpamPoolsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamPoolsCommandOutput>;
  describeIpamPools(
    args: DescribeIpamPoolsCommandInput,
    cb: (err: any, data?: DescribeIpamPoolsCommandOutput) => void
  ): void;
  describeIpamPools(
    args: DescribeIpamPoolsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamPoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamPrefixListResolversCommand}
   */
  describeIpamPrefixListResolvers(): Promise<DescribeIpamPrefixListResolversCommandOutput>;
  describeIpamPrefixListResolvers(
    args: DescribeIpamPrefixListResolversCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamPrefixListResolversCommandOutput>;
  describeIpamPrefixListResolvers(
    args: DescribeIpamPrefixListResolversCommandInput,
    cb: (err: any, data?: DescribeIpamPrefixListResolversCommandOutput) => void
  ): void;
  describeIpamPrefixListResolvers(
    args: DescribeIpamPrefixListResolversCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamPrefixListResolversCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamPrefixListResolverTargetsCommand}
   */
  describeIpamPrefixListResolverTargets(): Promise<DescribeIpamPrefixListResolverTargetsCommandOutput>;
  describeIpamPrefixListResolverTargets(
    args: DescribeIpamPrefixListResolverTargetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamPrefixListResolverTargetsCommandOutput>;
  describeIpamPrefixListResolverTargets(
    args: DescribeIpamPrefixListResolverTargetsCommandInput,
    cb: (err: any, data?: DescribeIpamPrefixListResolverTargetsCommandOutput) => void
  ): void;
  describeIpamPrefixListResolverTargets(
    args: DescribeIpamPrefixListResolverTargetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamPrefixListResolverTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamResourceDiscoveriesCommand}
   */
  describeIpamResourceDiscoveries(): Promise<DescribeIpamResourceDiscoveriesCommandOutput>;
  describeIpamResourceDiscoveries(
    args: DescribeIpamResourceDiscoveriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamResourceDiscoveriesCommandOutput>;
  describeIpamResourceDiscoveries(
    args: DescribeIpamResourceDiscoveriesCommandInput,
    cb: (err: any, data?: DescribeIpamResourceDiscoveriesCommandOutput) => void
  ): void;
  describeIpamResourceDiscoveries(
    args: DescribeIpamResourceDiscoveriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamResourceDiscoveriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamResourceDiscoveryAssociationsCommand}
   */
  describeIpamResourceDiscoveryAssociations(): Promise<DescribeIpamResourceDiscoveryAssociationsCommandOutput>;
  describeIpamResourceDiscoveryAssociations(
    args: DescribeIpamResourceDiscoveryAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamResourceDiscoveryAssociationsCommandOutput>;
  describeIpamResourceDiscoveryAssociations(
    args: DescribeIpamResourceDiscoveryAssociationsCommandInput,
    cb: (err: any, data?: DescribeIpamResourceDiscoveryAssociationsCommandOutput) => void
  ): void;
  describeIpamResourceDiscoveryAssociations(
    args: DescribeIpamResourceDiscoveryAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamResourceDiscoveryAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamsCommand}
   */
  describeIpams(): Promise<DescribeIpamsCommandOutput>;
  describeIpams(
    args: DescribeIpamsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamsCommandOutput>;
  describeIpams(
    args: DescribeIpamsCommandInput,
    cb: (err: any, data?: DescribeIpamsCommandOutput) => void
  ): void;
  describeIpams(
    args: DescribeIpamsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpamScopesCommand}
   */
  describeIpamScopes(): Promise<DescribeIpamScopesCommandOutput>;
  describeIpamScopes(
    args: DescribeIpamScopesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpamScopesCommandOutput>;
  describeIpamScopes(
    args: DescribeIpamScopesCommandInput,
    cb: (err: any, data?: DescribeIpamScopesCommandOutput) => void
  ): void;
  describeIpamScopes(
    args: DescribeIpamScopesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpamScopesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeIpv6PoolsCommand}
   */
  describeIpv6Pools(): Promise<DescribeIpv6PoolsCommandOutput>;
  describeIpv6Pools(
    args: DescribeIpv6PoolsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeIpv6PoolsCommandOutput>;
  describeIpv6Pools(
    args: DescribeIpv6PoolsCommandInput,
    cb: (err: any, data?: DescribeIpv6PoolsCommandOutput) => void
  ): void;
  describeIpv6Pools(
    args: DescribeIpv6PoolsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeIpv6PoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeKeyPairsCommand}
   */
  describeKeyPairs(): Promise<DescribeKeyPairsCommandOutput>;
  describeKeyPairs(
    args: DescribeKeyPairsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeKeyPairsCommandOutput>;
  describeKeyPairs(
    args: DescribeKeyPairsCommandInput,
    cb: (err: any, data?: DescribeKeyPairsCommandOutput) => void
  ): void;
  describeKeyPairs(
    args: DescribeKeyPairsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeKeyPairsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLaunchTemplatesCommand}
   */
  describeLaunchTemplates(): Promise<DescribeLaunchTemplatesCommandOutput>;
  describeLaunchTemplates(
    args: DescribeLaunchTemplatesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLaunchTemplatesCommandOutput>;
  describeLaunchTemplates(
    args: DescribeLaunchTemplatesCommandInput,
    cb: (err: any, data?: DescribeLaunchTemplatesCommandOutput) => void
  ): void;
  describeLaunchTemplates(
    args: DescribeLaunchTemplatesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLaunchTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLaunchTemplateVersionsCommand}
   */
  describeLaunchTemplateVersions(): Promise<DescribeLaunchTemplateVersionsCommandOutput>;
  describeLaunchTemplateVersions(
    args: DescribeLaunchTemplateVersionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLaunchTemplateVersionsCommandOutput>;
  describeLaunchTemplateVersions(
    args: DescribeLaunchTemplateVersionsCommandInput,
    cb: (err: any, data?: DescribeLaunchTemplateVersionsCommandOutput) => void
  ): void;
  describeLaunchTemplateVersions(
    args: DescribeLaunchTemplateVersionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLaunchTemplateVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLocalGatewayRouteTablesCommand}
   */
  describeLocalGatewayRouteTables(): Promise<DescribeLocalGatewayRouteTablesCommandOutput>;
  describeLocalGatewayRouteTables(
    args: DescribeLocalGatewayRouteTablesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLocalGatewayRouteTablesCommandOutput>;
  describeLocalGatewayRouteTables(
    args: DescribeLocalGatewayRouteTablesCommandInput,
    cb: (err: any, data?: DescribeLocalGatewayRouteTablesCommandOutput) => void
  ): void;
  describeLocalGatewayRouteTables(
    args: DescribeLocalGatewayRouteTablesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLocalGatewayRouteTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand}
   */
  describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(): Promise<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput>;
  describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(
    args: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput>;
  describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(
    args: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
    cb: (err: any, data?: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput) => void
  ): void;
  describeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(
    args: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLocalGatewayRouteTableVpcAssociationsCommand}
   */
  describeLocalGatewayRouteTableVpcAssociations(): Promise<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput>;
  describeLocalGatewayRouteTableVpcAssociations(
    args: DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput>;
  describeLocalGatewayRouteTableVpcAssociations(
    args: DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
    cb: (err: any, data?: DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput) => void
  ): void;
  describeLocalGatewayRouteTableVpcAssociations(
    args: DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLocalGatewaysCommand}
   */
  describeLocalGateways(): Promise<DescribeLocalGatewaysCommandOutput>;
  describeLocalGateways(
    args: DescribeLocalGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLocalGatewaysCommandOutput>;
  describeLocalGateways(
    args: DescribeLocalGatewaysCommandInput,
    cb: (err: any, data?: DescribeLocalGatewaysCommandOutput) => void
  ): void;
  describeLocalGateways(
    args: DescribeLocalGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLocalGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLocalGatewayVirtualInterfaceGroupsCommand}
   */
  describeLocalGatewayVirtualInterfaceGroups(): Promise<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput>;
  describeLocalGatewayVirtualInterfaceGroups(
    args: DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput>;
  describeLocalGatewayVirtualInterfaceGroups(
    args: DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
    cb: (err: any, data?: DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput) => void
  ): void;
  describeLocalGatewayVirtualInterfaceGroups(
    args: DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLocalGatewayVirtualInterfacesCommand}
   */
  describeLocalGatewayVirtualInterfaces(): Promise<DescribeLocalGatewayVirtualInterfacesCommandOutput>;
  describeLocalGatewayVirtualInterfaces(
    args: DescribeLocalGatewayVirtualInterfacesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLocalGatewayVirtualInterfacesCommandOutput>;
  describeLocalGatewayVirtualInterfaces(
    args: DescribeLocalGatewayVirtualInterfacesCommandInput,
    cb: (err: any, data?: DescribeLocalGatewayVirtualInterfacesCommandOutput) => void
  ): void;
  describeLocalGatewayVirtualInterfaces(
    args: DescribeLocalGatewayVirtualInterfacesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLocalGatewayVirtualInterfacesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeLockedSnapshotsCommand}
   */
  describeLockedSnapshots(): Promise<DescribeLockedSnapshotsCommandOutput>;
  describeLockedSnapshots(
    args: DescribeLockedSnapshotsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeLockedSnapshotsCommandOutput>;
  describeLockedSnapshots(
    args: DescribeLockedSnapshotsCommandInput,
    cb: (err: any, data?: DescribeLockedSnapshotsCommandOutput) => void
  ): void;
  describeLockedSnapshots(
    args: DescribeLockedSnapshotsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeLockedSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMacHostsCommand}
   */
  describeMacHosts(): Promise<DescribeMacHostsCommandOutput>;
  describeMacHosts(
    args: DescribeMacHostsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeMacHostsCommandOutput>;
  describeMacHosts(
    args: DescribeMacHostsCommandInput,
    cb: (err: any, data?: DescribeMacHostsCommandOutput) => void
  ): void;
  describeMacHosts(
    args: DescribeMacHostsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeMacHostsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMacModificationTasksCommand}
   */
  describeMacModificationTasks(): Promise<DescribeMacModificationTasksCommandOutput>;
  describeMacModificationTasks(
    args: DescribeMacModificationTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeMacModificationTasksCommandOutput>;
  describeMacModificationTasks(
    args: DescribeMacModificationTasksCommandInput,
    cb: (err: any, data?: DescribeMacModificationTasksCommandOutput) => void
  ): void;
  describeMacModificationTasks(
    args: DescribeMacModificationTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeMacModificationTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeManagedPrefixListsCommand}
   */
  describeManagedPrefixLists(): Promise<DescribeManagedPrefixListsCommandOutput>;
  describeManagedPrefixLists(
    args: DescribeManagedPrefixListsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeManagedPrefixListsCommandOutput>;
  describeManagedPrefixLists(
    args: DescribeManagedPrefixListsCommandInput,
    cb: (err: any, data?: DescribeManagedPrefixListsCommandOutput) => void
  ): void;
  describeManagedPrefixLists(
    args: DescribeManagedPrefixListsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeManagedPrefixListsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMetricCategoriesCommand}
   */
  describeMetricCategories(): Promise<DescribeMetricCategoriesCommandOutput>;
  describeMetricCategories(
    args: DescribeMetricCategoriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeMetricCategoriesCommandOutput>;
  describeMetricCategories(
    args: DescribeMetricCategoriesCommandInput,
    cb: (err: any, data?: DescribeMetricCategoriesCommandOutput) => void
  ): void;
  describeMetricCategories(
    args: DescribeMetricCategoriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeMetricCategoriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeMovingAddressesCommand}
   */
  describeMovingAddresses(): Promise<DescribeMovingAddressesCommandOutput>;
  describeMovingAddresses(
    args: DescribeMovingAddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeMovingAddressesCommandOutput>;
  describeMovingAddresses(
    args: DescribeMovingAddressesCommandInput,
    cb: (err: any, data?: DescribeMovingAddressesCommandOutput) => void
  ): void;
  describeMovingAddresses(
    args: DescribeMovingAddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeMovingAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNatGatewaysCommand}
   */
  describeNatGateways(): Promise<DescribeNatGatewaysCommandOutput>;
  describeNatGateways(
    args: DescribeNatGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNatGatewaysCommandOutput>;
  describeNatGateways(
    args: DescribeNatGatewaysCommandInput,
    cb: (err: any, data?: DescribeNatGatewaysCommandOutput) => void
  ): void;
  describeNatGateways(
    args: DescribeNatGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNatGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkAclsCommand}
   */
  describeNetworkAcls(): Promise<DescribeNetworkAclsCommandOutput>;
  describeNetworkAcls(
    args: DescribeNetworkAclsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkAclsCommandOutput>;
  describeNetworkAcls(
    args: DescribeNetworkAclsCommandInput,
    cb: (err: any, data?: DescribeNetworkAclsCommandOutput) => void
  ): void;
  describeNetworkAcls(
    args: DescribeNetworkAclsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkAclsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkingFlexCostAllocationPoliciesCommand}
   */
  describeNetworkingFlexCostAllocationPolicies(): Promise<DescribeNetworkingFlexCostAllocationPoliciesCommandOutput>;
  describeNetworkingFlexCostAllocationPolicies(
    args: DescribeNetworkingFlexCostAllocationPoliciesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkingFlexCostAllocationPoliciesCommandOutput>;
  describeNetworkingFlexCostAllocationPolicies(
    args: DescribeNetworkingFlexCostAllocationPoliciesCommandInput,
    cb: (err: any, data?: DescribeNetworkingFlexCostAllocationPoliciesCommandOutput) => void
  ): void;
  describeNetworkingFlexCostAllocationPolicies(
    args: DescribeNetworkingFlexCostAllocationPoliciesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkingFlexCostAllocationPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand}
   */
  describeNetworkingFlexCostAllocationPolicyAssociations(): Promise<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput>;
  describeNetworkingFlexCostAllocationPolicyAssociations(
    args: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput>;
  describeNetworkingFlexCostAllocationPolicyAssociations(
    args: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
    cb: (err: any, data?: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput) => void
  ): void;
  describeNetworkingFlexCostAllocationPolicyAssociations(
    args: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInsightsAccessScopeAnalysesCommand}
   */
  describeNetworkInsightsAccessScopeAnalyses(): Promise<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput>;
  describeNetworkInsightsAccessScopeAnalyses(
    args: DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput>;
  describeNetworkInsightsAccessScopeAnalyses(
    args: DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
    cb: (err: any, data?: DescribeNetworkInsightsAccessScopeAnalysesCommandOutput) => void
  ): void;
  describeNetworkInsightsAccessScopeAnalyses(
    args: DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInsightsAccessScopeAnalysesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInsightsAccessScopesCommand}
   */
  describeNetworkInsightsAccessScopes(): Promise<DescribeNetworkInsightsAccessScopesCommandOutput>;
  describeNetworkInsightsAccessScopes(
    args: DescribeNetworkInsightsAccessScopesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInsightsAccessScopesCommandOutput>;
  describeNetworkInsightsAccessScopes(
    args: DescribeNetworkInsightsAccessScopesCommandInput,
    cb: (err: any, data?: DescribeNetworkInsightsAccessScopesCommandOutput) => void
  ): void;
  describeNetworkInsightsAccessScopes(
    args: DescribeNetworkInsightsAccessScopesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInsightsAccessScopesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInsightsAnalysesCommand}
   */
  describeNetworkInsightsAnalyses(): Promise<DescribeNetworkInsightsAnalysesCommandOutput>;
  describeNetworkInsightsAnalyses(
    args: DescribeNetworkInsightsAnalysesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInsightsAnalysesCommandOutput>;
  describeNetworkInsightsAnalyses(
    args: DescribeNetworkInsightsAnalysesCommandInput,
    cb: (err: any, data?: DescribeNetworkInsightsAnalysesCommandOutput) => void
  ): void;
  describeNetworkInsightsAnalyses(
    args: DescribeNetworkInsightsAnalysesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInsightsAnalysesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInsightsPathsCommand}
   */
  describeNetworkInsightsPaths(): Promise<DescribeNetworkInsightsPathsCommandOutput>;
  describeNetworkInsightsPaths(
    args: DescribeNetworkInsightsPathsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInsightsPathsCommandOutput>;
  describeNetworkInsightsPaths(
    args: DescribeNetworkInsightsPathsCommandInput,
    cb: (err: any, data?: DescribeNetworkInsightsPathsCommandOutput) => void
  ): void;
  describeNetworkInsightsPaths(
    args: DescribeNetworkInsightsPathsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInsightsPathsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInterfaceAttributeCommand}
   */
  describeNetworkInterfaceAttribute(
    args: DescribeNetworkInterfaceAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInterfaceAttributeCommandOutput>;
  describeNetworkInterfaceAttribute(
    args: DescribeNetworkInterfaceAttributeCommandInput,
    cb: (err: any, data?: DescribeNetworkInterfaceAttributeCommandOutput) => void
  ): void;
  describeNetworkInterfaceAttribute(
    args: DescribeNetworkInterfaceAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInterfaceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInterfacePermissionsCommand}
   */
  describeNetworkInterfacePermissions(): Promise<DescribeNetworkInterfacePermissionsCommandOutput>;
  describeNetworkInterfacePermissions(
    args: DescribeNetworkInterfacePermissionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInterfacePermissionsCommandOutput>;
  describeNetworkInterfacePermissions(
    args: DescribeNetworkInterfacePermissionsCommandInput,
    cb: (err: any, data?: DescribeNetworkInterfacePermissionsCommandOutput) => void
  ): void;
  describeNetworkInterfacePermissions(
    args: DescribeNetworkInterfacePermissionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInterfacePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeNetworkInterfacesCommand}
   */
  describeNetworkInterfaces(): Promise<DescribeNetworkInterfacesCommandOutput>;
  describeNetworkInterfaces(
    args: DescribeNetworkInterfacesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeNetworkInterfacesCommandOutput>;
  describeNetworkInterfaces(
    args: DescribeNetworkInterfacesCommandInput,
    cb: (err: any, data?: DescribeNetworkInterfacesCommandOutput) => void
  ): void;
  describeNetworkInterfaces(
    args: DescribeNetworkInterfacesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeNetworkInterfacesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeOutpostLagsCommand}
   */
  describeOutpostLags(): Promise<DescribeOutpostLagsCommandOutput>;
  describeOutpostLags(
    args: DescribeOutpostLagsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeOutpostLagsCommandOutput>;
  describeOutpostLags(
    args: DescribeOutpostLagsCommandInput,
    cb: (err: any, data?: DescribeOutpostLagsCommandOutput) => void
  ): void;
  describeOutpostLags(
    args: DescribeOutpostLagsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeOutpostLagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePlacementGroupsCommand}
   */
  describePlacementGroups(): Promise<DescribePlacementGroupsCommandOutput>;
  describePlacementGroups(
    args: DescribePlacementGroupsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribePlacementGroupsCommandOutput>;
  describePlacementGroups(
    args: DescribePlacementGroupsCommandInput,
    cb: (err: any, data?: DescribePlacementGroupsCommandOutput) => void
  ): void;
  describePlacementGroups(
    args: DescribePlacementGroupsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribePlacementGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePrefixListsCommand}
   */
  describePrefixLists(): Promise<DescribePrefixListsCommandOutput>;
  describePrefixLists(
    args: DescribePrefixListsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribePrefixListsCommandOutput>;
  describePrefixLists(
    args: DescribePrefixListsCommandInput,
    cb: (err: any, data?: DescribePrefixListsCommandOutput) => void
  ): void;
  describePrefixLists(
    args: DescribePrefixListsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribePrefixListsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePrincipalIdFormatCommand}
   */
  describePrincipalIdFormat(): Promise<DescribePrincipalIdFormatCommandOutput>;
  describePrincipalIdFormat(
    args: DescribePrincipalIdFormatCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribePrincipalIdFormatCommandOutput>;
  describePrincipalIdFormat(
    args: DescribePrincipalIdFormatCommandInput,
    cb: (err: any, data?: DescribePrincipalIdFormatCommandOutput) => void
  ): void;
  describePrincipalIdFormat(
    args: DescribePrincipalIdFormatCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribePrincipalIdFormatCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribePublicIpv4PoolsCommand}
   */
  describePublicIpv4Pools(): Promise<DescribePublicIpv4PoolsCommandOutput>;
  describePublicIpv4Pools(
    args: DescribePublicIpv4PoolsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribePublicIpv4PoolsCommandOutput>;
  describePublicIpv4Pools(
    args: DescribePublicIpv4PoolsCommandInput,
    cb: (err: any, data?: DescribePublicIpv4PoolsCommandOutput) => void
  ): void;
  describePublicIpv4Pools(
    args: DescribePublicIpv4PoolsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribePublicIpv4PoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRegionsCommand}
   */
  describeRegions(): Promise<DescribeRegionsCommandOutput>;
  describeRegions(
    args: DescribeRegionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeRegionsCommandOutput>;
  describeRegions(
    args: DescribeRegionsCommandInput,
    cb: (err: any, data?: DescribeRegionsCommandOutput) => void
  ): void;
  describeRegions(
    args: DescribeRegionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeRegionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReplaceRootVolumeTasksCommand}
   */
  describeReplaceRootVolumeTasks(): Promise<DescribeReplaceRootVolumeTasksCommandOutput>;
  describeReplaceRootVolumeTasks(
    args: DescribeReplaceRootVolumeTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeReplaceRootVolumeTasksCommandOutput>;
  describeReplaceRootVolumeTasks(
    args: DescribeReplaceRootVolumeTasksCommandInput,
    cb: (err: any, data?: DescribeReplaceRootVolumeTasksCommandOutput) => void
  ): void;
  describeReplaceRootVolumeTasks(
    args: DescribeReplaceRootVolumeTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeReplaceRootVolumeTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedInstancesCommand}
   */
  describeReservedInstances(): Promise<DescribeReservedInstancesCommandOutput>;
  describeReservedInstances(
    args: DescribeReservedInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeReservedInstancesCommandOutput>;
  describeReservedInstances(
    args: DescribeReservedInstancesCommandInput,
    cb: (err: any, data?: DescribeReservedInstancesCommandOutput) => void
  ): void;
  describeReservedInstances(
    args: DescribeReservedInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeReservedInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedInstancesListingsCommand}
   */
  describeReservedInstancesListings(): Promise<DescribeReservedInstancesListingsCommandOutput>;
  describeReservedInstancesListings(
    args: DescribeReservedInstancesListingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeReservedInstancesListingsCommandOutput>;
  describeReservedInstancesListings(
    args: DescribeReservedInstancesListingsCommandInput,
    cb: (err: any, data?: DescribeReservedInstancesListingsCommandOutput) => void
  ): void;
  describeReservedInstancesListings(
    args: DescribeReservedInstancesListingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeReservedInstancesListingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedInstancesModificationsCommand}
   */
  describeReservedInstancesModifications(): Promise<DescribeReservedInstancesModificationsCommandOutput>;
  describeReservedInstancesModifications(
    args: DescribeReservedInstancesModificationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeReservedInstancesModificationsCommandOutput>;
  describeReservedInstancesModifications(
    args: DescribeReservedInstancesModificationsCommandInput,
    cb: (err: any, data?: DescribeReservedInstancesModificationsCommandOutput) => void
  ): void;
  describeReservedInstancesModifications(
    args: DescribeReservedInstancesModificationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeReservedInstancesModificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeReservedInstancesOfferingsCommand}
   */
  describeReservedInstancesOfferings(): Promise<DescribeReservedInstancesOfferingsCommandOutput>;
  describeReservedInstancesOfferings(
    args: DescribeReservedInstancesOfferingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeReservedInstancesOfferingsCommandOutput>;
  describeReservedInstancesOfferings(
    args: DescribeReservedInstancesOfferingsCommandInput,
    cb: (err: any, data?: DescribeReservedInstancesOfferingsCommandOutput) => void
  ): void;
  describeReservedInstancesOfferings(
    args: DescribeReservedInstancesOfferingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeReservedInstancesOfferingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRouteServerEndpointsCommand}
   */
  describeRouteServerEndpoints(): Promise<DescribeRouteServerEndpointsCommandOutput>;
  describeRouteServerEndpoints(
    args: DescribeRouteServerEndpointsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeRouteServerEndpointsCommandOutput>;
  describeRouteServerEndpoints(
    args: DescribeRouteServerEndpointsCommandInput,
    cb: (err: any, data?: DescribeRouteServerEndpointsCommandOutput) => void
  ): void;
  describeRouteServerEndpoints(
    args: DescribeRouteServerEndpointsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeRouteServerEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRouteServerPeersCommand}
   */
  describeRouteServerPeers(): Promise<DescribeRouteServerPeersCommandOutput>;
  describeRouteServerPeers(
    args: DescribeRouteServerPeersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeRouteServerPeersCommandOutput>;
  describeRouteServerPeers(
    args: DescribeRouteServerPeersCommandInput,
    cb: (err: any, data?: DescribeRouteServerPeersCommandOutput) => void
  ): void;
  describeRouteServerPeers(
    args: DescribeRouteServerPeersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeRouteServerPeersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRouteServersCommand}
   */
  describeRouteServers(): Promise<DescribeRouteServersCommandOutput>;
  describeRouteServers(
    args: DescribeRouteServersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeRouteServersCommandOutput>;
  describeRouteServers(
    args: DescribeRouteServersCommandInput,
    cb: (err: any, data?: DescribeRouteServersCommandOutput) => void
  ): void;
  describeRouteServers(
    args: DescribeRouteServersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeRouteServersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeRouteTablesCommand}
   */
  describeRouteTables(): Promise<DescribeRouteTablesCommandOutput>;
  describeRouteTables(
    args: DescribeRouteTablesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeRouteTablesCommandOutput>;
  describeRouteTables(
    args: DescribeRouteTablesCommandInput,
    cb: (err: any, data?: DescribeRouteTablesCommandOutput) => void
  ): void;
  describeRouteTables(
    args: DescribeRouteTablesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeRouteTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScheduledInstanceAvailabilityCommand}
   */
  describeScheduledInstanceAvailability(
    args: DescribeScheduledInstanceAvailabilityCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeScheduledInstanceAvailabilityCommandOutput>;
  describeScheduledInstanceAvailability(
    args: DescribeScheduledInstanceAvailabilityCommandInput,
    cb: (err: any, data?: DescribeScheduledInstanceAvailabilityCommandOutput) => void
  ): void;
  describeScheduledInstanceAvailability(
    args: DescribeScheduledInstanceAvailabilityCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeScheduledInstanceAvailabilityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeScheduledInstancesCommand}
   */
  describeScheduledInstances(): Promise<DescribeScheduledInstancesCommandOutput>;
  describeScheduledInstances(
    args: DescribeScheduledInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeScheduledInstancesCommandOutput>;
  describeScheduledInstances(
    args: DescribeScheduledInstancesCommandInput,
    cb: (err: any, data?: DescribeScheduledInstancesCommandOutput) => void
  ): void;
  describeScheduledInstances(
    args: DescribeScheduledInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeScheduledInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecondaryInterfacesCommand}
   */
  describeSecondaryInterfaces(): Promise<DescribeSecondaryInterfacesCommandOutput>;
  describeSecondaryInterfaces(
    args: DescribeSecondaryInterfacesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecondaryInterfacesCommandOutput>;
  describeSecondaryInterfaces(
    args: DescribeSecondaryInterfacesCommandInput,
    cb: (err: any, data?: DescribeSecondaryInterfacesCommandOutput) => void
  ): void;
  describeSecondaryInterfaces(
    args: DescribeSecondaryInterfacesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecondaryInterfacesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecondaryNetworkAclAssociationsCommand}
   */
  describeSecondaryNetworkAclAssociations(): Promise<DescribeSecondaryNetworkAclAssociationsCommandOutput>;
  describeSecondaryNetworkAclAssociations(
    args: DescribeSecondaryNetworkAclAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecondaryNetworkAclAssociationsCommandOutput>;
  describeSecondaryNetworkAclAssociations(
    args: DescribeSecondaryNetworkAclAssociationsCommandInput,
    cb: (err: any, data?: DescribeSecondaryNetworkAclAssociationsCommandOutput) => void
  ): void;
  describeSecondaryNetworkAclAssociations(
    args: DescribeSecondaryNetworkAclAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecondaryNetworkAclAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecondaryNetworkAclEntriesCommand}
   */
  describeSecondaryNetworkAclEntries(): Promise<DescribeSecondaryNetworkAclEntriesCommandOutput>;
  describeSecondaryNetworkAclEntries(
    args: DescribeSecondaryNetworkAclEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecondaryNetworkAclEntriesCommandOutput>;
  describeSecondaryNetworkAclEntries(
    args: DescribeSecondaryNetworkAclEntriesCommandInput,
    cb: (err: any, data?: DescribeSecondaryNetworkAclEntriesCommandOutput) => void
  ): void;
  describeSecondaryNetworkAclEntries(
    args: DescribeSecondaryNetworkAclEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecondaryNetworkAclEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecondaryNetworkAclsCommand}
   */
  describeSecondaryNetworkAcls(): Promise<DescribeSecondaryNetworkAclsCommandOutput>;
  describeSecondaryNetworkAcls(
    args: DescribeSecondaryNetworkAclsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecondaryNetworkAclsCommandOutput>;
  describeSecondaryNetworkAcls(
    args: DescribeSecondaryNetworkAclsCommandInput,
    cb: (err: any, data?: DescribeSecondaryNetworkAclsCommandOutput) => void
  ): void;
  describeSecondaryNetworkAcls(
    args: DescribeSecondaryNetworkAclsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecondaryNetworkAclsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecondaryNetworksCommand}
   */
  describeSecondaryNetworks(): Promise<DescribeSecondaryNetworksCommandOutput>;
  describeSecondaryNetworks(
    args: DescribeSecondaryNetworksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecondaryNetworksCommandOutput>;
  describeSecondaryNetworks(
    args: DescribeSecondaryNetworksCommandInput,
    cb: (err: any, data?: DescribeSecondaryNetworksCommandOutput) => void
  ): void;
  describeSecondaryNetworks(
    args: DescribeSecondaryNetworksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecondaryNetworksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecondarySubnetsCommand}
   */
  describeSecondarySubnets(): Promise<DescribeSecondarySubnetsCommandOutput>;
  describeSecondarySubnets(
    args: DescribeSecondarySubnetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecondarySubnetsCommandOutput>;
  describeSecondarySubnets(
    args: DescribeSecondarySubnetsCommandInput,
    cb: (err: any, data?: DescribeSecondarySubnetsCommandOutput) => void
  ): void;
  describeSecondarySubnets(
    args: DescribeSecondarySubnetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecondarySubnetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityGroupReferencesCommand}
   */
  describeSecurityGroupReferences(
    args: DescribeSecurityGroupReferencesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecurityGroupReferencesCommandOutput>;
  describeSecurityGroupReferences(
    args: DescribeSecurityGroupReferencesCommandInput,
    cb: (err: any, data?: DescribeSecurityGroupReferencesCommandOutput) => void
  ): void;
  describeSecurityGroupReferences(
    args: DescribeSecurityGroupReferencesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecurityGroupReferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityGroupRulesCommand}
   */
  describeSecurityGroupRules(): Promise<DescribeSecurityGroupRulesCommandOutput>;
  describeSecurityGroupRules(
    args: DescribeSecurityGroupRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecurityGroupRulesCommandOutput>;
  describeSecurityGroupRules(
    args: DescribeSecurityGroupRulesCommandInput,
    cb: (err: any, data?: DescribeSecurityGroupRulesCommandOutput) => void
  ): void;
  describeSecurityGroupRules(
    args: DescribeSecurityGroupRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecurityGroupRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityGroupsCommand}
   */
  describeSecurityGroups(): Promise<DescribeSecurityGroupsCommandOutput>;
  describeSecurityGroups(
    args: DescribeSecurityGroupsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecurityGroupsCommandOutput>;
  describeSecurityGroups(
    args: DescribeSecurityGroupsCommandInput,
    cb: (err: any, data?: DescribeSecurityGroupsCommandOutput) => void
  ): void;
  describeSecurityGroups(
    args: DescribeSecurityGroupsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecurityGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSecurityGroupVpcAssociationsCommand}
   */
  describeSecurityGroupVpcAssociations(): Promise<DescribeSecurityGroupVpcAssociationsCommandOutput>;
  describeSecurityGroupVpcAssociations(
    args: DescribeSecurityGroupVpcAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSecurityGroupVpcAssociationsCommandOutput>;
  describeSecurityGroupVpcAssociations(
    args: DescribeSecurityGroupVpcAssociationsCommandInput,
    cb: (err: any, data?: DescribeSecurityGroupVpcAssociationsCommandOutput) => void
  ): void;
  describeSecurityGroupVpcAssociations(
    args: DescribeSecurityGroupVpcAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSecurityGroupVpcAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeServiceLinkVirtualInterfacesCommand}
   */
  describeServiceLinkVirtualInterfaces(): Promise<DescribeServiceLinkVirtualInterfacesCommandOutput>;
  describeServiceLinkVirtualInterfaces(
    args: DescribeServiceLinkVirtualInterfacesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeServiceLinkVirtualInterfacesCommandOutput>;
  describeServiceLinkVirtualInterfaces(
    args: DescribeServiceLinkVirtualInterfacesCommandInput,
    cb: (err: any, data?: DescribeServiceLinkVirtualInterfacesCommandOutput) => void
  ): void;
  describeServiceLinkVirtualInterfaces(
    args: DescribeServiceLinkVirtualInterfacesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeServiceLinkVirtualInterfacesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotAttributeCommand}
   */
  describeSnapshotAttribute(
    args: DescribeSnapshotAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSnapshotAttributeCommandOutput>;
  describeSnapshotAttribute(
    args: DescribeSnapshotAttributeCommandInput,
    cb: (err: any, data?: DescribeSnapshotAttributeCommandOutput) => void
  ): void;
  describeSnapshotAttribute(
    args: DescribeSnapshotAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSnapshotAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotsCommand}
   */
  describeSnapshots(): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSnapshotsCommandOutput>;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSnapshotsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSnapshotTierStatusCommand}
   */
  describeSnapshotTierStatus(): Promise<DescribeSnapshotTierStatusCommandOutput>;
  describeSnapshotTierStatus(
    args: DescribeSnapshotTierStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSnapshotTierStatusCommandOutput>;
  describeSnapshotTierStatus(
    args: DescribeSnapshotTierStatusCommandInput,
    cb: (err: any, data?: DescribeSnapshotTierStatusCommandOutput) => void
  ): void;
  describeSnapshotTierStatus(
    args: DescribeSnapshotTierStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSnapshotTierStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpotDatafeedSubscriptionCommand}
   */
  describeSpotDatafeedSubscription(): Promise<DescribeSpotDatafeedSubscriptionCommandOutput>;
  describeSpotDatafeedSubscription(
    args: DescribeSpotDatafeedSubscriptionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSpotDatafeedSubscriptionCommandOutput>;
  describeSpotDatafeedSubscription(
    args: DescribeSpotDatafeedSubscriptionCommandInput,
    cb: (err: any, data?: DescribeSpotDatafeedSubscriptionCommandOutput) => void
  ): void;
  describeSpotDatafeedSubscription(
    args: DescribeSpotDatafeedSubscriptionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSpotDatafeedSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpotFleetInstancesCommand}
   */
  describeSpotFleetInstances(
    args: DescribeSpotFleetInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSpotFleetInstancesCommandOutput>;
  describeSpotFleetInstances(
    args: DescribeSpotFleetInstancesCommandInput,
    cb: (err: any, data?: DescribeSpotFleetInstancesCommandOutput) => void
  ): void;
  describeSpotFleetInstances(
    args: DescribeSpotFleetInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSpotFleetInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpotFleetRequestHistoryCommand}
   */
  describeSpotFleetRequestHistory(
    args: DescribeSpotFleetRequestHistoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSpotFleetRequestHistoryCommandOutput>;
  describeSpotFleetRequestHistory(
    args: DescribeSpotFleetRequestHistoryCommandInput,
    cb: (err: any, data?: DescribeSpotFleetRequestHistoryCommandOutput) => void
  ): void;
  describeSpotFleetRequestHistory(
    args: DescribeSpotFleetRequestHistoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSpotFleetRequestHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpotFleetRequestsCommand}
   */
  describeSpotFleetRequests(): Promise<DescribeSpotFleetRequestsCommandOutput>;
  describeSpotFleetRequests(
    args: DescribeSpotFleetRequestsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSpotFleetRequestsCommandOutput>;
  describeSpotFleetRequests(
    args: DescribeSpotFleetRequestsCommandInput,
    cb: (err: any, data?: DescribeSpotFleetRequestsCommandOutput) => void
  ): void;
  describeSpotFleetRequests(
    args: DescribeSpotFleetRequestsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSpotFleetRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpotInstanceRequestsCommand}
   */
  describeSpotInstanceRequests(): Promise<DescribeSpotInstanceRequestsCommandOutput>;
  describeSpotInstanceRequests(
    args: DescribeSpotInstanceRequestsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSpotInstanceRequestsCommandOutput>;
  describeSpotInstanceRequests(
    args: DescribeSpotInstanceRequestsCommandInput,
    cb: (err: any, data?: DescribeSpotInstanceRequestsCommandOutput) => void
  ): void;
  describeSpotInstanceRequests(
    args: DescribeSpotInstanceRequestsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSpotInstanceRequestsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpotPriceHistoryCommand}
   */
  describeSpotPriceHistory(): Promise<DescribeSpotPriceHistoryCommandOutput>;
  describeSpotPriceHistory(
    args: DescribeSpotPriceHistoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSpotPriceHistoryCommandOutput>;
  describeSpotPriceHistory(
    args: DescribeSpotPriceHistoryCommandInput,
    cb: (err: any, data?: DescribeSpotPriceHistoryCommandOutput) => void
  ): void;
  describeSpotPriceHistory(
    args: DescribeSpotPriceHistoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSpotPriceHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStaleSecurityGroupsCommand}
   */
  describeStaleSecurityGroups(
    args: DescribeStaleSecurityGroupsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeStaleSecurityGroupsCommandOutput>;
  describeStaleSecurityGroups(
    args: DescribeStaleSecurityGroupsCommandInput,
    cb: (err: any, data?: DescribeStaleSecurityGroupsCommandOutput) => void
  ): void;
  describeStaleSecurityGroups(
    args: DescribeStaleSecurityGroupsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeStaleSecurityGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStoreImageTasksCommand}
   */
  describeStoreImageTasks(): Promise<DescribeStoreImageTasksCommandOutput>;
  describeStoreImageTasks(
    args: DescribeStoreImageTasksCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeStoreImageTasksCommandOutput>;
  describeStoreImageTasks(
    args: DescribeStoreImageTasksCommandInput,
    cb: (err: any, data?: DescribeStoreImageTasksCommandOutput) => void
  ): void;
  describeStoreImageTasks(
    args: DescribeStoreImageTasksCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeStoreImageTasksCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSubnetsCommand}
   */
  describeSubnets(): Promise<DescribeSubnetsCommandOutput>;
  describeSubnets(
    args: DescribeSubnetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeSubnetsCommandOutput>;
  describeSubnets(
    args: DescribeSubnetsCommandInput,
    cb: (err: any, data?: DescribeSubnetsCommandOutput) => void
  ): void;
  describeSubnets(
    args: DescribeSubnetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeSubnetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTagsCommand}
   */
  describeTags(): Promise<DescribeTagsCommandOutput>;
  describeTags(
    args: DescribeTagsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTagsCommandOutput>;
  describeTags(
    args: DescribeTagsCommandInput,
    cb: (err: any, data?: DescribeTagsCommandOutput) => void
  ): void;
  describeTags(
    args: DescribeTagsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrafficMirrorFilterRulesCommand}
   */
  describeTrafficMirrorFilterRules(): Promise<DescribeTrafficMirrorFilterRulesCommandOutput>;
  describeTrafficMirrorFilterRules(
    args: DescribeTrafficMirrorFilterRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTrafficMirrorFilterRulesCommandOutput>;
  describeTrafficMirrorFilterRules(
    args: DescribeTrafficMirrorFilterRulesCommandInput,
    cb: (err: any, data?: DescribeTrafficMirrorFilterRulesCommandOutput) => void
  ): void;
  describeTrafficMirrorFilterRules(
    args: DescribeTrafficMirrorFilterRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTrafficMirrorFilterRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrafficMirrorFiltersCommand}
   */
  describeTrafficMirrorFilters(): Promise<DescribeTrafficMirrorFiltersCommandOutput>;
  describeTrafficMirrorFilters(
    args: DescribeTrafficMirrorFiltersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTrafficMirrorFiltersCommandOutput>;
  describeTrafficMirrorFilters(
    args: DescribeTrafficMirrorFiltersCommandInput,
    cb: (err: any, data?: DescribeTrafficMirrorFiltersCommandOutput) => void
  ): void;
  describeTrafficMirrorFilters(
    args: DescribeTrafficMirrorFiltersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTrafficMirrorFiltersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrafficMirrorSessionsCommand}
   */
  describeTrafficMirrorSessions(): Promise<DescribeTrafficMirrorSessionsCommandOutput>;
  describeTrafficMirrorSessions(
    args: DescribeTrafficMirrorSessionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTrafficMirrorSessionsCommandOutput>;
  describeTrafficMirrorSessions(
    args: DescribeTrafficMirrorSessionsCommandInput,
    cb: (err: any, data?: DescribeTrafficMirrorSessionsCommandOutput) => void
  ): void;
  describeTrafficMirrorSessions(
    args: DescribeTrafficMirrorSessionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTrafficMirrorSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrafficMirrorTargetsCommand}
   */
  describeTrafficMirrorTargets(): Promise<DescribeTrafficMirrorTargetsCommandOutput>;
  describeTrafficMirrorTargets(
    args: DescribeTrafficMirrorTargetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTrafficMirrorTargetsCommandOutput>;
  describeTrafficMirrorTargets(
    args: DescribeTrafficMirrorTargetsCommandInput,
    cb: (err: any, data?: DescribeTrafficMirrorTargetsCommandOutput) => void
  ): void;
  describeTrafficMirrorTargets(
    args: DescribeTrafficMirrorTargetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTrafficMirrorTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayAttachmentsCommand}
   */
  describeTransitGatewayAttachments(): Promise<DescribeTransitGatewayAttachmentsCommandOutput>;
  describeTransitGatewayAttachments(
    args: DescribeTransitGatewayAttachmentsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayAttachmentsCommandOutput>;
  describeTransitGatewayAttachments(
    args: DescribeTransitGatewayAttachmentsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayAttachmentsCommandOutput) => void
  ): void;
  describeTransitGatewayAttachments(
    args: DescribeTransitGatewayAttachmentsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayConnectPeersCommand}
   */
  describeTransitGatewayConnectPeers(): Promise<DescribeTransitGatewayConnectPeersCommandOutput>;
  describeTransitGatewayConnectPeers(
    args: DescribeTransitGatewayConnectPeersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayConnectPeersCommandOutput>;
  describeTransitGatewayConnectPeers(
    args: DescribeTransitGatewayConnectPeersCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayConnectPeersCommandOutput) => void
  ): void;
  describeTransitGatewayConnectPeers(
    args: DescribeTransitGatewayConnectPeersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayConnectPeersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayConnectsCommand}
   */
  describeTransitGatewayConnects(): Promise<DescribeTransitGatewayConnectsCommandOutput>;
  describeTransitGatewayConnects(
    args: DescribeTransitGatewayConnectsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayConnectsCommandOutput>;
  describeTransitGatewayConnects(
    args: DescribeTransitGatewayConnectsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayConnectsCommandOutput) => void
  ): void;
  describeTransitGatewayConnects(
    args: DescribeTransitGatewayConnectsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayMeteringPoliciesCommand}
   */
  describeTransitGatewayMeteringPolicies(): Promise<DescribeTransitGatewayMeteringPoliciesCommandOutput>;
  describeTransitGatewayMeteringPolicies(
    args: DescribeTransitGatewayMeteringPoliciesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayMeteringPoliciesCommandOutput>;
  describeTransitGatewayMeteringPolicies(
    args: DescribeTransitGatewayMeteringPoliciesCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayMeteringPoliciesCommandOutput) => void
  ): void;
  describeTransitGatewayMeteringPolicies(
    args: DescribeTransitGatewayMeteringPoliciesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayMeteringPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayMulticastDomainsCommand}
   */
  describeTransitGatewayMulticastDomains(): Promise<DescribeTransitGatewayMulticastDomainsCommandOutput>;
  describeTransitGatewayMulticastDomains(
    args: DescribeTransitGatewayMulticastDomainsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayMulticastDomainsCommandOutput>;
  describeTransitGatewayMulticastDomains(
    args: DescribeTransitGatewayMulticastDomainsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayMulticastDomainsCommandOutput) => void
  ): void;
  describeTransitGatewayMulticastDomains(
    args: DescribeTransitGatewayMulticastDomainsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayMulticastDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayNetworkFunctionAttachmentsCommand}
   */
  describeTransitGatewayNetworkFunctionAttachments(): Promise<DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput>;
  describeTransitGatewayNetworkFunctionAttachments(
    args: DescribeTransitGatewayNetworkFunctionAttachmentsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput>;
  describeTransitGatewayNetworkFunctionAttachments(
    args: DescribeTransitGatewayNetworkFunctionAttachmentsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput) => void
  ): void;
  describeTransitGatewayNetworkFunctionAttachments(
    args: DescribeTransitGatewayNetworkFunctionAttachmentsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayNetworkFunctionAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayPeeringAttachmentsCommand}
   */
  describeTransitGatewayPeeringAttachments(): Promise<DescribeTransitGatewayPeeringAttachmentsCommandOutput>;
  describeTransitGatewayPeeringAttachments(
    args: DescribeTransitGatewayPeeringAttachmentsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayPeeringAttachmentsCommandOutput>;
  describeTransitGatewayPeeringAttachments(
    args: DescribeTransitGatewayPeeringAttachmentsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayPeeringAttachmentsCommandOutput) => void
  ): void;
  describeTransitGatewayPeeringAttachments(
    args: DescribeTransitGatewayPeeringAttachmentsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayPeeringAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayPolicyTablesCommand}
   */
  describeTransitGatewayPolicyTables(): Promise<DescribeTransitGatewayPolicyTablesCommandOutput>;
  describeTransitGatewayPolicyTables(
    args: DescribeTransitGatewayPolicyTablesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayPolicyTablesCommandOutput>;
  describeTransitGatewayPolicyTables(
    args: DescribeTransitGatewayPolicyTablesCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayPolicyTablesCommandOutput) => void
  ): void;
  describeTransitGatewayPolicyTables(
    args: DescribeTransitGatewayPolicyTablesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayPolicyTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayRouteTableAnnouncementsCommand}
   */
  describeTransitGatewayRouteTableAnnouncements(): Promise<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput>;
  describeTransitGatewayRouteTableAnnouncements(
    args: DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput>;
  describeTransitGatewayRouteTableAnnouncements(
    args: DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayRouteTableAnnouncementsCommandOutput) => void
  ): void;
  describeTransitGatewayRouteTableAnnouncements(
    args: DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayRouteTableAnnouncementsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayRouteTablesCommand}
   */
  describeTransitGatewayRouteTables(): Promise<DescribeTransitGatewayRouteTablesCommandOutput>;
  describeTransitGatewayRouteTables(
    args: DescribeTransitGatewayRouteTablesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayRouteTablesCommandOutput>;
  describeTransitGatewayRouteTables(
    args: DescribeTransitGatewayRouteTablesCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayRouteTablesCommandOutput) => void
  ): void;
  describeTransitGatewayRouteTables(
    args: DescribeTransitGatewayRouteTablesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayRouteTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewaysCommand}
   */
  describeTransitGateways(): Promise<DescribeTransitGatewaysCommandOutput>;
  describeTransitGateways(
    args: DescribeTransitGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewaysCommandOutput>;
  describeTransitGateways(
    args: DescribeTransitGatewaysCommandInput,
    cb: (err: any, data?: DescribeTransitGatewaysCommandOutput) => void
  ): void;
  describeTransitGateways(
    args: DescribeTransitGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTransitGatewayVpcAttachmentsCommand}
   */
  describeTransitGatewayVpcAttachments(): Promise<DescribeTransitGatewayVpcAttachmentsCommandOutput>;
  describeTransitGatewayVpcAttachments(
    args: DescribeTransitGatewayVpcAttachmentsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTransitGatewayVpcAttachmentsCommandOutput>;
  describeTransitGatewayVpcAttachments(
    args: DescribeTransitGatewayVpcAttachmentsCommandInput,
    cb: (err: any, data?: DescribeTransitGatewayVpcAttachmentsCommandOutput) => void
  ): void;
  describeTransitGatewayVpcAttachments(
    args: DescribeTransitGatewayVpcAttachmentsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTransitGatewayVpcAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTrunkInterfaceAssociationsCommand}
   */
  describeTrunkInterfaceAssociations(): Promise<DescribeTrunkInterfaceAssociationsCommandOutput>;
  describeTrunkInterfaceAssociations(
    args: DescribeTrunkInterfaceAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeTrunkInterfaceAssociationsCommandOutput>;
  describeTrunkInterfaceAssociations(
    args: DescribeTrunkInterfaceAssociationsCommandInput,
    cb: (err: any, data?: DescribeTrunkInterfaceAssociationsCommandOutput) => void
  ): void;
  describeTrunkInterfaceAssociations(
    args: DescribeTrunkInterfaceAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeTrunkInterfaceAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVerifiedAccessEndpointsCommand}
   */
  describeVerifiedAccessEndpoints(): Promise<DescribeVerifiedAccessEndpointsCommandOutput>;
  describeVerifiedAccessEndpoints(
    args: DescribeVerifiedAccessEndpointsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVerifiedAccessEndpointsCommandOutput>;
  describeVerifiedAccessEndpoints(
    args: DescribeVerifiedAccessEndpointsCommandInput,
    cb: (err: any, data?: DescribeVerifiedAccessEndpointsCommandOutput) => void
  ): void;
  describeVerifiedAccessEndpoints(
    args: DescribeVerifiedAccessEndpointsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVerifiedAccessEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVerifiedAccessGroupsCommand}
   */
  describeVerifiedAccessGroups(): Promise<DescribeVerifiedAccessGroupsCommandOutput>;
  describeVerifiedAccessGroups(
    args: DescribeVerifiedAccessGroupsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVerifiedAccessGroupsCommandOutput>;
  describeVerifiedAccessGroups(
    args: DescribeVerifiedAccessGroupsCommandInput,
    cb: (err: any, data?: DescribeVerifiedAccessGroupsCommandOutput) => void
  ): void;
  describeVerifiedAccessGroups(
    args: DescribeVerifiedAccessGroupsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVerifiedAccessGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVerifiedAccessInstanceLoggingConfigurationsCommand}
   */
  describeVerifiedAccessInstanceLoggingConfigurations(): Promise<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput>;
  describeVerifiedAccessInstanceLoggingConfigurations(
    args: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput>;
  describeVerifiedAccessInstanceLoggingConfigurations(
    args: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
    cb: (err: any, data?: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput) => void
  ): void;
  describeVerifiedAccessInstanceLoggingConfigurations(
    args: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVerifiedAccessInstancesCommand}
   */
  describeVerifiedAccessInstances(): Promise<DescribeVerifiedAccessInstancesCommandOutput>;
  describeVerifiedAccessInstances(
    args: DescribeVerifiedAccessInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVerifiedAccessInstancesCommandOutput>;
  describeVerifiedAccessInstances(
    args: DescribeVerifiedAccessInstancesCommandInput,
    cb: (err: any, data?: DescribeVerifiedAccessInstancesCommandOutput) => void
  ): void;
  describeVerifiedAccessInstances(
    args: DescribeVerifiedAccessInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVerifiedAccessInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVerifiedAccessTrustProvidersCommand}
   */
  describeVerifiedAccessTrustProviders(): Promise<DescribeVerifiedAccessTrustProvidersCommandOutput>;
  describeVerifiedAccessTrustProviders(
    args: DescribeVerifiedAccessTrustProvidersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVerifiedAccessTrustProvidersCommandOutput>;
  describeVerifiedAccessTrustProviders(
    args: DescribeVerifiedAccessTrustProvidersCommandInput,
    cb: (err: any, data?: DescribeVerifiedAccessTrustProvidersCommandOutput) => void
  ): void;
  describeVerifiedAccessTrustProviders(
    args: DescribeVerifiedAccessTrustProvidersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVerifiedAccessTrustProvidersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand}
   */
  describeVirtualEdgeNetworkGatewayAllowedAdvertisements(): Promise<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput>;
  describeVirtualEdgeNetworkGatewayAllowedAdvertisements(
    args: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput>;
  describeVirtualEdgeNetworkGatewayAllowedAdvertisements(
    args: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGatewayAllowedAdvertisements(
    args: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRoutesCommand}
   */
  describeVirtualEdgeNetworkGatewayRoutes(): Promise<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput>;
  describeVirtualEdgeNetworkGatewayRoutes(
    args: DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput>;
  describeVirtualEdgeNetworkGatewayRoutes(
    args: DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGatewayRoutes(
    args: DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand}
   */
  describeVirtualEdgeNetworkGatewayRouteTableAssociations(): Promise<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput>;
  describeVirtualEdgeNetworkGatewayRouteTableAssociations(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput>;
  describeVirtualEdgeNetworkGatewayRouteTableAssociations(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGatewayRouteTableAssociations(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand}
   */
  describeVirtualEdgeNetworkGatewayRouteTableFib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput>;
  describeVirtualEdgeNetworkGatewayRouteTableFib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGatewayRouteTableFib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand}
   */
  describeVirtualEdgeNetworkGatewayRouteTableRib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput>;
  describeVirtualEdgeNetworkGatewayRouteTableRib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGatewayRouteTableRib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommand}
   */
  describeVirtualEdgeNetworkGatewayRouteTables(): Promise<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput>;
  describeVirtualEdgeNetworkGatewayRouteTables(
    args: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput>;
  describeVirtualEdgeNetworkGatewayRouteTables(
    args: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGatewayRouteTables(
    args: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewaysCommand}
   */
  describeVirtualEdgeNetworkGateways(): Promise<DescribeVirtualEdgeNetworkGatewaysCommandOutput>;
  describeVirtualEdgeNetworkGateways(
    args: DescribeVirtualEdgeNetworkGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkGatewaysCommandOutput>;
  describeVirtualEdgeNetworkGateways(
    args: DescribeVirtualEdgeNetworkGatewaysCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewaysCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkGateways(
    args: DescribeVirtualEdgeNetworkGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVirtualEdgeNetworkRouteServerPeersCommand}
   */
  describeVirtualEdgeNetworkRouteServerPeers(): Promise<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput>;
  describeVirtualEdgeNetworkRouteServerPeers(
    args: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput>;
  describeVirtualEdgeNetworkRouteServerPeers(
    args: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput) => void
  ): void;
  describeVirtualEdgeNetworkRouteServerPeers(
    args: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVolumeAttributeCommand}
   */
  describeVolumeAttribute(
    args: DescribeVolumeAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVolumeAttributeCommandOutput>;
  describeVolumeAttribute(
    args: DescribeVolumeAttributeCommandInput,
    cb: (err: any, data?: DescribeVolumeAttributeCommandOutput) => void
  ): void;
  describeVolumeAttribute(
    args: DescribeVolumeAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVolumeAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVolumesCommand}
   */
  describeVolumes(): Promise<DescribeVolumesCommandOutput>;
  describeVolumes(
    args: DescribeVolumesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVolumesCommandOutput>;
  describeVolumes(
    args: DescribeVolumesCommandInput,
    cb: (err: any, data?: DescribeVolumesCommandOutput) => void
  ): void;
  describeVolumes(
    args: DescribeVolumesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVolumesModificationsCommand}
   */
  describeVolumesModifications(): Promise<DescribeVolumesModificationsCommandOutput>;
  describeVolumesModifications(
    args: DescribeVolumesModificationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVolumesModificationsCommandOutput>;
  describeVolumesModifications(
    args: DescribeVolumesModificationsCommandInput,
    cb: (err: any, data?: DescribeVolumesModificationsCommandOutput) => void
  ): void;
  describeVolumesModifications(
    args: DescribeVolumesModificationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVolumesModificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVolumeStatusCommand}
   */
  describeVolumeStatus(): Promise<DescribeVolumeStatusCommandOutput>;
  describeVolumeStatus(
    args: DescribeVolumeStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVolumeStatusCommandOutput>;
  describeVolumeStatus(
    args: DescribeVolumeStatusCommandInput,
    cb: (err: any, data?: DescribeVolumeStatusCommandOutput) => void
  ): void;
  describeVolumeStatus(
    args: DescribeVolumeStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVolumeStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcAttributeCommand}
   */
  describeVpcAttribute(
    args: DescribeVpcAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcAttributeCommandOutput>;
  describeVpcAttribute(
    args: DescribeVpcAttributeCommandInput,
    cb: (err: any, data?: DescribeVpcAttributeCommandOutput) => void
  ): void;
  describeVpcAttribute(
    args: DescribeVpcAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcBlockPublicAccessExclusionsCommand}
   */
  describeVpcBlockPublicAccessExclusions(): Promise<DescribeVpcBlockPublicAccessExclusionsCommandOutput>;
  describeVpcBlockPublicAccessExclusions(
    args: DescribeVpcBlockPublicAccessExclusionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcBlockPublicAccessExclusionsCommandOutput>;
  describeVpcBlockPublicAccessExclusions(
    args: DescribeVpcBlockPublicAccessExclusionsCommandInput,
    cb: (err: any, data?: DescribeVpcBlockPublicAccessExclusionsCommandOutput) => void
  ): void;
  describeVpcBlockPublicAccessExclusions(
    args: DescribeVpcBlockPublicAccessExclusionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcBlockPublicAccessExclusionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcBlockPublicAccessOptionsCommand}
   */
  describeVpcBlockPublicAccessOptions(): Promise<DescribeVpcBlockPublicAccessOptionsCommandOutput>;
  describeVpcBlockPublicAccessOptions(
    args: DescribeVpcBlockPublicAccessOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcBlockPublicAccessOptionsCommandOutput>;
  describeVpcBlockPublicAccessOptions(
    args: DescribeVpcBlockPublicAccessOptionsCommandInput,
    cb: (err: any, data?: DescribeVpcBlockPublicAccessOptionsCommandOutput) => void
  ): void;
  describeVpcBlockPublicAccessOptions(
    args: DescribeVpcBlockPublicAccessOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcBlockPublicAccessOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcClassicLinkCommand}
   */
  describeVpcClassicLink(): Promise<DescribeVpcClassicLinkCommandOutput>;
  describeVpcClassicLink(
    args: DescribeVpcClassicLinkCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcClassicLinkCommandOutput>;
  describeVpcClassicLink(
    args: DescribeVpcClassicLinkCommandInput,
    cb: (err: any, data?: DescribeVpcClassicLinkCommandOutput) => void
  ): void;
  describeVpcClassicLink(
    args: DescribeVpcClassicLinkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcClassicLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcClassicLinkDnsSupportCommand}
   */
  describeVpcClassicLinkDnsSupport(): Promise<DescribeVpcClassicLinkDnsSupportCommandOutput>;
  describeVpcClassicLinkDnsSupport(
    args: DescribeVpcClassicLinkDnsSupportCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcClassicLinkDnsSupportCommandOutput>;
  describeVpcClassicLinkDnsSupport(
    args: DescribeVpcClassicLinkDnsSupportCommandInput,
    cb: (err: any, data?: DescribeVpcClassicLinkDnsSupportCommandOutput) => void
  ): void;
  describeVpcClassicLinkDnsSupport(
    args: DescribeVpcClassicLinkDnsSupportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcClassicLinkDnsSupportCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEncryptionControlsCommand}
   */
  describeVpcEncryptionControls(): Promise<DescribeVpcEncryptionControlsCommandOutput>;
  describeVpcEncryptionControls(
    args: DescribeVpcEncryptionControlsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEncryptionControlsCommandOutput>;
  describeVpcEncryptionControls(
    args: DescribeVpcEncryptionControlsCommandInput,
    cb: (err: any, data?: DescribeVpcEncryptionControlsCommandOutput) => void
  ): void;
  describeVpcEncryptionControls(
    args: DescribeVpcEncryptionControlsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEncryptionControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointAssociationsCommand}
   */
  describeVpcEndpointAssociations(): Promise<DescribeVpcEndpointAssociationsCommandOutput>;
  describeVpcEndpointAssociations(
    args: DescribeVpcEndpointAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointAssociationsCommandOutput>;
  describeVpcEndpointAssociations(
    args: DescribeVpcEndpointAssociationsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointAssociationsCommandOutput) => void
  ): void;
  describeVpcEndpointAssociations(
    args: DescribeVpcEndpointAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointConnectionNotificationsCommand}
   */
  describeVpcEndpointConnectionNotifications(): Promise<DescribeVpcEndpointConnectionNotificationsCommandOutput>;
  describeVpcEndpointConnectionNotifications(
    args: DescribeVpcEndpointConnectionNotificationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointConnectionNotificationsCommandOutput>;
  describeVpcEndpointConnectionNotifications(
    args: DescribeVpcEndpointConnectionNotificationsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointConnectionNotificationsCommandOutput) => void
  ): void;
  describeVpcEndpointConnectionNotifications(
    args: DescribeVpcEndpointConnectionNotificationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointConnectionNotificationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointConnectionsCommand}
   */
  describeVpcEndpointConnections(): Promise<DescribeVpcEndpointConnectionsCommandOutput>;
  describeVpcEndpointConnections(
    args: DescribeVpcEndpointConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointConnectionsCommandOutput>;
  describeVpcEndpointConnections(
    args: DescribeVpcEndpointConnectionsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointConnectionsCommandOutput) => void
  ): void;
  describeVpcEndpointConnections(
    args: DescribeVpcEndpointConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointsCommand}
   */
  describeVpcEndpoints(): Promise<DescribeVpcEndpointsCommandOutput>;
  describeVpcEndpoints(
    args: DescribeVpcEndpointsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointsCommandOutput>;
  describeVpcEndpoints(
    args: DescribeVpcEndpointsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointsCommandOutput) => void
  ): void;
  describeVpcEndpoints(
    args: DescribeVpcEndpointsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointServiceConfigurationsCommand}
   */
  describeVpcEndpointServiceConfigurations(): Promise<DescribeVpcEndpointServiceConfigurationsCommandOutput>;
  describeVpcEndpointServiceConfigurations(
    args: DescribeVpcEndpointServiceConfigurationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointServiceConfigurationsCommandOutput>;
  describeVpcEndpointServiceConfigurations(
    args: DescribeVpcEndpointServiceConfigurationsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointServiceConfigurationsCommandOutput) => void
  ): void;
  describeVpcEndpointServiceConfigurations(
    args: DescribeVpcEndpointServiceConfigurationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointServiceConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointServicePermissionsCommand}
   */
  describeVpcEndpointServicePermissions(
    args: DescribeVpcEndpointServicePermissionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointServicePermissionsCommandOutput>;
  describeVpcEndpointServicePermissions(
    args: DescribeVpcEndpointServicePermissionsCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointServicePermissionsCommandOutput) => void
  ): void;
  describeVpcEndpointServicePermissions(
    args: DescribeVpcEndpointServicePermissionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointServicePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcEndpointServicesCommand}
   */
  describeVpcEndpointServices(): Promise<DescribeVpcEndpointServicesCommandOutput>;
  describeVpcEndpointServices(
    args: DescribeVpcEndpointServicesCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcEndpointServicesCommandOutput>;
  describeVpcEndpointServices(
    args: DescribeVpcEndpointServicesCommandInput,
    cb: (err: any, data?: DescribeVpcEndpointServicesCommandOutput) => void
  ): void;
  describeVpcEndpointServices(
    args: DescribeVpcEndpointServicesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcEndpointServicesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcPeeringConnectionsCommand}
   */
  describeVpcPeeringConnections(): Promise<DescribeVpcPeeringConnectionsCommandOutput>;
  describeVpcPeeringConnections(
    args: DescribeVpcPeeringConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcPeeringConnectionsCommandOutput>;
  describeVpcPeeringConnections(
    args: DescribeVpcPeeringConnectionsCommandInput,
    cb: (err: any, data?: DescribeVpcPeeringConnectionsCommandOutput) => void
  ): void;
  describeVpcPeeringConnections(
    args: DescribeVpcPeeringConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcPeeringConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpcsCommand}
   */
  describeVpcs(): Promise<DescribeVpcsCommandOutput>;
  describeVpcs(
    args: DescribeVpcsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpcsCommandOutput>;
  describeVpcs(
    args: DescribeVpcsCommandInput,
    cb: (err: any, data?: DescribeVpcsCommandOutput) => void
  ): void;
  describeVpcs(
    args: DescribeVpcsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpcsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpnConcentratorsCommand}
   */
  describeVpnConcentrators(): Promise<DescribeVpnConcentratorsCommandOutput>;
  describeVpnConcentrators(
    args: DescribeVpnConcentratorsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpnConcentratorsCommandOutput>;
  describeVpnConcentrators(
    args: DescribeVpnConcentratorsCommandInput,
    cb: (err: any, data?: DescribeVpnConcentratorsCommandOutput) => void
  ): void;
  describeVpnConcentrators(
    args: DescribeVpnConcentratorsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpnConcentratorsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpnConnectionsCommand}
   */
  describeVpnConnections(): Promise<DescribeVpnConnectionsCommandOutput>;
  describeVpnConnections(
    args: DescribeVpnConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpnConnectionsCommandOutput>;
  describeVpnConnections(
    args: DescribeVpnConnectionsCommandInput,
    cb: (err: any, data?: DescribeVpnConnectionsCommandOutput) => void
  ): void;
  describeVpnConnections(
    args: DescribeVpnConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpnConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeVpnGatewaysCommand}
   */
  describeVpnGateways(): Promise<DescribeVpnGatewaysCommandOutput>;
  describeVpnGateways(
    args: DescribeVpnGatewaysCommandInput,
    options?: EC2RequestOptions
  ): Promise<DescribeVpnGatewaysCommandOutput>;
  describeVpnGateways(
    args: DescribeVpnGatewaysCommandInput,
    cb: (err: any, data?: DescribeVpnGatewaysCommandOutput) => void
  ): void;
  describeVpnGateways(
    args: DescribeVpnGatewaysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DescribeVpnGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachClassicLinkVpcCommand}
   */
  detachClassicLinkVpc(
    args: DetachClassicLinkVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachClassicLinkVpcCommandOutput>;
  detachClassicLinkVpc(
    args: DetachClassicLinkVpcCommandInput,
    cb: (err: any, data?: DetachClassicLinkVpcCommandOutput) => void
  ): void;
  detachClassicLinkVpc(
    args: DetachClassicLinkVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachClassicLinkVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachImageWatermarkCommand}
   */
  detachImageWatermark(
    args: DetachImageWatermarkCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachImageWatermarkCommandOutput>;
  detachImageWatermark(
    args: DetachImageWatermarkCommandInput,
    cb: (err: any, data?: DetachImageWatermarkCommandOutput) => void
  ): void;
  detachImageWatermark(
    args: DetachImageWatermarkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachImageWatermarkCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachInternetGatewayCommand}
   */
  detachInternetGateway(
    args: DetachInternetGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachInternetGatewayCommandOutput>;
  detachInternetGateway(
    args: DetachInternetGatewayCommandInput,
    cb: (err: any, data?: DetachInternetGatewayCommandOutput) => void
  ): void;
  detachInternetGateway(
    args: DetachInternetGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachInternetGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachNetworkInterfaceCommand}
   */
  detachNetworkInterface(
    args: DetachNetworkInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachNetworkInterfaceCommandOutput>;
  detachNetworkInterface(
    args: DetachNetworkInterfaceCommandInput,
    cb: (err: any, data?: DetachNetworkInterfaceCommandOutput) => void
  ): void;
  detachNetworkInterface(
    args: DetachNetworkInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachNetworkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachVerifiedAccessTrustProviderCommand}
   */
  detachVerifiedAccessTrustProvider(
    args: DetachVerifiedAccessTrustProviderCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachVerifiedAccessTrustProviderCommandOutput>;
  detachVerifiedAccessTrustProvider(
    args: DetachVerifiedAccessTrustProviderCommandInput,
    cb: (err: any, data?: DetachVerifiedAccessTrustProviderCommandOutput) => void
  ): void;
  detachVerifiedAccessTrustProvider(
    args: DetachVerifiedAccessTrustProviderCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachVerifiedAccessTrustProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachVolumeCommand}
   */
  detachVolume(
    args: DetachVolumeCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachVolumeCommandOutput>;
  detachVolume(
    args: DetachVolumeCommandInput,
    cb: (err: any, data?: DetachVolumeCommandOutput) => void
  ): void;
  detachVolume(
    args: DetachVolumeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link DetachVpnGatewayCommand}
   */
  detachVpnGateway(
    args: DetachVpnGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<DetachVpnGatewayCommandOutput>;
  detachVpnGateway(
    args: DetachVpnGatewayCommandInput,
    cb: (err: any, data?: DetachVpnGatewayCommandOutput) => void
  ): void;
  detachVpnGateway(
    args: DetachVpnGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DetachVpnGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAddressTransferCommand}
   */
  disableAddressTransfer(
    args: DisableAddressTransferCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableAddressTransferCommandOutput>;
  disableAddressTransfer(
    args: DisableAddressTransferCommandInput,
    cb: (err: any, data?: DisableAddressTransferCommandOutput) => void
  ): void;
  disableAddressTransfer(
    args: DisableAddressTransferCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableAddressTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAllowedImagesSettingsCommand}
   */
  disableAllowedImagesSettings(): Promise<DisableAllowedImagesSettingsCommandOutput>;
  disableAllowedImagesSettings(
    args: DisableAllowedImagesSettingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableAllowedImagesSettingsCommandOutput>;
  disableAllowedImagesSettings(
    args: DisableAllowedImagesSettingsCommandInput,
    cb: (err: any, data?: DisableAllowedImagesSettingsCommandOutput) => void
  ): void;
  disableAllowedImagesSettings(
    args: DisableAllowedImagesSettingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableAllowedImagesSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableApplicationStatusCheckSuppressionCommand}
   */
  disableApplicationStatusCheckSuppression(): Promise<DisableApplicationStatusCheckSuppressionCommandOutput>;
  disableApplicationStatusCheckSuppression(
    args: DisableApplicationStatusCheckSuppressionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableApplicationStatusCheckSuppressionCommandOutput>;
  disableApplicationStatusCheckSuppression(
    args: DisableApplicationStatusCheckSuppressionCommandInput,
    cb: (err: any, data?: DisableApplicationStatusCheckSuppressionCommandOutput) => void
  ): void;
  disableApplicationStatusCheckSuppression(
    args: DisableApplicationStatusCheckSuppressionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableApplicationStatusCheckSuppressionCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAwsNetworkPerformanceMetricSubscriptionCommand}
   */
  disableAwsNetworkPerformanceMetricSubscription(): Promise<DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput>;
  disableAwsNetworkPerformanceMetricSubscription(
    args: DisableAwsNetworkPerformanceMetricSubscriptionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput>;
  disableAwsNetworkPerformanceMetricSubscription(
    args: DisableAwsNetworkPerformanceMetricSubscriptionCommandInput,
    cb: (err: any, data?: DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput) => void
  ): void;
  disableAwsNetworkPerformanceMetricSubscription(
    args: DisableAwsNetworkPerformanceMetricSubscriptionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableAwsNetworkPerformanceMetricSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAwsOrganizationsFeatureCommand}
   */
  disableAwsOrganizationsFeature(
    args: DisableAwsOrganizationsFeatureCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableAwsOrganizationsFeatureCommandOutput>;
  disableAwsOrganizationsFeature(
    args: DisableAwsOrganizationsFeatureCommandInput,
    cb: (err: any, data?: DisableAwsOrganizationsFeatureCommandOutput) => void
  ): void;
  disableAwsOrganizationsFeature(
    args: DisableAwsOrganizationsFeatureCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableAwsOrganizationsFeatureCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableAwsOrganizationsManagementCommand}
   */
  disableAwsOrganizationsManagement(): Promise<DisableAwsOrganizationsManagementCommandOutput>;
  disableAwsOrganizationsManagement(
    args: DisableAwsOrganizationsManagementCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableAwsOrganizationsManagementCommandOutput>;
  disableAwsOrganizationsManagement(
    args: DisableAwsOrganizationsManagementCommandInput,
    cb: (err: any, data?: DisableAwsOrganizationsManagementCommandOutput) => void
  ): void;
  disableAwsOrganizationsManagement(
    args: DisableAwsOrganizationsManagementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableAwsOrganizationsManagementCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableCapacityManagerCommand}
   */
  disableCapacityManager(): Promise<DisableCapacityManagerCommandOutput>;
  disableCapacityManager(
    args: DisableCapacityManagerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableCapacityManagerCommandOutput>;
  disableCapacityManager(
    args: DisableCapacityManagerCommandInput,
    cb: (err: any, data?: DisableCapacityManagerCommandOutput) => void
  ): void;
  disableCapacityManager(
    args: DisableCapacityManagerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableCapacityManagerCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableEbsEncryptionByDefaultCommand}
   */
  disableEbsEncryptionByDefault(): Promise<DisableEbsEncryptionByDefaultCommandOutput>;
  disableEbsEncryptionByDefault(
    args: DisableEbsEncryptionByDefaultCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableEbsEncryptionByDefaultCommandOutput>;
  disableEbsEncryptionByDefault(
    args: DisableEbsEncryptionByDefaultCommandInput,
    cb: (err: any, data?: DisableEbsEncryptionByDefaultCommandOutput) => void
  ): void;
  disableEbsEncryptionByDefault(
    args: DisableEbsEncryptionByDefaultCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableEbsEncryptionByDefaultCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableFastLaunchCommand}
   */
  disableFastLaunch(
    args: DisableFastLaunchCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableFastLaunchCommandOutput>;
  disableFastLaunch(
    args: DisableFastLaunchCommandInput,
    cb: (err: any, data?: DisableFastLaunchCommandOutput) => void
  ): void;
  disableFastLaunch(
    args: DisableFastLaunchCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableFastLaunchCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableFastSnapshotRestoresCommand}
   */
  disableFastSnapshotRestores(
    args: DisableFastSnapshotRestoresCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableFastSnapshotRestoresCommandOutput>;
  disableFastSnapshotRestores(
    args: DisableFastSnapshotRestoresCommandInput,
    cb: (err: any, data?: DisableFastSnapshotRestoresCommandOutput) => void
  ): void;
  disableFastSnapshotRestores(
    args: DisableFastSnapshotRestoresCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableFastSnapshotRestoresCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableImageCommand}
   */
  disableImage(
    args: DisableImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableImageCommandOutput>;
  disableImage(
    args: DisableImageCommandInput,
    cb: (err: any, data?: DisableImageCommandOutput) => void
  ): void;
  disableImage(
    args: DisableImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableImageCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableImageBlockPublicAccessCommand}
   */
  disableImageBlockPublicAccess(): Promise<DisableImageBlockPublicAccessCommandOutput>;
  disableImageBlockPublicAccess(
    args: DisableImageBlockPublicAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableImageBlockPublicAccessCommandOutput>;
  disableImageBlockPublicAccess(
    args: DisableImageBlockPublicAccessCommandInput,
    cb: (err: any, data?: DisableImageBlockPublicAccessCommandOutput) => void
  ): void;
  disableImageBlockPublicAccess(
    args: DisableImageBlockPublicAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableImageBlockPublicAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableImageDeprecationCommand}
   */
  disableImageDeprecation(
    args: DisableImageDeprecationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableImageDeprecationCommandOutput>;
  disableImageDeprecation(
    args: DisableImageDeprecationCommandInput,
    cb: (err: any, data?: DisableImageDeprecationCommandOutput) => void
  ): void;
  disableImageDeprecation(
    args: DisableImageDeprecationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableImageDeprecationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableImageDeregistrationProtectionCommand}
   */
  disableImageDeregistrationProtection(
    args: DisableImageDeregistrationProtectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableImageDeregistrationProtectionCommandOutput>;
  disableImageDeregistrationProtection(
    args: DisableImageDeregistrationProtectionCommandInput,
    cb: (err: any, data?: DisableImageDeregistrationProtectionCommandOutput) => void
  ): void;
  disableImageDeregistrationProtection(
    args: DisableImageDeregistrationProtectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableImageDeregistrationProtectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableInstanceSqlHaStandbyDetectionsCommand}
   */
  disableInstanceSqlHaStandbyDetections(
    args: DisableInstanceSqlHaStandbyDetectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableInstanceSqlHaStandbyDetectionsCommandOutput>;
  disableInstanceSqlHaStandbyDetections(
    args: DisableInstanceSqlHaStandbyDetectionsCommandInput,
    cb: (err: any, data?: DisableInstanceSqlHaStandbyDetectionsCommandOutput) => void
  ): void;
  disableInstanceSqlHaStandbyDetections(
    args: DisableInstanceSqlHaStandbyDetectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableInstanceSqlHaStandbyDetectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableIpamOrganizationAdminAccountCommand}
   */
  disableIpamOrganizationAdminAccount(
    args: DisableIpamOrganizationAdminAccountCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableIpamOrganizationAdminAccountCommandOutput>;
  disableIpamOrganizationAdminAccount(
    args: DisableIpamOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: DisableIpamOrganizationAdminAccountCommandOutput) => void
  ): void;
  disableIpamOrganizationAdminAccount(
    args: DisableIpamOrganizationAdminAccountCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableIpamOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableIpamPolicyCommand}
   */
  disableIpamPolicy(
    args: DisableIpamPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableIpamPolicyCommandOutput>;
  disableIpamPolicy(
    args: DisableIpamPolicyCommandInput,
    cb: (err: any, data?: DisableIpamPolicyCommandOutput) => void
  ): void;
  disableIpamPolicy(
    args: DisableIpamPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableIpamPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableRouteServerPropagationCommand}
   */
  disableRouteServerPropagation(
    args: DisableRouteServerPropagationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableRouteServerPropagationCommandOutput>;
  disableRouteServerPropagation(
    args: DisableRouteServerPropagationCommandInput,
    cb: (err: any, data?: DisableRouteServerPropagationCommandOutput) => void
  ): void;
  disableRouteServerPropagation(
    args: DisableRouteServerPropagationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableRouteServerPropagationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSerialConsoleAccessCommand}
   */
  disableSerialConsoleAccess(): Promise<DisableSerialConsoleAccessCommandOutput>;
  disableSerialConsoleAccess(
    args: DisableSerialConsoleAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableSerialConsoleAccessCommandOutput>;
  disableSerialConsoleAccess(
    args: DisableSerialConsoleAccessCommandInput,
    cb: (err: any, data?: DisableSerialConsoleAccessCommandOutput) => void
  ): void;
  disableSerialConsoleAccess(
    args: DisableSerialConsoleAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableSerialConsoleAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableSnapshotBlockPublicAccessCommand}
   */
  disableSnapshotBlockPublicAccess(): Promise<DisableSnapshotBlockPublicAccessCommandOutput>;
  disableSnapshotBlockPublicAccess(
    args: DisableSnapshotBlockPublicAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableSnapshotBlockPublicAccessCommandOutput>;
  disableSnapshotBlockPublicAccess(
    args: DisableSnapshotBlockPublicAccessCommandInput,
    cb: (err: any, data?: DisableSnapshotBlockPublicAccessCommandOutput) => void
  ): void;
  disableSnapshotBlockPublicAccess(
    args: DisableSnapshotBlockPublicAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableSnapshotBlockPublicAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableTransitGatewayRouteTablePropagationCommand}
   */
  disableTransitGatewayRouteTablePropagation(
    args: DisableTransitGatewayRouteTablePropagationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableTransitGatewayRouteTablePropagationCommandOutput>;
  disableTransitGatewayRouteTablePropagation(
    args: DisableTransitGatewayRouteTablePropagationCommandInput,
    cb: (err: any, data?: DisableTransitGatewayRouteTablePropagationCommandOutput) => void
  ): void;
  disableTransitGatewayRouteTablePropagation(
    args: DisableTransitGatewayRouteTablePropagationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableTransitGatewayRouteTablePropagationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableVgwRoutePropagationCommand}
   */
  disableVgwRoutePropagation(
    args: DisableVgwRoutePropagationCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableVgwRoutePropagationCommandOutput>;
  disableVgwRoutePropagation(
    args: DisableVgwRoutePropagationCommandInput,
    cb: (err: any, data?: DisableVgwRoutePropagationCommandOutput) => void
  ): void;
  disableVgwRoutePropagation(
    args: DisableVgwRoutePropagationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableVgwRoutePropagationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableVpcClassicLinkCommand}
   */
  disableVpcClassicLink(
    args: DisableVpcClassicLinkCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableVpcClassicLinkCommandOutput>;
  disableVpcClassicLink(
    args: DisableVpcClassicLinkCommandInput,
    cb: (err: any, data?: DisableVpcClassicLinkCommandOutput) => void
  ): void;
  disableVpcClassicLink(
    args: DisableVpcClassicLinkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableVpcClassicLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DisableVpcClassicLinkDnsSupportCommand}
   */
  disableVpcClassicLinkDnsSupport(): Promise<DisableVpcClassicLinkDnsSupportCommandOutput>;
  disableVpcClassicLinkDnsSupport(
    args: DisableVpcClassicLinkDnsSupportCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisableVpcClassicLinkDnsSupportCommandOutput>;
  disableVpcClassicLinkDnsSupport(
    args: DisableVpcClassicLinkDnsSupportCommandInput,
    cb: (err: any, data?: DisableVpcClassicLinkDnsSupportCommandOutput) => void
  ): void;
  disableVpcClassicLinkDnsSupport(
    args: DisableVpcClassicLinkDnsSupportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisableVpcClassicLinkDnsSupportCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateAddressCommand}
   */
  disassociateAddress(): Promise<DisassociateAddressCommandOutput>;
  disassociateAddress(
    args: DisassociateAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateAddressCommandOutput>;
  disassociateAddress(
    args: DisassociateAddressCommandInput,
    cb: (err: any, data?: DisassociateAddressCommandOutput) => void
  ): void;
  disassociateAddress(
    args: DisassociateAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateApplicationStatusCheckCommand}
   */
  disassociateApplicationStatusCheck(
    args: DisassociateApplicationStatusCheckCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateApplicationStatusCheckCommandOutput>;
  disassociateApplicationStatusCheck(
    args: DisassociateApplicationStatusCheckCommandInput,
    cb: (err: any, data?: DisassociateApplicationStatusCheckCommandOutput) => void
  ): void;
  disassociateApplicationStatusCheck(
    args: DisassociateApplicationStatusCheckCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateApplicationStatusCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCapacityReservationBillingOwnerCommand}
   */
  disassociateCapacityReservationBillingOwner(
    args: DisassociateCapacityReservationBillingOwnerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateCapacityReservationBillingOwnerCommandOutput>;
  disassociateCapacityReservationBillingOwner(
    args: DisassociateCapacityReservationBillingOwnerCommandInput,
    cb: (err: any, data?: DisassociateCapacityReservationBillingOwnerCommandOutput) => void
  ): void;
  disassociateCapacityReservationBillingOwner(
    args: DisassociateCapacityReservationBillingOwnerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateCapacityReservationBillingOwnerCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateClientVpnTargetNetworkCommand}
   */
  disassociateClientVpnTargetNetwork(
    args: DisassociateClientVpnTargetNetworkCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateClientVpnTargetNetworkCommandOutput>;
  disassociateClientVpnTargetNetwork(
    args: DisassociateClientVpnTargetNetworkCommandInput,
    cb: (err: any, data?: DisassociateClientVpnTargetNetworkCommandOutput) => void
  ): void;
  disassociateClientVpnTargetNetwork(
    args: DisassociateClientVpnTargetNetworkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateClientVpnTargetNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateEnclaveCertificateIamRoleCommand}
   */
  disassociateEnclaveCertificateIamRole(
    args: DisassociateEnclaveCertificateIamRoleCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateEnclaveCertificateIamRoleCommandOutput>;
  disassociateEnclaveCertificateIamRole(
    args: DisassociateEnclaveCertificateIamRoleCommandInput,
    cb: (err: any, data?: DisassociateEnclaveCertificateIamRoleCommandOutput) => void
  ): void;
  disassociateEnclaveCertificateIamRole(
    args: DisassociateEnclaveCertificateIamRoleCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateEnclaveCertificateIamRoleCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateIamInstanceProfileCommand}
   */
  disassociateIamInstanceProfile(
    args: DisassociateIamInstanceProfileCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateIamInstanceProfileCommandOutput>;
  disassociateIamInstanceProfile(
    args: DisassociateIamInstanceProfileCommandInput,
    cb: (err: any, data?: DisassociateIamInstanceProfileCommandOutput) => void
  ): void;
  disassociateIamInstanceProfile(
    args: DisassociateIamInstanceProfileCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateIamInstanceProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateInstanceEventWindowCommand}
   */
  disassociateInstanceEventWindow(
    args: DisassociateInstanceEventWindowCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateInstanceEventWindowCommandOutput>;
  disassociateInstanceEventWindow(
    args: DisassociateInstanceEventWindowCommandInput,
    cb: (err: any, data?: DisassociateInstanceEventWindowCommandOutput) => void
  ): void;
  disassociateInstanceEventWindow(
    args: DisassociateInstanceEventWindowCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateInstanceEventWindowCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateIpamByoasnCommand}
   */
  disassociateIpamByoasn(
    args: DisassociateIpamByoasnCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateIpamByoasnCommandOutput>;
  disassociateIpamByoasn(
    args: DisassociateIpamByoasnCommandInput,
    cb: (err: any, data?: DisassociateIpamByoasnCommandOutput) => void
  ): void;
  disassociateIpamByoasn(
    args: DisassociateIpamByoasnCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateIpamByoasnCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateIpamResourceDiscoveryCommand}
   */
  disassociateIpamResourceDiscovery(
    args: DisassociateIpamResourceDiscoveryCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateIpamResourceDiscoveryCommandOutput>;
  disassociateIpamResourceDiscovery(
    args: DisassociateIpamResourceDiscoveryCommandInput,
    cb: (err: any, data?: DisassociateIpamResourceDiscoveryCommandOutput) => void
  ): void;
  disassociateIpamResourceDiscovery(
    args: DisassociateIpamResourceDiscoveryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateIpamResourceDiscoveryCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateKmsKeyIdCommand}
   */
  disassociateKmsKeyId(
    args: DisassociateKmsKeyIdCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateKmsKeyIdCommandOutput>;
  disassociateKmsKeyId(
    args: DisassociateKmsKeyIdCommandInput,
    cb: (err: any, data?: DisassociateKmsKeyIdCommandOutput) => void
  ): void;
  disassociateKmsKeyId(
    args: DisassociateKmsKeyIdCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateKmsKeyIdCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateNatGatewayAddressCommand}
   */
  disassociateNatGatewayAddress(
    args: DisassociateNatGatewayAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateNatGatewayAddressCommandOutput>;
  disassociateNatGatewayAddress(
    args: DisassociateNatGatewayAddressCommandInput,
    cb: (err: any, data?: DisassociateNatGatewayAddressCommandOutput) => void
  ): void;
  disassociateNatGatewayAddress(
    args: DisassociateNatGatewayAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateNatGatewayAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateNetworkingFlexCostAllocationPolicyCommand}
   */
  disassociateNetworkingFlexCostAllocationPolicy(
    args: DisassociateNetworkingFlexCostAllocationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateNetworkingFlexCostAllocationPolicyCommandOutput>;
  disassociateNetworkingFlexCostAllocationPolicy(
    args: DisassociateNetworkingFlexCostAllocationPolicyCommandInput,
    cb: (err: any, data?: DisassociateNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;
  disassociateNetworkingFlexCostAllocationPolicy(
    args: DisassociateNetworkingFlexCostAllocationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateRouteServerCommand}
   */
  disassociateRouteServer(
    args: DisassociateRouteServerCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateRouteServerCommandOutput>;
  disassociateRouteServer(
    args: DisassociateRouteServerCommandInput,
    cb: (err: any, data?: DisassociateRouteServerCommandOutput) => void
  ): void;
  disassociateRouteServer(
    args: DisassociateRouteServerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateRouteServerCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateRouteTableCommand}
   */
  disassociateRouteTable(
    args: DisassociateRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateRouteTableCommandOutput>;
  disassociateRouteTable(
    args: DisassociateRouteTableCommandInput,
    cb: (err: any, data?: DisassociateRouteTableCommandOutput) => void
  ): void;
  disassociateRouteTable(
    args: DisassociateRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateSecurityGroupVpcCommand}
   */
  disassociateSecurityGroupVpc(
    args: DisassociateSecurityGroupVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateSecurityGroupVpcCommandOutput>;
  disassociateSecurityGroupVpc(
    args: DisassociateSecurityGroupVpcCommandInput,
    cb: (err: any, data?: DisassociateSecurityGroupVpcCommandOutput) => void
  ): void;
  disassociateSecurityGroupVpc(
    args: DisassociateSecurityGroupVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateSecurityGroupVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateSubnetCidrBlockCommand}
   */
  disassociateSubnetCidrBlock(
    args: DisassociateSubnetCidrBlockCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateSubnetCidrBlockCommandOutput>;
  disassociateSubnetCidrBlock(
    args: DisassociateSubnetCidrBlockCommandInput,
    cb: (err: any, data?: DisassociateSubnetCidrBlockCommandOutput) => void
  ): void;
  disassociateSubnetCidrBlock(
    args: DisassociateSubnetCidrBlockCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateSubnetCidrBlockCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTransitGatewayMulticastDomainCommand}
   */
  disassociateTransitGatewayMulticastDomain(
    args: DisassociateTransitGatewayMulticastDomainCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateTransitGatewayMulticastDomainCommandOutput>;
  disassociateTransitGatewayMulticastDomain(
    args: DisassociateTransitGatewayMulticastDomainCommandInput,
    cb: (err: any, data?: DisassociateTransitGatewayMulticastDomainCommandOutput) => void
  ): void;
  disassociateTransitGatewayMulticastDomain(
    args: DisassociateTransitGatewayMulticastDomainCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateTransitGatewayMulticastDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTransitGatewayPolicyTableCommand}
   */
  disassociateTransitGatewayPolicyTable(
    args: DisassociateTransitGatewayPolicyTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateTransitGatewayPolicyTableCommandOutput>;
  disassociateTransitGatewayPolicyTable(
    args: DisassociateTransitGatewayPolicyTableCommandInput,
    cb: (err: any, data?: DisassociateTransitGatewayPolicyTableCommandOutput) => void
  ): void;
  disassociateTransitGatewayPolicyTable(
    args: DisassociateTransitGatewayPolicyTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateTransitGatewayPolicyTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTransitGatewayRouteTableCommand}
   */
  disassociateTransitGatewayRouteTable(
    args: DisassociateTransitGatewayRouteTableCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateTransitGatewayRouteTableCommandOutput>;
  disassociateTransitGatewayRouteTable(
    args: DisassociateTransitGatewayRouteTableCommandInput,
    cb: (err: any, data?: DisassociateTransitGatewayRouteTableCommandOutput) => void
  ): void;
  disassociateTransitGatewayRouteTable(
    args: DisassociateTransitGatewayRouteTableCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateTransitGatewayRouteTableCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTrunkInterfaceCommand}
   */
  disassociateTrunkInterface(
    args: DisassociateTrunkInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateTrunkInterfaceCommandOutput>;
  disassociateTrunkInterface(
    args: DisassociateTrunkInterfaceCommandInput,
    cb: (err: any, data?: DisassociateTrunkInterfaceCommandOutput) => void
  ): void;
  disassociateTrunkInterface(
    args: DisassociateTrunkInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateTrunkInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateVpcCidrBlockCommand}
   */
  disassociateVpcCidrBlock(
    args: DisassociateVpcCidrBlockCommandInput,
    options?: EC2RequestOptions
  ): Promise<DisassociateVpcCidrBlockCommandOutput>;
  disassociateVpcCidrBlock(
    args: DisassociateVpcCidrBlockCommandInput,
    cb: (err: any, data?: DisassociateVpcCidrBlockCommandOutput) => void
  ): void;
  disassociateVpcCidrBlock(
    args: DisassociateVpcCidrBlockCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: DisassociateVpcCidrBlockCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAddressTransferCommand}
   */
  enableAddressTransfer(
    args: EnableAddressTransferCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableAddressTransferCommandOutput>;
  enableAddressTransfer(
    args: EnableAddressTransferCommandInput,
    cb: (err: any, data?: EnableAddressTransferCommandOutput) => void
  ): void;
  enableAddressTransfer(
    args: EnableAddressTransferCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableAddressTransferCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAllowedImagesSettingsCommand}
   */
  enableAllowedImagesSettings(
    args: EnableAllowedImagesSettingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableAllowedImagesSettingsCommandOutput>;
  enableAllowedImagesSettings(
    args: EnableAllowedImagesSettingsCommandInput,
    cb: (err: any, data?: EnableAllowedImagesSettingsCommandOutput) => void
  ): void;
  enableAllowedImagesSettings(
    args: EnableAllowedImagesSettingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableAllowedImagesSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableApplicationStatusCheckSuppressionCommand}
   */
  enableApplicationStatusCheckSuppression(): Promise<EnableApplicationStatusCheckSuppressionCommandOutput>;
  enableApplicationStatusCheckSuppression(
    args: EnableApplicationStatusCheckSuppressionCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableApplicationStatusCheckSuppressionCommandOutput>;
  enableApplicationStatusCheckSuppression(
    args: EnableApplicationStatusCheckSuppressionCommandInput,
    cb: (err: any, data?: EnableApplicationStatusCheckSuppressionCommandOutput) => void
  ): void;
  enableApplicationStatusCheckSuppression(
    args: EnableApplicationStatusCheckSuppressionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableApplicationStatusCheckSuppressionCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAwsNetworkPerformanceMetricSubscriptionCommand}
   */
  enableAwsNetworkPerformanceMetricSubscription(): Promise<EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput>;
  enableAwsNetworkPerformanceMetricSubscription(
    args: EnableAwsNetworkPerformanceMetricSubscriptionCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput>;
  enableAwsNetworkPerformanceMetricSubscription(
    args: EnableAwsNetworkPerformanceMetricSubscriptionCommandInput,
    cb: (err: any, data?: EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput) => void
  ): void;
  enableAwsNetworkPerformanceMetricSubscription(
    args: EnableAwsNetworkPerformanceMetricSubscriptionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableAwsNetworkPerformanceMetricSubscriptionCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAwsOrganizationsFeatureCommand}
   */
  enableAwsOrganizationsFeature(
    args: EnableAwsOrganizationsFeatureCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableAwsOrganizationsFeatureCommandOutput>;
  enableAwsOrganizationsFeature(
    args: EnableAwsOrganizationsFeatureCommandInput,
    cb: (err: any, data?: EnableAwsOrganizationsFeatureCommandOutput) => void
  ): void;
  enableAwsOrganizationsFeature(
    args: EnableAwsOrganizationsFeatureCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableAwsOrganizationsFeatureCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableAwsOrganizationsManagementCommand}
   */
  enableAwsOrganizationsManagement(): Promise<EnableAwsOrganizationsManagementCommandOutput>;
  enableAwsOrganizationsManagement(
    args: EnableAwsOrganizationsManagementCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableAwsOrganizationsManagementCommandOutput>;
  enableAwsOrganizationsManagement(
    args: EnableAwsOrganizationsManagementCommandInput,
    cb: (err: any, data?: EnableAwsOrganizationsManagementCommandOutput) => void
  ): void;
  enableAwsOrganizationsManagement(
    args: EnableAwsOrganizationsManagementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableAwsOrganizationsManagementCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableCapacityManagerCommand}
   */
  enableCapacityManager(): Promise<EnableCapacityManagerCommandOutput>;
  enableCapacityManager(
    args: EnableCapacityManagerCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableCapacityManagerCommandOutput>;
  enableCapacityManager(
    args: EnableCapacityManagerCommandInput,
    cb: (err: any, data?: EnableCapacityManagerCommandOutput) => void
  ): void;
  enableCapacityManager(
    args: EnableCapacityManagerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableCapacityManagerCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableEbsEncryptionByDefaultCommand}
   */
  enableEbsEncryptionByDefault(): Promise<EnableEbsEncryptionByDefaultCommandOutput>;
  enableEbsEncryptionByDefault(
    args: EnableEbsEncryptionByDefaultCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableEbsEncryptionByDefaultCommandOutput>;
  enableEbsEncryptionByDefault(
    args: EnableEbsEncryptionByDefaultCommandInput,
    cb: (err: any, data?: EnableEbsEncryptionByDefaultCommandOutput) => void
  ): void;
  enableEbsEncryptionByDefault(
    args: EnableEbsEncryptionByDefaultCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableEbsEncryptionByDefaultCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableFastLaunchCommand}
   */
  enableFastLaunch(
    args: EnableFastLaunchCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableFastLaunchCommandOutput>;
  enableFastLaunch(
    args: EnableFastLaunchCommandInput,
    cb: (err: any, data?: EnableFastLaunchCommandOutput) => void
  ): void;
  enableFastLaunch(
    args: EnableFastLaunchCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableFastLaunchCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableFastSnapshotRestoresCommand}
   */
  enableFastSnapshotRestores(
    args: EnableFastSnapshotRestoresCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableFastSnapshotRestoresCommandOutput>;
  enableFastSnapshotRestores(
    args: EnableFastSnapshotRestoresCommandInput,
    cb: (err: any, data?: EnableFastSnapshotRestoresCommandOutput) => void
  ): void;
  enableFastSnapshotRestores(
    args: EnableFastSnapshotRestoresCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableFastSnapshotRestoresCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableImageCommand}
   */
  enableImage(
    args: EnableImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableImageCommandOutput>;
  enableImage(
    args: EnableImageCommandInput,
    cb: (err: any, data?: EnableImageCommandOutput) => void
  ): void;
  enableImage(
    args: EnableImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableImageCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableImageBlockPublicAccessCommand}
   */
  enableImageBlockPublicAccess(
    args: EnableImageBlockPublicAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableImageBlockPublicAccessCommandOutput>;
  enableImageBlockPublicAccess(
    args: EnableImageBlockPublicAccessCommandInput,
    cb: (err: any, data?: EnableImageBlockPublicAccessCommandOutput) => void
  ): void;
  enableImageBlockPublicAccess(
    args: EnableImageBlockPublicAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableImageBlockPublicAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableImageDeprecationCommand}
   */
  enableImageDeprecation(
    args: EnableImageDeprecationCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableImageDeprecationCommandOutput>;
  enableImageDeprecation(
    args: EnableImageDeprecationCommandInput,
    cb: (err: any, data?: EnableImageDeprecationCommandOutput) => void
  ): void;
  enableImageDeprecation(
    args: EnableImageDeprecationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableImageDeprecationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableImageDeregistrationProtectionCommand}
   */
  enableImageDeregistrationProtection(
    args: EnableImageDeregistrationProtectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableImageDeregistrationProtectionCommandOutput>;
  enableImageDeregistrationProtection(
    args: EnableImageDeregistrationProtectionCommandInput,
    cb: (err: any, data?: EnableImageDeregistrationProtectionCommandOutput) => void
  ): void;
  enableImageDeregistrationProtection(
    args: EnableImageDeregistrationProtectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableImageDeregistrationProtectionCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableInstanceSqlHaStandbyDetectionsCommand}
   */
  enableInstanceSqlHaStandbyDetections(
    args: EnableInstanceSqlHaStandbyDetectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableInstanceSqlHaStandbyDetectionsCommandOutput>;
  enableInstanceSqlHaStandbyDetections(
    args: EnableInstanceSqlHaStandbyDetectionsCommandInput,
    cb: (err: any, data?: EnableInstanceSqlHaStandbyDetectionsCommandOutput) => void
  ): void;
  enableInstanceSqlHaStandbyDetections(
    args: EnableInstanceSqlHaStandbyDetectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableInstanceSqlHaStandbyDetectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableIpamInternetRegistryAssociationCommand}
   */
  enableIpamInternetRegistryAssociation(
    args: EnableIpamInternetRegistryAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableIpamInternetRegistryAssociationCommandOutput>;
  enableIpamInternetRegistryAssociation(
    args: EnableIpamInternetRegistryAssociationCommandInput,
    cb: (err: any, data?: EnableIpamInternetRegistryAssociationCommandOutput) => void
  ): void;
  enableIpamInternetRegistryAssociation(
    args: EnableIpamInternetRegistryAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableIpamInternetRegistryAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableIpamOrganizationAdminAccountCommand}
   */
  enableIpamOrganizationAdminAccount(
    args: EnableIpamOrganizationAdminAccountCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableIpamOrganizationAdminAccountCommandOutput>;
  enableIpamOrganizationAdminAccount(
    args: EnableIpamOrganizationAdminAccountCommandInput,
    cb: (err: any, data?: EnableIpamOrganizationAdminAccountCommandOutput) => void
  ): void;
  enableIpamOrganizationAdminAccount(
    args: EnableIpamOrganizationAdminAccountCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableIpamOrganizationAdminAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableIpamPolicyCommand}
   */
  enableIpamPolicy(
    args: EnableIpamPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableIpamPolicyCommandOutput>;
  enableIpamPolicy(
    args: EnableIpamPolicyCommandInput,
    cb: (err: any, data?: EnableIpamPolicyCommandOutput) => void
  ): void;
  enableIpamPolicy(
    args: EnableIpamPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableIpamPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableReachabilityAnalyzerOrganizationSharingCommand}
   */
  enableReachabilityAnalyzerOrganizationSharing(): Promise<EnableReachabilityAnalyzerOrganizationSharingCommandOutput>;
  enableReachabilityAnalyzerOrganizationSharing(
    args: EnableReachabilityAnalyzerOrganizationSharingCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableReachabilityAnalyzerOrganizationSharingCommandOutput>;
  enableReachabilityAnalyzerOrganizationSharing(
    args: EnableReachabilityAnalyzerOrganizationSharingCommandInput,
    cb: (err: any, data?: EnableReachabilityAnalyzerOrganizationSharingCommandOutput) => void
  ): void;
  enableReachabilityAnalyzerOrganizationSharing(
    args: EnableReachabilityAnalyzerOrganizationSharingCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableReachabilityAnalyzerOrganizationSharingCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableRouteServerPropagationCommand}
   */
  enableRouteServerPropagation(
    args: EnableRouteServerPropagationCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableRouteServerPropagationCommandOutput>;
  enableRouteServerPropagation(
    args: EnableRouteServerPropagationCommandInput,
    cb: (err: any, data?: EnableRouteServerPropagationCommandOutput) => void
  ): void;
  enableRouteServerPropagation(
    args: EnableRouteServerPropagationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableRouteServerPropagationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSerialConsoleAccessCommand}
   */
  enableSerialConsoleAccess(): Promise<EnableSerialConsoleAccessCommandOutput>;
  enableSerialConsoleAccess(
    args: EnableSerialConsoleAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableSerialConsoleAccessCommandOutput>;
  enableSerialConsoleAccess(
    args: EnableSerialConsoleAccessCommandInput,
    cb: (err: any, data?: EnableSerialConsoleAccessCommandOutput) => void
  ): void;
  enableSerialConsoleAccess(
    args: EnableSerialConsoleAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableSerialConsoleAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableSnapshotBlockPublicAccessCommand}
   */
  enableSnapshotBlockPublicAccess(
    args: EnableSnapshotBlockPublicAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableSnapshotBlockPublicAccessCommandOutput>;
  enableSnapshotBlockPublicAccess(
    args: EnableSnapshotBlockPublicAccessCommandInput,
    cb: (err: any, data?: EnableSnapshotBlockPublicAccessCommandOutput) => void
  ): void;
  enableSnapshotBlockPublicAccess(
    args: EnableSnapshotBlockPublicAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableSnapshotBlockPublicAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableTransitGatewayRouteTablePropagationCommand}
   */
  enableTransitGatewayRouteTablePropagation(
    args: EnableTransitGatewayRouteTablePropagationCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableTransitGatewayRouteTablePropagationCommandOutput>;
  enableTransitGatewayRouteTablePropagation(
    args: EnableTransitGatewayRouteTablePropagationCommandInput,
    cb: (err: any, data?: EnableTransitGatewayRouteTablePropagationCommandOutput) => void
  ): void;
  enableTransitGatewayRouteTablePropagation(
    args: EnableTransitGatewayRouteTablePropagationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableTransitGatewayRouteTablePropagationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableVgwRoutePropagationCommand}
   */
  enableVgwRoutePropagation(
    args: EnableVgwRoutePropagationCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableVgwRoutePropagationCommandOutput>;
  enableVgwRoutePropagation(
    args: EnableVgwRoutePropagationCommandInput,
    cb: (err: any, data?: EnableVgwRoutePropagationCommandOutput) => void
  ): void;
  enableVgwRoutePropagation(
    args: EnableVgwRoutePropagationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableVgwRoutePropagationCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableVolumeIOCommand}
   */
  enableVolumeIO(
    args: EnableVolumeIOCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableVolumeIOCommandOutput>;
  enableVolumeIO(
    args: EnableVolumeIOCommandInput,
    cb: (err: any, data?: EnableVolumeIOCommandOutput) => void
  ): void;
  enableVolumeIO(
    args: EnableVolumeIOCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableVolumeIOCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableVpcClassicLinkCommand}
   */
  enableVpcClassicLink(
    args: EnableVpcClassicLinkCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableVpcClassicLinkCommandOutput>;
  enableVpcClassicLink(
    args: EnableVpcClassicLinkCommandInput,
    cb: (err: any, data?: EnableVpcClassicLinkCommandOutput) => void
  ): void;
  enableVpcClassicLink(
    args: EnableVpcClassicLinkCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableVpcClassicLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link EnableVpcClassicLinkDnsSupportCommand}
   */
  enableVpcClassicLinkDnsSupport(): Promise<EnableVpcClassicLinkDnsSupportCommandOutput>;
  enableVpcClassicLinkDnsSupport(
    args: EnableVpcClassicLinkDnsSupportCommandInput,
    options?: EC2RequestOptions
  ): Promise<EnableVpcClassicLinkDnsSupportCommandOutput>;
  enableVpcClassicLinkDnsSupport(
    args: EnableVpcClassicLinkDnsSupportCommandInput,
    cb: (err: any, data?: EnableVpcClassicLinkDnsSupportCommandOutput) => void
  ): void;
  enableVpcClassicLinkDnsSupport(
    args: EnableVpcClassicLinkDnsSupportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: EnableVpcClassicLinkDnsSupportCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportClientVpnClientCertificateRevocationListCommand}
   */
  exportClientVpnClientCertificateRevocationList(
    args: ExportClientVpnClientCertificateRevocationListCommandInput,
    options?: EC2RequestOptions
  ): Promise<ExportClientVpnClientCertificateRevocationListCommandOutput>;
  exportClientVpnClientCertificateRevocationList(
    args: ExportClientVpnClientCertificateRevocationListCommandInput,
    cb: (err: any, data?: ExportClientVpnClientCertificateRevocationListCommandOutput) => void
  ): void;
  exportClientVpnClientCertificateRevocationList(
    args: ExportClientVpnClientCertificateRevocationListCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ExportClientVpnClientCertificateRevocationListCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportClientVpnClientConfigurationCommand}
   */
  exportClientVpnClientConfiguration(
    args: ExportClientVpnClientConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ExportClientVpnClientConfigurationCommandOutput>;
  exportClientVpnClientConfiguration(
    args: ExportClientVpnClientConfigurationCommandInput,
    cb: (err: any, data?: ExportClientVpnClientConfigurationCommandOutput) => void
  ): void;
  exportClientVpnClientConfiguration(
    args: ExportClientVpnClientConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ExportClientVpnClientConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportImageCommand}
   */
  exportImage(
    args: ExportImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<ExportImageCommandOutput>;
  exportImage(
    args: ExportImageCommandInput,
    cb: (err: any, data?: ExportImageCommandOutput) => void
  ): void;
  exportImage(
    args: ExportImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ExportImageCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportTransitGatewayRoutesCommand}
   */
  exportTransitGatewayRoutes(
    args: ExportTransitGatewayRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<ExportTransitGatewayRoutesCommandOutput>;
  exportTransitGatewayRoutes(
    args: ExportTransitGatewayRoutesCommandInput,
    cb: (err: any, data?: ExportTransitGatewayRoutesCommandOutput) => void
  ): void;
  exportTransitGatewayRoutes(
    args: ExportTransitGatewayRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ExportTransitGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportVerifiedAccessInstanceClientConfigurationCommand}
   */
  exportVerifiedAccessInstanceClientConfiguration(
    args: ExportVerifiedAccessInstanceClientConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ExportVerifiedAccessInstanceClientConfigurationCommandOutput>;
  exportVerifiedAccessInstanceClientConfiguration(
    args: ExportVerifiedAccessInstanceClientConfigurationCommandInput,
    cb: (err: any, data?: ExportVerifiedAccessInstanceClientConfigurationCommandOutput) => void
  ): void;
  exportVerifiedAccessInstanceClientConfiguration(
    args: ExportVerifiedAccessInstanceClientConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ExportVerifiedAccessInstanceClientConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link FailoverVolumesCommand}
   */
  failoverVolumes(): Promise<FailoverVolumesCommandOutput>;
  failoverVolumes(
    args: FailoverVolumesCommandInput,
    options?: EC2RequestOptions
  ): Promise<FailoverVolumesCommandOutput>;
  failoverVolumes(
    args: FailoverVolumesCommandInput,
    cb: (err: any, data?: FailoverVolumesCommandOutput) => void
  ): void;
  failoverVolumes(
    args: FailoverVolumesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: FailoverVolumesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetActiveVpnTunnelStatusCommand}
   */
  getActiveVpnTunnelStatus(
    args: GetActiveVpnTunnelStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetActiveVpnTunnelStatusCommandOutput>;
  getActiveVpnTunnelStatus(
    args: GetActiveVpnTunnelStatusCommandInput,
    cb: (err: any, data?: GetActiveVpnTunnelStatusCommandOutput) => void
  ): void;
  getActiveVpnTunnelStatus(
    args: GetActiveVpnTunnelStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetActiveVpnTunnelStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAllowedImagesSettingsCommand}
   */
  getAllowedImagesSettings(): Promise<GetAllowedImagesSettingsCommandOutput>;
  getAllowedImagesSettings(
    args: GetAllowedImagesSettingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetAllowedImagesSettingsCommandOutput>;
  getAllowedImagesSettings(
    args: GetAllowedImagesSettingsCommandInput,
    cb: (err: any, data?: GetAllowedImagesSettingsCommandOutput) => void
  ): void;
  getAllowedImagesSettings(
    args: GetAllowedImagesSettingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetAllowedImagesSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssociatedEnclaveCertificateIamRolesCommand}
   */
  getAssociatedEnclaveCertificateIamRoles(
    args: GetAssociatedEnclaveCertificateIamRolesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetAssociatedEnclaveCertificateIamRolesCommandOutput>;
  getAssociatedEnclaveCertificateIamRoles(
    args: GetAssociatedEnclaveCertificateIamRolesCommandInput,
    cb: (err: any, data?: GetAssociatedEnclaveCertificateIamRolesCommandOutput) => void
  ): void;
  getAssociatedEnclaveCertificateIamRoles(
    args: GetAssociatedEnclaveCertificateIamRolesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetAssociatedEnclaveCertificateIamRolesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAssociatedIpv6PoolCidrsCommand}
   */
  getAssociatedIpv6PoolCidrs(
    args: GetAssociatedIpv6PoolCidrsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetAssociatedIpv6PoolCidrsCommandOutput>;
  getAssociatedIpv6PoolCidrs(
    args: GetAssociatedIpv6PoolCidrsCommandInput,
    cb: (err: any, data?: GetAssociatedIpv6PoolCidrsCommandOutput) => void
  ): void;
  getAssociatedIpv6PoolCidrs(
    args: GetAssociatedIpv6PoolCidrsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetAssociatedIpv6PoolCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAwsNetworkPerformanceDataCommand}
   */
  getAwsNetworkPerformanceData(): Promise<GetAwsNetworkPerformanceDataCommandOutput>;
  getAwsNetworkPerformanceData(
    args: GetAwsNetworkPerformanceDataCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetAwsNetworkPerformanceDataCommandOutput>;
  getAwsNetworkPerformanceData(
    args: GetAwsNetworkPerformanceDataCommandInput,
    cb: (err: any, data?: GetAwsNetworkPerformanceDataCommandOutput) => void
  ): void;
  getAwsNetworkPerformanceData(
    args: GetAwsNetworkPerformanceDataCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetAwsNetworkPerformanceDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAwsOrganizationsFeatureStateCommand}
   */
  getAwsOrganizationsFeatureState(
    args: GetAwsOrganizationsFeatureStateCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetAwsOrganizationsFeatureStateCommandOutput>;
  getAwsOrganizationsFeatureState(
    args: GetAwsOrganizationsFeatureStateCommandInput,
    cb: (err: any, data?: GetAwsOrganizationsFeatureStateCommandOutput) => void
  ): void;
  getAwsOrganizationsFeatureState(
    args: GetAwsOrganizationsFeatureStateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetAwsOrganizationsFeatureStateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityManagerAttributesCommand}
   */
  getCapacityManagerAttributes(): Promise<GetCapacityManagerAttributesCommandOutput>;
  getCapacityManagerAttributes(
    args: GetCapacityManagerAttributesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCapacityManagerAttributesCommandOutput>;
  getCapacityManagerAttributes(
    args: GetCapacityManagerAttributesCommandInput,
    cb: (err: any, data?: GetCapacityManagerAttributesCommandOutput) => void
  ): void;
  getCapacityManagerAttributes(
    args: GetCapacityManagerAttributesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCapacityManagerAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityManagerMetricDataCommand}
   */
  getCapacityManagerMetricData(
    args: GetCapacityManagerMetricDataCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCapacityManagerMetricDataCommandOutput>;
  getCapacityManagerMetricData(
    args: GetCapacityManagerMetricDataCommandInput,
    cb: (err: any, data?: GetCapacityManagerMetricDataCommandOutput) => void
  ): void;
  getCapacityManagerMetricData(
    args: GetCapacityManagerMetricDataCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCapacityManagerMetricDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityManagerMetricDimensionsCommand}
   */
  getCapacityManagerMetricDimensions(
    args: GetCapacityManagerMetricDimensionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCapacityManagerMetricDimensionsCommandOutput>;
  getCapacityManagerMetricDimensions(
    args: GetCapacityManagerMetricDimensionsCommandInput,
    cb: (err: any, data?: GetCapacityManagerMetricDimensionsCommandOutput) => void
  ): void;
  getCapacityManagerMetricDimensions(
    args: GetCapacityManagerMetricDimensionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCapacityManagerMetricDimensionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityManagerMonitoredTagKeysCommand}
   */
  getCapacityManagerMonitoredTagKeys(): Promise<GetCapacityManagerMonitoredTagKeysCommandOutput>;
  getCapacityManagerMonitoredTagKeys(
    args: GetCapacityManagerMonitoredTagKeysCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCapacityManagerMonitoredTagKeysCommandOutput>;
  getCapacityManagerMonitoredTagKeys(
    args: GetCapacityManagerMonitoredTagKeysCommandInput,
    cb: (err: any, data?: GetCapacityManagerMonitoredTagKeysCommandOutput) => void
  ): void;
  getCapacityManagerMonitoredTagKeys(
    args: GetCapacityManagerMonitoredTagKeysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCapacityManagerMonitoredTagKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityManagerSupportabilityScoresCommand}
   */
  getCapacityManagerSupportabilityScores(
    args: GetCapacityManagerSupportabilityScoresCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCapacityManagerSupportabilityScoresCommandOutput>;
  getCapacityManagerSupportabilityScores(
    args: GetCapacityManagerSupportabilityScoresCommandInput,
    cb: (err: any, data?: GetCapacityManagerSupportabilityScoresCommandOutput) => void
  ): void;
  getCapacityManagerSupportabilityScores(
    args: GetCapacityManagerSupportabilityScoresCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCapacityManagerSupportabilityScoresCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCapacityReservationUsageCommand}
   */
  getCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCapacityReservationUsageCommandOutput>;
  getCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    cb: (err: any, data?: GetCapacityReservationUsageCommandOutput) => void
  ): void;
  getCapacityReservationUsage(
    args: GetCapacityReservationUsageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCapacityReservationUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetClientVpnEndpointAuthorizationPolicyCommand}
   */
  getClientVpnEndpointAuthorizationPolicy(
    args: GetClientVpnEndpointAuthorizationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetClientVpnEndpointAuthorizationPolicyCommandOutput>;
  getClientVpnEndpointAuthorizationPolicy(
    args: GetClientVpnEndpointAuthorizationPolicyCommandInput,
    cb: (err: any, data?: GetClientVpnEndpointAuthorizationPolicyCommandOutput) => void
  ): void;
  getClientVpnEndpointAuthorizationPolicy(
    args: GetClientVpnEndpointAuthorizationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetClientVpnEndpointAuthorizationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCoipPoolUsageCommand}
   */
  getCoipPoolUsage(
    args: GetCoipPoolUsageCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetCoipPoolUsageCommandOutput>;
  getCoipPoolUsage(
    args: GetCoipPoolUsageCommandInput,
    cb: (err: any, data?: GetCoipPoolUsageCommandOutput) => void
  ): void;
  getCoipPoolUsage(
    args: GetCoipPoolUsageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetCoipPoolUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConsoleOutputCommand}
   */
  getConsoleOutput(
    args: GetConsoleOutputCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetConsoleOutputCommandOutput>;
  getConsoleOutput(
    args: GetConsoleOutputCommandInput,
    cb: (err: any, data?: GetConsoleOutputCommandOutput) => void
  ): void;
  getConsoleOutput(
    args: GetConsoleOutputCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetConsoleOutputCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConsoleScreenshotCommand}
   */
  getConsoleScreenshot(
    args: GetConsoleScreenshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetConsoleScreenshotCommandOutput>;
  getConsoleScreenshot(
    args: GetConsoleScreenshotCommandInput,
    cb: (err: any, data?: GetConsoleScreenshotCommandOutput) => void
  ): void;
  getConsoleScreenshot(
    args: GetConsoleScreenshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetConsoleScreenshotCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDeclarativePoliciesReportSummaryCommand}
   */
  getDeclarativePoliciesReportSummary(
    args: GetDeclarativePoliciesReportSummaryCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetDeclarativePoliciesReportSummaryCommandOutput>;
  getDeclarativePoliciesReportSummary(
    args: GetDeclarativePoliciesReportSummaryCommandInput,
    cb: (err: any, data?: GetDeclarativePoliciesReportSummaryCommandOutput) => void
  ): void;
  getDeclarativePoliciesReportSummary(
    args: GetDeclarativePoliciesReportSummaryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetDeclarativePoliciesReportSummaryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDefaultCreditSpecificationCommand}
   */
  getDefaultCreditSpecification(
    args: GetDefaultCreditSpecificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetDefaultCreditSpecificationCommandOutput>;
  getDefaultCreditSpecification(
    args: GetDefaultCreditSpecificationCommandInput,
    cb: (err: any, data?: GetDefaultCreditSpecificationCommandOutput) => void
  ): void;
  getDefaultCreditSpecification(
    args: GetDefaultCreditSpecificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetDefaultCreditSpecificationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEbsDefaultKmsKeyIdCommand}
   */
  getEbsDefaultKmsKeyId(): Promise<GetEbsDefaultKmsKeyIdCommandOutput>;
  getEbsDefaultKmsKeyId(
    args: GetEbsDefaultKmsKeyIdCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetEbsDefaultKmsKeyIdCommandOutput>;
  getEbsDefaultKmsKeyId(
    args: GetEbsDefaultKmsKeyIdCommandInput,
    cb: (err: any, data?: GetEbsDefaultKmsKeyIdCommandOutput) => void
  ): void;
  getEbsDefaultKmsKeyId(
    args: GetEbsDefaultKmsKeyIdCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetEbsDefaultKmsKeyIdCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEbsEncryptionByDefaultCommand}
   */
  getEbsEncryptionByDefault(): Promise<GetEbsEncryptionByDefaultCommandOutput>;
  getEbsEncryptionByDefault(
    args: GetEbsEncryptionByDefaultCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetEbsEncryptionByDefaultCommandOutput>;
  getEbsEncryptionByDefault(
    args: GetEbsEncryptionByDefaultCommandInput,
    cb: (err: any, data?: GetEbsEncryptionByDefaultCommandOutput) => void
  ): void;
  getEbsEncryptionByDefault(
    args: GetEbsEncryptionByDefaultCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetEbsEncryptionByDefaultCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEnabledIpamPolicyCommand}
   */
  getEnabledIpamPolicy(): Promise<GetEnabledIpamPolicyCommandOutput>;
  getEnabledIpamPolicy(
    args: GetEnabledIpamPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetEnabledIpamPolicyCommandOutput>;
  getEnabledIpamPolicy(
    args: GetEnabledIpamPolicyCommandInput,
    cb: (err: any, data?: GetEnabledIpamPolicyCommandOutput) => void
  ): void;
  getEnabledIpamPolicy(
    args: GetEnabledIpamPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetEnabledIpamPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFlowLogsIntegrationTemplateCommand}
   */
  getFlowLogsIntegrationTemplate(
    args: GetFlowLogsIntegrationTemplateCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetFlowLogsIntegrationTemplateCommandOutput>;
  getFlowLogsIntegrationTemplate(
    args: GetFlowLogsIntegrationTemplateCommandInput,
    cb: (err: any, data?: GetFlowLogsIntegrationTemplateCommandOutput) => void
  ): void;
  getFlowLogsIntegrationTemplate(
    args: GetFlowLogsIntegrationTemplateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetFlowLogsIntegrationTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetGroupsForCapacityReservationCommand}
   */
  getGroupsForCapacityReservation(
    args: GetGroupsForCapacityReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetGroupsForCapacityReservationCommandOutput>;
  getGroupsForCapacityReservation(
    args: GetGroupsForCapacityReservationCommandInput,
    cb: (err: any, data?: GetGroupsForCapacityReservationCommandOutput) => void
  ): void;
  getGroupsForCapacityReservation(
    args: GetGroupsForCapacityReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetGroupsForCapacityReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHostReservationPurchasePreviewCommand}
   */
  getHostReservationPurchasePreview(
    args: GetHostReservationPurchasePreviewCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetHostReservationPurchasePreviewCommandOutput>;
  getHostReservationPurchasePreview(
    args: GetHostReservationPurchasePreviewCommandInput,
    cb: (err: any, data?: GetHostReservationPurchasePreviewCommandOutput) => void
  ): void;
  getHostReservationPurchasePreview(
    args: GetHostReservationPurchasePreviewCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetHostReservationPurchasePreviewCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImageAncestryCommand}
   */
  getImageAncestry(
    args: GetImageAncestryCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetImageAncestryCommandOutput>;
  getImageAncestry(
    args: GetImageAncestryCommandInput,
    cb: (err: any, data?: GetImageAncestryCommandOutput) => void
  ): void;
  getImageAncestry(
    args: GetImageAncestryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetImageAncestryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImageBlockPublicAccessStateCommand}
   */
  getImageBlockPublicAccessState(): Promise<GetImageBlockPublicAccessStateCommandOutput>;
  getImageBlockPublicAccessState(
    args: GetImageBlockPublicAccessStateCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetImageBlockPublicAccessStateCommandOutput>;
  getImageBlockPublicAccessState(
    args: GetImageBlockPublicAccessStateCommandInput,
    cb: (err: any, data?: GetImageBlockPublicAccessStateCommandOutput) => void
  ): void;
  getImageBlockPublicAccessState(
    args: GetImageBlockPublicAccessStateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetImageBlockPublicAccessStateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImageFindingsCommand}
   */
  getImageFindings(
    args: GetImageFindingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetImageFindingsCommandOutput>;
  getImageFindings(
    args: GetImageFindingsCommandInput,
    cb: (err: any, data?: GetImageFindingsCommandOutput) => void
  ): void;
  getImageFindings(
    args: GetImageFindingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetImageFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceMetadataDefaultsCommand}
   */
  getInstanceMetadataDefaults(): Promise<GetInstanceMetadataDefaultsCommandOutput>;
  getInstanceMetadataDefaults(
    args: GetInstanceMetadataDefaultsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetInstanceMetadataDefaultsCommandOutput>;
  getInstanceMetadataDefaults(
    args: GetInstanceMetadataDefaultsCommandInput,
    cb: (err: any, data?: GetInstanceMetadataDefaultsCommandOutput) => void
  ): void;
  getInstanceMetadataDefaults(
    args: GetInstanceMetadataDefaultsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetInstanceMetadataDefaultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceTpmEkPubCommand}
   */
  getInstanceTpmEkPub(
    args: GetInstanceTpmEkPubCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetInstanceTpmEkPubCommandOutput>;
  getInstanceTpmEkPub(
    args: GetInstanceTpmEkPubCommandInput,
    cb: (err: any, data?: GetInstanceTpmEkPubCommandOutput) => void
  ): void;
  getInstanceTpmEkPub(
    args: GetInstanceTpmEkPubCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetInstanceTpmEkPubCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceTypesFromInstanceRequirementsCommand}
   */
  getInstanceTypesFromInstanceRequirements(
    args: GetInstanceTypesFromInstanceRequirementsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetInstanceTypesFromInstanceRequirementsCommandOutput>;
  getInstanceTypesFromInstanceRequirements(
    args: GetInstanceTypesFromInstanceRequirementsCommandInput,
    cb: (err: any, data?: GetInstanceTypesFromInstanceRequirementsCommandOutput) => void
  ): void;
  getInstanceTypesFromInstanceRequirements(
    args: GetInstanceTypesFromInstanceRequirementsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetInstanceTypesFromInstanceRequirementsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInstanceUefiDataCommand}
   */
  getInstanceUefiData(
    args: GetInstanceUefiDataCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetInstanceUefiDataCommandOutput>;
  getInstanceUefiData(
    args: GetInstanceUefiDataCommandInput,
    cb: (err: any, data?: GetInstanceUefiDataCommandOutput) => void
  ): void;
  getInstanceUefiData(
    args: GetInstanceUefiDataCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetInstanceUefiDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamAddressHistoryCommand}
   */
  getIpamAddressHistory(
    args: GetIpamAddressHistoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamAddressHistoryCommandOutput>;
  getIpamAddressHistory(
    args: GetIpamAddressHistoryCommandInput,
    cb: (err: any, data?: GetIpamAddressHistoryCommandOutput) => void
  ): void;
  getIpamAddressHistory(
    args: GetIpamAddressHistoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamAddressHistoryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamDiscoveredAccountsCommand}
   */
  getIpamDiscoveredAccounts(
    args: GetIpamDiscoveredAccountsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamDiscoveredAccountsCommandOutput>;
  getIpamDiscoveredAccounts(
    args: GetIpamDiscoveredAccountsCommandInput,
    cb: (err: any, data?: GetIpamDiscoveredAccountsCommandOutput) => void
  ): void;
  getIpamDiscoveredAccounts(
    args: GetIpamDiscoveredAccountsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamDiscoveredAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamDiscoveredPublicAddressesCommand}
   */
  getIpamDiscoveredPublicAddresses(
    args: GetIpamDiscoveredPublicAddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamDiscoveredPublicAddressesCommandOutput>;
  getIpamDiscoveredPublicAddresses(
    args: GetIpamDiscoveredPublicAddressesCommandInput,
    cb: (err: any, data?: GetIpamDiscoveredPublicAddressesCommandOutput) => void
  ): void;
  getIpamDiscoveredPublicAddresses(
    args: GetIpamDiscoveredPublicAddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamDiscoveredPublicAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamDiscoveredResourceCidrsCommand}
   */
  getIpamDiscoveredResourceCidrs(
    args: GetIpamDiscoveredResourceCidrsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamDiscoveredResourceCidrsCommandOutput>;
  getIpamDiscoveredResourceCidrs(
    args: GetIpamDiscoveredResourceCidrsCommandInput,
    cb: (err: any, data?: GetIpamDiscoveredResourceCidrsCommandOutput) => void
  ): void;
  getIpamDiscoveredResourceCidrs(
    args: GetIpamDiscoveredResourceCidrsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamDiscoveredResourceCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamDiscoveredRoutesCommand}
   */
  getIpamDiscoveredRoutes(
    args: GetIpamDiscoveredRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamDiscoveredRoutesCommandOutput>;
  getIpamDiscoveredRoutes(
    args: GetIpamDiscoveredRoutesCommandInput,
    cb: (err: any, data?: GetIpamDiscoveredRoutesCommandOutput) => void
  ): void;
  getIpamDiscoveredRoutes(
    args: GetIpamDiscoveredRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamDiscoveredRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamInternetRegistryAssociationAsnsCommand}
   */
  getIpamInternetRegistryAssociationAsns(
    args: GetIpamInternetRegistryAssociationAsnsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamInternetRegistryAssociationAsnsCommandOutput>;
  getIpamInternetRegistryAssociationAsns(
    args: GetIpamInternetRegistryAssociationAsnsCommandInput,
    cb: (err: any, data?: GetIpamInternetRegistryAssociationAsnsCommandOutput) => void
  ): void;
  getIpamInternetRegistryAssociationAsns(
    args: GetIpamInternetRegistryAssociationAsnsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamInternetRegistryAssociationAsnsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamInternetRegistryAssociationCidrsCommand}
   */
  getIpamInternetRegistryAssociationCidrs(
    args: GetIpamInternetRegistryAssociationCidrsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamInternetRegistryAssociationCidrsCommandOutput>;
  getIpamInternetRegistryAssociationCidrs(
    args: GetIpamInternetRegistryAssociationCidrsCommandInput,
    cb: (err: any, data?: GetIpamInternetRegistryAssociationCidrsCommandOutput) => void
  ): void;
  getIpamInternetRegistryAssociationCidrs(
    args: GetIpamInternetRegistryAssociationCidrsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamInternetRegistryAssociationCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPolicyAllocationRulesCommand}
   */
  getIpamPolicyAllocationRules(
    args: GetIpamPolicyAllocationRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPolicyAllocationRulesCommandOutput>;
  getIpamPolicyAllocationRules(
    args: GetIpamPolicyAllocationRulesCommandInput,
    cb: (err: any, data?: GetIpamPolicyAllocationRulesCommandOutput) => void
  ): void;
  getIpamPolicyAllocationRules(
    args: GetIpamPolicyAllocationRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPolicyAllocationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPolicyOrganizationTargetsCommand}
   */
  getIpamPolicyOrganizationTargets(
    args: GetIpamPolicyOrganizationTargetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPolicyOrganizationTargetsCommandOutput>;
  getIpamPolicyOrganizationTargets(
    args: GetIpamPolicyOrganizationTargetsCommandInput,
    cb: (err: any, data?: GetIpamPolicyOrganizationTargetsCommandOutput) => void
  ): void;
  getIpamPolicyOrganizationTargets(
    args: GetIpamPolicyOrganizationTargetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPolicyOrganizationTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPoolAllocationsCommand}
   */
  getIpamPoolAllocations(
    args: GetIpamPoolAllocationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPoolAllocationsCommandOutput>;
  getIpamPoolAllocations(
    args: GetIpamPoolAllocationsCommandInput,
    cb: (err: any, data?: GetIpamPoolAllocationsCommandOutput) => void
  ): void;
  getIpamPoolAllocations(
    args: GetIpamPoolAllocationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPoolAllocationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPoolCidrsCommand}
   */
  getIpamPoolCidrs(
    args: GetIpamPoolCidrsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPoolCidrsCommandOutput>;
  getIpamPoolCidrs(
    args: GetIpamPoolCidrsCommandInput,
    cb: (err: any, data?: GetIpamPoolCidrsCommandOutput) => void
  ): void;
  getIpamPoolCidrs(
    args: GetIpamPoolCidrsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPoolCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPrefixListResolverRulesCommand}
   */
  getIpamPrefixListResolverRules(
    args: GetIpamPrefixListResolverRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPrefixListResolverRulesCommandOutput>;
  getIpamPrefixListResolverRules(
    args: GetIpamPrefixListResolverRulesCommandInput,
    cb: (err: any, data?: GetIpamPrefixListResolverRulesCommandOutput) => void
  ): void;
  getIpamPrefixListResolverRules(
    args: GetIpamPrefixListResolverRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPrefixListResolverRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPrefixListResolverVersionEntriesCommand}
   */
  getIpamPrefixListResolverVersionEntries(
    args: GetIpamPrefixListResolverVersionEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPrefixListResolverVersionEntriesCommandOutput>;
  getIpamPrefixListResolverVersionEntries(
    args: GetIpamPrefixListResolverVersionEntriesCommandInput,
    cb: (err: any, data?: GetIpamPrefixListResolverVersionEntriesCommandOutput) => void
  ): void;
  getIpamPrefixListResolverVersionEntries(
    args: GetIpamPrefixListResolverVersionEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPrefixListResolverVersionEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamPrefixListResolverVersionsCommand}
   */
  getIpamPrefixListResolverVersions(
    args: GetIpamPrefixListResolverVersionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamPrefixListResolverVersionsCommandOutput>;
  getIpamPrefixListResolverVersions(
    args: GetIpamPrefixListResolverVersionsCommandInput,
    cb: (err: any, data?: GetIpamPrefixListResolverVersionsCommandOutput) => void
  ): void;
  getIpamPrefixListResolverVersions(
    args: GetIpamPrefixListResolverVersionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamPrefixListResolverVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamResourceCidrsCommand}
   */
  getIpamResourceCidrs(
    args: GetIpamResourceCidrsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamResourceCidrsCommandOutput>;
  getIpamResourceCidrs(
    args: GetIpamResourceCidrsCommandInput,
    cb: (err: any, data?: GetIpamResourceCidrsCommandOutput) => void
  ): void;
  getIpamResourceCidrs(
    args: GetIpamResourceCidrsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamResourceCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamRouteOriginAuthorizationsCommand}
   */
  getIpamRouteOriginAuthorizations(
    args: GetIpamRouteOriginAuthorizationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamRouteOriginAuthorizationsCommandOutput>;
  getIpamRouteOriginAuthorizations(
    args: GetIpamRouteOriginAuthorizationsCommandInput,
    cb: (err: any, data?: GetIpamRouteOriginAuthorizationsCommandOutput) => void
  ): void;
  getIpamRouteOriginAuthorizations(
    args: GetIpamRouteOriginAuthorizationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamRouteOriginAuthorizationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamRouteProtectionFindingsCommand}
   */
  getIpamRouteProtectionFindings(
    args: GetIpamRouteProtectionFindingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamRouteProtectionFindingsCommandOutput>;
  getIpamRouteProtectionFindings(
    args: GetIpamRouteProtectionFindingsCommandInput,
    cb: (err: any, data?: GetIpamRouteProtectionFindingsCommandOutput) => void
  ): void;
  getIpamRouteProtectionFindings(
    args: GetIpamRouteProtectionFindingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamRouteProtectionFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamRoutingPolicyRegistrationDeltasCommand}
   */
  getIpamRoutingPolicyRegistrationDeltas(
    args: GetIpamRoutingPolicyRegistrationDeltasCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamRoutingPolicyRegistrationDeltasCommandOutput>;
  getIpamRoutingPolicyRegistrationDeltas(
    args: GetIpamRoutingPolicyRegistrationDeltasCommandInput,
    cb: (err: any, data?: GetIpamRoutingPolicyRegistrationDeltasCommandOutput) => void
  ): void;
  getIpamRoutingPolicyRegistrationDeltas(
    args: GetIpamRoutingPolicyRegistrationDeltasCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamRoutingPolicyRegistrationDeltasCommandOutput) => void
  ): void;

  /**
   * @see {@link GetIpamRoutingPolicyRegistrationsCommand}
   */
  getIpamRoutingPolicyRegistrations(
    args: GetIpamRoutingPolicyRegistrationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetIpamRoutingPolicyRegistrationsCommandOutput>;
  getIpamRoutingPolicyRegistrations(
    args: GetIpamRoutingPolicyRegistrationsCommandInput,
    cb: (err: any, data?: GetIpamRoutingPolicyRegistrationsCommandOutput) => void
  ): void;
  getIpamRoutingPolicyRegistrations(
    args: GetIpamRoutingPolicyRegistrationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetIpamRoutingPolicyRegistrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLaunchTemplateDataCommand}
   */
  getLaunchTemplateData(
    args: GetLaunchTemplateDataCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetLaunchTemplateDataCommandOutput>;
  getLaunchTemplateData(
    args: GetLaunchTemplateDataCommandInput,
    cb: (err: any, data?: GetLaunchTemplateDataCommandOutput) => void
  ): void;
  getLaunchTemplateData(
    args: GetLaunchTemplateDataCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetLaunchTemplateDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetManagedPrefixListAssociationsCommand}
   */
  getManagedPrefixListAssociations(
    args: GetManagedPrefixListAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetManagedPrefixListAssociationsCommandOutput>;
  getManagedPrefixListAssociations(
    args: GetManagedPrefixListAssociationsCommandInput,
    cb: (err: any, data?: GetManagedPrefixListAssociationsCommandOutput) => void
  ): void;
  getManagedPrefixListAssociations(
    args: GetManagedPrefixListAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetManagedPrefixListAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetManagedPrefixListEntriesCommand}
   */
  getManagedPrefixListEntries(
    args: GetManagedPrefixListEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetManagedPrefixListEntriesCommandOutput>;
  getManagedPrefixListEntries(
    args: GetManagedPrefixListEntriesCommandInput,
    cb: (err: any, data?: GetManagedPrefixListEntriesCommandOutput) => void
  ): void;
  getManagedPrefixListEntries(
    args: GetManagedPrefixListEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetManagedPrefixListEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetManagedResourceVisibilityCommand}
   */
  getManagedResourceVisibility(): Promise<GetManagedResourceVisibilityCommandOutput>;
  getManagedResourceVisibility(
    args: GetManagedResourceVisibilityCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetManagedResourceVisibilityCommandOutput>;
  getManagedResourceVisibility(
    args: GetManagedResourceVisibilityCommandInput,
    cb: (err: any, data?: GetManagedResourceVisibilityCommandOutput) => void
  ): void;
  getManagedResourceVisibility(
    args: GetManagedResourceVisibilityCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetManagedResourceVisibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkingFlexCostAllocationPolicyVersionsCommand}
   */
  getNetworkingFlexCostAllocationPolicyVersions(
    args: GetNetworkingFlexCostAllocationPolicyVersionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetNetworkingFlexCostAllocationPolicyVersionsCommandOutput>;
  getNetworkingFlexCostAllocationPolicyVersions(
    args: GetNetworkingFlexCostAllocationPolicyVersionsCommandInput,
    cb: (err: any, data?: GetNetworkingFlexCostAllocationPolicyVersionsCommandOutput) => void
  ): void;
  getNetworkingFlexCostAllocationPolicyVersions(
    args: GetNetworkingFlexCostAllocationPolicyVersionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetNetworkingFlexCostAllocationPolicyVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkInsightsAccessScopeAnalysisFindingsCommand}
   */
  getNetworkInsightsAccessScopeAnalysisFindings(
    args: GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput>;
  getNetworkInsightsAccessScopeAnalysisFindings(
    args: GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
    cb: (err: any, data?: GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput) => void
  ): void;
  getNetworkInsightsAccessScopeAnalysisFindings(
    args: GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkInsightsAccessScopeContentCommand}
   */
  getNetworkInsightsAccessScopeContent(
    args: GetNetworkInsightsAccessScopeContentCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetNetworkInsightsAccessScopeContentCommandOutput>;
  getNetworkInsightsAccessScopeContent(
    args: GetNetworkInsightsAccessScopeContentCommandInput,
    cb: (err: any, data?: GetNetworkInsightsAccessScopeContentCommandOutput) => void
  ): void;
  getNetworkInsightsAccessScopeContent(
    args: GetNetworkInsightsAccessScopeContentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetNetworkInsightsAccessScopeContentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPasswordDataCommand}
   */
  getPasswordData(
    args: GetPasswordDataCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetPasswordDataCommandOutput>;
  getPasswordData(
    args: GetPasswordDataCommandInput,
    cb: (err: any, data?: GetPasswordDataCommandOutput) => void
  ): void;
  getPasswordData(
    args: GetPasswordDataCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetPasswordDataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReservedInstancesExchangeQuoteCommand}
   */
  getReservedInstancesExchangeQuote(
    args: GetReservedInstancesExchangeQuoteCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetReservedInstancesExchangeQuoteCommandOutput>;
  getReservedInstancesExchangeQuote(
    args: GetReservedInstancesExchangeQuoteCommandInput,
    cb: (err: any, data?: GetReservedInstancesExchangeQuoteCommandOutput) => void
  ): void;
  getReservedInstancesExchangeQuote(
    args: GetReservedInstancesExchangeQuoteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetReservedInstancesExchangeQuoteCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRouteServerAssociationsCommand}
   */
  getRouteServerAssociations(
    args: GetRouteServerAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetRouteServerAssociationsCommandOutput>;
  getRouteServerAssociations(
    args: GetRouteServerAssociationsCommandInput,
    cb: (err: any, data?: GetRouteServerAssociationsCommandOutput) => void
  ): void;
  getRouteServerAssociations(
    args: GetRouteServerAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetRouteServerAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRouteServerPropagationsCommand}
   */
  getRouteServerPropagations(
    args: GetRouteServerPropagationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetRouteServerPropagationsCommandOutput>;
  getRouteServerPropagations(
    args: GetRouteServerPropagationsCommandInput,
    cb: (err: any, data?: GetRouteServerPropagationsCommandOutput) => void
  ): void;
  getRouteServerPropagations(
    args: GetRouteServerPropagationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetRouteServerPropagationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRouteServerRoutingDatabaseCommand}
   */
  getRouteServerRoutingDatabase(
    args: GetRouteServerRoutingDatabaseCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetRouteServerRoutingDatabaseCommandOutput>;
  getRouteServerRoutingDatabase(
    args: GetRouteServerRoutingDatabaseCommandInput,
    cb: (err: any, data?: GetRouteServerRoutingDatabaseCommandOutput) => void
  ): void;
  getRouteServerRoutingDatabase(
    args: GetRouteServerRoutingDatabaseCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetRouteServerRoutingDatabaseCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSecurityGroupsForVpcCommand}
   */
  getSecurityGroupsForVpc(
    args: GetSecurityGroupsForVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetSecurityGroupsForVpcCommandOutput>;
  getSecurityGroupsForVpc(
    args: GetSecurityGroupsForVpcCommandInput,
    cb: (err: any, data?: GetSecurityGroupsForVpcCommandOutput) => void
  ): void;
  getSecurityGroupsForVpc(
    args: GetSecurityGroupsForVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetSecurityGroupsForVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSerialConsoleAccessStatusCommand}
   */
  getSerialConsoleAccessStatus(): Promise<GetSerialConsoleAccessStatusCommandOutput>;
  getSerialConsoleAccessStatus(
    args: GetSerialConsoleAccessStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetSerialConsoleAccessStatusCommandOutput>;
  getSerialConsoleAccessStatus(
    args: GetSerialConsoleAccessStatusCommandInput,
    cb: (err: any, data?: GetSerialConsoleAccessStatusCommandOutput) => void
  ): void;
  getSerialConsoleAccessStatus(
    args: GetSerialConsoleAccessStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetSerialConsoleAccessStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSnapshotBlockPublicAccessStateCommand}
   */
  getSnapshotBlockPublicAccessState(): Promise<GetSnapshotBlockPublicAccessStateCommandOutput>;
  getSnapshotBlockPublicAccessState(
    args: GetSnapshotBlockPublicAccessStateCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetSnapshotBlockPublicAccessStateCommandOutput>;
  getSnapshotBlockPublicAccessState(
    args: GetSnapshotBlockPublicAccessStateCommandInput,
    cb: (err: any, data?: GetSnapshotBlockPublicAccessStateCommandOutput) => void
  ): void;
  getSnapshotBlockPublicAccessState(
    args: GetSnapshotBlockPublicAccessStateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetSnapshotBlockPublicAccessStateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSpotPlacementScoresCommand}
   */
  getSpotPlacementScores(
    args: GetSpotPlacementScoresCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetSpotPlacementScoresCommandOutput>;
  getSpotPlacementScores(
    args: GetSpotPlacementScoresCommandInput,
    cb: (err: any, data?: GetSpotPlacementScoresCommandOutput) => void
  ): void;
  getSpotPlacementScores(
    args: GetSpotPlacementScoresCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetSpotPlacementScoresCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSubnetCidrReservationsCommand}
   */
  getSubnetCidrReservations(
    args: GetSubnetCidrReservationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetSubnetCidrReservationsCommandOutput>;
  getSubnetCidrReservations(
    args: GetSubnetCidrReservationsCommandInput,
    cb: (err: any, data?: GetSubnetCidrReservationsCommandOutput) => void
  ): void;
  getSubnetCidrReservations(
    args: GetSubnetCidrReservationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetSubnetCidrReservationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayAttachmentNatConfigurationCommand}
   */
  getTransitGatewayAttachmentNatConfiguration(
    args: GetTransitGatewayAttachmentNatConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayAttachmentNatConfigurationCommandOutput>;
  getTransitGatewayAttachmentNatConfiguration(
    args: GetTransitGatewayAttachmentNatConfigurationCommandInput,
    cb: (err: any, data?: GetTransitGatewayAttachmentNatConfigurationCommandOutput) => void
  ): void;
  getTransitGatewayAttachmentNatConfiguration(
    args: GetTransitGatewayAttachmentNatConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayAttachmentNatConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayAttachmentPropagationsCommand}
   */
  getTransitGatewayAttachmentPropagations(
    args: GetTransitGatewayAttachmentPropagationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayAttachmentPropagationsCommandOutput>;
  getTransitGatewayAttachmentPropagations(
    args: GetTransitGatewayAttachmentPropagationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayAttachmentPropagationsCommandOutput) => void
  ): void;
  getTransitGatewayAttachmentPropagations(
    args: GetTransitGatewayAttachmentPropagationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayAttachmentPropagationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayMeteringPolicyEntriesCommand}
   */
  getTransitGatewayMeteringPolicyEntries(
    args: GetTransitGatewayMeteringPolicyEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayMeteringPolicyEntriesCommandOutput>;
  getTransitGatewayMeteringPolicyEntries(
    args: GetTransitGatewayMeteringPolicyEntriesCommandInput,
    cb: (err: any, data?: GetTransitGatewayMeteringPolicyEntriesCommandOutput) => void
  ): void;
  getTransitGatewayMeteringPolicyEntries(
    args: GetTransitGatewayMeteringPolicyEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayMeteringPolicyEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayMulticastDomainAssociationsCommand}
   */
  getTransitGatewayMulticastDomainAssociations(
    args: GetTransitGatewayMulticastDomainAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayMulticastDomainAssociationsCommandOutput>;
  getTransitGatewayMulticastDomainAssociations(
    args: GetTransitGatewayMulticastDomainAssociationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayMulticastDomainAssociationsCommandOutput) => void
  ): void;
  getTransitGatewayMulticastDomainAssociations(
    args: GetTransitGatewayMulticastDomainAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayMulticastDomainAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayPolicyTableAssociationsCommand}
   */
  getTransitGatewayPolicyTableAssociations(
    args: GetTransitGatewayPolicyTableAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayPolicyTableAssociationsCommandOutput>;
  getTransitGatewayPolicyTableAssociations(
    args: GetTransitGatewayPolicyTableAssociationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayPolicyTableAssociationsCommandOutput) => void
  ): void;
  getTransitGatewayPolicyTableAssociations(
    args: GetTransitGatewayPolicyTableAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayPolicyTableAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayPolicyTableEntriesCommand}
   */
  getTransitGatewayPolicyTableEntries(
    args: GetTransitGatewayPolicyTableEntriesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayPolicyTableEntriesCommandOutput>;
  getTransitGatewayPolicyTableEntries(
    args: GetTransitGatewayPolicyTableEntriesCommandInput,
    cb: (err: any, data?: GetTransitGatewayPolicyTableEntriesCommandOutput) => void
  ): void;
  getTransitGatewayPolicyTableEntries(
    args: GetTransitGatewayPolicyTableEntriesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayPolicyTableEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayPrefixListReferencesCommand}
   */
  getTransitGatewayPrefixListReferences(
    args: GetTransitGatewayPrefixListReferencesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayPrefixListReferencesCommandOutput>;
  getTransitGatewayPrefixListReferences(
    args: GetTransitGatewayPrefixListReferencesCommandInput,
    cb: (err: any, data?: GetTransitGatewayPrefixListReferencesCommandOutput) => void
  ): void;
  getTransitGatewayPrefixListReferences(
    args: GetTransitGatewayPrefixListReferencesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayPrefixListReferencesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayRouteTableAssociationsCommand}
   */
  getTransitGatewayRouteTableAssociations(
    args: GetTransitGatewayRouteTableAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayRouteTableAssociationsCommandOutput>;
  getTransitGatewayRouteTableAssociations(
    args: GetTransitGatewayRouteTableAssociationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayRouteTableAssociationsCommandOutput) => void
  ): void;
  getTransitGatewayRouteTableAssociations(
    args: GetTransitGatewayRouteTableAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayRouteTableAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayRouteTablePropagationsCommand}
   */
  getTransitGatewayRouteTablePropagations(
    args: GetTransitGatewayRouteTablePropagationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetTransitGatewayRouteTablePropagationsCommandOutput>;
  getTransitGatewayRouteTablePropagations(
    args: GetTransitGatewayRouteTablePropagationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayRouteTablePropagationsCommandOutput) => void
  ): void;
  getTransitGatewayRouteTablePropagations(
    args: GetTransitGatewayRouteTablePropagationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetTransitGatewayRouteTablePropagationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVerifiedAccessEndpointPolicyCommand}
   */
  getVerifiedAccessEndpointPolicy(
    args: GetVerifiedAccessEndpointPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVerifiedAccessEndpointPolicyCommandOutput>;
  getVerifiedAccessEndpointPolicy(
    args: GetVerifiedAccessEndpointPolicyCommandInput,
    cb: (err: any, data?: GetVerifiedAccessEndpointPolicyCommandOutput) => void
  ): void;
  getVerifiedAccessEndpointPolicy(
    args: GetVerifiedAccessEndpointPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVerifiedAccessEndpointPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVerifiedAccessEndpointTargetsCommand}
   */
  getVerifiedAccessEndpointTargets(
    args: GetVerifiedAccessEndpointTargetsCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVerifiedAccessEndpointTargetsCommandOutput>;
  getVerifiedAccessEndpointTargets(
    args: GetVerifiedAccessEndpointTargetsCommandInput,
    cb: (err: any, data?: GetVerifiedAccessEndpointTargetsCommandOutput) => void
  ): void;
  getVerifiedAccessEndpointTargets(
    args: GetVerifiedAccessEndpointTargetsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVerifiedAccessEndpointTargetsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVerifiedAccessGroupPolicyCommand}
   */
  getVerifiedAccessGroupPolicy(
    args: GetVerifiedAccessGroupPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVerifiedAccessGroupPolicyCommandOutput>;
  getVerifiedAccessGroupPolicy(
    args: GetVerifiedAccessGroupPolicyCommandInput,
    cb: (err: any, data?: GetVerifiedAccessGroupPolicyCommandOutput) => void
  ): void;
  getVerifiedAccessGroupPolicy(
    args: GetVerifiedAccessGroupPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVerifiedAccessGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVpcResourcesBlockingEncryptionEnforcementCommand}
   */
  getVpcResourcesBlockingEncryptionEnforcement(
    args: GetVpcResourcesBlockingEncryptionEnforcementCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVpcResourcesBlockingEncryptionEnforcementCommandOutput>;
  getVpcResourcesBlockingEncryptionEnforcement(
    args: GetVpcResourcesBlockingEncryptionEnforcementCommandInput,
    cb: (err: any, data?: GetVpcResourcesBlockingEncryptionEnforcementCommandOutput) => void
  ): void;
  getVpcResourcesBlockingEncryptionEnforcement(
    args: GetVpcResourcesBlockingEncryptionEnforcementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVpcResourcesBlockingEncryptionEnforcementCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVpnConnectionDeviceSampleConfigurationCommand}
   */
  getVpnConnectionDeviceSampleConfiguration(
    args: GetVpnConnectionDeviceSampleConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVpnConnectionDeviceSampleConfigurationCommandOutput>;
  getVpnConnectionDeviceSampleConfiguration(
    args: GetVpnConnectionDeviceSampleConfigurationCommandInput,
    cb: (err: any, data?: GetVpnConnectionDeviceSampleConfigurationCommandOutput) => void
  ): void;
  getVpnConnectionDeviceSampleConfiguration(
    args: GetVpnConnectionDeviceSampleConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVpnConnectionDeviceSampleConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVpnConnectionDeviceTypesCommand}
   */
  getVpnConnectionDeviceTypes(): Promise<GetVpnConnectionDeviceTypesCommandOutput>;
  getVpnConnectionDeviceTypes(
    args: GetVpnConnectionDeviceTypesCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVpnConnectionDeviceTypesCommandOutput>;
  getVpnConnectionDeviceTypes(
    args: GetVpnConnectionDeviceTypesCommandInput,
    cb: (err: any, data?: GetVpnConnectionDeviceTypesCommandOutput) => void
  ): void;
  getVpnConnectionDeviceTypes(
    args: GetVpnConnectionDeviceTypesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVpnConnectionDeviceTypesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVpnTunnelReplacementStatusCommand}
   */
  getVpnTunnelReplacementStatus(
    args: GetVpnTunnelReplacementStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<GetVpnTunnelReplacementStatusCommandOutput>;
  getVpnTunnelReplacementStatus(
    args: GetVpnTunnelReplacementStatusCommandInput,
    cb: (err: any, data?: GetVpnTunnelReplacementStatusCommandOutput) => void
  ): void;
  getVpnTunnelReplacementStatus(
    args: GetVpnTunnelReplacementStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: GetVpnTunnelReplacementStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportClientVpnClientCertificateRevocationListCommand}
   */
  importClientVpnClientCertificateRevocationList(
    args: ImportClientVpnClientCertificateRevocationListCommandInput,
    options?: EC2RequestOptions
  ): Promise<ImportClientVpnClientCertificateRevocationListCommandOutput>;
  importClientVpnClientCertificateRevocationList(
    args: ImportClientVpnClientCertificateRevocationListCommandInput,
    cb: (err: any, data?: ImportClientVpnClientCertificateRevocationListCommandOutput) => void
  ): void;
  importClientVpnClientCertificateRevocationList(
    args: ImportClientVpnClientCertificateRevocationListCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ImportClientVpnClientCertificateRevocationListCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportImageCommand}
   */
  importImage(): Promise<ImportImageCommandOutput>;
  importImage(
    args: ImportImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<ImportImageCommandOutput>;
  importImage(
    args: ImportImageCommandInput,
    cb: (err: any, data?: ImportImageCommandOutput) => void
  ): void;
  importImage(
    args: ImportImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ImportImageCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportInstanceCommand}
   */
  importInstance(
    args: ImportInstanceCommandInput,
    options?: EC2RequestOptions
  ): Promise<ImportInstanceCommandOutput>;
  importInstance(
    args: ImportInstanceCommandInput,
    cb: (err: any, data?: ImportInstanceCommandOutput) => void
  ): void;
  importInstance(
    args: ImportInstanceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ImportInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportKeyPairCommand}
   */
  importKeyPair(
    args: ImportKeyPairCommandInput,
    options?: EC2RequestOptions
  ): Promise<ImportKeyPairCommandOutput>;
  importKeyPair(
    args: ImportKeyPairCommandInput,
    cb: (err: any, data?: ImportKeyPairCommandOutput) => void
  ): void;
  importKeyPair(
    args: ImportKeyPairCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ImportKeyPairCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportSnapshotCommand}
   */
  importSnapshot(): Promise<ImportSnapshotCommandOutput>;
  importSnapshot(
    args: ImportSnapshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<ImportSnapshotCommandOutput>;
  importSnapshot(
    args: ImportSnapshotCommandInput,
    cb: (err: any, data?: ImportSnapshotCommandOutput) => void
  ): void;
  importSnapshot(
    args: ImportSnapshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ImportSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportVolumeCommand}
   */
  importVolume(
    args: ImportVolumeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ImportVolumeCommandOutput>;
  importVolume(
    args: ImportVolumeCommandInput,
    cb: (err: any, data?: ImportVolumeCommandOutput) => void
  ): void;
  importVolume(
    args: ImportVolumeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ImportVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImagesInRecycleBinCommand}
   */
  listImagesInRecycleBin(): Promise<ListImagesInRecycleBinCommandOutput>;
  listImagesInRecycleBin(
    args: ListImagesInRecycleBinCommandInput,
    options?: EC2RequestOptions
  ): Promise<ListImagesInRecycleBinCommandOutput>;
  listImagesInRecycleBin(
    args: ListImagesInRecycleBinCommandInput,
    cb: (err: any, data?: ListImagesInRecycleBinCommandOutput) => void
  ): void;
  listImagesInRecycleBin(
    args: ListImagesInRecycleBinCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ListImagesInRecycleBinCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSnapshotsInRecycleBinCommand}
   */
  listSnapshotsInRecycleBin(): Promise<ListSnapshotsInRecycleBinCommandOutput>;
  listSnapshotsInRecycleBin(
    args: ListSnapshotsInRecycleBinCommandInput,
    options?: EC2RequestOptions
  ): Promise<ListSnapshotsInRecycleBinCommandOutput>;
  listSnapshotsInRecycleBin(
    args: ListSnapshotsInRecycleBinCommandInput,
    cb: (err: any, data?: ListSnapshotsInRecycleBinCommandOutput) => void
  ): void;
  listSnapshotsInRecycleBin(
    args: ListSnapshotsInRecycleBinCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ListSnapshotsInRecycleBinCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVolumesInRecycleBinCommand}
   */
  listVolumesInRecycleBin(): Promise<ListVolumesInRecycleBinCommandOutput>;
  listVolumesInRecycleBin(
    args: ListVolumesInRecycleBinCommandInput,
    options?: EC2RequestOptions
  ): Promise<ListVolumesInRecycleBinCommandOutput>;
  listVolumesInRecycleBin(
    args: ListVolumesInRecycleBinCommandInput,
    cb: (err: any, data?: ListVolumesInRecycleBinCommandOutput) => void
  ): void;
  listVolumesInRecycleBin(
    args: ListVolumesInRecycleBinCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ListVolumesInRecycleBinCommandOutput) => void
  ): void;

  /**
   * @see {@link LockSnapshotCommand}
   */
  lockSnapshot(
    args: LockSnapshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<LockSnapshotCommandOutput>;
  lockSnapshot(
    args: LockSnapshotCommandInput,
    cb: (err: any, data?: LockSnapshotCommandOutput) => void
  ): void;
  lockSnapshot(
    args: LockSnapshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: LockSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyAccountVpcEncryptionControlCommand}
   */
  modifyAccountVpcEncryptionControl(): Promise<ModifyAccountVpcEncryptionControlCommandOutput>;
  modifyAccountVpcEncryptionControl(
    args: ModifyAccountVpcEncryptionControlCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyAccountVpcEncryptionControlCommandOutput>;
  modifyAccountVpcEncryptionControl(
    args: ModifyAccountVpcEncryptionControlCommandInput,
    cb: (err: any, data?: ModifyAccountVpcEncryptionControlCommandOutput) => void
  ): void;
  modifyAccountVpcEncryptionControl(
    args: ModifyAccountVpcEncryptionControlCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyAccountVpcEncryptionControlCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyAddressAttributeCommand}
   */
  modifyAddressAttribute(
    args: ModifyAddressAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyAddressAttributeCommandOutput>;
  modifyAddressAttribute(
    args: ModifyAddressAttributeCommandInput,
    cb: (err: any, data?: ModifyAddressAttributeCommandOutput) => void
  ): void;
  modifyAddressAttribute(
    args: ModifyAddressAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyAddressAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyApplicationStatusCheckCommand}
   */
  modifyApplicationStatusCheck(
    args: ModifyApplicationStatusCheckCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyApplicationStatusCheckCommandOutput>;
  modifyApplicationStatusCheck(
    args: ModifyApplicationStatusCheckCommandInput,
    cb: (err: any, data?: ModifyApplicationStatusCheckCommandOutput) => void
  ): void;
  modifyApplicationStatusCheck(
    args: ModifyApplicationStatusCheckCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyApplicationStatusCheckCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyAvailabilityZoneGroupCommand}
   */
  modifyAvailabilityZoneGroup(
    args: ModifyAvailabilityZoneGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyAvailabilityZoneGroupCommandOutput>;
  modifyAvailabilityZoneGroup(
    args: ModifyAvailabilityZoneGroupCommandInput,
    cb: (err: any, data?: ModifyAvailabilityZoneGroupCommandOutput) => void
  ): void;
  modifyAvailabilityZoneGroup(
    args: ModifyAvailabilityZoneGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyAvailabilityZoneGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyCapacityReservationCommand}
   */
  modifyCapacityReservation(
    args: ModifyCapacityReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyCapacityReservationCommandOutput>;
  modifyCapacityReservation(
    args: ModifyCapacityReservationCommandInput,
    cb: (err: any, data?: ModifyCapacityReservationCommandOutput) => void
  ): void;
  modifyCapacityReservation(
    args: ModifyCapacityReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyCapacityReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyCapacityReservationFleetCommand}
   */
  modifyCapacityReservationFleet(
    args: ModifyCapacityReservationFleetCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyCapacityReservationFleetCommandOutput>;
  modifyCapacityReservationFleet(
    args: ModifyCapacityReservationFleetCommandInput,
    cb: (err: any, data?: ModifyCapacityReservationFleetCommandOutput) => void
  ): void;
  modifyCapacityReservationFleet(
    args: ModifyCapacityReservationFleetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyCapacityReservationFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyClientVpnEndpointCommand}
   */
  modifyClientVpnEndpoint(
    args: ModifyClientVpnEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyClientVpnEndpointCommandOutput>;
  modifyClientVpnEndpoint(
    args: ModifyClientVpnEndpointCommandInput,
    cb: (err: any, data?: ModifyClientVpnEndpointCommandOutput) => void
  ): void;
  modifyClientVpnEndpoint(
    args: ModifyClientVpnEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyClientVpnEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyClientVpnEndpointAuthorizationPolicyCommand}
   */
  modifyClientVpnEndpointAuthorizationPolicy(
    args: ModifyClientVpnEndpointAuthorizationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyClientVpnEndpointAuthorizationPolicyCommandOutput>;
  modifyClientVpnEndpointAuthorizationPolicy(
    args: ModifyClientVpnEndpointAuthorizationPolicyCommandInput,
    cb: (err: any, data?: ModifyClientVpnEndpointAuthorizationPolicyCommandOutput) => void
  ): void;
  modifyClientVpnEndpointAuthorizationPolicy(
    args: ModifyClientVpnEndpointAuthorizationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyClientVpnEndpointAuthorizationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyDefaultCreditSpecificationCommand}
   */
  modifyDefaultCreditSpecification(
    args: ModifyDefaultCreditSpecificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyDefaultCreditSpecificationCommandOutput>;
  modifyDefaultCreditSpecification(
    args: ModifyDefaultCreditSpecificationCommandInput,
    cb: (err: any, data?: ModifyDefaultCreditSpecificationCommandOutput) => void
  ): void;
  modifyDefaultCreditSpecification(
    args: ModifyDefaultCreditSpecificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyDefaultCreditSpecificationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyEbsDefaultKmsKeyIdCommand}
   */
  modifyEbsDefaultKmsKeyId(
    args: ModifyEbsDefaultKmsKeyIdCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyEbsDefaultKmsKeyIdCommandOutput>;
  modifyEbsDefaultKmsKeyId(
    args: ModifyEbsDefaultKmsKeyIdCommandInput,
    cb: (err: any, data?: ModifyEbsDefaultKmsKeyIdCommandOutput) => void
  ): void;
  modifyEbsDefaultKmsKeyId(
    args: ModifyEbsDefaultKmsKeyIdCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyEbsDefaultKmsKeyIdCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyFleetCommand}
   */
  modifyFleet(
    args: ModifyFleetCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyFleetCommandOutput>;
  modifyFleet(
    args: ModifyFleetCommandInput,
    cb: (err: any, data?: ModifyFleetCommandOutput) => void
  ): void;
  modifyFleet(
    args: ModifyFleetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyFpgaImageAttributeCommand}
   */
  modifyFpgaImageAttribute(
    args: ModifyFpgaImageAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyFpgaImageAttributeCommandOutput>;
  modifyFpgaImageAttribute(
    args: ModifyFpgaImageAttributeCommandInput,
    cb: (err: any, data?: ModifyFpgaImageAttributeCommandOutput) => void
  ): void;
  modifyFpgaImageAttribute(
    args: ModifyFpgaImageAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyFpgaImageAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyHostsCommand}
   */
  modifyHosts(
    args: ModifyHostsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyHostsCommandOutput>;
  modifyHosts(
    args: ModifyHostsCommandInput,
    cb: (err: any, data?: ModifyHostsCommandOutput) => void
  ): void;
  modifyHosts(
    args: ModifyHostsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyHostsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIdentityIdFormatCommand}
   */
  modifyIdentityIdFormat(
    args: ModifyIdentityIdFormatCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIdentityIdFormatCommandOutput>;
  modifyIdentityIdFormat(
    args: ModifyIdentityIdFormatCommandInput,
    cb: (err: any, data?: ModifyIdentityIdFormatCommandOutput) => void
  ): void;
  modifyIdentityIdFormat(
    args: ModifyIdentityIdFormatCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIdentityIdFormatCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIdFormatCommand}
   */
  modifyIdFormat(
    args: ModifyIdFormatCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIdFormatCommandOutput>;
  modifyIdFormat(
    args: ModifyIdFormatCommandInput,
    cb: (err: any, data?: ModifyIdFormatCommandOutput) => void
  ): void;
  modifyIdFormat(
    args: ModifyIdFormatCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIdFormatCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyImageAttributeCommand}
   */
  modifyImageAttribute(
    args: ModifyImageAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyImageAttributeCommandOutput>;
  modifyImageAttribute(
    args: ModifyImageAttributeCommandInput,
    cb: (err: any, data?: ModifyImageAttributeCommandOutput) => void
  ): void;
  modifyImageAttribute(
    args: ModifyImageAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyImageAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceAttributeCommand}
   */
  modifyInstanceAttribute(
    args: ModifyInstanceAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceAttributeCommandOutput>;
  modifyInstanceAttribute(
    args: ModifyInstanceAttributeCommandInput,
    cb: (err: any, data?: ModifyInstanceAttributeCommandOutput) => void
  ): void;
  modifyInstanceAttribute(
    args: ModifyInstanceAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceCapacityReservationAttributesCommand}
   */
  modifyInstanceCapacityReservationAttributes(
    args: ModifyInstanceCapacityReservationAttributesCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceCapacityReservationAttributesCommandOutput>;
  modifyInstanceCapacityReservationAttributes(
    args: ModifyInstanceCapacityReservationAttributesCommandInput,
    cb: (err: any, data?: ModifyInstanceCapacityReservationAttributesCommandOutput) => void
  ): void;
  modifyInstanceCapacityReservationAttributes(
    args: ModifyInstanceCapacityReservationAttributesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceCapacityReservationAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceConnectEndpointCommand}
   */
  modifyInstanceConnectEndpoint(
    args: ModifyInstanceConnectEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceConnectEndpointCommandOutput>;
  modifyInstanceConnectEndpoint(
    args: ModifyInstanceConnectEndpointCommandInput,
    cb: (err: any, data?: ModifyInstanceConnectEndpointCommandOutput) => void
  ): void;
  modifyInstanceConnectEndpoint(
    args: ModifyInstanceConnectEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceConnectEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceCpuOptionsCommand}
   */
  modifyInstanceCpuOptions(
    args: ModifyInstanceCpuOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceCpuOptionsCommandOutput>;
  modifyInstanceCpuOptions(
    args: ModifyInstanceCpuOptionsCommandInput,
    cb: (err: any, data?: ModifyInstanceCpuOptionsCommandOutput) => void
  ): void;
  modifyInstanceCpuOptions(
    args: ModifyInstanceCpuOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceCpuOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceCreditSpecificationCommand}
   */
  modifyInstanceCreditSpecification(
    args: ModifyInstanceCreditSpecificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceCreditSpecificationCommandOutput>;
  modifyInstanceCreditSpecification(
    args: ModifyInstanceCreditSpecificationCommandInput,
    cb: (err: any, data?: ModifyInstanceCreditSpecificationCommandOutput) => void
  ): void;
  modifyInstanceCreditSpecification(
    args: ModifyInstanceCreditSpecificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceCreditSpecificationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceEventStartTimeCommand}
   */
  modifyInstanceEventStartTime(
    args: ModifyInstanceEventStartTimeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceEventStartTimeCommandOutput>;
  modifyInstanceEventStartTime(
    args: ModifyInstanceEventStartTimeCommandInput,
    cb: (err: any, data?: ModifyInstanceEventStartTimeCommandOutput) => void
  ): void;
  modifyInstanceEventStartTime(
    args: ModifyInstanceEventStartTimeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceEventStartTimeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceEventWindowCommand}
   */
  modifyInstanceEventWindow(
    args: ModifyInstanceEventWindowCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceEventWindowCommandOutput>;
  modifyInstanceEventWindow(
    args: ModifyInstanceEventWindowCommandInput,
    cb: (err: any, data?: ModifyInstanceEventWindowCommandOutput) => void
  ): void;
  modifyInstanceEventWindow(
    args: ModifyInstanceEventWindowCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceEventWindowCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceMaintenanceOptionsCommand}
   */
  modifyInstanceMaintenanceOptions(
    args: ModifyInstanceMaintenanceOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceMaintenanceOptionsCommandOutput>;
  modifyInstanceMaintenanceOptions(
    args: ModifyInstanceMaintenanceOptionsCommandInput,
    cb: (err: any, data?: ModifyInstanceMaintenanceOptionsCommandOutput) => void
  ): void;
  modifyInstanceMaintenanceOptions(
    args: ModifyInstanceMaintenanceOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceMaintenanceOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceMetadataDefaultsCommand}
   */
  modifyInstanceMetadataDefaults(): Promise<ModifyInstanceMetadataDefaultsCommandOutput>;
  modifyInstanceMetadataDefaults(
    args: ModifyInstanceMetadataDefaultsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceMetadataDefaultsCommandOutput>;
  modifyInstanceMetadataDefaults(
    args: ModifyInstanceMetadataDefaultsCommandInput,
    cb: (err: any, data?: ModifyInstanceMetadataDefaultsCommandOutput) => void
  ): void;
  modifyInstanceMetadataDefaults(
    args: ModifyInstanceMetadataDefaultsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceMetadataDefaultsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceMetadataOptionsCommand}
   */
  modifyInstanceMetadataOptions(
    args: ModifyInstanceMetadataOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceMetadataOptionsCommandOutput>;
  modifyInstanceMetadataOptions(
    args: ModifyInstanceMetadataOptionsCommandInput,
    cb: (err: any, data?: ModifyInstanceMetadataOptionsCommandOutput) => void
  ): void;
  modifyInstanceMetadataOptions(
    args: ModifyInstanceMetadataOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceMetadataOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstanceNetworkPerformanceOptionsCommand}
   */
  modifyInstanceNetworkPerformanceOptions(
    args: ModifyInstanceNetworkPerformanceOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstanceNetworkPerformanceOptionsCommandOutput>;
  modifyInstanceNetworkPerformanceOptions(
    args: ModifyInstanceNetworkPerformanceOptionsCommandInput,
    cb: (err: any, data?: ModifyInstanceNetworkPerformanceOptionsCommandOutput) => void
  ): void;
  modifyInstanceNetworkPerformanceOptions(
    args: ModifyInstanceNetworkPerformanceOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstanceNetworkPerformanceOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyInstancePlacementCommand}
   */
  modifyInstancePlacement(
    args: ModifyInstancePlacementCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyInstancePlacementCommandOutput>;
  modifyInstancePlacement(
    args: ModifyInstancePlacementCommandInput,
    cb: (err: any, data?: ModifyInstancePlacementCommandOutput) => void
  ): void;
  modifyInstancePlacement(
    args: ModifyInstancePlacementCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyInstancePlacementCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamCommand}
   */
  modifyIpam(
    args: ModifyIpamCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamCommandOutput>;
  modifyIpam(
    args: ModifyIpamCommandInput,
    cb: (err: any, data?: ModifyIpamCommandOutput) => void
  ): void;
  modifyIpam(
    args: ModifyIpamCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamPolicyAllocationRulesCommand}
   */
  modifyIpamPolicyAllocationRules(
    args: ModifyIpamPolicyAllocationRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamPolicyAllocationRulesCommandOutput>;
  modifyIpamPolicyAllocationRules(
    args: ModifyIpamPolicyAllocationRulesCommandInput,
    cb: (err: any, data?: ModifyIpamPolicyAllocationRulesCommandOutput) => void
  ): void;
  modifyIpamPolicyAllocationRules(
    args: ModifyIpamPolicyAllocationRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamPolicyAllocationRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamPoolCommand}
   */
  modifyIpamPool(
    args: ModifyIpamPoolCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamPoolCommandOutput>;
  modifyIpamPool(
    args: ModifyIpamPoolCommandInput,
    cb: (err: any, data?: ModifyIpamPoolCommandOutput) => void
  ): void;
  modifyIpamPool(
    args: ModifyIpamPoolCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamPoolAllocationCommand}
   */
  modifyIpamPoolAllocation(
    args: ModifyIpamPoolAllocationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamPoolAllocationCommandOutput>;
  modifyIpamPoolAllocation(
    args: ModifyIpamPoolAllocationCommandInput,
    cb: (err: any, data?: ModifyIpamPoolAllocationCommandOutput) => void
  ): void;
  modifyIpamPoolAllocation(
    args: ModifyIpamPoolAllocationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamPoolAllocationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamPrefixListResolverCommand}
   */
  modifyIpamPrefixListResolver(
    args: ModifyIpamPrefixListResolverCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamPrefixListResolverCommandOutput>;
  modifyIpamPrefixListResolver(
    args: ModifyIpamPrefixListResolverCommandInput,
    cb: (err: any, data?: ModifyIpamPrefixListResolverCommandOutput) => void
  ): void;
  modifyIpamPrefixListResolver(
    args: ModifyIpamPrefixListResolverCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamPrefixListResolverCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamPrefixListResolverTargetCommand}
   */
  modifyIpamPrefixListResolverTarget(
    args: ModifyIpamPrefixListResolverTargetCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamPrefixListResolverTargetCommandOutput>;
  modifyIpamPrefixListResolverTarget(
    args: ModifyIpamPrefixListResolverTargetCommandInput,
    cb: (err: any, data?: ModifyIpamPrefixListResolverTargetCommandOutput) => void
  ): void;
  modifyIpamPrefixListResolverTarget(
    args: ModifyIpamPrefixListResolverTargetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamPrefixListResolverTargetCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamResourceCidrCommand}
   */
  modifyIpamResourceCidr(
    args: ModifyIpamResourceCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamResourceCidrCommandOutput>;
  modifyIpamResourceCidr(
    args: ModifyIpamResourceCidrCommandInput,
    cb: (err: any, data?: ModifyIpamResourceCidrCommandOutput) => void
  ): void;
  modifyIpamResourceCidr(
    args: ModifyIpamResourceCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamResourceCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamResourceDiscoveryCommand}
   */
  modifyIpamResourceDiscovery(
    args: ModifyIpamResourceDiscoveryCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamResourceDiscoveryCommandOutput>;
  modifyIpamResourceDiscovery(
    args: ModifyIpamResourceDiscoveryCommandInput,
    cb: (err: any, data?: ModifyIpamResourceDiscoveryCommandOutput) => void
  ): void;
  modifyIpamResourceDiscovery(
    args: ModifyIpamResourceDiscoveryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamResourceDiscoveryCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamRoutingPolicyRegistrationCommand}
   */
  modifyIpamRoutingPolicyRegistration(
    args: ModifyIpamRoutingPolicyRegistrationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamRoutingPolicyRegistrationCommandOutput>;
  modifyIpamRoutingPolicyRegistration(
    args: ModifyIpamRoutingPolicyRegistrationCommandInput,
    cb: (err: any, data?: ModifyIpamRoutingPolicyRegistrationCommandOutput) => void
  ): void;
  modifyIpamRoutingPolicyRegistration(
    args: ModifyIpamRoutingPolicyRegistrationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamRoutingPolicyRegistrationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyIpamScopeCommand}
   */
  modifyIpamScope(
    args: ModifyIpamScopeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyIpamScopeCommandOutput>;
  modifyIpamScope(
    args: ModifyIpamScopeCommandInput,
    cb: (err: any, data?: ModifyIpamScopeCommandOutput) => void
  ): void;
  modifyIpamScope(
    args: ModifyIpamScopeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyIpamScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyLaunchTemplateCommand}
   */
  modifyLaunchTemplate(): Promise<ModifyLaunchTemplateCommandOutput>;
  modifyLaunchTemplate(
    args: ModifyLaunchTemplateCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyLaunchTemplateCommandOutput>;
  modifyLaunchTemplate(
    args: ModifyLaunchTemplateCommandInput,
    cb: (err: any, data?: ModifyLaunchTemplateCommandOutput) => void
  ): void;
  modifyLaunchTemplate(
    args: ModifyLaunchTemplateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyLaunchTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyLocalGatewayRouteCommand}
   */
  modifyLocalGatewayRoute(
    args: ModifyLocalGatewayRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyLocalGatewayRouteCommandOutput>;
  modifyLocalGatewayRoute(
    args: ModifyLocalGatewayRouteCommandInput,
    cb: (err: any, data?: ModifyLocalGatewayRouteCommandOutput) => void
  ): void;
  modifyLocalGatewayRoute(
    args: ModifyLocalGatewayRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyLocalGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyManagedPrefixListCommand}
   */
  modifyManagedPrefixList(
    args: ModifyManagedPrefixListCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyManagedPrefixListCommandOutput>;
  modifyManagedPrefixList(
    args: ModifyManagedPrefixListCommandInput,
    cb: (err: any, data?: ModifyManagedPrefixListCommandOutput) => void
  ): void;
  modifyManagedPrefixList(
    args: ModifyManagedPrefixListCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyManagedPrefixListCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyManagedResourceVisibilityCommand}
   */
  modifyManagedResourceVisibility(
    args: ModifyManagedResourceVisibilityCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyManagedResourceVisibilityCommandOutput>;
  modifyManagedResourceVisibility(
    args: ModifyManagedResourceVisibilityCommandInput,
    cb: (err: any, data?: ModifyManagedResourceVisibilityCommandOutput) => void
  ): void;
  modifyManagedResourceVisibility(
    args: ModifyManagedResourceVisibilityCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyManagedResourceVisibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyMetricCategoryCommand}
   */
  modifyMetricCategory(
    args: ModifyMetricCategoryCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyMetricCategoryCommandOutput>;
  modifyMetricCategory(
    args: ModifyMetricCategoryCommandInput,
    cb: (err: any, data?: ModifyMetricCategoryCommandOutput) => void
  ): void;
  modifyMetricCategory(
    args: ModifyMetricCategoryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyMetricCategoryCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyNetworkingFlexCostAllocationPolicyCommand}
   */
  modifyNetworkingFlexCostAllocationPolicy(
    args: ModifyNetworkingFlexCostAllocationPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyNetworkingFlexCostAllocationPolicyCommandOutput>;
  modifyNetworkingFlexCostAllocationPolicy(
    args: ModifyNetworkingFlexCostAllocationPolicyCommandInput,
    cb: (err: any, data?: ModifyNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;
  modifyNetworkingFlexCostAllocationPolicy(
    args: ModifyNetworkingFlexCostAllocationPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyNetworkingFlexCostAllocationPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyNetworkInterfaceAttributeCommand}
   */
  modifyNetworkInterfaceAttribute(
    args: ModifyNetworkInterfaceAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyNetworkInterfaceAttributeCommandOutput>;
  modifyNetworkInterfaceAttribute(
    args: ModifyNetworkInterfaceAttributeCommandInput,
    cb: (err: any, data?: ModifyNetworkInterfaceAttributeCommandOutput) => void
  ): void;
  modifyNetworkInterfaceAttribute(
    args: ModifyNetworkInterfaceAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyNetworkInterfaceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyPrivateDnsNameOptionsCommand}
   */
  modifyPrivateDnsNameOptions(
    args: ModifyPrivateDnsNameOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyPrivateDnsNameOptionsCommandOutput>;
  modifyPrivateDnsNameOptions(
    args: ModifyPrivateDnsNameOptionsCommandInput,
    cb: (err: any, data?: ModifyPrivateDnsNameOptionsCommandOutput) => void
  ): void;
  modifyPrivateDnsNameOptions(
    args: ModifyPrivateDnsNameOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyPrivateDnsNameOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyPublicIpDnsNameOptionsCommand}
   */
  modifyPublicIpDnsNameOptions(
    args: ModifyPublicIpDnsNameOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyPublicIpDnsNameOptionsCommandOutput>;
  modifyPublicIpDnsNameOptions(
    args: ModifyPublicIpDnsNameOptionsCommandInput,
    cb: (err: any, data?: ModifyPublicIpDnsNameOptionsCommandOutput) => void
  ): void;
  modifyPublicIpDnsNameOptions(
    args: ModifyPublicIpDnsNameOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyPublicIpDnsNameOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyReservedInstancesCommand}
   */
  modifyReservedInstances(
    args: ModifyReservedInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyReservedInstancesCommandOutput>;
  modifyReservedInstances(
    args: ModifyReservedInstancesCommandInput,
    cb: (err: any, data?: ModifyReservedInstancesCommandOutput) => void
  ): void;
  modifyReservedInstances(
    args: ModifyReservedInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyReservedInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyRouteServerCommand}
   */
  modifyRouteServer(
    args: ModifyRouteServerCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyRouteServerCommandOutput>;
  modifyRouteServer(
    args: ModifyRouteServerCommandInput,
    cb: (err: any, data?: ModifyRouteServerCommandOutput) => void
  ): void;
  modifyRouteServer(
    args: ModifyRouteServerCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyRouteServerCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySecurityGroupAttributeCommand}
   */
  modifySecurityGroupAttribute(
    args: ModifySecurityGroupAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifySecurityGroupAttributeCommandOutput>;
  modifySecurityGroupAttribute(
    args: ModifySecurityGroupAttributeCommandInput,
    cb: (err: any, data?: ModifySecurityGroupAttributeCommandOutput) => void
  ): void;
  modifySecurityGroupAttribute(
    args: ModifySecurityGroupAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifySecurityGroupAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySecurityGroupRulesCommand}
   */
  modifySecurityGroupRules(
    args: ModifySecurityGroupRulesCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifySecurityGroupRulesCommandOutput>;
  modifySecurityGroupRules(
    args: ModifySecurityGroupRulesCommandInput,
    cb: (err: any, data?: ModifySecurityGroupRulesCommandOutput) => void
  ): void;
  modifySecurityGroupRules(
    args: ModifySecurityGroupRulesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifySecurityGroupRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySnapshotAttributeCommand}
   */
  modifySnapshotAttribute(
    args: ModifySnapshotAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifySnapshotAttributeCommandOutput>;
  modifySnapshotAttribute(
    args: ModifySnapshotAttributeCommandInput,
    cb: (err: any, data?: ModifySnapshotAttributeCommandOutput) => void
  ): void;
  modifySnapshotAttribute(
    args: ModifySnapshotAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifySnapshotAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySnapshotTierCommand}
   */
  modifySnapshotTier(
    args: ModifySnapshotTierCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifySnapshotTierCommandOutput>;
  modifySnapshotTier(
    args: ModifySnapshotTierCommandInput,
    cb: (err: any, data?: ModifySnapshotTierCommandOutput) => void
  ): void;
  modifySnapshotTier(
    args: ModifySnapshotTierCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifySnapshotTierCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySpotFleetRequestCommand}
   */
  modifySpotFleetRequest(
    args: ModifySpotFleetRequestCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifySpotFleetRequestCommandOutput>;
  modifySpotFleetRequest(
    args: ModifySpotFleetRequestCommandInput,
    cb: (err: any, data?: ModifySpotFleetRequestCommandOutput) => void
  ): void;
  modifySpotFleetRequest(
    args: ModifySpotFleetRequestCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifySpotFleetRequestCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifySubnetAttributeCommand}
   */
  modifySubnetAttribute(
    args: ModifySubnetAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifySubnetAttributeCommandOutput>;
  modifySubnetAttribute(
    args: ModifySubnetAttributeCommandInput,
    cb: (err: any, data?: ModifySubnetAttributeCommandOutput) => void
  ): void;
  modifySubnetAttribute(
    args: ModifySubnetAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifySubnetAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTrafficMirrorFilterNetworkServicesCommand}
   */
  modifyTrafficMirrorFilterNetworkServices(
    args: ModifyTrafficMirrorFilterNetworkServicesCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTrafficMirrorFilterNetworkServicesCommandOutput>;
  modifyTrafficMirrorFilterNetworkServices(
    args: ModifyTrafficMirrorFilterNetworkServicesCommandInput,
    cb: (err: any, data?: ModifyTrafficMirrorFilterNetworkServicesCommandOutput) => void
  ): void;
  modifyTrafficMirrorFilterNetworkServices(
    args: ModifyTrafficMirrorFilterNetworkServicesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTrafficMirrorFilterNetworkServicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTrafficMirrorFilterRuleCommand}
   */
  modifyTrafficMirrorFilterRule(
    args: ModifyTrafficMirrorFilterRuleCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTrafficMirrorFilterRuleCommandOutput>;
  modifyTrafficMirrorFilterRule(
    args: ModifyTrafficMirrorFilterRuleCommandInput,
    cb: (err: any, data?: ModifyTrafficMirrorFilterRuleCommandOutput) => void
  ): void;
  modifyTrafficMirrorFilterRule(
    args: ModifyTrafficMirrorFilterRuleCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTrafficMirrorFilterRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTrafficMirrorSessionCommand}
   */
  modifyTrafficMirrorSession(
    args: ModifyTrafficMirrorSessionCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTrafficMirrorSessionCommandOutput>;
  modifyTrafficMirrorSession(
    args: ModifyTrafficMirrorSessionCommandInput,
    cb: (err: any, data?: ModifyTrafficMirrorSessionCommandOutput) => void
  ): void;
  modifyTrafficMirrorSession(
    args: ModifyTrafficMirrorSessionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTrafficMirrorSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayCommand}
   */
  modifyTransitGateway(
    args: ModifyTransitGatewayCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayCommandOutput>;
  modifyTransitGateway(
    args: ModifyTransitGatewayCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayCommandOutput) => void
  ): void;
  modifyTransitGateway(
    args: ModifyTransitGatewayCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayAttachmentNatConfigurationCommand}
   */
  modifyTransitGatewayAttachmentNatConfiguration(
    args: ModifyTransitGatewayAttachmentNatConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayAttachmentNatConfigurationCommandOutput>;
  modifyTransitGatewayAttachmentNatConfiguration(
    args: ModifyTransitGatewayAttachmentNatConfigurationCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayAttachmentNatConfigurationCommandOutput) => void
  ): void;
  modifyTransitGatewayAttachmentNatConfiguration(
    args: ModifyTransitGatewayAttachmentNatConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayAttachmentNatConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayMeteringPolicyCommand}
   */
  modifyTransitGatewayMeteringPolicy(
    args: ModifyTransitGatewayMeteringPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayMeteringPolicyCommandOutput>;
  modifyTransitGatewayMeteringPolicy(
    args: ModifyTransitGatewayMeteringPolicyCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayMeteringPolicyCommandOutput) => void
  ): void;
  modifyTransitGatewayMeteringPolicy(
    args: ModifyTransitGatewayMeteringPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayMeteringPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayNetworkFunctionAttachmentCommand}
   */
  modifyTransitGatewayNetworkFunctionAttachment(
    args: ModifyTransitGatewayNetworkFunctionAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayNetworkFunctionAttachmentCommandOutput>;
  modifyTransitGatewayNetworkFunctionAttachment(
    args: ModifyTransitGatewayNetworkFunctionAttachmentCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayNetworkFunctionAttachmentCommandOutput) => void
  ): void;
  modifyTransitGatewayNetworkFunctionAttachment(
    args: ModifyTransitGatewayNetworkFunctionAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayNetworkFunctionAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayPeeringAttachmentCommand}
   */
  modifyTransitGatewayPeeringAttachment(
    args: ModifyTransitGatewayPeeringAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayPeeringAttachmentCommandOutput>;
  modifyTransitGatewayPeeringAttachment(
    args: ModifyTransitGatewayPeeringAttachmentCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;
  modifyTransitGatewayPeeringAttachment(
    args: ModifyTransitGatewayPeeringAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayPolicyTableEntryCommand}
   */
  modifyTransitGatewayPolicyTableEntry(
    args: ModifyTransitGatewayPolicyTableEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayPolicyTableEntryCommandOutput>;
  modifyTransitGatewayPolicyTableEntry(
    args: ModifyTransitGatewayPolicyTableEntryCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayPolicyTableEntryCommandOutput) => void
  ): void;
  modifyTransitGatewayPolicyTableEntry(
    args: ModifyTransitGatewayPolicyTableEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayPolicyTableEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayPrefixListReferenceCommand}
   */
  modifyTransitGatewayPrefixListReference(
    args: ModifyTransitGatewayPrefixListReferenceCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayPrefixListReferenceCommandOutput>;
  modifyTransitGatewayPrefixListReference(
    args: ModifyTransitGatewayPrefixListReferenceCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayPrefixListReferenceCommandOutput) => void
  ): void;
  modifyTransitGatewayPrefixListReference(
    args: ModifyTransitGatewayPrefixListReferenceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayPrefixListReferenceCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyTransitGatewayVpcAttachmentCommand}
   */
  modifyTransitGatewayVpcAttachment(
    args: ModifyTransitGatewayVpcAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyTransitGatewayVpcAttachmentCommandOutput>;
  modifyTransitGatewayVpcAttachment(
    args: ModifyTransitGatewayVpcAttachmentCommandInput,
    cb: (err: any, data?: ModifyTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;
  modifyTransitGatewayVpcAttachment(
    args: ModifyTransitGatewayVpcAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessEndpointCommand}
   */
  modifyVerifiedAccessEndpoint(
    args: ModifyVerifiedAccessEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessEndpointCommandOutput>;
  modifyVerifiedAccessEndpoint(
    args: ModifyVerifiedAccessEndpointCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessEndpointCommandOutput) => void
  ): void;
  modifyVerifiedAccessEndpoint(
    args: ModifyVerifiedAccessEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessEndpointPolicyCommand}
   */
  modifyVerifiedAccessEndpointPolicy(
    args: ModifyVerifiedAccessEndpointPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessEndpointPolicyCommandOutput>;
  modifyVerifiedAccessEndpointPolicy(
    args: ModifyVerifiedAccessEndpointPolicyCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessEndpointPolicyCommandOutput) => void
  ): void;
  modifyVerifiedAccessEndpointPolicy(
    args: ModifyVerifiedAccessEndpointPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessEndpointPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessGroupCommand}
   */
  modifyVerifiedAccessGroup(
    args: ModifyVerifiedAccessGroupCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessGroupCommandOutput>;
  modifyVerifiedAccessGroup(
    args: ModifyVerifiedAccessGroupCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessGroupCommandOutput) => void
  ): void;
  modifyVerifiedAccessGroup(
    args: ModifyVerifiedAccessGroupCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessGroupPolicyCommand}
   */
  modifyVerifiedAccessGroupPolicy(
    args: ModifyVerifiedAccessGroupPolicyCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessGroupPolicyCommandOutput>;
  modifyVerifiedAccessGroupPolicy(
    args: ModifyVerifiedAccessGroupPolicyCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessGroupPolicyCommandOutput) => void
  ): void;
  modifyVerifiedAccessGroupPolicy(
    args: ModifyVerifiedAccessGroupPolicyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessGroupPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessInstanceCommand}
   */
  modifyVerifiedAccessInstance(
    args: ModifyVerifiedAccessInstanceCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessInstanceCommandOutput>;
  modifyVerifiedAccessInstance(
    args: ModifyVerifiedAccessInstanceCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessInstanceCommandOutput) => void
  ): void;
  modifyVerifiedAccessInstance(
    args: ModifyVerifiedAccessInstanceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessInstanceCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessInstanceLoggingConfigurationCommand}
   */
  modifyVerifiedAccessInstanceLoggingConfiguration(
    args: ModifyVerifiedAccessInstanceLoggingConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessInstanceLoggingConfigurationCommandOutput>;
  modifyVerifiedAccessInstanceLoggingConfiguration(
    args: ModifyVerifiedAccessInstanceLoggingConfigurationCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessInstanceLoggingConfigurationCommandOutput) => void
  ): void;
  modifyVerifiedAccessInstanceLoggingConfiguration(
    args: ModifyVerifiedAccessInstanceLoggingConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessInstanceLoggingConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVerifiedAccessTrustProviderCommand}
   */
  modifyVerifiedAccessTrustProvider(
    args: ModifyVerifiedAccessTrustProviderCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVerifiedAccessTrustProviderCommandOutput>;
  modifyVerifiedAccessTrustProvider(
    args: ModifyVerifiedAccessTrustProviderCommandInput,
    cb: (err: any, data?: ModifyVerifiedAccessTrustProviderCommandOutput) => void
  ): void;
  modifyVerifiedAccessTrustProvider(
    args: ModifyVerifiedAccessTrustProviderCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVerifiedAccessTrustProviderCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVolumeCommand}
   */
  modifyVolume(
    args: ModifyVolumeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVolumeCommandOutput>;
  modifyVolume(
    args: ModifyVolumeCommandInput,
    cb: (err: any, data?: ModifyVolumeCommandOutput) => void
  ): void;
  modifyVolume(
    args: ModifyVolumeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVolumeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVolumeAttributeCommand}
   */
  modifyVolumeAttribute(
    args: ModifyVolumeAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVolumeAttributeCommandOutput>;
  modifyVolumeAttribute(
    args: ModifyVolumeAttributeCommandInput,
    cb: (err: any, data?: ModifyVolumeAttributeCommandOutput) => void
  ): void;
  modifyVolumeAttribute(
    args: ModifyVolumeAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVolumeAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcAttributeCommand}
   */
  modifyVpcAttribute(
    args: ModifyVpcAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcAttributeCommandOutput>;
  modifyVpcAttribute(
    args: ModifyVpcAttributeCommandInput,
    cb: (err: any, data?: ModifyVpcAttributeCommandOutput) => void
  ): void;
  modifyVpcAttribute(
    args: ModifyVpcAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcBlockPublicAccessExclusionCommand}
   */
  modifyVpcBlockPublicAccessExclusion(
    args: ModifyVpcBlockPublicAccessExclusionCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcBlockPublicAccessExclusionCommandOutput>;
  modifyVpcBlockPublicAccessExclusion(
    args: ModifyVpcBlockPublicAccessExclusionCommandInput,
    cb: (err: any, data?: ModifyVpcBlockPublicAccessExclusionCommandOutput) => void
  ): void;
  modifyVpcBlockPublicAccessExclusion(
    args: ModifyVpcBlockPublicAccessExclusionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcBlockPublicAccessExclusionCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcBlockPublicAccessOptionsCommand}
   */
  modifyVpcBlockPublicAccessOptions(
    args: ModifyVpcBlockPublicAccessOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcBlockPublicAccessOptionsCommandOutput>;
  modifyVpcBlockPublicAccessOptions(
    args: ModifyVpcBlockPublicAccessOptionsCommandInput,
    cb: (err: any, data?: ModifyVpcBlockPublicAccessOptionsCommandOutput) => void
  ): void;
  modifyVpcBlockPublicAccessOptions(
    args: ModifyVpcBlockPublicAccessOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcBlockPublicAccessOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEncryptionControlCommand}
   */
  modifyVpcEncryptionControl(
    args: ModifyVpcEncryptionControlCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEncryptionControlCommandOutput>;
  modifyVpcEncryptionControl(
    args: ModifyVpcEncryptionControlCommandInput,
    cb: (err: any, data?: ModifyVpcEncryptionControlCommandOutput) => void
  ): void;
  modifyVpcEncryptionControl(
    args: ModifyVpcEncryptionControlCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEncryptionControlCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEndpointCommand}
   */
  modifyVpcEndpoint(
    args: ModifyVpcEndpointCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEndpointCommandOutput>;
  modifyVpcEndpoint(
    args: ModifyVpcEndpointCommandInput,
    cb: (err: any, data?: ModifyVpcEndpointCommandOutput) => void
  ): void;
  modifyVpcEndpoint(
    args: ModifyVpcEndpointCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEndpointConnectionNotificationCommand}
   */
  modifyVpcEndpointConnectionNotification(
    args: ModifyVpcEndpointConnectionNotificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEndpointConnectionNotificationCommandOutput>;
  modifyVpcEndpointConnectionNotification(
    args: ModifyVpcEndpointConnectionNotificationCommandInput,
    cb: (err: any, data?: ModifyVpcEndpointConnectionNotificationCommandOutput) => void
  ): void;
  modifyVpcEndpointConnectionNotification(
    args: ModifyVpcEndpointConnectionNotificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEndpointConnectionNotificationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEndpointPayerResponsibilityCommand}
   */
  modifyVpcEndpointPayerResponsibility(
    args: ModifyVpcEndpointPayerResponsibilityCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEndpointPayerResponsibilityCommandOutput>;
  modifyVpcEndpointPayerResponsibility(
    args: ModifyVpcEndpointPayerResponsibilityCommandInput,
    cb: (err: any, data?: ModifyVpcEndpointPayerResponsibilityCommandOutput) => void
  ): void;
  modifyVpcEndpointPayerResponsibility(
    args: ModifyVpcEndpointPayerResponsibilityCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEndpointPayerResponsibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEndpointServiceConfigurationCommand}
   */
  modifyVpcEndpointServiceConfiguration(
    args: ModifyVpcEndpointServiceConfigurationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEndpointServiceConfigurationCommandOutput>;
  modifyVpcEndpointServiceConfiguration(
    args: ModifyVpcEndpointServiceConfigurationCommandInput,
    cb: (err: any, data?: ModifyVpcEndpointServiceConfigurationCommandOutput) => void
  ): void;
  modifyVpcEndpointServiceConfiguration(
    args: ModifyVpcEndpointServiceConfigurationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEndpointServiceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEndpointServicePayerResponsibilityCommand}
   */
  modifyVpcEndpointServicePayerResponsibility(
    args: ModifyVpcEndpointServicePayerResponsibilityCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEndpointServicePayerResponsibilityCommandOutput>;
  modifyVpcEndpointServicePayerResponsibility(
    args: ModifyVpcEndpointServicePayerResponsibilityCommandInput,
    cb: (err: any, data?: ModifyVpcEndpointServicePayerResponsibilityCommandOutput) => void
  ): void;
  modifyVpcEndpointServicePayerResponsibility(
    args: ModifyVpcEndpointServicePayerResponsibilityCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEndpointServicePayerResponsibilityCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcEndpointServicePermissionsCommand}
   */
  modifyVpcEndpointServicePermissions(
    args: ModifyVpcEndpointServicePermissionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcEndpointServicePermissionsCommandOutput>;
  modifyVpcEndpointServicePermissions(
    args: ModifyVpcEndpointServicePermissionsCommandInput,
    cb: (err: any, data?: ModifyVpcEndpointServicePermissionsCommandOutput) => void
  ): void;
  modifyVpcEndpointServicePermissions(
    args: ModifyVpcEndpointServicePermissionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcEndpointServicePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcPeeringConnectionOptionsCommand}
   */
  modifyVpcPeeringConnectionOptions(
    args: ModifyVpcPeeringConnectionOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcPeeringConnectionOptionsCommandOutput>;
  modifyVpcPeeringConnectionOptions(
    args: ModifyVpcPeeringConnectionOptionsCommandInput,
    cb: (err: any, data?: ModifyVpcPeeringConnectionOptionsCommandOutput) => void
  ): void;
  modifyVpcPeeringConnectionOptions(
    args: ModifyVpcPeeringConnectionOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcPeeringConnectionOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpcTenancyCommand}
   */
  modifyVpcTenancy(
    args: ModifyVpcTenancyCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpcTenancyCommandOutput>;
  modifyVpcTenancy(
    args: ModifyVpcTenancyCommandInput,
    cb: (err: any, data?: ModifyVpcTenancyCommandOutput) => void
  ): void;
  modifyVpcTenancy(
    args: ModifyVpcTenancyCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpcTenancyCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpnConnectionCommand}
   */
  modifyVpnConnection(
    args: ModifyVpnConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpnConnectionCommandOutput>;
  modifyVpnConnection(
    args: ModifyVpnConnectionCommandInput,
    cb: (err: any, data?: ModifyVpnConnectionCommandOutput) => void
  ): void;
  modifyVpnConnection(
    args: ModifyVpnConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpnConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpnConnectionOptionsCommand}
   */
  modifyVpnConnectionOptions(
    args: ModifyVpnConnectionOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpnConnectionOptionsCommandOutput>;
  modifyVpnConnectionOptions(
    args: ModifyVpnConnectionOptionsCommandInput,
    cb: (err: any, data?: ModifyVpnConnectionOptionsCommandOutput) => void
  ): void;
  modifyVpnConnectionOptions(
    args: ModifyVpnConnectionOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpnConnectionOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpnTunnelCertificateCommand}
   */
  modifyVpnTunnelCertificate(
    args: ModifyVpnTunnelCertificateCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpnTunnelCertificateCommandOutput>;
  modifyVpnTunnelCertificate(
    args: ModifyVpnTunnelCertificateCommandInput,
    cb: (err: any, data?: ModifyVpnTunnelCertificateCommandOutput) => void
  ): void;
  modifyVpnTunnelCertificate(
    args: ModifyVpnTunnelCertificateCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpnTunnelCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link ModifyVpnTunnelOptionsCommand}
   */
  modifyVpnTunnelOptions(
    args: ModifyVpnTunnelOptionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ModifyVpnTunnelOptionsCommandOutput>;
  modifyVpnTunnelOptions(
    args: ModifyVpnTunnelOptionsCommandInput,
    cb: (err: any, data?: ModifyVpnTunnelOptionsCommandOutput) => void
  ): void;
  modifyVpnTunnelOptions(
    args: ModifyVpnTunnelOptionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ModifyVpnTunnelOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link MonitorInstancesCommand}
   */
  monitorInstances(
    args: MonitorInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<MonitorInstancesCommandOutput>;
  monitorInstances(
    args: MonitorInstancesCommandInput,
    cb: (err: any, data?: MonitorInstancesCommandOutput) => void
  ): void;
  monitorInstances(
    args: MonitorInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: MonitorInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link MoveAddressToVpcCommand}
   */
  moveAddressToVpc(
    args: MoveAddressToVpcCommandInput,
    options?: EC2RequestOptions
  ): Promise<MoveAddressToVpcCommandOutput>;
  moveAddressToVpc(
    args: MoveAddressToVpcCommandInput,
    cb: (err: any, data?: MoveAddressToVpcCommandOutput) => void
  ): void;
  moveAddressToVpc(
    args: MoveAddressToVpcCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: MoveAddressToVpcCommandOutput) => void
  ): void;

  /**
   * @see {@link MoveByoipCidrToIpamCommand}
   */
  moveByoipCidrToIpam(
    args: MoveByoipCidrToIpamCommandInput,
    options?: EC2RequestOptions
  ): Promise<MoveByoipCidrToIpamCommandOutput>;
  moveByoipCidrToIpam(
    args: MoveByoipCidrToIpamCommandInput,
    cb: (err: any, data?: MoveByoipCidrToIpamCommandOutput) => void
  ): void;
  moveByoipCidrToIpam(
    args: MoveByoipCidrToIpamCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: MoveByoipCidrToIpamCommandOutput) => void
  ): void;

  /**
   * @see {@link MoveCapacityReservationInstancesCommand}
   */
  moveCapacityReservationInstances(
    args: MoveCapacityReservationInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<MoveCapacityReservationInstancesCommandOutput>;
  moveCapacityReservationInstances(
    args: MoveCapacityReservationInstancesCommandInput,
    cb: (err: any, data?: MoveCapacityReservationInstancesCommandOutput) => void
  ): void;
  moveCapacityReservationInstances(
    args: MoveCapacityReservationInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: MoveCapacityReservationInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ProvisionByoipCidrCommand}
   */
  provisionByoipCidr(
    args: ProvisionByoipCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<ProvisionByoipCidrCommandOutput>;
  provisionByoipCidr(
    args: ProvisionByoipCidrCommandInput,
    cb: (err: any, data?: ProvisionByoipCidrCommandOutput) => void
  ): void;
  provisionByoipCidr(
    args: ProvisionByoipCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ProvisionByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link ProvisionIpamByoasnCommand}
   */
  provisionIpamByoasn(
    args: ProvisionIpamByoasnCommandInput,
    options?: EC2RequestOptions
  ): Promise<ProvisionIpamByoasnCommandOutput>;
  provisionIpamByoasn(
    args: ProvisionIpamByoasnCommandInput,
    cb: (err: any, data?: ProvisionIpamByoasnCommandOutput) => void
  ): void;
  provisionIpamByoasn(
    args: ProvisionIpamByoasnCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ProvisionIpamByoasnCommandOutput) => void
  ): void;

  /**
   * @see {@link ProvisionIpamPoolCidrCommand}
   */
  provisionIpamPoolCidr(
    args: ProvisionIpamPoolCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<ProvisionIpamPoolCidrCommandOutput>;
  provisionIpamPoolCidr(
    args: ProvisionIpamPoolCidrCommandInput,
    cb: (err: any, data?: ProvisionIpamPoolCidrCommandOutput) => void
  ): void;
  provisionIpamPoolCidr(
    args: ProvisionIpamPoolCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ProvisionIpamPoolCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link ProvisionPublicIpv4PoolCidrCommand}
   */
  provisionPublicIpv4PoolCidr(
    args: ProvisionPublicIpv4PoolCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<ProvisionPublicIpv4PoolCidrCommandOutput>;
  provisionPublicIpv4PoolCidr(
    args: ProvisionPublicIpv4PoolCidrCommandInput,
    cb: (err: any, data?: ProvisionPublicIpv4PoolCidrCommandOutput) => void
  ): void;
  provisionPublicIpv4PoolCidr(
    args: ProvisionPublicIpv4PoolCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ProvisionPublicIpv4PoolCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseCapacityBlockCommand}
   */
  purchaseCapacityBlock(
    args: PurchaseCapacityBlockCommandInput,
    options?: EC2RequestOptions
  ): Promise<PurchaseCapacityBlockCommandOutput>;
  purchaseCapacityBlock(
    args: PurchaseCapacityBlockCommandInput,
    cb: (err: any, data?: PurchaseCapacityBlockCommandOutput) => void
  ): void;
  purchaseCapacityBlock(
    args: PurchaseCapacityBlockCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: PurchaseCapacityBlockCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseCapacityBlockExtensionCommand}
   */
  purchaseCapacityBlockExtension(
    args: PurchaseCapacityBlockExtensionCommandInput,
    options?: EC2RequestOptions
  ): Promise<PurchaseCapacityBlockExtensionCommandOutput>;
  purchaseCapacityBlockExtension(
    args: PurchaseCapacityBlockExtensionCommandInput,
    cb: (err: any, data?: PurchaseCapacityBlockExtensionCommandOutput) => void
  ): void;
  purchaseCapacityBlockExtension(
    args: PurchaseCapacityBlockExtensionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: PurchaseCapacityBlockExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseHostReservationCommand}
   */
  purchaseHostReservation(
    args: PurchaseHostReservationCommandInput,
    options?: EC2RequestOptions
  ): Promise<PurchaseHostReservationCommandOutput>;
  purchaseHostReservation(
    args: PurchaseHostReservationCommandInput,
    cb: (err: any, data?: PurchaseHostReservationCommandOutput) => void
  ): void;
  purchaseHostReservation(
    args: PurchaseHostReservationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: PurchaseHostReservationCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseReservedInstancesOfferingCommand}
   */
  purchaseReservedInstancesOffering(
    args: PurchaseReservedInstancesOfferingCommandInput,
    options?: EC2RequestOptions
  ): Promise<PurchaseReservedInstancesOfferingCommandOutput>;
  purchaseReservedInstancesOffering(
    args: PurchaseReservedInstancesOfferingCommandInput,
    cb: (err: any, data?: PurchaseReservedInstancesOfferingCommandOutput) => void
  ): void;
  purchaseReservedInstancesOffering(
    args: PurchaseReservedInstancesOfferingCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: PurchaseReservedInstancesOfferingCommandOutput) => void
  ): void;

  /**
   * @see {@link PurchaseScheduledInstancesCommand}
   */
  purchaseScheduledInstances(
    args: PurchaseScheduledInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<PurchaseScheduledInstancesCommandOutput>;
  purchaseScheduledInstances(
    args: PurchaseScheduledInstancesCommandInput,
    cb: (err: any, data?: PurchaseScheduledInstancesCommandOutput) => void
  ): void;
  purchaseScheduledInstances(
    args: PurchaseScheduledInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: PurchaseScheduledInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link RebootInstancesCommand}
   */
  rebootInstances(
    args: RebootInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<RebootInstancesCommandOutput>;
  rebootInstances(
    args: RebootInstancesCommandInput,
    cb: (err: any, data?: RebootInstancesCommandOutput) => void
  ): void;
  rebootInstances(
    args: RebootInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RebootInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterImageCommand}
   */
  registerImage(
    args: RegisterImageCommandInput,
    options?: EC2RequestOptions
  ): Promise<RegisterImageCommandOutput>;
  registerImage(
    args: RegisterImageCommandInput,
    cb: (err: any, data?: RegisterImageCommandOutput) => void
  ): void;
  registerImage(
    args: RegisterImageCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RegisterImageCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterInstanceEventNotificationAttributesCommand}
   */
  registerInstanceEventNotificationAttributes(
    args: RegisterInstanceEventNotificationAttributesCommandInput,
    options?: EC2RequestOptions
  ): Promise<RegisterInstanceEventNotificationAttributesCommandOutput>;
  registerInstanceEventNotificationAttributes(
    args: RegisterInstanceEventNotificationAttributesCommandInput,
    cb: (err: any, data?: RegisterInstanceEventNotificationAttributesCommandOutput) => void
  ): void;
  registerInstanceEventNotificationAttributes(
    args: RegisterInstanceEventNotificationAttributesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RegisterInstanceEventNotificationAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterTransitGatewayMulticastGroupMembersCommand}
   */
  registerTransitGatewayMulticastGroupMembers(
    args: RegisterTransitGatewayMulticastGroupMembersCommandInput,
    options?: EC2RequestOptions
  ): Promise<RegisterTransitGatewayMulticastGroupMembersCommandOutput>;
  registerTransitGatewayMulticastGroupMembers(
    args: RegisterTransitGatewayMulticastGroupMembersCommandInput,
    cb: (err: any, data?: RegisterTransitGatewayMulticastGroupMembersCommandOutput) => void
  ): void;
  registerTransitGatewayMulticastGroupMembers(
    args: RegisterTransitGatewayMulticastGroupMembersCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RegisterTransitGatewayMulticastGroupMembersCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterTransitGatewayMulticastGroupSourcesCommand}
   */
  registerTransitGatewayMulticastGroupSources(
    args: RegisterTransitGatewayMulticastGroupSourcesCommandInput,
    options?: EC2RequestOptions
  ): Promise<RegisterTransitGatewayMulticastGroupSourcesCommandOutput>;
  registerTransitGatewayMulticastGroupSources(
    args: RegisterTransitGatewayMulticastGroupSourcesCommandInput,
    cb: (err: any, data?: RegisterTransitGatewayMulticastGroupSourcesCommandOutput) => void
  ): void;
  registerTransitGatewayMulticastGroupSources(
    args: RegisterTransitGatewayMulticastGroupSourcesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RegisterTransitGatewayMulticastGroupSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectCapacityReservationBillingOwnershipCommand}
   */
  rejectCapacityReservationBillingOwnership(
    args: RejectCapacityReservationBillingOwnershipCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectCapacityReservationBillingOwnershipCommandOutput>;
  rejectCapacityReservationBillingOwnership(
    args: RejectCapacityReservationBillingOwnershipCommandInput,
    cb: (err: any, data?: RejectCapacityReservationBillingOwnershipCommandOutput) => void
  ): void;
  rejectCapacityReservationBillingOwnership(
    args: RejectCapacityReservationBillingOwnershipCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectCapacityReservationBillingOwnershipCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectTransitGatewayClientVpnAttachmentCommand}
   */
  rejectTransitGatewayClientVpnAttachment(
    args: RejectTransitGatewayClientVpnAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectTransitGatewayClientVpnAttachmentCommandOutput>;
  rejectTransitGatewayClientVpnAttachment(
    args: RejectTransitGatewayClientVpnAttachmentCommandInput,
    cb: (err: any, data?: RejectTransitGatewayClientVpnAttachmentCommandOutput) => void
  ): void;
  rejectTransitGatewayClientVpnAttachment(
    args: RejectTransitGatewayClientVpnAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectTransitGatewayClientVpnAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectTransitGatewayMulticastDomainAssociationsCommand}
   */
  rejectTransitGatewayMulticastDomainAssociations(): Promise<RejectTransitGatewayMulticastDomainAssociationsCommandOutput>;
  rejectTransitGatewayMulticastDomainAssociations(
    args: RejectTransitGatewayMulticastDomainAssociationsCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectTransitGatewayMulticastDomainAssociationsCommandOutput>;
  rejectTransitGatewayMulticastDomainAssociations(
    args: RejectTransitGatewayMulticastDomainAssociationsCommandInput,
    cb: (err: any, data?: RejectTransitGatewayMulticastDomainAssociationsCommandOutput) => void
  ): void;
  rejectTransitGatewayMulticastDomainAssociations(
    args: RejectTransitGatewayMulticastDomainAssociationsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectTransitGatewayMulticastDomainAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectTransitGatewayPeeringAttachmentCommand}
   */
  rejectTransitGatewayPeeringAttachment(
    args: RejectTransitGatewayPeeringAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectTransitGatewayPeeringAttachmentCommandOutput>;
  rejectTransitGatewayPeeringAttachment(
    args: RejectTransitGatewayPeeringAttachmentCommandInput,
    cb: (err: any, data?: RejectTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;
  rejectTransitGatewayPeeringAttachment(
    args: RejectTransitGatewayPeeringAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectTransitGatewayPeeringAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectTransitGatewaySseConnectAttachmentCommand}
   */
  rejectTransitGatewaySseConnectAttachment(
    args: RejectTransitGatewaySseConnectAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectTransitGatewaySseConnectAttachmentCommandOutput>;
  rejectTransitGatewaySseConnectAttachment(
    args: RejectTransitGatewaySseConnectAttachmentCommandInput,
    cb: (err: any, data?: RejectTransitGatewaySseConnectAttachmentCommandOutput) => void
  ): void;
  rejectTransitGatewaySseConnectAttachment(
    args: RejectTransitGatewaySseConnectAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectTransitGatewaySseConnectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectTransitGatewayVpcAttachmentCommand}
   */
  rejectTransitGatewayVpcAttachment(
    args: RejectTransitGatewayVpcAttachmentCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectTransitGatewayVpcAttachmentCommandOutput>;
  rejectTransitGatewayVpcAttachment(
    args: RejectTransitGatewayVpcAttachmentCommandInput,
    cb: (err: any, data?: RejectTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;
  rejectTransitGatewayVpcAttachment(
    args: RejectTransitGatewayVpcAttachmentCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectTransitGatewayVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectVpcEndpointConnectionsCommand}
   */
  rejectVpcEndpointConnections(
    args: RejectVpcEndpointConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectVpcEndpointConnectionsCommandOutput>;
  rejectVpcEndpointConnections(
    args: RejectVpcEndpointConnectionsCommandInput,
    cb: (err: any, data?: RejectVpcEndpointConnectionsCommandOutput) => void
  ): void;
  rejectVpcEndpointConnections(
    args: RejectVpcEndpointConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectVpcEndpointConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectVpcPeeringConnectionCommand}
   */
  rejectVpcPeeringConnection(
    args: RejectVpcPeeringConnectionCommandInput,
    options?: EC2RequestOptions
  ): Promise<RejectVpcPeeringConnectionCommandOutput>;
  rejectVpcPeeringConnection(
    args: RejectVpcPeeringConnectionCommandInput,
    cb: (err: any, data?: RejectVpcPeeringConnectionCommandOutput) => void
  ): void;
  rejectVpcPeeringConnection(
    args: RejectVpcPeeringConnectionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RejectVpcPeeringConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link ReleaseAddressCommand}
   */
  releaseAddress(): Promise<ReleaseAddressCommandOutput>;
  releaseAddress(
    args: ReleaseAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReleaseAddressCommandOutput>;
  releaseAddress(
    args: ReleaseAddressCommandInput,
    cb: (err: any, data?: ReleaseAddressCommandOutput) => void
  ): void;
  releaseAddress(
    args: ReleaseAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReleaseAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link ReleaseHostsCommand}
   */
  releaseHosts(
    args: ReleaseHostsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReleaseHostsCommandOutput>;
  releaseHosts(
    args: ReleaseHostsCommandInput,
    cb: (err: any, data?: ReleaseHostsCommandOutput) => void
  ): void;
  releaseHosts(
    args: ReleaseHostsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReleaseHostsCommandOutput) => void
  ): void;

  /**
   * @see {@link ReleaseIpamPoolAllocationCommand}
   */
  releaseIpamPoolAllocation(
    args: ReleaseIpamPoolAllocationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReleaseIpamPoolAllocationCommandOutput>;
  releaseIpamPoolAllocation(
    args: ReleaseIpamPoolAllocationCommandInput,
    cb: (err: any, data?: ReleaseIpamPoolAllocationCommandOutput) => void
  ): void;
  releaseIpamPoolAllocation(
    args: ReleaseIpamPoolAllocationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReleaseIpamPoolAllocationCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceIamInstanceProfileAssociationCommand}
   */
  replaceIamInstanceProfileAssociation(
    args: ReplaceIamInstanceProfileAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceIamInstanceProfileAssociationCommandOutput>;
  replaceIamInstanceProfileAssociation(
    args: ReplaceIamInstanceProfileAssociationCommandInput,
    cb: (err: any, data?: ReplaceIamInstanceProfileAssociationCommandOutput) => void
  ): void;
  replaceIamInstanceProfileAssociation(
    args: ReplaceIamInstanceProfileAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceIamInstanceProfileAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceImageCriteriaInAllowedImagesSettingsCommand}
   */
  replaceImageCriteriaInAllowedImagesSettings(): Promise<ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput>;
  replaceImageCriteriaInAllowedImagesSettings(
    args: ReplaceImageCriteriaInAllowedImagesSettingsCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput>;
  replaceImageCriteriaInAllowedImagesSettings(
    args: ReplaceImageCriteriaInAllowedImagesSettingsCommandInput,
    cb: (err: any, data?: ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput) => void
  ): void;
  replaceImageCriteriaInAllowedImagesSettings(
    args: ReplaceImageCriteriaInAllowedImagesSettingsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceImageCriteriaInAllowedImagesSettingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceImageInstanceTypeSpecificationCommand}
   */
  replaceImageInstanceTypeSpecification(
    args: ReplaceImageInstanceTypeSpecificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceImageInstanceTypeSpecificationCommandOutput>;
  replaceImageInstanceTypeSpecification(
    args: ReplaceImageInstanceTypeSpecificationCommandInput,
    cb: (err: any, data?: ReplaceImageInstanceTypeSpecificationCommandOutput) => void
  ): void;
  replaceImageInstanceTypeSpecification(
    args: ReplaceImageInstanceTypeSpecificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceImageInstanceTypeSpecificationCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceNetworkAclAssociationCommand}
   */
  replaceNetworkAclAssociation(
    args: ReplaceNetworkAclAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceNetworkAclAssociationCommandOutput>;
  replaceNetworkAclAssociation(
    args: ReplaceNetworkAclAssociationCommandInput,
    cb: (err: any, data?: ReplaceNetworkAclAssociationCommandOutput) => void
  ): void;
  replaceNetworkAclAssociation(
    args: ReplaceNetworkAclAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceNetworkAclAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceNetworkAclEntryCommand}
   */
  replaceNetworkAclEntry(
    args: ReplaceNetworkAclEntryCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceNetworkAclEntryCommandOutput>;
  replaceNetworkAclEntry(
    args: ReplaceNetworkAclEntryCommandInput,
    cb: (err: any, data?: ReplaceNetworkAclEntryCommandOutput) => void
  ): void;
  replaceNetworkAclEntry(
    args: ReplaceNetworkAclEntryCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceNetworkAclEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceRouteCommand}
   */
  replaceRoute(
    args: ReplaceRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceRouteCommandOutput>;
  replaceRoute(
    args: ReplaceRouteCommandInput,
    cb: (err: any, data?: ReplaceRouteCommandOutput) => void
  ): void;
  replaceRoute(
    args: ReplaceRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceRouteTableAssociationCommand}
   */
  replaceRouteTableAssociation(
    args: ReplaceRouteTableAssociationCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceRouteTableAssociationCommandOutput>;
  replaceRouteTableAssociation(
    args: ReplaceRouteTableAssociationCommandInput,
    cb: (err: any, data?: ReplaceRouteTableAssociationCommandOutput) => void
  ): void;
  replaceRouteTableAssociation(
    args: ReplaceRouteTableAssociationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceRouteTableAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceTransitGatewayRouteCommand}
   */
  replaceTransitGatewayRoute(
    args: ReplaceTransitGatewayRouteCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceTransitGatewayRouteCommandOutput>;
  replaceTransitGatewayRoute(
    args: ReplaceTransitGatewayRouteCommandInput,
    cb: (err: any, data?: ReplaceTransitGatewayRouteCommandOutput) => void
  ): void;
  replaceTransitGatewayRoute(
    args: ReplaceTransitGatewayRouteCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceTransitGatewayRouteCommandOutput) => void
  ): void;

  /**
   * @see {@link ReplaceVpnTunnelCommand}
   */
  replaceVpnTunnel(
    args: ReplaceVpnTunnelCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReplaceVpnTunnelCommandOutput>;
  replaceVpnTunnel(
    args: ReplaceVpnTunnelCommandInput,
    cb: (err: any, data?: ReplaceVpnTunnelCommandOutput) => void
  ): void;
  replaceVpnTunnel(
    args: ReplaceVpnTunnelCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReplaceVpnTunnelCommandOutput) => void
  ): void;

  /**
   * @see {@link ReportInstanceStatusCommand}
   */
  reportInstanceStatus(
    args: ReportInstanceStatusCommandInput,
    options?: EC2RequestOptions
  ): Promise<ReportInstanceStatusCommandOutput>;
  reportInstanceStatus(
    args: ReportInstanceStatusCommandInput,
    cb: (err: any, data?: ReportInstanceStatusCommandOutput) => void
  ): void;
  reportInstanceStatus(
    args: ReportInstanceStatusCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ReportInstanceStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link RequestSpotFleetCommand}
   */
  requestSpotFleet(
    args: RequestSpotFleetCommandInput,
    options?: EC2RequestOptions
  ): Promise<RequestSpotFleetCommandOutput>;
  requestSpotFleet(
    args: RequestSpotFleetCommandInput,
    cb: (err: any, data?: RequestSpotFleetCommandOutput) => void
  ): void;
  requestSpotFleet(
    args: RequestSpotFleetCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RequestSpotFleetCommandOutput) => void
  ): void;

  /**
   * @see {@link RequestSpotInstancesCommand}
   */
  requestSpotInstances(): Promise<RequestSpotInstancesCommandOutput>;
  requestSpotInstances(
    args: RequestSpotInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<RequestSpotInstancesCommandOutput>;
  requestSpotInstances(
    args: RequestSpotInstancesCommandInput,
    cb: (err: any, data?: RequestSpotInstancesCommandOutput) => void
  ): void;
  requestSpotInstances(
    args: RequestSpotInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RequestSpotInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetAddressAttributeCommand}
   */
  resetAddressAttribute(
    args: ResetAddressAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetAddressAttributeCommandOutput>;
  resetAddressAttribute(
    args: ResetAddressAttributeCommandInput,
    cb: (err: any, data?: ResetAddressAttributeCommandOutput) => void
  ): void;
  resetAddressAttribute(
    args: ResetAddressAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetAddressAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetEbsDefaultKmsKeyIdCommand}
   */
  resetEbsDefaultKmsKeyId(): Promise<ResetEbsDefaultKmsKeyIdCommandOutput>;
  resetEbsDefaultKmsKeyId(
    args: ResetEbsDefaultKmsKeyIdCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetEbsDefaultKmsKeyIdCommandOutput>;
  resetEbsDefaultKmsKeyId(
    args: ResetEbsDefaultKmsKeyIdCommandInput,
    cb: (err: any, data?: ResetEbsDefaultKmsKeyIdCommandOutput) => void
  ): void;
  resetEbsDefaultKmsKeyId(
    args: ResetEbsDefaultKmsKeyIdCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetEbsDefaultKmsKeyIdCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetFpgaImageAttributeCommand}
   */
  resetFpgaImageAttribute(
    args: ResetFpgaImageAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetFpgaImageAttributeCommandOutput>;
  resetFpgaImageAttribute(
    args: ResetFpgaImageAttributeCommandInput,
    cb: (err: any, data?: ResetFpgaImageAttributeCommandOutput) => void
  ): void;
  resetFpgaImageAttribute(
    args: ResetFpgaImageAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetFpgaImageAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetImageAttributeCommand}
   */
  resetImageAttribute(
    args: ResetImageAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetImageAttributeCommandOutput>;
  resetImageAttribute(
    args: ResetImageAttributeCommandInput,
    cb: (err: any, data?: ResetImageAttributeCommandOutput) => void
  ): void;
  resetImageAttribute(
    args: ResetImageAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetImageAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetInstanceAttributeCommand}
   */
  resetInstanceAttribute(
    args: ResetInstanceAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetInstanceAttributeCommandOutput>;
  resetInstanceAttribute(
    args: ResetInstanceAttributeCommandInput,
    cb: (err: any, data?: ResetInstanceAttributeCommandOutput) => void
  ): void;
  resetInstanceAttribute(
    args: ResetInstanceAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetInstanceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetNetworkInterfaceAttributeCommand}
   */
  resetNetworkInterfaceAttribute(
    args: ResetNetworkInterfaceAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetNetworkInterfaceAttributeCommandOutput>;
  resetNetworkInterfaceAttribute(
    args: ResetNetworkInterfaceAttributeCommandInput,
    cb: (err: any, data?: ResetNetworkInterfaceAttributeCommandOutput) => void
  ): void;
  resetNetworkInterfaceAttribute(
    args: ResetNetworkInterfaceAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetNetworkInterfaceAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetSecurityGroupAttributeCommand}
   */
  resetSecurityGroupAttribute(
    args: ResetSecurityGroupAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetSecurityGroupAttributeCommandOutput>;
  resetSecurityGroupAttribute(
    args: ResetSecurityGroupAttributeCommandInput,
    cb: (err: any, data?: ResetSecurityGroupAttributeCommandOutput) => void
  ): void;
  resetSecurityGroupAttribute(
    args: ResetSecurityGroupAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetSecurityGroupAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link ResetSnapshotAttributeCommand}
   */
  resetSnapshotAttribute(
    args: ResetSnapshotAttributeCommandInput,
    options?: EC2RequestOptions
  ): Promise<ResetSnapshotAttributeCommandOutput>;
  resetSnapshotAttribute(
    args: ResetSnapshotAttributeCommandInput,
    cb: (err: any, data?: ResetSnapshotAttributeCommandOutput) => void
  ): void;
  resetSnapshotAttribute(
    args: ResetSnapshotAttributeCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ResetSnapshotAttributeCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreAddressToClassicCommand}
   */
  restoreAddressToClassic(
    args: RestoreAddressToClassicCommandInput,
    options?: EC2RequestOptions
  ): Promise<RestoreAddressToClassicCommandOutput>;
  restoreAddressToClassic(
    args: RestoreAddressToClassicCommandInput,
    cb: (err: any, data?: RestoreAddressToClassicCommandOutput) => void
  ): void;
  restoreAddressToClassic(
    args: RestoreAddressToClassicCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RestoreAddressToClassicCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreImageFromRecycleBinCommand}
   */
  restoreImageFromRecycleBin(
    args: RestoreImageFromRecycleBinCommandInput,
    options?: EC2RequestOptions
  ): Promise<RestoreImageFromRecycleBinCommandOutput>;
  restoreImageFromRecycleBin(
    args: RestoreImageFromRecycleBinCommandInput,
    cb: (err: any, data?: RestoreImageFromRecycleBinCommandOutput) => void
  ): void;
  restoreImageFromRecycleBin(
    args: RestoreImageFromRecycleBinCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RestoreImageFromRecycleBinCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreManagedPrefixListVersionCommand}
   */
  restoreManagedPrefixListVersion(
    args: RestoreManagedPrefixListVersionCommandInput,
    options?: EC2RequestOptions
  ): Promise<RestoreManagedPrefixListVersionCommandOutput>;
  restoreManagedPrefixListVersion(
    args: RestoreManagedPrefixListVersionCommandInput,
    cb: (err: any, data?: RestoreManagedPrefixListVersionCommandOutput) => void
  ): void;
  restoreManagedPrefixListVersion(
    args: RestoreManagedPrefixListVersionCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RestoreManagedPrefixListVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreSnapshotFromRecycleBinCommand}
   */
  restoreSnapshotFromRecycleBin(
    args: RestoreSnapshotFromRecycleBinCommandInput,
    options?: EC2RequestOptions
  ): Promise<RestoreSnapshotFromRecycleBinCommandOutput>;
  restoreSnapshotFromRecycleBin(
    args: RestoreSnapshotFromRecycleBinCommandInput,
    cb: (err: any, data?: RestoreSnapshotFromRecycleBinCommandOutput) => void
  ): void;
  restoreSnapshotFromRecycleBin(
    args: RestoreSnapshotFromRecycleBinCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RestoreSnapshotFromRecycleBinCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreSnapshotTierCommand}
   */
  restoreSnapshotTier(
    args: RestoreSnapshotTierCommandInput,
    options?: EC2RequestOptions
  ): Promise<RestoreSnapshotTierCommandOutput>;
  restoreSnapshotTier(
    args: RestoreSnapshotTierCommandInput,
    cb: (err: any, data?: RestoreSnapshotTierCommandOutput) => void
  ): void;
  restoreSnapshotTier(
    args: RestoreSnapshotTierCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RestoreSnapshotTierCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreVolumeFromRecycleBinCommand}
   */
  restoreVolumeFromRecycleBin(
    args: RestoreVolumeFromRecycleBinCommandInput,
    options?: EC2RequestOptions
  ): Promise<RestoreVolumeFromRecycleBinCommandOutput>;
  restoreVolumeFromRecycleBin(
    args: RestoreVolumeFromRecycleBinCommandInput,
    cb: (err: any, data?: RestoreVolumeFromRecycleBinCommandOutput) => void
  ): void;
  restoreVolumeFromRecycleBin(
    args: RestoreVolumeFromRecycleBinCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RestoreVolumeFromRecycleBinCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeClientVpnIngressCommand}
   */
  revokeClientVpnIngress(
    args: RevokeClientVpnIngressCommandInput,
    options?: EC2RequestOptions
  ): Promise<RevokeClientVpnIngressCommandOutput>;
  revokeClientVpnIngress(
    args: RevokeClientVpnIngressCommandInput,
    cb: (err: any, data?: RevokeClientVpnIngressCommandOutput) => void
  ): void;
  revokeClientVpnIngress(
    args: RevokeClientVpnIngressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RevokeClientVpnIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeSecurityGroupEgressCommand}
   */
  revokeSecurityGroupEgress(
    args: RevokeSecurityGroupEgressCommandInput,
    options?: EC2RequestOptions
  ): Promise<RevokeSecurityGroupEgressCommandOutput>;
  revokeSecurityGroupEgress(
    args: RevokeSecurityGroupEgressCommandInput,
    cb: (err: any, data?: RevokeSecurityGroupEgressCommandOutput) => void
  ): void;
  revokeSecurityGroupEgress(
    args: RevokeSecurityGroupEgressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RevokeSecurityGroupEgressCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeSecurityGroupIngressCommand}
   */
  revokeSecurityGroupIngress(): Promise<RevokeSecurityGroupIngressCommandOutput>;
  revokeSecurityGroupIngress(
    args: RevokeSecurityGroupIngressCommandInput,
    options?: EC2RequestOptions
  ): Promise<RevokeSecurityGroupIngressCommandOutput>;
  revokeSecurityGroupIngress(
    args: RevokeSecurityGroupIngressCommandInput,
    cb: (err: any, data?: RevokeSecurityGroupIngressCommandOutput) => void
  ): void;
  revokeSecurityGroupIngress(
    args: RevokeSecurityGroupIngressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RevokeSecurityGroupIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link RunInstancesCommand}
   */
  runInstances(
    args: RunInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<RunInstancesCommandOutput>;
  runInstances(
    args: RunInstancesCommandInput,
    cb: (err: any, data?: RunInstancesCommandOutput) => void
  ): void;
  runInstances(
    args: RunInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RunInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link RunScheduledInstancesCommand}
   */
  runScheduledInstances(
    args: RunScheduledInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<RunScheduledInstancesCommandOutput>;
  runScheduledInstances(
    args: RunScheduledInstancesCommandInput,
    cb: (err: any, data?: RunScheduledInstancesCommandOutput) => void
  ): void;
  runScheduledInstances(
    args: RunScheduledInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: RunScheduledInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchLocalGatewayRoutesCommand}
   */
  searchLocalGatewayRoutes(
    args: SearchLocalGatewayRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<SearchLocalGatewayRoutesCommandOutput>;
  searchLocalGatewayRoutes(
    args: SearchLocalGatewayRoutesCommandInput,
    cb: (err: any, data?: SearchLocalGatewayRoutesCommandOutput) => void
  ): void;
  searchLocalGatewayRoutes(
    args: SearchLocalGatewayRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: SearchLocalGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTransitGatewayMulticastGroupsCommand}
   */
  searchTransitGatewayMulticastGroups(
    args: SearchTransitGatewayMulticastGroupsCommandInput,
    options?: EC2RequestOptions
  ): Promise<SearchTransitGatewayMulticastGroupsCommandOutput>;
  searchTransitGatewayMulticastGroups(
    args: SearchTransitGatewayMulticastGroupsCommandInput,
    cb: (err: any, data?: SearchTransitGatewayMulticastGroupsCommandOutput) => void
  ): void;
  searchTransitGatewayMulticastGroups(
    args: SearchTransitGatewayMulticastGroupsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: SearchTransitGatewayMulticastGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchTransitGatewayRoutesCommand}
   */
  searchTransitGatewayRoutes(
    args: SearchTransitGatewayRoutesCommandInput,
    options?: EC2RequestOptions
  ): Promise<SearchTransitGatewayRoutesCommandOutput>;
  searchTransitGatewayRoutes(
    args: SearchTransitGatewayRoutesCommandInput,
    cb: (err: any, data?: SearchTransitGatewayRoutesCommandOutput) => void
  ): void;
  searchTransitGatewayRoutes(
    args: SearchTransitGatewayRoutesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: SearchTransitGatewayRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link SendDiagnosticInterruptCommand}
   */
  sendDiagnosticInterrupt(
    args: SendDiagnosticInterruptCommandInput,
    options?: EC2RequestOptions
  ): Promise<SendDiagnosticInterruptCommandOutput>;
  sendDiagnosticInterrupt(
    args: SendDiagnosticInterruptCommandInput,
    cb: (err: any, data?: SendDiagnosticInterruptCommandOutput) => void
  ): void;
  sendDiagnosticInterrupt(
    args: SendDiagnosticInterruptCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: SendDiagnosticInterruptCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDeclarativePoliciesReportCommand}
   */
  startDeclarativePoliciesReport(
    args: StartDeclarativePoliciesReportCommandInput,
    options?: EC2RequestOptions
  ): Promise<StartDeclarativePoliciesReportCommandOutput>;
  startDeclarativePoliciesReport(
    args: StartDeclarativePoliciesReportCommandInput,
    cb: (err: any, data?: StartDeclarativePoliciesReportCommandOutput) => void
  ): void;
  startDeclarativePoliciesReport(
    args: StartDeclarativePoliciesReportCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: StartDeclarativePoliciesReportCommandOutput) => void
  ): void;

  /**
   * @see {@link StartInstancesCommand}
   */
  startInstances(
    args: StartInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<StartInstancesCommandOutput>;
  startInstances(
    args: StartInstancesCommandInput,
    cb: (err: any, data?: StartInstancesCommandOutput) => void
  ): void;
  startInstances(
    args: StartInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: StartInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNetworkInsightsAccessScopeAnalysisCommand}
   */
  startNetworkInsightsAccessScopeAnalysis(
    args: StartNetworkInsightsAccessScopeAnalysisCommandInput,
    options?: EC2RequestOptions
  ): Promise<StartNetworkInsightsAccessScopeAnalysisCommandOutput>;
  startNetworkInsightsAccessScopeAnalysis(
    args: StartNetworkInsightsAccessScopeAnalysisCommandInput,
    cb: (err: any, data?: StartNetworkInsightsAccessScopeAnalysisCommandOutput) => void
  ): void;
  startNetworkInsightsAccessScopeAnalysis(
    args: StartNetworkInsightsAccessScopeAnalysisCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: StartNetworkInsightsAccessScopeAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link StartNetworkInsightsAnalysisCommand}
   */
  startNetworkInsightsAnalysis(
    args: StartNetworkInsightsAnalysisCommandInput,
    options?: EC2RequestOptions
  ): Promise<StartNetworkInsightsAnalysisCommandOutput>;
  startNetworkInsightsAnalysis(
    args: StartNetworkInsightsAnalysisCommandInput,
    cb: (err: any, data?: StartNetworkInsightsAnalysisCommandOutput) => void
  ): void;
  startNetworkInsightsAnalysis(
    args: StartNetworkInsightsAnalysisCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: StartNetworkInsightsAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link StartVpcEndpointServicePrivateDnsVerificationCommand}
   */
  startVpcEndpointServicePrivateDnsVerification(
    args: StartVpcEndpointServicePrivateDnsVerificationCommandInput,
    options?: EC2RequestOptions
  ): Promise<StartVpcEndpointServicePrivateDnsVerificationCommandOutput>;
  startVpcEndpointServicePrivateDnsVerification(
    args: StartVpcEndpointServicePrivateDnsVerificationCommandInput,
    cb: (err: any, data?: StartVpcEndpointServicePrivateDnsVerificationCommandOutput) => void
  ): void;
  startVpcEndpointServicePrivateDnsVerification(
    args: StartVpcEndpointServicePrivateDnsVerificationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: StartVpcEndpointServicePrivateDnsVerificationCommandOutput) => void
  ): void;

  /**
   * @see {@link StopInstancesCommand}
   */
  stopInstances(
    args: StopInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<StopInstancesCommandOutput>;
  stopInstances(
    args: StopInstancesCommandInput,
    cb: (err: any, data?: StopInstancesCommandOutput) => void
  ): void;
  stopInstances(
    args: StopInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: StopInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateClientVpnConnectionsCommand}
   */
  terminateClientVpnConnections(
    args: TerminateClientVpnConnectionsCommandInput,
    options?: EC2RequestOptions
  ): Promise<TerminateClientVpnConnectionsCommandOutput>;
  terminateClientVpnConnections(
    args: TerminateClientVpnConnectionsCommandInput,
    cb: (err: any, data?: TerminateClientVpnConnectionsCommandOutput) => void
  ): void;
  terminateClientVpnConnections(
    args: TerminateClientVpnConnectionsCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: TerminateClientVpnConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link TerminateInstancesCommand}
   */
  terminateInstances(
    args: TerminateInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<TerminateInstancesCommandOutput>;
  terminateInstances(
    args: TerminateInstancesCommandInput,
    cb: (err: any, data?: TerminateInstancesCommandOutput) => void
  ): void;
  terminateInstances(
    args: TerminateInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: TerminateInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link UnassignIpv6AddressesCommand}
   */
  unassignIpv6Addresses(
    args: UnassignIpv6AddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<UnassignIpv6AddressesCommandOutput>;
  unassignIpv6Addresses(
    args: UnassignIpv6AddressesCommandInput,
    cb: (err: any, data?: UnassignIpv6AddressesCommandOutput) => void
  ): void;
  unassignIpv6Addresses(
    args: UnassignIpv6AddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UnassignIpv6AddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link UnassignPrivateIpAddressesCommand}
   */
  unassignPrivateIpAddresses(
    args: UnassignPrivateIpAddressesCommandInput,
    options?: EC2RequestOptions
  ): Promise<UnassignPrivateIpAddressesCommandOutput>;
  unassignPrivateIpAddresses(
    args: UnassignPrivateIpAddressesCommandInput,
    cb: (err: any, data?: UnassignPrivateIpAddressesCommandOutput) => void
  ): void;
  unassignPrivateIpAddresses(
    args: UnassignPrivateIpAddressesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UnassignPrivateIpAddressesCommandOutput) => void
  ): void;

  /**
   * @see {@link UnassignPrivateNatGatewayAddressCommand}
   */
  unassignPrivateNatGatewayAddress(
    args: UnassignPrivateNatGatewayAddressCommandInput,
    options?: EC2RequestOptions
  ): Promise<UnassignPrivateNatGatewayAddressCommandOutput>;
  unassignPrivateNatGatewayAddress(
    args: UnassignPrivateNatGatewayAddressCommandInput,
    cb: (err: any, data?: UnassignPrivateNatGatewayAddressCommandOutput) => void
  ): void;
  unassignPrivateNatGatewayAddress(
    args: UnassignPrivateNatGatewayAddressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UnassignPrivateNatGatewayAddressCommandOutput) => void
  ): void;

  /**
   * @see {@link UnlockSnapshotCommand}
   */
  unlockSnapshot(
    args: UnlockSnapshotCommandInput,
    options?: EC2RequestOptions
  ): Promise<UnlockSnapshotCommandOutput>;
  unlockSnapshot(
    args: UnlockSnapshotCommandInput,
    cb: (err: any, data?: UnlockSnapshotCommandOutput) => void
  ): void;
  unlockSnapshot(
    args: UnlockSnapshotCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UnlockSnapshotCommandOutput) => void
  ): void;

  /**
   * @see {@link UnmonitorInstancesCommand}
   */
  unmonitorInstances(
    args: UnmonitorInstancesCommandInput,
    options?: EC2RequestOptions
  ): Promise<UnmonitorInstancesCommandOutput>;
  unmonitorInstances(
    args: UnmonitorInstancesCommandInput,
    cb: (err: any, data?: UnmonitorInstancesCommandOutput) => void
  ): void;
  unmonitorInstances(
    args: UnmonitorInstancesCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UnmonitorInstancesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCapacityManagerMonitoredTagKeysCommand}
   */
  updateCapacityManagerMonitoredTagKeys(): Promise<UpdateCapacityManagerMonitoredTagKeysCommandOutput>;
  updateCapacityManagerMonitoredTagKeys(
    args: UpdateCapacityManagerMonitoredTagKeysCommandInput,
    options?: EC2RequestOptions
  ): Promise<UpdateCapacityManagerMonitoredTagKeysCommandOutput>;
  updateCapacityManagerMonitoredTagKeys(
    args: UpdateCapacityManagerMonitoredTagKeysCommandInput,
    cb: (err: any, data?: UpdateCapacityManagerMonitoredTagKeysCommandOutput) => void
  ): void;
  updateCapacityManagerMonitoredTagKeys(
    args: UpdateCapacityManagerMonitoredTagKeysCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UpdateCapacityManagerMonitoredTagKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCapacityManagerOrganizationsAccessCommand}
   */
  updateCapacityManagerOrganizationsAccess(
    args: UpdateCapacityManagerOrganizationsAccessCommandInput,
    options?: EC2RequestOptions
  ): Promise<UpdateCapacityManagerOrganizationsAccessCommandOutput>;
  updateCapacityManagerOrganizationsAccess(
    args: UpdateCapacityManagerOrganizationsAccessCommandInput,
    cb: (err: any, data?: UpdateCapacityManagerOrganizationsAccessCommandOutput) => void
  ): void;
  updateCapacityManagerOrganizationsAccess(
    args: UpdateCapacityManagerOrganizationsAccessCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UpdateCapacityManagerOrganizationsAccessCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateInterruptibleCapacityReservationAllocationCommand}
   */
  updateInterruptibleCapacityReservationAllocation(
    args: UpdateInterruptibleCapacityReservationAllocationCommandInput,
    options?: EC2RequestOptions
  ): Promise<UpdateInterruptibleCapacityReservationAllocationCommandOutput>;
  updateInterruptibleCapacityReservationAllocation(
    args: UpdateInterruptibleCapacityReservationAllocationCommandInput,
    cb: (err: any, data?: UpdateInterruptibleCapacityReservationAllocationCommandOutput) => void
  ): void;
  updateInterruptibleCapacityReservationAllocation(
    args: UpdateInterruptibleCapacityReservationAllocationCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UpdateInterruptibleCapacityReservationAllocationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityGroupRuleDescriptionsEgressCommand}
   */
  updateSecurityGroupRuleDescriptionsEgress(): Promise<UpdateSecurityGroupRuleDescriptionsEgressCommandOutput>;
  updateSecurityGroupRuleDescriptionsEgress(
    args: UpdateSecurityGroupRuleDescriptionsEgressCommandInput,
    options?: EC2RequestOptions
  ): Promise<UpdateSecurityGroupRuleDescriptionsEgressCommandOutput>;
  updateSecurityGroupRuleDescriptionsEgress(
    args: UpdateSecurityGroupRuleDescriptionsEgressCommandInput,
    cb: (err: any, data?: UpdateSecurityGroupRuleDescriptionsEgressCommandOutput) => void
  ): void;
  updateSecurityGroupRuleDescriptionsEgress(
    args: UpdateSecurityGroupRuleDescriptionsEgressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UpdateSecurityGroupRuleDescriptionsEgressCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSecurityGroupRuleDescriptionsIngressCommand}
   */
  updateSecurityGroupRuleDescriptionsIngress(): Promise<UpdateSecurityGroupRuleDescriptionsIngressCommandOutput>;
  updateSecurityGroupRuleDescriptionsIngress(
    args: UpdateSecurityGroupRuleDescriptionsIngressCommandInput,
    options?: EC2RequestOptions
  ): Promise<UpdateSecurityGroupRuleDescriptionsIngressCommandOutput>;
  updateSecurityGroupRuleDescriptionsIngress(
    args: UpdateSecurityGroupRuleDescriptionsIngressCommandInput,
    cb: (err: any, data?: UpdateSecurityGroupRuleDescriptionsIngressCommandOutput) => void
  ): void;
  updateSecurityGroupRuleDescriptionsIngress(
    args: UpdateSecurityGroupRuleDescriptionsIngressCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: UpdateSecurityGroupRuleDescriptionsIngressCommandOutput) => void
  ): void;

  /**
   * @see {@link ValidateSecurityGroupQuotasForInterfaceCommand}
   */
  validateSecurityGroupQuotasForInterface(
    args: ValidateSecurityGroupQuotasForInterfaceCommandInput,
    options?: EC2RequestOptions
  ): Promise<ValidateSecurityGroupQuotasForInterfaceCommandOutput>;
  validateSecurityGroupQuotasForInterface(
    args: ValidateSecurityGroupQuotasForInterfaceCommandInput,
    cb: (err: any, data?: ValidateSecurityGroupQuotasForInterfaceCommandOutput) => void
  ): void;
  validateSecurityGroupQuotasForInterface(
    args: ValidateSecurityGroupQuotasForInterfaceCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: ValidateSecurityGroupQuotasForInterfaceCommandOutput) => void
  ): void;

  /**
   * @see {@link WithdrawByoipCidrCommand}
   */
  withdrawByoipCidr(
    args: WithdrawByoipCidrCommandInput,
    options?: EC2RequestOptions
  ): Promise<WithdrawByoipCidrCommandOutput>;
  withdrawByoipCidr(
    args: WithdrawByoipCidrCommandInput,
    cb: (err: any, data?: WithdrawByoipCidrCommandOutput) => void
  ): void;
  withdrawByoipCidr(
    args: WithdrawByoipCidrCommandInput,
    options: EC2RequestOptions,
    cb: (err: any, data?: WithdrawByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAddressesAttributeCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeAddressesAttributeCommandOutput}.
   */
  paginateDescribeAddressesAttribute(
    args?: DescribeAddressesAttributeCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeAddressesAttributeCommandOutput, NonNullable<DescribeAddressesAttributeCommandOutput["Addresses"]>[number]>;

  /**
   * @see {@link DescribeAddressTransfersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeAddressTransfersCommandOutput}.
   */
  paginateDescribeAddressTransfers(
    args?: DescribeAddressTransfersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeAddressTransfersCommandOutput, NonNullable<DescribeAddressTransfersCommandOutput["AddressTransfers"]>[number]>;

  /**
   * @see {@link DescribeAwsNetworkPerformanceMetricSubscriptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput}.
   */
  paginateDescribeAwsNetworkPerformanceMetricSubscriptions(
    args?: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput, NonNullable<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput["Subscriptions"]>[number]>;

  /**
   * @see {@link DescribeByoipCidrsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeByoipCidrsCommandOutput}.
   */
  paginateDescribeByoipCidrs(
    args: DescribeByoipCidrsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeByoipCidrsCommandOutput, NonNullable<DescribeByoipCidrsCommandOutput["ByoipCidrs"]>[number]>;

  /**
   * @see {@link DescribeCapacityBlockExtensionHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityBlockExtensionHistoryCommandOutput}.
   */
  paginateDescribeCapacityBlockExtensionHistory(
    args?: DescribeCapacityBlockExtensionHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityBlockExtensionHistoryCommandOutput, NonNullable<DescribeCapacityBlockExtensionHistoryCommandOutput["CapacityBlockExtensions"]>[number]>;

  /**
   * @see {@link DescribeCapacityBlockExtensionOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityBlockExtensionOfferingsCommandOutput}.
   */
  paginateDescribeCapacityBlockExtensionOfferings(
    args: DescribeCapacityBlockExtensionOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityBlockExtensionOfferingsCommandOutput, NonNullable<DescribeCapacityBlockExtensionOfferingsCommandOutput["CapacityBlockExtensionOfferings"]>[number]>;

  /**
   * @see {@link DescribeCapacityBlockOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityBlockOfferingsCommandOutput}.
   */
  paginateDescribeCapacityBlockOfferings(
    args: DescribeCapacityBlockOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityBlockOfferingsCommandOutput, NonNullable<DescribeCapacityBlockOfferingsCommandOutput["CapacityBlockOfferings"]>[number]>;

  /**
   * @see {@link DescribeCapacityBlocksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityBlocksCommandOutput}.
   */
  paginateDescribeCapacityBlocks(
    args?: DescribeCapacityBlocksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityBlocksCommandOutput, NonNullable<DescribeCapacityBlocksCommandOutput["CapacityBlocks"]>[number]>;

  /**
   * @see {@link DescribeCapacityBlockStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityBlockStatusCommandOutput}.
   */
  paginateDescribeCapacityBlockStatus(
    args?: DescribeCapacityBlockStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityBlockStatusCommandOutput, NonNullable<DescribeCapacityBlockStatusCommandOutput["CapacityBlockStatuses"]>[number]>;

  /**
   * @see {@link DescribeCapacityManagerDataExportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityManagerDataExportsCommandOutput}.
   */
  paginateDescribeCapacityManagerDataExports(
    args?: DescribeCapacityManagerDataExportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityManagerDataExportsCommandOutput, NonNullable<DescribeCapacityManagerDataExportsCommandOutput["CapacityManagerDataExports"]>[number]>;

  /**
   * @see {@link DescribeCapacityReservationBillingRequestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityReservationBillingRequestsCommandOutput}.
   */
  paginateDescribeCapacityReservationBillingRequests(
    args: DescribeCapacityReservationBillingRequestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityReservationBillingRequestsCommandOutput, NonNullable<DescribeCapacityReservationBillingRequestsCommandOutput["CapacityReservationBillingRequests"]>[number]>;

  /**
   * @see {@link DescribeCapacityReservationDateChangeQuotesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityReservationDateChangeQuotesCommandOutput}.
   */
  paginateDescribeCapacityReservationDateChangeQuotes(
    args?: DescribeCapacityReservationDateChangeQuotesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityReservationDateChangeQuotesCommandOutput, NonNullable<DescribeCapacityReservationDateChangeQuotesCommandOutput["CapacityReservationModificationQuotes"]>[number]>;

  /**
   * @see {@link DescribeCapacityReservationFleetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityReservationFleetsCommandOutput}.
   */
  paginateDescribeCapacityReservationFleets(
    args?: DescribeCapacityReservationFleetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityReservationFleetsCommandOutput, NonNullable<DescribeCapacityReservationFleetsCommandOutput["CapacityReservationFleets"]>[number]>;

  /**
   * @see {@link DescribeCapacityReservationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCapacityReservationsCommandOutput}.
   */
  paginateDescribeCapacityReservations(
    args?: DescribeCapacityReservationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCapacityReservationsCommandOutput, NonNullable<DescribeCapacityReservationsCommandOutput["CapacityReservations"]>[number]>;

  /**
   * @see {@link DescribeCarrierGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCarrierGatewaysCommandOutput}.
   */
  paginateDescribeCarrierGateways(
    args?: DescribeCarrierGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCarrierGatewaysCommandOutput, NonNullable<DescribeCarrierGatewaysCommandOutput["CarrierGateways"]>[number]>;

  /**
   * @see {@link DescribeClassicLinkInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClassicLinkInstancesCommandOutput}.
   */
  paginateDescribeClassicLinkInstances(
    args?: DescribeClassicLinkInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClassicLinkInstancesCommandOutput, NonNullable<DescribeClassicLinkInstancesCommandOutput["Instances"]>[number]>;

  /**
   * @see {@link DescribeClientVpnAuthorizationRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClientVpnAuthorizationRulesCommandOutput}.
   */
  paginateDescribeClientVpnAuthorizationRules(
    args: DescribeClientVpnAuthorizationRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClientVpnAuthorizationRulesCommandOutput, NonNullable<DescribeClientVpnAuthorizationRulesCommandOutput["AuthorizationRules"]>[number]>;

  /**
   * @see {@link DescribeClientVpnConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClientVpnConnectionsCommandOutput}.
   */
  paginateDescribeClientVpnConnections(
    args: DescribeClientVpnConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClientVpnConnectionsCommandOutput, NonNullable<DescribeClientVpnConnectionsCommandOutput["Connections"]>[number]>;

  /**
   * @see {@link DescribeClientVpnEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClientVpnEndpointsCommandOutput}.
   */
  paginateDescribeClientVpnEndpoints(
    args?: DescribeClientVpnEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClientVpnEndpointsCommandOutput, NonNullable<DescribeClientVpnEndpointsCommandOutput["ClientVpnEndpoints"]>[number]>;

  /**
   * @see {@link DescribeClientVpnRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClientVpnRoutesCommandOutput}.
   */
  paginateDescribeClientVpnRoutes(
    args: DescribeClientVpnRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClientVpnRoutesCommandOutput, NonNullable<DescribeClientVpnRoutesCommandOutput["Routes"]>[number]>;

  /**
   * @see {@link DescribeClientVpnTargetNetworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeClientVpnTargetNetworksCommandOutput}.
   */
  paginateDescribeClientVpnTargetNetworks(
    args: DescribeClientVpnTargetNetworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeClientVpnTargetNetworksCommandOutput, NonNullable<DescribeClientVpnTargetNetworksCommandOutput["ClientVpnTargetNetworks"]>[number]>;

  /**
   * @see {@link DescribeCoipPoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeCoipPoolsCommandOutput}.
   */
  paginateDescribeCoipPools(
    args?: DescribeCoipPoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeCoipPoolsCommandOutput, NonNullable<DescribeCoipPoolsCommandOutput["CoipPools"]>[number]>;

  /**
   * @see {@link DescribeDhcpOptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeDhcpOptionsCommandOutput}.
   */
  paginateDescribeDhcpOptions(
    args?: DescribeDhcpOptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeDhcpOptionsCommandOutput, NonNullable<DescribeDhcpOptionsCommandOutput["DhcpOptions"]>[number]>;

  /**
   * @see {@link DescribeEgressOnlyInternetGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeEgressOnlyInternetGatewaysCommandOutput}.
   */
  paginateDescribeEgressOnlyInternetGateways(
    args?: DescribeEgressOnlyInternetGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeEgressOnlyInternetGatewaysCommandOutput, NonNullable<DescribeEgressOnlyInternetGatewaysCommandOutput["EgressOnlyInternetGateways"]>[number]>;

  /**
   * @see {@link DescribeExportImageTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeExportImageTasksCommandOutput}.
   */
  paginateDescribeExportImageTasks(
    args?: DescribeExportImageTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeExportImageTasksCommandOutput, NonNullable<DescribeExportImageTasksCommandOutput["ExportImageTasks"]>[number]>;

  /**
   * @see {@link DescribeFastLaunchImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFastLaunchImagesCommandOutput}.
   */
  paginateDescribeFastLaunchImages(
    args?: DescribeFastLaunchImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFastLaunchImagesCommandOutput, NonNullable<DescribeFastLaunchImagesCommandOutput["FastLaunchImages"]>[number]>;

  /**
   * @see {@link DescribeFastSnapshotRestoresCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFastSnapshotRestoresCommandOutput}.
   */
  paginateDescribeFastSnapshotRestores(
    args?: DescribeFastSnapshotRestoresCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFastSnapshotRestoresCommandOutput, NonNullable<DescribeFastSnapshotRestoresCommandOutput["FastSnapshotRestores"]>[number]>;

  /**
   * @see {@link DescribeFleetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFleetsCommandOutput}.
   */
  paginateDescribeFleets(
    args?: DescribeFleetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFleetsCommandOutput, NonNullable<DescribeFleetsCommandOutput["Fleets"]>[number]>;

  /**
   * @see {@link DescribeFlowLogsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFlowLogsCommandOutput}.
   */
  paginateDescribeFlowLogs(
    args?: DescribeFlowLogsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFlowLogsCommandOutput, NonNullable<DescribeFlowLogsCommandOutput["FlowLogs"]>[number]>;

  /**
   * @see {@link DescribeFpgaImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeFpgaImagesCommandOutput}.
   */
  paginateDescribeFpgaImages(
    args?: DescribeFpgaImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeFpgaImagesCommandOutput, NonNullable<DescribeFpgaImagesCommandOutput["FpgaImages"]>[number]>;

  /**
   * @see {@link DescribeHostReservationOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeHostReservationOfferingsCommandOutput}.
   */
  paginateDescribeHostReservationOfferings(
    args?: DescribeHostReservationOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeHostReservationOfferingsCommandOutput, NonNullable<DescribeHostReservationOfferingsCommandOutput["OfferingSet"]>[number]>;

  /**
   * @see {@link DescribeHostReservationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeHostReservationsCommandOutput}.
   */
  paginateDescribeHostReservations(
    args?: DescribeHostReservationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeHostReservationsCommandOutput, NonNullable<DescribeHostReservationsCommandOutput["HostReservationSet"]>[number]>;

  /**
   * @see {@link DescribeHostsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeHostsCommandOutput}.
   */
  paginateDescribeHosts(
    args?: DescribeHostsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeHostsCommandOutput, NonNullable<DescribeHostsCommandOutput["Hosts"]>[number]>;

  /**
   * @see {@link DescribeIamInstanceProfileAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIamInstanceProfileAssociationsCommandOutput}.
   */
  paginateDescribeIamInstanceProfileAssociations(
    args?: DescribeIamInstanceProfileAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIamInstanceProfileAssociationsCommandOutput, NonNullable<DescribeIamInstanceProfileAssociationsCommandOutput["IamInstanceProfileAssociations"]>[number]>;

  /**
   * @see {@link DescribeImageReferencesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImageReferencesCommandOutput}.
   */
  paginateDescribeImageReferences(
    args: DescribeImageReferencesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImageReferencesCommandOutput, NonNullable<DescribeImageReferencesCommandOutput["ImageReferences"]>[number]>;

  /**
   * @see {@link DescribeImagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImagesCommandOutput}.
   */
  paginateDescribeImages(
    args?: DescribeImagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImagesCommandOutput, NonNullable<DescribeImagesCommandOutput["Images"]>[number]>;

  /**
   * @see {@link DescribeImageUsageReportEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImageUsageReportEntriesCommandOutput}.
   */
  paginateDescribeImageUsageReportEntries(
    args?: DescribeImageUsageReportEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImageUsageReportEntriesCommandOutput, NonNullable<DescribeImageUsageReportEntriesCommandOutput["ImageUsageReportEntries"]>[number]>;

  /**
   * @see {@link DescribeImageUsageReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImageUsageReportsCommandOutput}.
   */
  paginateDescribeImageUsageReports(
    args?: DescribeImageUsageReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImageUsageReportsCommandOutput, NonNullable<DescribeImageUsageReportsCommandOutput["ImageUsageReports"]>[number]>;

  /**
   * @see {@link DescribeImportImageTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImportImageTasksCommandOutput}.
   */
  paginateDescribeImportImageTasks(
    args?: DescribeImportImageTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImportImageTasksCommandOutput, NonNullable<DescribeImportImageTasksCommandOutput["ImportImageTasks"]>[number]>;

  /**
   * @see {@link DescribeImportSnapshotTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeImportSnapshotTasksCommandOutput}.
   */
  paginateDescribeImportSnapshotTasks(
    args?: DescribeImportSnapshotTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeImportSnapshotTasksCommandOutput, NonNullable<DescribeImportSnapshotTasksCommandOutput["ImportSnapshotTasks"]>[number]>;

  /**
   * @see {@link DescribeInstanceConnectEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceConnectEndpointsCommandOutput}.
   */
  paginateDescribeInstanceConnectEndpoints(
    args?: DescribeInstanceConnectEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceConnectEndpointsCommandOutput, NonNullable<DescribeInstanceConnectEndpointsCommandOutput["InstanceConnectEndpoints"]>[number]>;

  /**
   * @see {@link DescribeInstanceCreditSpecificationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceCreditSpecificationsCommandOutput}.
   */
  paginateDescribeInstanceCreditSpecifications(
    args?: DescribeInstanceCreditSpecificationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceCreditSpecificationsCommandOutput, NonNullable<DescribeInstanceCreditSpecificationsCommandOutput["InstanceCreditSpecifications"]>[number]>;

  /**
   * @see {@link DescribeInstanceEventWindowsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceEventWindowsCommandOutput}.
   */
  paginateDescribeInstanceEventWindows(
    args?: DescribeInstanceEventWindowsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceEventWindowsCommandOutput, NonNullable<DescribeInstanceEventWindowsCommandOutput["InstanceEventWindows"]>[number]>;

  /**
   * @see {@link DescribeInstanceImageMetadataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceImageMetadataCommandOutput}.
   */
  paginateDescribeInstanceImageMetadata(
    args?: DescribeInstanceImageMetadataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceImageMetadataCommandOutput, NonNullable<DescribeInstanceImageMetadataCommandOutput["InstanceImageMetadata"]>[number]>;

  /**
   * @see {@link DescribeInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstancesCommandOutput}.
   */
  paginateDescribeInstances(
    args?: DescribeInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstancesCommandOutput, NonNullable<DescribeInstancesCommandOutput["Reservations"]>[number]>;

  /**
   * @see {@link DescribeInstanceStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceStatusCommandOutput}.
   */
  paginateDescribeInstanceStatus(
    args?: DescribeInstanceStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceStatusCommandOutput, NonNullable<DescribeInstanceStatusCommandOutput["InstanceStatuses"]>[number]>;

  /**
   * @see {@link DescribeInstanceTopologyCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceTopologyCommandOutput}.
   */
  paginateDescribeInstanceTopology(
    args?: DescribeInstanceTopologyCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceTopologyCommandOutput, NonNullable<DescribeInstanceTopologyCommandOutput["Instances"]>[number]>;

  /**
   * @see {@link DescribeInstanceTypeOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceTypeOfferingsCommandOutput}.
   */
  paginateDescribeInstanceTypeOfferings(
    args?: DescribeInstanceTypeOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceTypeOfferingsCommandOutput, NonNullable<DescribeInstanceTypeOfferingsCommandOutput["InstanceTypeOfferings"]>[number]>;

  /**
   * @see {@link DescribeInstanceTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInstanceTypesCommandOutput}.
   */
  paginateDescribeInstanceTypes(
    args?: DescribeInstanceTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInstanceTypesCommandOutput, NonNullable<DescribeInstanceTypesCommandOutput["InstanceTypes"]>[number]>;

  /**
   * @see {@link DescribeInternetGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeInternetGatewaysCommandOutput}.
   */
  paginateDescribeInternetGateways(
    args?: DescribeInternetGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeInternetGatewaysCommandOutput, NonNullable<DescribeInternetGatewaysCommandOutput["InternetGateways"]>[number]>;

  /**
   * @see {@link DescribeIpamPoolAllocationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamPoolAllocationsCommandOutput}.
   */
  paginateDescribeIpamPoolAllocations(
    args?: DescribeIpamPoolAllocationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamPoolAllocationsCommandOutput, NonNullable<DescribeIpamPoolAllocationsCommandOutput["IpamPoolAllocations"]>[number]>;

  /**
   * @see {@link DescribeIpamPoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamPoolsCommandOutput}.
   */
  paginateDescribeIpamPools(
    args?: DescribeIpamPoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamPoolsCommandOutput, NonNullable<DescribeIpamPoolsCommandOutput["IpamPools"]>[number]>;

  /**
   * @see {@link DescribeIpamPrefixListResolversCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamPrefixListResolversCommandOutput}.
   */
  paginateDescribeIpamPrefixListResolvers(
    args?: DescribeIpamPrefixListResolversCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamPrefixListResolversCommandOutput, NonNullable<DescribeIpamPrefixListResolversCommandOutput["IpamPrefixListResolvers"]>[number]>;

  /**
   * @see {@link DescribeIpamPrefixListResolverTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamPrefixListResolverTargetsCommandOutput}.
   */
  paginateDescribeIpamPrefixListResolverTargets(
    args?: DescribeIpamPrefixListResolverTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamPrefixListResolverTargetsCommandOutput, NonNullable<DescribeIpamPrefixListResolverTargetsCommandOutput["IpamPrefixListResolverTargets"]>[number]>;

  /**
   * @see {@link DescribeIpamResourceDiscoveriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamResourceDiscoveriesCommandOutput}.
   */
  paginateDescribeIpamResourceDiscoveries(
    args?: DescribeIpamResourceDiscoveriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamResourceDiscoveriesCommandOutput, NonNullable<DescribeIpamResourceDiscoveriesCommandOutput["IpamResourceDiscoveries"]>[number]>;

  /**
   * @see {@link DescribeIpamResourceDiscoveryAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamResourceDiscoveryAssociationsCommandOutput}.
   */
  paginateDescribeIpamResourceDiscoveryAssociations(
    args?: DescribeIpamResourceDiscoveryAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamResourceDiscoveryAssociationsCommandOutput, NonNullable<DescribeIpamResourceDiscoveryAssociationsCommandOutput["IpamResourceDiscoveryAssociations"]>[number]>;

  /**
   * @see {@link DescribeIpamsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamsCommandOutput}.
   */
  paginateDescribeIpams(
    args?: DescribeIpamsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamsCommandOutput, NonNullable<DescribeIpamsCommandOutput["Ipams"]>[number]>;

  /**
   * @see {@link DescribeIpamScopesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpamScopesCommandOutput}.
   */
  paginateDescribeIpamScopes(
    args?: DescribeIpamScopesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpamScopesCommandOutput, NonNullable<DescribeIpamScopesCommandOutput["IpamScopes"]>[number]>;

  /**
   * @see {@link DescribeIpv6PoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeIpv6PoolsCommandOutput}.
   */
  paginateDescribeIpv6Pools(
    args?: DescribeIpv6PoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeIpv6PoolsCommandOutput, NonNullable<DescribeIpv6PoolsCommandOutput["Ipv6Pools"]>[number]>;

  /**
   * @see {@link DescribeLaunchTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLaunchTemplatesCommandOutput}.
   */
  paginateDescribeLaunchTemplates(
    args?: DescribeLaunchTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLaunchTemplatesCommandOutput, NonNullable<DescribeLaunchTemplatesCommandOutput["LaunchTemplates"]>[number]>;

  /**
   * @see {@link DescribeLaunchTemplateVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLaunchTemplateVersionsCommandOutput}.
   */
  paginateDescribeLaunchTemplateVersions(
    args?: DescribeLaunchTemplateVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLaunchTemplateVersionsCommandOutput, NonNullable<DescribeLaunchTemplateVersionsCommandOutput["LaunchTemplateVersions"]>[number]>;

  /**
   * @see {@link DescribeLocalGatewayRouteTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLocalGatewayRouteTablesCommandOutput}.
   */
  paginateDescribeLocalGatewayRouteTables(
    args?: DescribeLocalGatewayRouteTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLocalGatewayRouteTablesCommandOutput, NonNullable<DescribeLocalGatewayRouteTablesCommandOutput["LocalGatewayRouteTables"]>[number]>;

  /**
   * @see {@link DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput}.
   */
  paginateDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations(
    args?: DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput, NonNullable<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsCommandOutput["LocalGatewayRouteTableVirtualInterfaceGroupAssociations"]>[number]>;

  /**
   * @see {@link DescribeLocalGatewayRouteTableVpcAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput}.
   */
  paginateDescribeLocalGatewayRouteTableVpcAssociations(
    args?: DescribeLocalGatewayRouteTableVpcAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput, NonNullable<DescribeLocalGatewayRouteTableVpcAssociationsCommandOutput["LocalGatewayRouteTableVpcAssociations"]>[number]>;

  /**
   * @see {@link DescribeLocalGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLocalGatewaysCommandOutput}.
   */
  paginateDescribeLocalGateways(
    args?: DescribeLocalGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLocalGatewaysCommandOutput, NonNullable<DescribeLocalGatewaysCommandOutput["LocalGateways"]>[number]>;

  /**
   * @see {@link DescribeLocalGatewayVirtualInterfaceGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput}.
   */
  paginateDescribeLocalGatewayVirtualInterfaceGroups(
    args?: DescribeLocalGatewayVirtualInterfaceGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput, NonNullable<DescribeLocalGatewayVirtualInterfaceGroupsCommandOutput["LocalGatewayVirtualInterfaceGroups"]>[number]>;

  /**
   * @see {@link DescribeLocalGatewayVirtualInterfacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeLocalGatewayVirtualInterfacesCommandOutput}.
   */
  paginateDescribeLocalGatewayVirtualInterfaces(
    args?: DescribeLocalGatewayVirtualInterfacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeLocalGatewayVirtualInterfacesCommandOutput, NonNullable<DescribeLocalGatewayVirtualInterfacesCommandOutput["LocalGatewayVirtualInterfaces"]>[number]>;

  /**
   * @see {@link DescribeMacHostsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMacHostsCommandOutput}.
   */
  paginateDescribeMacHosts(
    args?: DescribeMacHostsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMacHostsCommandOutput, NonNullable<DescribeMacHostsCommandOutput["MacHosts"]>[number]>;

  /**
   * @see {@link DescribeMacModificationTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMacModificationTasksCommandOutput}.
   */
  paginateDescribeMacModificationTasks(
    args?: DescribeMacModificationTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMacModificationTasksCommandOutput, NonNullable<DescribeMacModificationTasksCommandOutput["MacModificationTasks"]>[number]>;

  /**
   * @see {@link DescribeManagedPrefixListsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeManagedPrefixListsCommandOutput}.
   */
  paginateDescribeManagedPrefixLists(
    args?: DescribeManagedPrefixListsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeManagedPrefixListsCommandOutput, NonNullable<DescribeManagedPrefixListsCommandOutput["PrefixLists"]>[number]>;

  /**
   * @see {@link DescribeMetricCategoriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMetricCategoriesCommandOutput}.
   */
  paginateDescribeMetricCategories(
    args?: DescribeMetricCategoriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMetricCategoriesCommandOutput, NonNullable<DescribeMetricCategoriesCommandOutput["MetricCategories"]>[number]>;

  /**
   * @see {@link DescribeMovingAddressesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeMovingAddressesCommandOutput}.
   */
  paginateDescribeMovingAddresses(
    args?: DescribeMovingAddressesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeMovingAddressesCommandOutput, NonNullable<DescribeMovingAddressesCommandOutput["MovingAddressStatuses"]>[number]>;

  /**
   * @see {@link DescribeNatGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNatGatewaysCommandOutput}.
   */
  paginateDescribeNatGateways(
    args?: DescribeNatGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNatGatewaysCommandOutput, NonNullable<DescribeNatGatewaysCommandOutput["NatGateways"]>[number]>;

  /**
   * @see {@link DescribeNetworkAclsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkAclsCommandOutput}.
   */
  paginateDescribeNetworkAcls(
    args?: DescribeNetworkAclsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkAclsCommandOutput, NonNullable<DescribeNetworkAclsCommandOutput["NetworkAcls"]>[number]>;

  /**
   * @see {@link DescribeNetworkingFlexCostAllocationPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkingFlexCostAllocationPoliciesCommandOutput}.
   */
  paginateDescribeNetworkingFlexCostAllocationPolicies(
    args?: DescribeNetworkingFlexCostAllocationPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkingFlexCostAllocationPoliciesCommandOutput, NonNullable<DescribeNetworkingFlexCostAllocationPoliciesCommandOutput["FlexCostAllocationPolicies"]>[number]>;

  /**
   * @see {@link DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput}.
   */
  paginateDescribeNetworkingFlexCostAllocationPolicyAssociations(
    args?: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput, NonNullable<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput["FcaPolicyAssociations"]>[number]>;

  /**
   * @see {@link DescribeNetworkInsightsAccessScopeAnalysesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkInsightsAccessScopeAnalysesCommandOutput}.
   */
  paginateDescribeNetworkInsightsAccessScopeAnalyses(
    args?: DescribeNetworkInsightsAccessScopeAnalysesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput, NonNullable<DescribeNetworkInsightsAccessScopeAnalysesCommandOutput["NetworkInsightsAccessScopeAnalyses"]>[number]>;

  /**
   * @see {@link DescribeNetworkInsightsAccessScopesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkInsightsAccessScopesCommandOutput}.
   */
  paginateDescribeNetworkInsightsAccessScopes(
    args?: DescribeNetworkInsightsAccessScopesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkInsightsAccessScopesCommandOutput, NonNullable<DescribeNetworkInsightsAccessScopesCommandOutput["NetworkInsightsAccessScopes"]>[number]>;

  /**
   * @see {@link DescribeNetworkInsightsAnalysesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkInsightsAnalysesCommandOutput}.
   */
  paginateDescribeNetworkInsightsAnalyses(
    args?: DescribeNetworkInsightsAnalysesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkInsightsAnalysesCommandOutput, NonNullable<DescribeNetworkInsightsAnalysesCommandOutput["NetworkInsightsAnalyses"]>[number]>;

  /**
   * @see {@link DescribeNetworkInsightsPathsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkInsightsPathsCommandOutput}.
   */
  paginateDescribeNetworkInsightsPaths(
    args?: DescribeNetworkInsightsPathsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkInsightsPathsCommandOutput, NonNullable<DescribeNetworkInsightsPathsCommandOutput["NetworkInsightsPaths"]>[number]>;

  /**
   * @see {@link DescribeNetworkInterfacePermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkInterfacePermissionsCommandOutput}.
   */
  paginateDescribeNetworkInterfacePermissions(
    args?: DescribeNetworkInterfacePermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkInterfacePermissionsCommandOutput, NonNullable<DescribeNetworkInterfacePermissionsCommandOutput["NetworkInterfacePermissions"]>[number]>;

  /**
   * @see {@link DescribeNetworkInterfacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeNetworkInterfacesCommandOutput}.
   */
  paginateDescribeNetworkInterfaces(
    args?: DescribeNetworkInterfacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeNetworkInterfacesCommandOutput, NonNullable<DescribeNetworkInterfacesCommandOutput["NetworkInterfaces"]>[number]>;

  /**
   * @see {@link DescribePrefixListsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePrefixListsCommandOutput}.
   */
  paginateDescribePrefixLists(
    args?: DescribePrefixListsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribePrefixListsCommandOutput, NonNullable<DescribePrefixListsCommandOutput["PrefixLists"]>[number]>;

  /**
   * @see {@link DescribePrincipalIdFormatCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePrincipalIdFormatCommandOutput}.
   */
  paginateDescribePrincipalIdFormat(
    args?: DescribePrincipalIdFormatCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribePrincipalIdFormatCommandOutput, NonNullable<DescribePrincipalIdFormatCommandOutput["Principals"]>[number]>;

  /**
   * @see {@link DescribePublicIpv4PoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribePublicIpv4PoolsCommandOutput}.
   */
  paginateDescribePublicIpv4Pools(
    args?: DescribePublicIpv4PoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribePublicIpv4PoolsCommandOutput, NonNullable<DescribePublicIpv4PoolsCommandOutput["PublicIpv4Pools"]>[number]>;

  /**
   * @see {@link DescribeReplaceRootVolumeTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReplaceRootVolumeTasksCommandOutput}.
   */
  paginateDescribeReplaceRootVolumeTasks(
    args?: DescribeReplaceRootVolumeTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeReplaceRootVolumeTasksCommandOutput, NonNullable<DescribeReplaceRootVolumeTasksCommandOutput["ReplaceRootVolumeTasks"]>[number]>;

  /**
   * @see {@link DescribeReservedInstancesModificationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReservedInstancesModificationsCommandOutput}.
   */
  paginateDescribeReservedInstancesModifications(
    args?: DescribeReservedInstancesModificationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeReservedInstancesModificationsCommandOutput, NonNullable<DescribeReservedInstancesModificationsCommandOutput["ReservedInstancesModifications"]>[number]>;

  /**
   * @see {@link DescribeReservedInstancesOfferingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeReservedInstancesOfferingsCommandOutput}.
   */
  paginateDescribeReservedInstancesOfferings(
    args?: DescribeReservedInstancesOfferingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeReservedInstancesOfferingsCommandOutput, NonNullable<DescribeReservedInstancesOfferingsCommandOutput["ReservedInstancesOfferings"]>[number]>;

  /**
   * @see {@link DescribeRouteServerEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRouteServerEndpointsCommandOutput}.
   */
  paginateDescribeRouteServerEndpoints(
    args?: DescribeRouteServerEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRouteServerEndpointsCommandOutput, NonNullable<DescribeRouteServerEndpointsCommandOutput["RouteServerEndpoints"]>[number]>;

  /**
   * @see {@link DescribeRouteServerPeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRouteServerPeersCommandOutput}.
   */
  paginateDescribeRouteServerPeers(
    args?: DescribeRouteServerPeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRouteServerPeersCommandOutput, NonNullable<DescribeRouteServerPeersCommandOutput["RouteServerPeers"]>[number]>;

  /**
   * @see {@link DescribeRouteServersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRouteServersCommandOutput}.
   */
  paginateDescribeRouteServers(
    args?: DescribeRouteServersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRouteServersCommandOutput, NonNullable<DescribeRouteServersCommandOutput["RouteServers"]>[number]>;

  /**
   * @see {@link DescribeRouteTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeRouteTablesCommandOutput}.
   */
  paginateDescribeRouteTables(
    args?: DescribeRouteTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeRouteTablesCommandOutput, NonNullable<DescribeRouteTablesCommandOutput["RouteTables"]>[number]>;

  /**
   * @see {@link DescribeScheduledInstanceAvailabilityCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeScheduledInstanceAvailabilityCommandOutput}.
   */
  paginateDescribeScheduledInstanceAvailability(
    args: DescribeScheduledInstanceAvailabilityCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeScheduledInstanceAvailabilityCommandOutput, NonNullable<DescribeScheduledInstanceAvailabilityCommandOutput["ScheduledInstanceAvailabilitySet"]>[number]>;

  /**
   * @see {@link DescribeScheduledInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeScheduledInstancesCommandOutput}.
   */
  paginateDescribeScheduledInstances(
    args?: DescribeScheduledInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeScheduledInstancesCommandOutput, NonNullable<DescribeScheduledInstancesCommandOutput["ScheduledInstanceSet"]>[number]>;

  /**
   * @see {@link DescribeSecondaryInterfacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecondaryInterfacesCommandOutput}.
   */
  paginateDescribeSecondaryInterfaces(
    args?: DescribeSecondaryInterfacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecondaryInterfacesCommandOutput, NonNullable<DescribeSecondaryInterfacesCommandOutput["SecondaryInterfaces"]>[number]>;

  /**
   * @see {@link DescribeSecondaryNetworkAclAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecondaryNetworkAclAssociationsCommandOutput}.
   */
  paginateDescribeSecondaryNetworkAclAssociations(
    args?: DescribeSecondaryNetworkAclAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecondaryNetworkAclAssociationsCommandOutput, NonNullable<DescribeSecondaryNetworkAclAssociationsCommandOutput["SecondaryNetworkAclAssociations"]>[number]>;

  /**
   * @see {@link DescribeSecondaryNetworkAclEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecondaryNetworkAclEntriesCommandOutput}.
   */
  paginateDescribeSecondaryNetworkAclEntries(
    args?: DescribeSecondaryNetworkAclEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecondaryNetworkAclEntriesCommandOutput, NonNullable<DescribeSecondaryNetworkAclEntriesCommandOutput["SecondaryNetworkAclEntries"]>[number]>;

  /**
   * @see {@link DescribeSecondaryNetworkAclsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecondaryNetworkAclsCommandOutput}.
   */
  paginateDescribeSecondaryNetworkAcls(
    args?: DescribeSecondaryNetworkAclsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecondaryNetworkAclsCommandOutput, NonNullable<DescribeSecondaryNetworkAclsCommandOutput["SecondaryNetworkAcls"]>[number]>;

  /**
   * @see {@link DescribeSecondaryNetworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecondaryNetworksCommandOutput}.
   */
  paginateDescribeSecondaryNetworks(
    args?: DescribeSecondaryNetworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecondaryNetworksCommandOutput, NonNullable<DescribeSecondaryNetworksCommandOutput["SecondaryNetworks"]>[number]>;

  /**
   * @see {@link DescribeSecondarySubnetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecondarySubnetsCommandOutput}.
   */
  paginateDescribeSecondarySubnets(
    args?: DescribeSecondarySubnetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecondarySubnetsCommandOutput, NonNullable<DescribeSecondarySubnetsCommandOutput["SecondarySubnets"]>[number]>;

  /**
   * @see {@link DescribeSecurityGroupRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecurityGroupRulesCommandOutput}.
   */
  paginateDescribeSecurityGroupRules(
    args?: DescribeSecurityGroupRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecurityGroupRulesCommandOutput, NonNullable<DescribeSecurityGroupRulesCommandOutput["SecurityGroupRules"]>[number]>;

  /**
   * @see {@link DescribeSecurityGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecurityGroupsCommandOutput}.
   */
  paginateDescribeSecurityGroups(
    args?: DescribeSecurityGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecurityGroupsCommandOutput, NonNullable<DescribeSecurityGroupsCommandOutput["SecurityGroups"]>[number]>;

  /**
   * @see {@link DescribeSecurityGroupVpcAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSecurityGroupVpcAssociationsCommandOutput}.
   */
  paginateDescribeSecurityGroupVpcAssociations(
    args?: DescribeSecurityGroupVpcAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSecurityGroupVpcAssociationsCommandOutput, NonNullable<DescribeSecurityGroupVpcAssociationsCommandOutput["SecurityGroupVpcAssociations"]>[number]>;

  /**
   * @see {@link DescribeSnapshotsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapshotsCommandOutput}.
   */
  paginateDescribeSnapshots(
    args?: DescribeSnapshotsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapshotsCommandOutput, NonNullable<DescribeSnapshotsCommandOutput["Snapshots"]>[number]>;

  /**
   * @see {@link DescribeSnapshotTierStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSnapshotTierStatusCommandOutput}.
   */
  paginateDescribeSnapshotTierStatus(
    args?: DescribeSnapshotTierStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSnapshotTierStatusCommandOutput, NonNullable<DescribeSnapshotTierStatusCommandOutput["SnapshotTierStatuses"]>[number]>;

  /**
   * @see {@link DescribeSpotFleetRequestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSpotFleetRequestsCommandOutput}.
   */
  paginateDescribeSpotFleetRequests(
    args?: DescribeSpotFleetRequestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSpotFleetRequestsCommandOutput, NonNullable<DescribeSpotFleetRequestsCommandOutput["SpotFleetRequestConfigs"]>[number]>;

  /**
   * @see {@link DescribeSpotInstanceRequestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSpotInstanceRequestsCommandOutput}.
   */
  paginateDescribeSpotInstanceRequests(
    args?: DescribeSpotInstanceRequestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSpotInstanceRequestsCommandOutput, NonNullable<DescribeSpotInstanceRequestsCommandOutput["SpotInstanceRequests"]>[number]>;

  /**
   * @see {@link DescribeSpotPriceHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSpotPriceHistoryCommandOutput}.
   */
  paginateDescribeSpotPriceHistory(
    args?: DescribeSpotPriceHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSpotPriceHistoryCommandOutput, NonNullable<DescribeSpotPriceHistoryCommandOutput["SpotPriceHistory"]>[number]>;

  /**
   * @see {@link DescribeStaleSecurityGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStaleSecurityGroupsCommandOutput}.
   */
  paginateDescribeStaleSecurityGroups(
    args: DescribeStaleSecurityGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStaleSecurityGroupsCommandOutput, NonNullable<DescribeStaleSecurityGroupsCommandOutput["StaleSecurityGroupSet"]>[number]>;

  /**
   * @see {@link DescribeStoreImageTasksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeStoreImageTasksCommandOutput}.
   */
  paginateDescribeStoreImageTasks(
    args?: DescribeStoreImageTasksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeStoreImageTasksCommandOutput, NonNullable<DescribeStoreImageTasksCommandOutput["StoreImageTaskResults"]>[number]>;

  /**
   * @see {@link DescribeSubnetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeSubnetsCommandOutput}.
   */
  paginateDescribeSubnets(
    args?: DescribeSubnetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeSubnetsCommandOutput, NonNullable<DescribeSubnetsCommandOutput["Subnets"]>[number]>;

  /**
   * @see {@link DescribeTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTagsCommandOutput}.
   */
  paginateDescribeTags(
    args?: DescribeTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTagsCommandOutput, NonNullable<DescribeTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link DescribeTrafficMirrorFiltersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTrafficMirrorFiltersCommandOutput}.
   */
  paginateDescribeTrafficMirrorFilters(
    args?: DescribeTrafficMirrorFiltersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTrafficMirrorFiltersCommandOutput, NonNullable<DescribeTrafficMirrorFiltersCommandOutput["TrafficMirrorFilters"]>[number]>;

  /**
   * @see {@link DescribeTrafficMirrorSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTrafficMirrorSessionsCommandOutput}.
   */
  paginateDescribeTrafficMirrorSessions(
    args?: DescribeTrafficMirrorSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTrafficMirrorSessionsCommandOutput, NonNullable<DescribeTrafficMirrorSessionsCommandOutput["TrafficMirrorSessions"]>[number]>;

  /**
   * @see {@link DescribeTrafficMirrorTargetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTrafficMirrorTargetsCommandOutput}.
   */
  paginateDescribeTrafficMirrorTargets(
    args?: DescribeTrafficMirrorTargetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTrafficMirrorTargetsCommandOutput, NonNullable<DescribeTrafficMirrorTargetsCommandOutput["TrafficMirrorTargets"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayAttachmentsCommandOutput}.
   */
  paginateDescribeTransitGatewayAttachments(
    args?: DescribeTransitGatewayAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayAttachmentsCommandOutput, NonNullable<DescribeTransitGatewayAttachmentsCommandOutput["TransitGatewayAttachments"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayConnectPeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayConnectPeersCommandOutput}.
   */
  paginateDescribeTransitGatewayConnectPeers(
    args?: DescribeTransitGatewayConnectPeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayConnectPeersCommandOutput, NonNullable<DescribeTransitGatewayConnectPeersCommandOutput["TransitGatewayConnectPeers"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayConnectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayConnectsCommandOutput}.
   */
  paginateDescribeTransitGatewayConnects(
    args?: DescribeTransitGatewayConnectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayConnectsCommandOutput, NonNullable<DescribeTransitGatewayConnectsCommandOutput["TransitGatewayConnects"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayMulticastDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayMulticastDomainsCommandOutput}.
   */
  paginateDescribeTransitGatewayMulticastDomains(
    args?: DescribeTransitGatewayMulticastDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayMulticastDomainsCommandOutput, NonNullable<DescribeTransitGatewayMulticastDomainsCommandOutput["TransitGatewayMulticastDomains"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayPeeringAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayPeeringAttachmentsCommandOutput}.
   */
  paginateDescribeTransitGatewayPeeringAttachments(
    args?: DescribeTransitGatewayPeeringAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayPeeringAttachmentsCommandOutput, NonNullable<DescribeTransitGatewayPeeringAttachmentsCommandOutput["TransitGatewayPeeringAttachments"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayPolicyTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayPolicyTablesCommandOutput}.
   */
  paginateDescribeTransitGatewayPolicyTables(
    args?: DescribeTransitGatewayPolicyTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayPolicyTablesCommandOutput, NonNullable<DescribeTransitGatewayPolicyTablesCommandOutput["TransitGatewayPolicyTables"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayRouteTableAnnouncementsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayRouteTableAnnouncementsCommandOutput}.
   */
  paginateDescribeTransitGatewayRouteTableAnnouncements(
    args?: DescribeTransitGatewayRouteTableAnnouncementsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput, NonNullable<DescribeTransitGatewayRouteTableAnnouncementsCommandOutput["TransitGatewayRouteTableAnnouncements"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayRouteTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayRouteTablesCommandOutput}.
   */
  paginateDescribeTransitGatewayRouteTables(
    args?: DescribeTransitGatewayRouteTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayRouteTablesCommandOutput, NonNullable<DescribeTransitGatewayRouteTablesCommandOutput["TransitGatewayRouteTables"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewaysCommandOutput}.
   */
  paginateDescribeTransitGateways(
    args?: DescribeTransitGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewaysCommandOutput, NonNullable<DescribeTransitGatewaysCommandOutput["TransitGateways"]>[number]>;

  /**
   * @see {@link DescribeTransitGatewayVpcAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTransitGatewayVpcAttachmentsCommandOutput}.
   */
  paginateDescribeTransitGatewayVpcAttachments(
    args?: DescribeTransitGatewayVpcAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTransitGatewayVpcAttachmentsCommandOutput, NonNullable<DescribeTransitGatewayVpcAttachmentsCommandOutput["TransitGatewayVpcAttachments"]>[number]>;

  /**
   * @see {@link DescribeTrunkInterfaceAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTrunkInterfaceAssociationsCommandOutput}.
   */
  paginateDescribeTrunkInterfaceAssociations(
    args?: DescribeTrunkInterfaceAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTrunkInterfaceAssociationsCommandOutput, NonNullable<DescribeTrunkInterfaceAssociationsCommandOutput["InterfaceAssociations"]>[number]>;

  /**
   * @see {@link DescribeVerifiedAccessEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVerifiedAccessEndpointsCommandOutput}.
   */
  paginateDescribeVerifiedAccessEndpoints(
    args?: DescribeVerifiedAccessEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVerifiedAccessEndpointsCommandOutput, NonNullable<DescribeVerifiedAccessEndpointsCommandOutput["VerifiedAccessEndpoints"]>[number]>;

  /**
   * @see {@link DescribeVerifiedAccessGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVerifiedAccessGroupsCommandOutput}.
   */
  paginateDescribeVerifiedAccessGroups(
    args?: DescribeVerifiedAccessGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVerifiedAccessGroupsCommandOutput, NonNullable<DescribeVerifiedAccessGroupsCommandOutput["VerifiedAccessGroups"]>[number]>;

  /**
   * @see {@link DescribeVerifiedAccessInstanceLoggingConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput}.
   */
  paginateDescribeVerifiedAccessInstanceLoggingConfigurations(
    args?: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput, NonNullable<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput["LoggingConfigurations"]>[number]>;

  /**
   * @see {@link DescribeVerifiedAccessInstancesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVerifiedAccessInstancesCommandOutput}.
   */
  paginateDescribeVerifiedAccessInstances(
    args?: DescribeVerifiedAccessInstancesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVerifiedAccessInstancesCommandOutput, NonNullable<DescribeVerifiedAccessInstancesCommandOutput["VerifiedAccessInstances"]>[number]>;

  /**
   * @see {@link DescribeVerifiedAccessTrustProvidersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVerifiedAccessTrustProvidersCommandOutput}.
   */
  paginateDescribeVerifiedAccessTrustProviders(
    args?: DescribeVerifiedAccessTrustProvidersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVerifiedAccessTrustProvidersCommandOutput, NonNullable<DescribeVerifiedAccessTrustProvidersCommandOutput["VerifiedAccessTrustProviders"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGatewayAllowedAdvertisements(
    args?: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput["VirtualEdgeNetworkGatewayAllowedAdvertisements"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGatewayRoutes(
    args?: DescribeVirtualEdgeNetworkGatewayRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRoutesCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableAssociations(
    args?: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput["VirtualEdgeNetworkGatewayRouteTableAssociations"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableFib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableFibCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGatewayRouteTableRib(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTableRibCommandOutput["VirtualEdgeNetworkGatewayRoutes"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGatewayRouteTables(
    args?: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput["VirtualEdgeNetworkGatewayRouteTables"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkGatewaysCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkGateways(
    args?: DescribeVirtualEdgeNetworkGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkGatewaysCommandOutput, NonNullable<DescribeVirtualEdgeNetworkGatewaysCommandOutput["VirtualEdgeNetworkGateways"]>[number]>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkRouteServerPeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput}.
   */
  paginateDescribeVirtualEdgeNetworkRouteServerPeers(
    args?: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput, NonNullable<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput["VirtualEdgeNetworkRouteServerPeers"]>[number]>;

  /**
   * @see {@link DescribeVolumesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVolumesCommandOutput}.
   */
  paginateDescribeVolumes(
    args?: DescribeVolumesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVolumesCommandOutput, NonNullable<DescribeVolumesCommandOutput["Volumes"]>[number]>;

  /**
   * @see {@link DescribeVolumesModificationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVolumesModificationsCommandOutput}.
   */
  paginateDescribeVolumesModifications(
    args?: DescribeVolumesModificationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVolumesModificationsCommandOutput, NonNullable<DescribeVolumesModificationsCommandOutput["VolumesModifications"]>[number]>;

  /**
   * @see {@link DescribeVolumeStatusCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVolumeStatusCommandOutput}.
   */
  paginateDescribeVolumeStatus(
    args?: DescribeVolumeStatusCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVolumeStatusCommandOutput, NonNullable<DescribeVolumeStatusCommandOutput["VolumeStatuses"]>[number]>;

  /**
   * @see {@link DescribeVpcClassicLinkDnsSupportCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcClassicLinkDnsSupportCommandOutput}.
   */
  paginateDescribeVpcClassicLinkDnsSupport(
    args?: DescribeVpcClassicLinkDnsSupportCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcClassicLinkDnsSupportCommandOutput, NonNullable<DescribeVpcClassicLinkDnsSupportCommandOutput["Vpcs"]>[number]>;

  /**
   * @see {@link DescribeVpcEndpointConnectionNotificationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcEndpointConnectionNotificationsCommandOutput}.
   */
  paginateDescribeVpcEndpointConnectionNotifications(
    args?: DescribeVpcEndpointConnectionNotificationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcEndpointConnectionNotificationsCommandOutput, NonNullable<DescribeVpcEndpointConnectionNotificationsCommandOutput["ConnectionNotificationSet"]>[number]>;

  /**
   * @see {@link DescribeVpcEndpointConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcEndpointConnectionsCommandOutput}.
   */
  paginateDescribeVpcEndpointConnections(
    args?: DescribeVpcEndpointConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcEndpointConnectionsCommandOutput, NonNullable<DescribeVpcEndpointConnectionsCommandOutput["VpcEndpointConnections"]>[number]>;

  /**
   * @see {@link DescribeVpcEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcEndpointsCommandOutput}.
   */
  paginateDescribeVpcEndpoints(
    args?: DescribeVpcEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcEndpointsCommandOutput, NonNullable<DescribeVpcEndpointsCommandOutput["VpcEndpoints"]>[number]>;

  /**
   * @see {@link DescribeVpcEndpointServiceConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcEndpointServiceConfigurationsCommandOutput}.
   */
  paginateDescribeVpcEndpointServiceConfigurations(
    args?: DescribeVpcEndpointServiceConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcEndpointServiceConfigurationsCommandOutput, NonNullable<DescribeVpcEndpointServiceConfigurationsCommandOutput["ServiceConfigurations"]>[number]>;

  /**
   * @see {@link DescribeVpcEndpointServicePermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcEndpointServicePermissionsCommandOutput}.
   */
  paginateDescribeVpcEndpointServicePermissions(
    args: DescribeVpcEndpointServicePermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcEndpointServicePermissionsCommandOutput, NonNullable<DescribeVpcEndpointServicePermissionsCommandOutput["AllowedPrincipals"]>[number]>;

  /**
   * @see {@link DescribeVpcPeeringConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcPeeringConnectionsCommandOutput}.
   */
  paginateDescribeVpcPeeringConnections(
    args?: DescribeVpcPeeringConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcPeeringConnectionsCommandOutput, NonNullable<DescribeVpcPeeringConnectionsCommandOutput["VpcPeeringConnections"]>[number]>;

  /**
   * @see {@link DescribeVpcsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpcsCommandOutput}.
   */
  paginateDescribeVpcs(
    args?: DescribeVpcsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpcsCommandOutput, NonNullable<DescribeVpcsCommandOutput["Vpcs"]>[number]>;

  /**
   * @see {@link DescribeVpnConcentratorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeVpnConcentratorsCommandOutput}.
   */
  paginateDescribeVpnConcentrators(
    args?: DescribeVpnConcentratorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeVpnConcentratorsCommandOutput, NonNullable<DescribeVpnConcentratorsCommandOutput["VpnConcentrators"]>[number]>;

  /**
   * @see {@link GetAssociatedIpv6PoolCidrsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAssociatedIpv6PoolCidrsCommandOutput}.
   */
  paginateGetAssociatedIpv6PoolCidrs(
    args: GetAssociatedIpv6PoolCidrsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAssociatedIpv6PoolCidrsCommandOutput, NonNullable<GetAssociatedIpv6PoolCidrsCommandOutput["Ipv6CidrAssociations"]>[number]>;

  /**
   * @see {@link GetAwsNetworkPerformanceDataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetAwsNetworkPerformanceDataCommandOutput}.
   */
  paginateGetAwsNetworkPerformanceData(
    args?: GetAwsNetworkPerformanceDataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetAwsNetworkPerformanceDataCommandOutput, NonNullable<GetAwsNetworkPerformanceDataCommandOutput["DataResponses"]>[number]>;

  /**
   * @see {@link GetCapacityManagerMetricDataCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCapacityManagerMetricDataCommandOutput}.
   */
  paginateGetCapacityManagerMetricData(
    args: GetCapacityManagerMetricDataCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCapacityManagerMetricDataCommandOutput, NonNullable<GetCapacityManagerMetricDataCommandOutput["MetricDataResults"]>[number]>;

  /**
   * @see {@link GetCapacityManagerMetricDimensionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCapacityManagerMetricDimensionsCommandOutput}.
   */
  paginateGetCapacityManagerMetricDimensions(
    args: GetCapacityManagerMetricDimensionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCapacityManagerMetricDimensionsCommandOutput, NonNullable<GetCapacityManagerMetricDimensionsCommandOutput["MetricDimensionResults"]>[number]>;

  /**
   * @see {@link GetCapacityManagerMonitoredTagKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCapacityManagerMonitoredTagKeysCommandOutput}.
   */
  paginateGetCapacityManagerMonitoredTagKeys(
    args?: GetCapacityManagerMonitoredTagKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCapacityManagerMonitoredTagKeysCommandOutput, NonNullable<GetCapacityManagerMonitoredTagKeysCommandOutput["CapacityManagerTagKeys"]>[number]>;

  /**
   * @see {@link GetGroupsForCapacityReservationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetGroupsForCapacityReservationCommandOutput}.
   */
  paginateGetGroupsForCapacityReservation(
    args: GetGroupsForCapacityReservationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetGroupsForCapacityReservationCommandOutput, NonNullable<GetGroupsForCapacityReservationCommandOutput["CapacityReservationGroups"]>[number]>;

  /**
   * @see {@link GetImageFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetImageFindingsCommandOutput}.
   */
  paginateGetImageFindings(
    args: GetImageFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetImageFindingsCommandOutput, NonNullable<GetImageFindingsCommandOutput["ImageFindings"]>[number]>;

  /**
   * @see {@link GetInstanceTypesFromInstanceRequirementsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetInstanceTypesFromInstanceRequirementsCommandOutput}.
   */
  paginateGetInstanceTypesFromInstanceRequirements(
    args: GetInstanceTypesFromInstanceRequirementsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetInstanceTypesFromInstanceRequirementsCommandOutput, NonNullable<GetInstanceTypesFromInstanceRequirementsCommandOutput["InstanceTypes"]>[number]>;

  /**
   * @see {@link GetIpamAddressHistoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamAddressHistoryCommandOutput}.
   */
  paginateGetIpamAddressHistory(
    args: GetIpamAddressHistoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamAddressHistoryCommandOutput, NonNullable<GetIpamAddressHistoryCommandOutput["HistoryRecords"]>[number]>;

  /**
   * @see {@link GetIpamDiscoveredAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamDiscoveredAccountsCommandOutput}.
   */
  paginateGetIpamDiscoveredAccounts(
    args: GetIpamDiscoveredAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamDiscoveredAccountsCommandOutput, NonNullable<GetIpamDiscoveredAccountsCommandOutput["IpamDiscoveredAccounts"]>[number]>;

  /**
   * @see {@link GetIpamDiscoveredResourceCidrsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamDiscoveredResourceCidrsCommandOutput}.
   */
  paginateGetIpamDiscoveredResourceCidrs(
    args: GetIpamDiscoveredResourceCidrsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamDiscoveredResourceCidrsCommandOutput, NonNullable<GetIpamDiscoveredResourceCidrsCommandOutput["IpamDiscoveredResourceCidrs"]>[number]>;

  /**
   * @see {@link GetIpamPoolAllocationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamPoolAllocationsCommandOutput}.
   */
  paginateGetIpamPoolAllocations(
    args: GetIpamPoolAllocationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamPoolAllocationsCommandOutput, NonNullable<GetIpamPoolAllocationsCommandOutput["IpamPoolAllocations"]>[number]>;

  /**
   * @see {@link GetIpamPoolCidrsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamPoolCidrsCommandOutput}.
   */
  paginateGetIpamPoolCidrs(
    args: GetIpamPoolCidrsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamPoolCidrsCommandOutput, NonNullable<GetIpamPoolCidrsCommandOutput["IpamPoolCidrs"]>[number]>;

  /**
   * @see {@link GetIpamPrefixListResolverRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamPrefixListResolverRulesCommandOutput}.
   */
  paginateGetIpamPrefixListResolverRules(
    args: GetIpamPrefixListResolverRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamPrefixListResolverRulesCommandOutput, NonNullable<GetIpamPrefixListResolverRulesCommandOutput["Rules"]>[number]>;

  /**
   * @see {@link GetIpamPrefixListResolverVersionEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamPrefixListResolverVersionEntriesCommandOutput}.
   */
  paginateGetIpamPrefixListResolverVersionEntries(
    args: GetIpamPrefixListResolverVersionEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamPrefixListResolverVersionEntriesCommandOutput, NonNullable<GetIpamPrefixListResolverVersionEntriesCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link GetIpamPrefixListResolverVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamPrefixListResolverVersionsCommandOutput}.
   */
  paginateGetIpamPrefixListResolverVersions(
    args: GetIpamPrefixListResolverVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamPrefixListResolverVersionsCommandOutput, NonNullable<GetIpamPrefixListResolverVersionsCommandOutput["IpamPrefixListResolverVersions"]>[number]>;

  /**
   * @see {@link GetIpamResourceCidrsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetIpamResourceCidrsCommandOutput}.
   */
  paginateGetIpamResourceCidrs(
    args: GetIpamResourceCidrsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetIpamResourceCidrsCommandOutput, NonNullable<GetIpamResourceCidrsCommandOutput["IpamResourceCidrs"]>[number]>;

  /**
   * @see {@link GetManagedPrefixListAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetManagedPrefixListAssociationsCommandOutput}.
   */
  paginateGetManagedPrefixListAssociations(
    args: GetManagedPrefixListAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetManagedPrefixListAssociationsCommandOutput, NonNullable<GetManagedPrefixListAssociationsCommandOutput["PrefixListAssociations"]>[number]>;

  /**
   * @see {@link GetManagedPrefixListEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetManagedPrefixListEntriesCommandOutput}.
   */
  paginateGetManagedPrefixListEntries(
    args: GetManagedPrefixListEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetManagedPrefixListEntriesCommandOutput, NonNullable<GetManagedPrefixListEntriesCommandOutput["Entries"]>[number]>;

  /**
   * @see {@link GetNetworkInsightsAccessScopeAnalysisFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput}.
   */
  paginateGetNetworkInsightsAccessScopeAnalysisFindings(
    args: GetNetworkInsightsAccessScopeAnalysisFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput, NonNullable<GetNetworkInsightsAccessScopeAnalysisFindingsCommandOutput["AnalysisFindings"]>[number]>;

  /**
   * @see {@link GetSecurityGroupsForVpcCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSecurityGroupsForVpcCommandOutput}.
   */
  paginateGetSecurityGroupsForVpc(
    args: GetSecurityGroupsForVpcCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSecurityGroupsForVpcCommandOutput, NonNullable<GetSecurityGroupsForVpcCommandOutput["SecurityGroupForVpcs"]>[number]>;

  /**
   * @see {@link GetSpotPlacementScoresCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSpotPlacementScoresCommandOutput}.
   */
  paginateGetSpotPlacementScores(
    args: GetSpotPlacementScoresCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSpotPlacementScoresCommandOutput, NonNullable<GetSpotPlacementScoresCommandOutput["SpotPlacementScores"]>[number]>;

  /**
   * @see {@link GetTransitGatewayAttachmentPropagationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayAttachmentPropagationsCommandOutput}.
   */
  paginateGetTransitGatewayAttachmentPropagations(
    args: GetTransitGatewayAttachmentPropagationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayAttachmentPropagationsCommandOutput, NonNullable<GetTransitGatewayAttachmentPropagationsCommandOutput["TransitGatewayAttachmentPropagations"]>[number]>;

  /**
   * @see {@link GetTransitGatewayMulticastDomainAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayMulticastDomainAssociationsCommandOutput}.
   */
  paginateGetTransitGatewayMulticastDomainAssociations(
    args: GetTransitGatewayMulticastDomainAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayMulticastDomainAssociationsCommandOutput, NonNullable<GetTransitGatewayMulticastDomainAssociationsCommandOutput["MulticastDomainAssociations"]>[number]>;

  /**
   * @see {@link GetTransitGatewayPolicyTableAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayPolicyTableAssociationsCommandOutput}.
   */
  paginateGetTransitGatewayPolicyTableAssociations(
    args: GetTransitGatewayPolicyTableAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayPolicyTableAssociationsCommandOutput, NonNullable<GetTransitGatewayPolicyTableAssociationsCommandOutput["Associations"]>[number]>;

  /**
   * @see {@link GetTransitGatewayPolicyTableEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayPolicyTableEntriesCommandOutput}.
   */
  paginateGetTransitGatewayPolicyTableEntries(
    args: GetTransitGatewayPolicyTableEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayPolicyTableEntriesCommandOutput, NonNullable<GetTransitGatewayPolicyTableEntriesCommandOutput["TransitGatewayPolicyTableEntries"]>[number]>;

  /**
   * @see {@link GetTransitGatewayPrefixListReferencesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayPrefixListReferencesCommandOutput}.
   */
  paginateGetTransitGatewayPrefixListReferences(
    args: GetTransitGatewayPrefixListReferencesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayPrefixListReferencesCommandOutput, NonNullable<GetTransitGatewayPrefixListReferencesCommandOutput["TransitGatewayPrefixListReferences"]>[number]>;

  /**
   * @see {@link GetTransitGatewayRouteTableAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayRouteTableAssociationsCommandOutput}.
   */
  paginateGetTransitGatewayRouteTableAssociations(
    args: GetTransitGatewayRouteTableAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayRouteTableAssociationsCommandOutput, NonNullable<GetTransitGatewayRouteTableAssociationsCommandOutput["Associations"]>[number]>;

  /**
   * @see {@link GetTransitGatewayRouteTablePropagationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayRouteTablePropagationsCommandOutput}.
   */
  paginateGetTransitGatewayRouteTablePropagations(
    args: GetTransitGatewayRouteTablePropagationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayRouteTablePropagationsCommandOutput, NonNullable<GetTransitGatewayRouteTablePropagationsCommandOutput["TransitGatewayRouteTablePropagations"]>[number]>;

  /**
   * @see {@link GetVpnConnectionDeviceTypesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetVpnConnectionDeviceTypesCommandOutput}.
   */
  paginateGetVpnConnectionDeviceTypes(
    args?: GetVpnConnectionDeviceTypesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetVpnConnectionDeviceTypesCommandOutput, NonNullable<GetVpnConnectionDeviceTypesCommandOutput["VpnConnectionDeviceTypes"]>[number]>;

  /**
   * @see {@link ListImagesInRecycleBinCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImagesInRecycleBinCommandOutput}.
   */
  paginateListImagesInRecycleBin(
    args?: ListImagesInRecycleBinCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListImagesInRecycleBinCommandOutput, NonNullable<ListImagesInRecycleBinCommandOutput["Images"]>[number]>;

  /**
   * @see {@link ListSnapshotsInRecycleBinCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSnapshotsInRecycleBinCommandOutput}.
   */
  paginateListSnapshotsInRecycleBin(
    args?: ListSnapshotsInRecycleBinCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSnapshotsInRecycleBinCommandOutput, NonNullable<ListSnapshotsInRecycleBinCommandOutput["Snapshots"]>[number]>;

  /**
   * @see {@link SearchLocalGatewayRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchLocalGatewayRoutesCommandOutput}.
   */
  paginateSearchLocalGatewayRoutes(
    args: SearchLocalGatewayRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchLocalGatewayRoutesCommandOutput, NonNullable<SearchLocalGatewayRoutesCommandOutput["Routes"]>[number]>;

  /**
   * @see {@link SearchTransitGatewayMulticastGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchTransitGatewayMulticastGroupsCommandOutput}.
   */
  paginateSearchTransitGatewayMulticastGroups(
    args: SearchTransitGatewayMulticastGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchTransitGatewayMulticastGroupsCommandOutput, NonNullable<SearchTransitGatewayMulticastGroupsCommandOutput["MulticastGroups"]>[number]>;

  /**
   * @see {@link SearchTransitGatewayRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchTransitGatewayRoutesCommandOutput}.
   */
  paginateSearchTransitGatewayRoutes(
    args: SearchTransitGatewayRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchTransitGatewayRoutesCommandOutput, NonNullable<SearchTransitGatewayRoutesCommandOutput["Routes"]>[number]>;

  /**
   * @see {@link DescribeBundleTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilBundleTaskComplete(
    args: DescribeBundleTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeBundleTasksCommandOutput>>;

  /**
   * @see {@link DescribeConversionTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConversionTaskCancelled(
    args: DescribeConversionTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeConversionTasksCommandOutput>>;

  /**
   * @see {@link DescribeConversionTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConversionTaskCompleted(
    args: DescribeConversionTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeConversionTasksCommandOutput>>;

  /**
   * @see {@link DescribeConversionTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilConversionTaskDeleted(
    args: DescribeConversionTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeConversionTasksCommandOutput>>;

  /**
   * @see {@link DescribeCustomerGatewaysCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCustomerGatewayAvailable(
    args: DescribeCustomerGatewaysCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeCustomerGatewaysCommandOutput>>;

  /**
   * @see {@link DescribeExportTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilExportTaskCancelled(
    args: DescribeExportTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeExportTasksCommandOutput>>;

  /**
   * @see {@link DescribeExportTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilExportTaskCompleted(
    args: DescribeExportTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeExportTasksCommandOutput>>;

  /**
   * @see {@link DescribeImagesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageAvailable(
    args: DescribeImagesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeImagesCommandOutput>>;

  /**
   * @see {@link DescribeImagesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageExists(
    args: DescribeImagesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeImagesCommandOutput>>;

  /**
   * @see {@link DescribeImageUsageReportsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilImageUsageReportAvailable(
    args: DescribeImageUsageReportsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeImageUsageReportsCommandOutput>>;

  /**
   * @see {@link DescribeImportSnapshotTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSnapshotImported(
    args: DescribeImportSnapshotTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeImportSnapshotTasksCommandOutput>>;

  /**
   * @see {@link DescribeInstancesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInstanceExists(
    args: DescribeInstancesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInstancesCommandOutput>>;

  /**
   * @see {@link DescribeInstancesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInstanceRunning(
    args: DescribeInstancesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInstancesCommandOutput>>;

  /**
   * @see {@link DescribeInstancesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInstanceStopped(
    args: DescribeInstancesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInstancesCommandOutput>>;

  /**
   * @see {@link DescribeInstancesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInstanceTerminated(
    args: DescribeInstancesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInstancesCommandOutput>>;

  /**
   * @see {@link DescribeInstanceStatusCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInstanceStatusOk(
    args: DescribeInstanceStatusCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInstanceStatusCommandOutput>>;

  /**
   * @see {@link DescribeInstanceStatusCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSystemStatusOk(
    args: DescribeInstanceStatusCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInstanceStatusCommandOutput>>;

  /**
   * @see {@link DescribeInternetGatewaysCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInternetGatewayExists(
    args: DescribeInternetGatewaysCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeInternetGatewaysCommandOutput>>;

  /**
   * @see {@link DescribeKeyPairsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilKeyPairExists(
    args: DescribeKeyPairsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeKeyPairsCommandOutput>>;

  /**
   * @see {@link DescribeNatGatewaysCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNatGatewayAvailable(
    args: DescribeNatGatewaysCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeNatGatewaysCommandOutput>>;

  /**
   * @see {@link DescribeNatGatewaysCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNatGatewayDeleted(
    args: DescribeNatGatewaysCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeNatGatewaysCommandOutput | EC2ServiceException>>;

  /**
   * @see {@link DescribeNetworkInterfacesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilNetworkInterfaceAvailable(
    args: DescribeNetworkInterfacesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeNetworkInterfacesCommandOutput>>;

  /**
   * @see {@link DescribeSecondaryNetworkAclAssociationsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondaryNetworkAclAssociationCreateComplete(
    args: DescribeSecondaryNetworkAclAssociationsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondaryNetworkAclAssociationsCommandOutput>>;

  /**
   * @see {@link DescribeSecondaryNetworkAclAssociationsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondaryNetworkAclAssociationDeleteComplete(
    args: DescribeSecondaryNetworkAclAssociationsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondaryNetworkAclAssociationsCommandOutput>>;

  /**
   * @see {@link DescribeSecondaryNetworkAclsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondaryNetworkAclCreateComplete(
    args: DescribeSecondaryNetworkAclsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondaryNetworkAclsCommandOutput>>;

  /**
   * @see {@link DescribeSecondaryNetworkAclsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondaryNetworkAclDeleteComplete(
    args: DescribeSecondaryNetworkAclsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondaryNetworkAclsCommandOutput>>;

  /**
   * @see {@link DescribeSecondaryNetworksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondaryNetworkCreateComplete(
    args: DescribeSecondaryNetworksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondaryNetworksCommandOutput>>;

  /**
   * @see {@link DescribeSecondaryNetworksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondaryNetworkDeleteComplete(
    args: DescribeSecondaryNetworksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondaryNetworksCommandOutput>>;

  /**
   * @see {@link DescribeSecondarySubnetsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondarySubnetCreateComplete(
    args: DescribeSecondarySubnetsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondarySubnetsCommandOutput>>;

  /**
   * @see {@link DescribeSecondarySubnetsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecondarySubnetDeleteComplete(
    args: DescribeSecondarySubnetsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecondarySubnetsCommandOutput>>;

  /**
   * @see {@link DescribeSecurityGroupsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecurityGroupExists(
    args: DescribeSecurityGroupsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecurityGroupsCommandOutput>>;

  /**
   * @see {@link DescribeSecurityGroupVpcAssociationsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecurityGroupVpcAssociationAssociated(
    args: DescribeSecurityGroupVpcAssociationsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecurityGroupVpcAssociationsCommandOutput>>;

  /**
   * @see {@link DescribeSecurityGroupVpcAssociationsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSecurityGroupVpcAssociationDisassociated(
    args: DescribeSecurityGroupVpcAssociationsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSecurityGroupVpcAssociationsCommandOutput>>;

  /**
   * @see {@link DescribeSnapshotsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSnapshotCompleted(
    args: DescribeSnapshotsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSnapshotsCommandOutput>>;

  /**
   * @see {@link DescribeSpotInstanceRequestsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSpotInstanceRequestFulfilled(
    args: DescribeSpotInstanceRequestsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSpotInstanceRequestsCommandOutput>>;

  /**
   * @see {@link DescribeStoreImageTasksCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilStoreImageTaskComplete(
    args: DescribeStoreImageTasksCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeStoreImageTasksCommandOutput>>;

  /**
   * @see {@link DescribeSubnetsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilSubnetAvailable(
    args: DescribeSubnetsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeSubnetsCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkGatewayRouteTableAssociationCreateComplete(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkGatewayRouteTableAssociationDeleteComplete(
    args: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkGatewayRouteTableCreateComplete(
    args: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkGatewayRouteTableDeleteComplete(
    args: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewaysCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkGatewayCreateComplete(
    args: DescribeVirtualEdgeNetworkGatewaysCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkGatewaysCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkGatewaysCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkGatewayDeleteComplete(
    args: DescribeVirtualEdgeNetworkGatewaysCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkGatewaysCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkRouteServerPeersCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkRouteServerPeerCreateComplete(
    args: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput>>;

  /**
   * @see {@link DescribeVirtualEdgeNetworkRouteServerPeersCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVirtualEdgeNetworkRouteServerPeerDeleteComplete(
    args: DescribeVirtualEdgeNetworkRouteServerPeersCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVirtualEdgeNetworkRouteServerPeersCommandOutput>>;

  /**
   * @see {@link DescribeVolumesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVolumeAvailable(
    args: DescribeVolumesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVolumesCommandOutput>>;

  /**
   * @see {@link DescribeVolumesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVolumeDeleted(
    args: DescribeVolumesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVolumesCommandOutput | EC2ServiceException>>;

  /**
   * @see {@link DescribeVolumesCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVolumeInUse(
    args: DescribeVolumesCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVolumesCommandOutput>>;

  /**
   * @see {@link DescribeVpcPeeringConnectionsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVpcPeeringConnectionDeleted(
    args: DescribeVpcPeeringConnectionsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVpcPeeringConnectionsCommandOutput | EC2ServiceException>>;

  /**
   * @see {@link DescribeVpcPeeringConnectionsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVpcPeeringConnectionExists(
    args: DescribeVpcPeeringConnectionsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVpcPeeringConnectionsCommandOutput>>;

  /**
   * @see {@link DescribeVpcsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVpcAvailable(
    args: DescribeVpcsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVpcsCommandOutput>>;

  /**
   * @see {@link DescribeVpcsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVpcExists(
    args: DescribeVpcsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVpcsCommandOutput>>;

  /**
   * @see {@link DescribeVpnConnectionsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVpnConnectionAvailable(
    args: DescribeVpnConnectionsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVpnConnectionsCommandOutput>>;

  /**
   * @see {@link DescribeVpnConnectionsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilVpnConnectionDeleted(
    args: DescribeVpnConnectionsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<DescribeVpnConnectionsCommandOutput>>;

  /**
   * @see {@link GetPasswordDataCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilPasswordDataAvailable(
    args: GetPasswordDataCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<EC2>, "client">
  ): Promise<WaiterResult<GetPasswordDataCommandOutput>>;
}

/**
 * Amazon Elastic Compute Cloud
 *
 * This is the *Amazon EC2 API Reference*. It provides descriptions, API request parameters, and the XML response for each of the Amazon
 * EC2 Query API actions. Note that the Amazon EC2 API includes actions for Amazon EC2 plus additional services, such as Amazon EBS and
 * Amazon VPC.
 *
 * **Learn more**
 *
 * - To learn about using the Query API, see [Using the API for Amazon
 *   EC2](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-low-level-api.html).
 * - To learn about the permissions required to call an Amazon EC2 API action, see [Actions, resources, and condition keys for Amazon
 *   EC2](https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonec2.html).
 * - To get the list of API actions by service and resource, see [Actions by
 *   service](https://docs.aws.amazon.com/ec2/latest/devguide/OperationList-query.html).
 * - To get the alphabetical list of API actions, see .
 * - To get descriptions of the API error codes, see [Error codes for the Amazon EC2
 *   API](https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html).
 *
 * Alternatively, use one of the following methods to access the Amazon EC2 API, instead of using the Query API directly:
 *
 * - [Amazon Web Services CLI Command Reference - ec2 commands](https://docs.aws.amazon.com/cli/latest/reference/ec2/)
 * - [CloudFormation - Amazon EC2 resource type
 *   reference](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/AWS_EC2.html)
 * - [Amazon Web Services Tools for PowerShell Cmdlet Reference - Amazon EC2
 *   cmdlets](https://docs.aws.amazon.com/powershell/v5/reference/items/EC2_cmdlets.html)
 * - [Amazon Web Services SDKs](https://builder.aws.com/build/tools)
 *
 * @public
 */
export class EC2 extends EC2Client implements EC2 {}
createAggregatedClient(commands, EC2, { paginators, waiters });
