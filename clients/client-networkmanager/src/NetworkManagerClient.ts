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
  defaultNetworkManagerHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type { AcceptAttachmentCommandInput, AcceptAttachmentCommandOutput } from "./commands/AcceptAttachmentCommand";
import type {
  AssociateConnectPeerCommandInput,
  AssociateConnectPeerCommandOutput,
} from "./commands/AssociateConnectPeerCommand";
import type {
  AssociateContextStoreCommandInput,
  AssociateContextStoreCommandOutput,
} from "./commands/AssociateContextStoreCommand";
import type {
  AssociateCustomerGatewayCommandInput,
  AssociateCustomerGatewayCommandOutput,
} from "./commands/AssociateCustomerGatewayCommand";
import type { AssociateLinkCommandInput, AssociateLinkCommandOutput } from "./commands/AssociateLinkCommand";
import type {
  AssociateNetworkScopePrincipalCommandInput,
  AssociateNetworkScopePrincipalCommandOutput,
} from "./commands/AssociateNetworkScopePrincipalCommand";
import type {
  AssociateTransitGatewayConnectPeerCommandInput,
  AssociateTransitGatewayConnectPeerCommandOutput,
} from "./commands/AssociateTransitGatewayConnectPeerCommand";
import type {
  CreateConnectAttachmentCommandInput,
  CreateConnectAttachmentCommandOutput,
} from "./commands/CreateConnectAttachmentCommand";
import type { CreateConnectionCommandInput, CreateConnectionCommandOutput } from "./commands/CreateConnectionCommand";
import type {
  CreateConnectPeerCommandInput,
  CreateConnectPeerCommandOutput,
} from "./commands/CreateConnectPeerCommand";
import type {
  CreateContextStoreCommandInput,
  CreateContextStoreCommandOutput,
} from "./commands/CreateContextStoreCommand";
import type {
  CreateCoreNetworkCommandInput,
  CreateCoreNetworkCommandOutput,
} from "./commands/CreateCoreNetworkCommand";
import type {
  CreateCoreNetworkPrefixListAssociationCommandInput,
  CreateCoreNetworkPrefixListAssociationCommandOutput,
} from "./commands/CreateCoreNetworkPrefixListAssociationCommand";
import type { CreateDeviceCommandInput, CreateDeviceCommandOutput } from "./commands/CreateDeviceCommand";
import type {
  CreateDirectConnectGatewayAttachmentCommandInput,
  CreateDirectConnectGatewayAttachmentCommandOutput,
} from "./commands/CreateDirectConnectGatewayAttachmentCommand";
import type {
  CreateGlobalNetworkCommandInput,
  CreateGlobalNetworkCommandOutput,
} from "./commands/CreateGlobalNetworkCommand";
import type { CreateLinkCommandInput, CreateLinkCommandOutput } from "./commands/CreateLinkCommand";
import type {
  CreateNetworkScopeCommandInput,
  CreateNetworkScopeCommandOutput,
} from "./commands/CreateNetworkScopeCommand";
import type { CreateSiteCommandInput, CreateSiteCommandOutput } from "./commands/CreateSiteCommand";
import type {
  CreateSiteToSiteVpnAttachmentCommandInput,
  CreateSiteToSiteVpnAttachmentCommandOutput,
} from "./commands/CreateSiteToSiteVpnAttachmentCommand";
import type {
  CreateSseConnectAttachmentCommandInput,
  CreateSseConnectAttachmentCommandOutput,
} from "./commands/CreateSseConnectAttachmentCommand";
import type { CreateSseConnectCommandInput, CreateSseConnectCommandOutput } from "./commands/CreateSseConnectCommand";
import type {
  CreateSseConnectTransitGatewayAttachmentCommandInput,
  CreateSseConnectTransitGatewayAttachmentCommandOutput,
} from "./commands/CreateSseConnectTransitGatewayAttachmentCommand";
import type {
  CreateTransitGatewayPeeringCommandInput,
  CreateTransitGatewayPeeringCommandOutput,
} from "./commands/CreateTransitGatewayPeeringCommand";
import type {
  CreateTransitGatewayRouteTableAttachmentCommandInput,
  CreateTransitGatewayRouteTableAttachmentCommandOutput,
} from "./commands/CreateTransitGatewayRouteTableAttachmentCommand";
import type {
  CreateVpcAttachmentCommandInput,
  CreateVpcAttachmentCommandOutput,
} from "./commands/CreateVpcAttachmentCommand";
import type { DeleteAttachmentCommandInput, DeleteAttachmentCommandOutput } from "./commands/DeleteAttachmentCommand";
import type { DeleteConnectionCommandInput, DeleteConnectionCommandOutput } from "./commands/DeleteConnectionCommand";
import type {
  DeleteConnectPeerCommandInput,
  DeleteConnectPeerCommandOutput,
} from "./commands/DeleteConnectPeerCommand";
import type {
  DeleteContextStoreCommandInput,
  DeleteContextStoreCommandOutput,
} from "./commands/DeleteContextStoreCommand";
import type {
  DeleteCoreNetworkCommandInput,
  DeleteCoreNetworkCommandOutput,
} from "./commands/DeleteCoreNetworkCommand";
import type {
  DeleteCoreNetworkPolicyVersionCommandInput,
  DeleteCoreNetworkPolicyVersionCommandOutput,
} from "./commands/DeleteCoreNetworkPolicyVersionCommand";
import type {
  DeleteCoreNetworkPrefixListAssociationCommandInput,
  DeleteCoreNetworkPrefixListAssociationCommandOutput,
} from "./commands/DeleteCoreNetworkPrefixListAssociationCommand";
import type { DeleteDeviceCommandInput, DeleteDeviceCommandOutput } from "./commands/DeleteDeviceCommand";
import type {
  DeleteGlobalNetworkCommandInput,
  DeleteGlobalNetworkCommandOutput,
} from "./commands/DeleteGlobalNetworkCommand";
import type { DeleteLinkCommandInput, DeleteLinkCommandOutput } from "./commands/DeleteLinkCommand";
import type {
  DeleteNetworkScopeCommandInput,
  DeleteNetworkScopeCommandOutput,
} from "./commands/DeleteNetworkScopeCommand";
import type { DeletePeeringCommandInput, DeletePeeringCommandOutput } from "./commands/DeletePeeringCommand";
import type {
  DeleteResourcePolicyCommandInput,
  DeleteResourcePolicyCommandOutput,
} from "./commands/DeleteResourcePolicyCommand";
import type { DeleteSiteCommandInput, DeleteSiteCommandOutput } from "./commands/DeleteSiteCommand";
import type { DeleteSseConnectCommandInput, DeleteSseConnectCommandOutput } from "./commands/DeleteSseConnectCommand";
import type {
  DeleteSseConnectTransitGatewayAttachmentCommandInput,
  DeleteSseConnectTransitGatewayAttachmentCommandOutput,
} from "./commands/DeleteSseConnectTransitGatewayAttachmentCommand";
import type {
  DeregisterTransitGatewayCommandInput,
  DeregisterTransitGatewayCommandOutput,
} from "./commands/DeregisterTransitGatewayCommand";
import type {
  DescribeGlobalNetworksCommandInput,
  DescribeGlobalNetworksCommandOutput,
} from "./commands/DescribeGlobalNetworksCommand";
import type {
  DisassociateConnectPeerCommandInput,
  DisassociateConnectPeerCommandOutput,
} from "./commands/DisassociateConnectPeerCommand";
import type {
  DisassociateContextStoreCommandInput,
  DisassociateContextStoreCommandOutput,
} from "./commands/DisassociateContextStoreCommand";
import type {
  DisassociateCustomerGatewayCommandInput,
  DisassociateCustomerGatewayCommandOutput,
} from "./commands/DisassociateCustomerGatewayCommand";
import type { DisassociateLinkCommandInput, DisassociateLinkCommandOutput } from "./commands/DisassociateLinkCommand";
import type {
  DisassociateNetworkScopePrincipalCommandInput,
  DisassociateNetworkScopePrincipalCommandOutput,
} from "./commands/DisassociateNetworkScopePrincipalCommand";
import type {
  DisassociateTransitGatewayConnectPeerCommandInput,
  DisassociateTransitGatewayConnectPeerCommandOutput,
} from "./commands/DisassociateTransitGatewayConnectPeerCommand";
import type {
  ExecuteCoreNetworkChangeSetCommandInput,
  ExecuteCoreNetworkChangeSetCommandOutput,
} from "./commands/ExecuteCoreNetworkChangeSetCommand";
import type {
  GetConnectAttachmentCommandInput,
  GetConnectAttachmentCommandOutput,
} from "./commands/GetConnectAttachmentCommand";
import type { GetConnectionsCommandInput, GetConnectionsCommandOutput } from "./commands/GetConnectionsCommand";
import type {
  GetConnectPeerAssociationsCommandInput,
  GetConnectPeerAssociationsCommandOutput,
} from "./commands/GetConnectPeerAssociationsCommand";
import type { GetConnectPeerCommandInput, GetConnectPeerCommandOutput } from "./commands/GetConnectPeerCommand";
import type {
  GetContextStoreAssociationCommandInput,
  GetContextStoreAssociationCommandOutput,
} from "./commands/GetContextStoreAssociationCommand";
import type { GetContextStoreCommandInput, GetContextStoreCommandOutput } from "./commands/GetContextStoreCommand";
import type {
  GetContextVersionCommandInput,
  GetContextVersionCommandOutput,
} from "./commands/GetContextVersionCommand";
import type {
  GetCoreNetworkChangeEventsCommandInput,
  GetCoreNetworkChangeEventsCommandOutput,
} from "./commands/GetCoreNetworkChangeEventsCommand";
import type {
  GetCoreNetworkChangeSetCommandInput,
  GetCoreNetworkChangeSetCommandOutput,
} from "./commands/GetCoreNetworkChangeSetCommand";
import type { GetCoreNetworkCommandInput, GetCoreNetworkCommandOutput } from "./commands/GetCoreNetworkCommand";
import type {
  GetCoreNetworkPolicyCommandInput,
  GetCoreNetworkPolicyCommandOutput,
} from "./commands/GetCoreNetworkPolicyCommand";
import type {
  GetCustomerGatewayAssociationsCommandInput,
  GetCustomerGatewayAssociationsCommandOutput,
} from "./commands/GetCustomerGatewayAssociationsCommand";
import type { GetDevicesCommandInput, GetDevicesCommandOutput } from "./commands/GetDevicesCommand";
import type {
  GetDirectConnectGatewayAttachmentCommandInput,
  GetDirectConnectGatewayAttachmentCommandOutput,
} from "./commands/GetDirectConnectGatewayAttachmentCommand";
import type {
  GetLinkAssociationsCommandInput,
  GetLinkAssociationsCommandOutput,
} from "./commands/GetLinkAssociationsCommand";
import type { GetLinksCommandInput, GetLinksCommandOutput } from "./commands/GetLinksCommand";
import type {
  GetNetworkResourceCountsCommandInput,
  GetNetworkResourceCountsCommandOutput,
} from "./commands/GetNetworkResourceCountsCommand";
import type {
  GetNetworkResourceRelationshipsCommandInput,
  GetNetworkResourceRelationshipsCommandOutput,
} from "./commands/GetNetworkResourceRelationshipsCommand";
import type {
  GetNetworkResourcesCommandInput,
  GetNetworkResourcesCommandOutput,
} from "./commands/GetNetworkResourcesCommand";
import type { GetNetworkRoutesCommandInput, GetNetworkRoutesCommandOutput } from "./commands/GetNetworkRoutesCommand";
import type { GetNetworkScopeCommandInput, GetNetworkScopeCommandOutput } from "./commands/GetNetworkScopeCommand";
import type {
  GetNetworkTelemetryCommandInput,
  GetNetworkTelemetryCommandOutput,
} from "./commands/GetNetworkTelemetryCommand";
import type {
  GetResourcePolicyCommandInput,
  GetResourcePolicyCommandOutput,
} from "./commands/GetResourcePolicyCommand";
import type { GetRouteAnalysisCommandInput, GetRouteAnalysisCommandOutput } from "./commands/GetRouteAnalysisCommand";
import type { GetSitesCommandInput, GetSitesCommandOutput } from "./commands/GetSitesCommand";
import type {
  GetSiteToSiteVpnAttachmentCommandInput,
  GetSiteToSiteVpnAttachmentCommandOutput,
} from "./commands/GetSiteToSiteVpnAttachmentCommand";
import type {
  GetSseConnectAttachmentCommandInput,
  GetSseConnectAttachmentCommandOutput,
} from "./commands/GetSseConnectAttachmentCommand";
import type { GetSseConnectCommandInput, GetSseConnectCommandOutput } from "./commands/GetSseConnectCommand";
import type {
  GetSseConnectRoutesCommandInput,
  GetSseConnectRoutesCommandOutput,
} from "./commands/GetSseConnectRoutesCommand";
import type {
  GetSseConnectTransitGatewayAttachmentCommandInput,
  GetSseConnectTransitGatewayAttachmentCommandOutput,
} from "./commands/GetSseConnectTransitGatewayAttachmentCommand";
import type {
  GetTransitGatewayConnectPeerAssociationsCommandInput,
  GetTransitGatewayConnectPeerAssociationsCommandOutput,
} from "./commands/GetTransitGatewayConnectPeerAssociationsCommand";
import type {
  GetTransitGatewayPeeringCommandInput,
  GetTransitGatewayPeeringCommandOutput,
} from "./commands/GetTransitGatewayPeeringCommand";
import type {
  GetTransitGatewayRegistrationsCommandInput,
  GetTransitGatewayRegistrationsCommandOutput,
} from "./commands/GetTransitGatewayRegistrationsCommand";
import type {
  GetTransitGatewayRouteTableAttachmentCommandInput,
  GetTransitGatewayRouteTableAttachmentCommandOutput,
} from "./commands/GetTransitGatewayRouteTableAttachmentCommand";
import type { GetVpcAttachmentCommandInput, GetVpcAttachmentCommandOutput } from "./commands/GetVpcAttachmentCommand";
import type {
  ListAttachmentNatConfigurationsCommandInput,
  ListAttachmentNatConfigurationsCommandOutput,
} from "./commands/ListAttachmentNatConfigurationsCommand";
import type {
  ListAttachmentRoutingPolicyAssociationsCommandInput,
  ListAttachmentRoutingPolicyAssociationsCommandOutput,
} from "./commands/ListAttachmentRoutingPolicyAssociationsCommand";
import type { ListAttachmentsCommandInput, ListAttachmentsCommandOutput } from "./commands/ListAttachmentsCommand";
import type { ListConnectPeersCommandInput, ListConnectPeersCommandOutput } from "./commands/ListConnectPeersCommand";
import type {
  ListContextChangesCommandInput,
  ListContextChangesCommandOutput,
} from "./commands/ListContextChangesCommand";
import type { ListContextsCommandInput, ListContextsCommandOutput } from "./commands/ListContextsCommand";
import type {
  ListContextStoreAssociationsCommandInput,
  ListContextStoreAssociationsCommandOutput,
} from "./commands/ListContextStoreAssociationsCommand";
import type {
  ListContextStoresCommandInput,
  ListContextStoresCommandOutput,
} from "./commands/ListContextStoresCommand";
import type {
  ListCoreNetworkDryRunRoutesCommandInput,
  ListCoreNetworkDryRunRoutesCommandOutput,
} from "./commands/ListCoreNetworkDryRunRoutesCommand";
import type {
  ListCoreNetworkPolicyVersionsCommandInput,
  ListCoreNetworkPolicyVersionsCommandOutput,
} from "./commands/ListCoreNetworkPolicyVersionsCommand";
import type {
  ListCoreNetworkPrefixListAssociationsCommandInput,
  ListCoreNetworkPrefixListAssociationsCommandOutput,
} from "./commands/ListCoreNetworkPrefixListAssociationsCommand";
import type {
  ListCoreNetworkRoutingInformationCommandInput,
  ListCoreNetworkRoutingInformationCommandOutput,
} from "./commands/ListCoreNetworkRoutingInformationCommand";
import type { ListCoreNetworksCommandInput, ListCoreNetworksCommandOutput } from "./commands/ListCoreNetworksCommand";
import type {
  ListNetworkScopePrincipalsCommandInput,
  ListNetworkScopePrincipalsCommandOutput,
} from "./commands/ListNetworkScopePrincipalsCommand";
import type {
  ListNetworkScopesCommandInput,
  ListNetworkScopesCommandOutput,
} from "./commands/ListNetworkScopesCommand";
import type {
  ListOrganizationServiceAccessStatusCommandInput,
  ListOrganizationServiceAccessStatusCommandOutput,
} from "./commands/ListOrganizationServiceAccessStatusCommand";
import type { ListPeeringsCommandInput, ListPeeringsCommandOutput } from "./commands/ListPeeringsCommand";
import type { ListSseConnectsCommandInput, ListSseConnectsCommandOutput } from "./commands/ListSseConnectsCommand";
import type {
  ListSseConnectTransitGatewayAttachmentsCommandInput,
  ListSseConnectTransitGatewayAttachmentsCommandOutput,
} from "./commands/ListSseConnectTransitGatewayAttachmentsCommand";
import type { ListSSERegionsCommandInput, ListSSERegionsCommandOutput } from "./commands/ListSSERegionsCommand";
import type {
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "./commands/ListTagsForResourceCommand";
import type {
  PutAttachmentRoutingPolicyLabelCommandInput,
  PutAttachmentRoutingPolicyLabelCommandOutput,
} from "./commands/PutAttachmentRoutingPolicyLabelCommand";
import type {
  PutCoreNetworkPolicyCommandInput,
  PutCoreNetworkPolicyCommandOutput,
} from "./commands/PutCoreNetworkPolicyCommand";
import type {
  PutResourcePolicyCommandInput,
  PutResourcePolicyCommandOutput,
} from "./commands/PutResourcePolicyCommand";
import type {
  RegisterTransitGatewayCommandInput,
  RegisterTransitGatewayCommandOutput,
} from "./commands/RegisterTransitGatewayCommand";
import type { RejectAttachmentCommandInput, RejectAttachmentCommandOutput } from "./commands/RejectAttachmentCommand";
import type {
  RemoveAttachmentRoutingPolicyLabelCommandInput,
  RemoveAttachmentRoutingPolicyLabelCommandOutput,
} from "./commands/RemoveAttachmentRoutingPolicyLabelCommand";
import type {
  RestoreCoreNetworkPolicyVersionCommandInput,
  RestoreCoreNetworkPolicyVersionCommandOutput,
} from "./commands/RestoreCoreNetworkPolicyVersionCommand";
import type {
  StartCoreNetworkPolicyDryRunCommandInput,
  StartCoreNetworkPolicyDryRunCommandOutput,
} from "./commands/StartCoreNetworkPolicyDryRunCommand";
import type {
  StartOrganizationServiceAccessUpdateCommandInput,
  StartOrganizationServiceAccessUpdateCommandOutput,
} from "./commands/StartOrganizationServiceAccessUpdateCommand";
import type {
  StartRouteAnalysisCommandInput,
  StartRouteAnalysisCommandOutput,
} from "./commands/StartRouteAnalysisCommand";
import type { TagResourceCommandInput, TagResourceCommandOutput } from "./commands/TagResourceCommand";
import type { UntagResourceCommandInput, UntagResourceCommandOutput } from "./commands/UntagResourceCommand";
import type {
  UpdateAttachmentNatConfigurationCommandInput,
  UpdateAttachmentNatConfigurationCommandOutput,
} from "./commands/UpdateAttachmentNatConfigurationCommand";
import type { UpdateConnectionCommandInput, UpdateConnectionCommandOutput } from "./commands/UpdateConnectionCommand";
import type {
  UpdateContextStoreCommandInput,
  UpdateContextStoreCommandOutput,
} from "./commands/UpdateContextStoreCommand";
import type {
  UpdateCoreNetworkCommandInput,
  UpdateCoreNetworkCommandOutput,
} from "./commands/UpdateCoreNetworkCommand";
import type { UpdateDeviceCommandInput, UpdateDeviceCommandOutput } from "./commands/UpdateDeviceCommand";
import type {
  UpdateDirectConnectGatewayAttachmentCommandInput,
  UpdateDirectConnectGatewayAttachmentCommandOutput,
} from "./commands/UpdateDirectConnectGatewayAttachmentCommand";
import type {
  UpdateGlobalNetworkCommandInput,
  UpdateGlobalNetworkCommandOutput,
} from "./commands/UpdateGlobalNetworkCommand";
import type { UpdateLinkCommandInput, UpdateLinkCommandOutput } from "./commands/UpdateLinkCommand";
import type {
  UpdateNetworkResourceMetadataCommandInput,
  UpdateNetworkResourceMetadataCommandOutput,
} from "./commands/UpdateNetworkResourceMetadataCommand";
import type {
  UpdateNetworkScopeCommandInput,
  UpdateNetworkScopeCommandOutput,
} from "./commands/UpdateNetworkScopeCommand";
import type { UpdateSiteCommandInput, UpdateSiteCommandOutput } from "./commands/UpdateSiteCommand";
import type { UpdateSseConnectCommandInput, UpdateSseConnectCommandOutput } from "./commands/UpdateSseConnectCommand";
import type {
  UpdateVpcAttachmentCommandInput,
  UpdateVpcAttachmentCommandOutput,
} from "./commands/UpdateVpcAttachmentCommand";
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
  | AcceptAttachmentCommandInput
  | AssociateConnectPeerCommandInput
  | AssociateContextStoreCommandInput
  | AssociateCustomerGatewayCommandInput
  | AssociateLinkCommandInput
  | AssociateNetworkScopePrincipalCommandInput
  | AssociateTransitGatewayConnectPeerCommandInput
  | CreateConnectAttachmentCommandInput
  | CreateConnectPeerCommandInput
  | CreateConnectionCommandInput
  | CreateContextStoreCommandInput
  | CreateCoreNetworkCommandInput
  | CreateCoreNetworkPrefixListAssociationCommandInput
  | CreateDeviceCommandInput
  | CreateDirectConnectGatewayAttachmentCommandInput
  | CreateGlobalNetworkCommandInput
  | CreateLinkCommandInput
  | CreateNetworkScopeCommandInput
  | CreateSiteCommandInput
  | CreateSiteToSiteVpnAttachmentCommandInput
  | CreateSseConnectAttachmentCommandInput
  | CreateSseConnectCommandInput
  | CreateSseConnectTransitGatewayAttachmentCommandInput
  | CreateTransitGatewayPeeringCommandInput
  | CreateTransitGatewayRouteTableAttachmentCommandInput
  | CreateVpcAttachmentCommandInput
  | DeleteAttachmentCommandInput
  | DeleteConnectPeerCommandInput
  | DeleteConnectionCommandInput
  | DeleteContextStoreCommandInput
  | DeleteCoreNetworkCommandInput
  | DeleteCoreNetworkPolicyVersionCommandInput
  | DeleteCoreNetworkPrefixListAssociationCommandInput
  | DeleteDeviceCommandInput
  | DeleteGlobalNetworkCommandInput
  | DeleteLinkCommandInput
  | DeleteNetworkScopeCommandInput
  | DeletePeeringCommandInput
  | DeleteResourcePolicyCommandInput
  | DeleteSiteCommandInput
  | DeleteSseConnectCommandInput
  | DeleteSseConnectTransitGatewayAttachmentCommandInput
  | DeregisterTransitGatewayCommandInput
  | DescribeGlobalNetworksCommandInput
  | DisassociateConnectPeerCommandInput
  | DisassociateContextStoreCommandInput
  | DisassociateCustomerGatewayCommandInput
  | DisassociateLinkCommandInput
  | DisassociateNetworkScopePrincipalCommandInput
  | DisassociateTransitGatewayConnectPeerCommandInput
  | ExecuteCoreNetworkChangeSetCommandInput
  | GetConnectAttachmentCommandInput
  | GetConnectPeerAssociationsCommandInput
  | GetConnectPeerCommandInput
  | GetConnectionsCommandInput
  | GetContextStoreAssociationCommandInput
  | GetContextStoreCommandInput
  | GetContextVersionCommandInput
  | GetCoreNetworkChangeEventsCommandInput
  | GetCoreNetworkChangeSetCommandInput
  | GetCoreNetworkCommandInput
  | GetCoreNetworkPolicyCommandInput
  | GetCustomerGatewayAssociationsCommandInput
  | GetDevicesCommandInput
  | GetDirectConnectGatewayAttachmentCommandInput
  | GetLinkAssociationsCommandInput
  | GetLinksCommandInput
  | GetNetworkResourceCountsCommandInput
  | GetNetworkResourceRelationshipsCommandInput
  | GetNetworkResourcesCommandInput
  | GetNetworkRoutesCommandInput
  | GetNetworkScopeCommandInput
  | GetNetworkTelemetryCommandInput
  | GetResourcePolicyCommandInput
  | GetRouteAnalysisCommandInput
  | GetSiteToSiteVpnAttachmentCommandInput
  | GetSitesCommandInput
  | GetSseConnectAttachmentCommandInput
  | GetSseConnectCommandInput
  | GetSseConnectRoutesCommandInput
  | GetSseConnectTransitGatewayAttachmentCommandInput
  | GetTransitGatewayConnectPeerAssociationsCommandInput
  | GetTransitGatewayPeeringCommandInput
  | GetTransitGatewayRegistrationsCommandInput
  | GetTransitGatewayRouteTableAttachmentCommandInput
  | GetVpcAttachmentCommandInput
  | ListAttachmentNatConfigurationsCommandInput
  | ListAttachmentRoutingPolicyAssociationsCommandInput
  | ListAttachmentsCommandInput
  | ListConnectPeersCommandInput
  | ListContextChangesCommandInput
  | ListContextStoreAssociationsCommandInput
  | ListContextStoresCommandInput
  | ListContextsCommandInput
  | ListCoreNetworkDryRunRoutesCommandInput
  | ListCoreNetworkPolicyVersionsCommandInput
  | ListCoreNetworkPrefixListAssociationsCommandInput
  | ListCoreNetworkRoutingInformationCommandInput
  | ListCoreNetworksCommandInput
  | ListNetworkScopePrincipalsCommandInput
  | ListNetworkScopesCommandInput
  | ListOrganizationServiceAccessStatusCommandInput
  | ListPeeringsCommandInput
  | ListSSERegionsCommandInput
  | ListSseConnectTransitGatewayAttachmentsCommandInput
  | ListSseConnectsCommandInput
  | ListTagsForResourceCommandInput
  | PutAttachmentRoutingPolicyLabelCommandInput
  | PutCoreNetworkPolicyCommandInput
  | PutResourcePolicyCommandInput
  | RegisterTransitGatewayCommandInput
  | RejectAttachmentCommandInput
  | RemoveAttachmentRoutingPolicyLabelCommandInput
  | RestoreCoreNetworkPolicyVersionCommandInput
  | StartCoreNetworkPolicyDryRunCommandInput
  | StartOrganizationServiceAccessUpdateCommandInput
  | StartRouteAnalysisCommandInput
  | TagResourceCommandInput
  | UntagResourceCommandInput
  | UpdateAttachmentNatConfigurationCommandInput
  | UpdateConnectionCommandInput
  | UpdateContextStoreCommandInput
  | UpdateCoreNetworkCommandInput
  | UpdateDeviceCommandInput
  | UpdateDirectConnectGatewayAttachmentCommandInput
  | UpdateGlobalNetworkCommandInput
  | UpdateLinkCommandInput
  | UpdateNetworkResourceMetadataCommandInput
  | UpdateNetworkScopeCommandInput
  | UpdateSiteCommandInput
  | UpdateSseConnectCommandInput
  | UpdateVpcAttachmentCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | AcceptAttachmentCommandOutput
  | AssociateConnectPeerCommandOutput
  | AssociateContextStoreCommandOutput
  | AssociateCustomerGatewayCommandOutput
  | AssociateLinkCommandOutput
  | AssociateNetworkScopePrincipalCommandOutput
  | AssociateTransitGatewayConnectPeerCommandOutput
  | CreateConnectAttachmentCommandOutput
  | CreateConnectPeerCommandOutput
  | CreateConnectionCommandOutput
  | CreateContextStoreCommandOutput
  | CreateCoreNetworkCommandOutput
  | CreateCoreNetworkPrefixListAssociationCommandOutput
  | CreateDeviceCommandOutput
  | CreateDirectConnectGatewayAttachmentCommandOutput
  | CreateGlobalNetworkCommandOutput
  | CreateLinkCommandOutput
  | CreateNetworkScopeCommandOutput
  | CreateSiteCommandOutput
  | CreateSiteToSiteVpnAttachmentCommandOutput
  | CreateSseConnectAttachmentCommandOutput
  | CreateSseConnectCommandOutput
  | CreateSseConnectTransitGatewayAttachmentCommandOutput
  | CreateTransitGatewayPeeringCommandOutput
  | CreateTransitGatewayRouteTableAttachmentCommandOutput
  | CreateVpcAttachmentCommandOutput
  | DeleteAttachmentCommandOutput
  | DeleteConnectPeerCommandOutput
  | DeleteConnectionCommandOutput
  | DeleteContextStoreCommandOutput
  | DeleteCoreNetworkCommandOutput
  | DeleteCoreNetworkPolicyVersionCommandOutput
  | DeleteCoreNetworkPrefixListAssociationCommandOutput
  | DeleteDeviceCommandOutput
  | DeleteGlobalNetworkCommandOutput
  | DeleteLinkCommandOutput
  | DeleteNetworkScopeCommandOutput
  | DeletePeeringCommandOutput
  | DeleteResourcePolicyCommandOutput
  | DeleteSiteCommandOutput
  | DeleteSseConnectCommandOutput
  | DeleteSseConnectTransitGatewayAttachmentCommandOutput
  | DeregisterTransitGatewayCommandOutput
  | DescribeGlobalNetworksCommandOutput
  | DisassociateConnectPeerCommandOutput
  | DisassociateContextStoreCommandOutput
  | DisassociateCustomerGatewayCommandOutput
  | DisassociateLinkCommandOutput
  | DisassociateNetworkScopePrincipalCommandOutput
  | DisassociateTransitGatewayConnectPeerCommandOutput
  | ExecuteCoreNetworkChangeSetCommandOutput
  | GetConnectAttachmentCommandOutput
  | GetConnectPeerAssociationsCommandOutput
  | GetConnectPeerCommandOutput
  | GetConnectionsCommandOutput
  | GetContextStoreAssociationCommandOutput
  | GetContextStoreCommandOutput
  | GetContextVersionCommandOutput
  | GetCoreNetworkChangeEventsCommandOutput
  | GetCoreNetworkChangeSetCommandOutput
  | GetCoreNetworkCommandOutput
  | GetCoreNetworkPolicyCommandOutput
  | GetCustomerGatewayAssociationsCommandOutput
  | GetDevicesCommandOutput
  | GetDirectConnectGatewayAttachmentCommandOutput
  | GetLinkAssociationsCommandOutput
  | GetLinksCommandOutput
  | GetNetworkResourceCountsCommandOutput
  | GetNetworkResourceRelationshipsCommandOutput
  | GetNetworkResourcesCommandOutput
  | GetNetworkRoutesCommandOutput
  | GetNetworkScopeCommandOutput
  | GetNetworkTelemetryCommandOutput
  | GetResourcePolicyCommandOutput
  | GetRouteAnalysisCommandOutput
  | GetSiteToSiteVpnAttachmentCommandOutput
  | GetSitesCommandOutput
  | GetSseConnectAttachmentCommandOutput
  | GetSseConnectCommandOutput
  | GetSseConnectRoutesCommandOutput
  | GetSseConnectTransitGatewayAttachmentCommandOutput
  | GetTransitGatewayConnectPeerAssociationsCommandOutput
  | GetTransitGatewayPeeringCommandOutput
  | GetTransitGatewayRegistrationsCommandOutput
  | GetTransitGatewayRouteTableAttachmentCommandOutput
  | GetVpcAttachmentCommandOutput
  | ListAttachmentNatConfigurationsCommandOutput
  | ListAttachmentRoutingPolicyAssociationsCommandOutput
  | ListAttachmentsCommandOutput
  | ListConnectPeersCommandOutput
  | ListContextChangesCommandOutput
  | ListContextStoreAssociationsCommandOutput
  | ListContextStoresCommandOutput
  | ListContextsCommandOutput
  | ListCoreNetworkDryRunRoutesCommandOutput
  | ListCoreNetworkPolicyVersionsCommandOutput
  | ListCoreNetworkPrefixListAssociationsCommandOutput
  | ListCoreNetworkRoutingInformationCommandOutput
  | ListCoreNetworksCommandOutput
  | ListNetworkScopePrincipalsCommandOutput
  | ListNetworkScopesCommandOutput
  | ListOrganizationServiceAccessStatusCommandOutput
  | ListPeeringsCommandOutput
  | ListSSERegionsCommandOutput
  | ListSseConnectTransitGatewayAttachmentsCommandOutput
  | ListSseConnectsCommandOutput
  | ListTagsForResourceCommandOutput
  | PutAttachmentRoutingPolicyLabelCommandOutput
  | PutCoreNetworkPolicyCommandOutput
  | PutResourcePolicyCommandOutput
  | RegisterTransitGatewayCommandOutput
  | RejectAttachmentCommandOutput
  | RemoveAttachmentRoutingPolicyLabelCommandOutput
  | RestoreCoreNetworkPolicyVersionCommandOutput
  | StartCoreNetworkPolicyDryRunCommandOutput
  | StartOrganizationServiceAccessUpdateCommandOutput
  | StartRouteAnalysisCommandOutput
  | TagResourceCommandOutput
  | UntagResourceCommandOutput
  | UpdateAttachmentNatConfigurationCommandOutput
  | UpdateConnectionCommandOutput
  | UpdateContextStoreCommandOutput
  | UpdateCoreNetworkCommandOutput
  | UpdateDeviceCommandOutput
  | UpdateDirectConnectGatewayAttachmentCommandOutput
  | UpdateGlobalNetworkCommandOutput
  | UpdateLinkCommandOutput
  | UpdateNetworkResourceMetadataCommandOutput
  | UpdateNetworkScopeCommandOutput
  | UpdateSiteCommandOutput
  | UpdateSseConnectCommandOutput
  | UpdateVpcAttachmentCommandOutput;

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
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in
   * the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type NetworkManagerClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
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
 *  The configuration interface of NetworkManagerClient class constructor that set the region, credentials and other options.
 */
export interface NetworkManagerClientConfig extends NetworkManagerClientConfigType {}

/**
 * @public
 */
export type NetworkManagerClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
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
 *  The resolved configuration interface of NetworkManagerClient class. This is resolved and normalized from the
 *  {@link NetworkManagerClientConfig | constructor configuration interface}.
 */
export interface NetworkManagerClientResolvedConfig extends NetworkManagerClientResolvedConfigType {}

/**
 * Amazon Web Services enables you to centrally manage your Amazon Web Services Cloud WAN core network and your Transit Gateway network
 * across Amazon Web Services accounts, Regions, and on-premises locations.
 *
 * @public
 */
export class NetworkManagerClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  NetworkManagerClientResolvedConfig
> {
  /**
   * The resolved configuration of NetworkManagerClient class. This is resolved and normalized from the
   * {@link NetworkManagerClientConfig | constructor configuration interface}.
   */
  readonly config: NetworkManagerClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<NetworkManagerClientConfig>) {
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
        httpAuthSchemeParametersProvider: defaultNetworkManagerHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: NetworkManagerClientResolvedConfig) =>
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
