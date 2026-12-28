// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AcceptAttachmentCommandInput,
  type AcceptAttachmentCommandOutput,
  AcceptAttachmentCommand,
} from "./commands/AcceptAttachmentCommand";
import {
  type AssociateConnectPeerCommandInput,
  type AssociateConnectPeerCommandOutput,
  AssociateConnectPeerCommand,
} from "./commands/AssociateConnectPeerCommand";
import {
  type AssociateContextStoreCommandInput,
  type AssociateContextStoreCommandOutput,
  AssociateContextStoreCommand,
} from "./commands/AssociateContextStoreCommand";
import {
  type AssociateCustomerGatewayCommandInput,
  type AssociateCustomerGatewayCommandOutput,
  AssociateCustomerGatewayCommand,
} from "./commands/AssociateCustomerGatewayCommand";
import {
  type AssociateLinkCommandInput,
  type AssociateLinkCommandOutput,
  AssociateLinkCommand,
} from "./commands/AssociateLinkCommand";
import {
  type AssociateNetworkScopePrincipalCommandInput,
  type AssociateNetworkScopePrincipalCommandOutput,
  AssociateNetworkScopePrincipalCommand,
} from "./commands/AssociateNetworkScopePrincipalCommand";
import {
  type AssociateTransitGatewayConnectPeerCommandInput,
  type AssociateTransitGatewayConnectPeerCommandOutput,
  AssociateTransitGatewayConnectPeerCommand,
} from "./commands/AssociateTransitGatewayConnectPeerCommand";
import {
  type CreateConnectAttachmentCommandInput,
  type CreateConnectAttachmentCommandOutput,
  CreateConnectAttachmentCommand,
} from "./commands/CreateConnectAttachmentCommand";
import {
  type CreateConnectionCommandInput,
  type CreateConnectionCommandOutput,
  CreateConnectionCommand,
} from "./commands/CreateConnectionCommand";
import {
  type CreateConnectPeerCommandInput,
  type CreateConnectPeerCommandOutput,
  CreateConnectPeerCommand,
} from "./commands/CreateConnectPeerCommand";
import {
  type CreateContextStoreCommandInput,
  type CreateContextStoreCommandOutput,
  CreateContextStoreCommand,
} from "./commands/CreateContextStoreCommand";
import {
  type CreateCoreNetworkCommandInput,
  type CreateCoreNetworkCommandOutput,
  CreateCoreNetworkCommand,
} from "./commands/CreateCoreNetworkCommand";
import {
  type CreateCoreNetworkPrefixListAssociationCommandInput,
  type CreateCoreNetworkPrefixListAssociationCommandOutput,
  CreateCoreNetworkPrefixListAssociationCommand,
} from "./commands/CreateCoreNetworkPrefixListAssociationCommand";
import {
  type CreateDeviceCommandInput,
  type CreateDeviceCommandOutput,
  CreateDeviceCommand,
} from "./commands/CreateDeviceCommand";
import {
  type CreateDirectConnectGatewayAttachmentCommandInput,
  type CreateDirectConnectGatewayAttachmentCommandOutput,
  CreateDirectConnectGatewayAttachmentCommand,
} from "./commands/CreateDirectConnectGatewayAttachmentCommand";
import {
  type CreateGlobalNetworkCommandInput,
  type CreateGlobalNetworkCommandOutput,
  CreateGlobalNetworkCommand,
} from "./commands/CreateGlobalNetworkCommand";
import {
  type CreateLinkCommandInput,
  type CreateLinkCommandOutput,
  CreateLinkCommand,
} from "./commands/CreateLinkCommand";
import {
  type CreateNetworkScopeCommandInput,
  type CreateNetworkScopeCommandOutput,
  CreateNetworkScopeCommand,
} from "./commands/CreateNetworkScopeCommand";
import {
  type CreateSiteCommandInput,
  type CreateSiteCommandOutput,
  CreateSiteCommand,
} from "./commands/CreateSiteCommand";
import {
  type CreateSiteToSiteVpnAttachmentCommandInput,
  type CreateSiteToSiteVpnAttachmentCommandOutput,
  CreateSiteToSiteVpnAttachmentCommand,
} from "./commands/CreateSiteToSiteVpnAttachmentCommand";
import {
  type CreateSseConnectAttachmentCommandInput,
  type CreateSseConnectAttachmentCommandOutput,
  CreateSseConnectAttachmentCommand,
} from "./commands/CreateSseConnectAttachmentCommand";
import {
  type CreateSseConnectCommandInput,
  type CreateSseConnectCommandOutput,
  CreateSseConnectCommand,
} from "./commands/CreateSseConnectCommand";
import {
  type CreateSseConnectTransitGatewayAttachmentCommandInput,
  type CreateSseConnectTransitGatewayAttachmentCommandOutput,
  CreateSseConnectTransitGatewayAttachmentCommand,
} from "./commands/CreateSseConnectTransitGatewayAttachmentCommand";
import {
  type CreateTransitGatewayPeeringCommandInput,
  type CreateTransitGatewayPeeringCommandOutput,
  CreateTransitGatewayPeeringCommand,
} from "./commands/CreateTransitGatewayPeeringCommand";
import {
  type CreateTransitGatewayRouteTableAttachmentCommandInput,
  type CreateTransitGatewayRouteTableAttachmentCommandOutput,
  CreateTransitGatewayRouteTableAttachmentCommand,
} from "./commands/CreateTransitGatewayRouteTableAttachmentCommand";
import {
  type CreateVpcAttachmentCommandInput,
  type CreateVpcAttachmentCommandOutput,
  CreateVpcAttachmentCommand,
} from "./commands/CreateVpcAttachmentCommand";
import {
  type DeleteAttachmentCommandInput,
  type DeleteAttachmentCommandOutput,
  DeleteAttachmentCommand,
} from "./commands/DeleteAttachmentCommand";
import {
  type DeleteConnectionCommandInput,
  type DeleteConnectionCommandOutput,
  DeleteConnectionCommand,
} from "./commands/DeleteConnectionCommand";
import {
  type DeleteConnectPeerCommandInput,
  type DeleteConnectPeerCommandOutput,
  DeleteConnectPeerCommand,
} from "./commands/DeleteConnectPeerCommand";
import {
  type DeleteContextStoreCommandInput,
  type DeleteContextStoreCommandOutput,
  DeleteContextStoreCommand,
} from "./commands/DeleteContextStoreCommand";
import {
  type DeleteCoreNetworkCommandInput,
  type DeleteCoreNetworkCommandOutput,
  DeleteCoreNetworkCommand,
} from "./commands/DeleteCoreNetworkCommand";
import {
  type DeleteCoreNetworkPolicyVersionCommandInput,
  type DeleteCoreNetworkPolicyVersionCommandOutput,
  DeleteCoreNetworkPolicyVersionCommand,
} from "./commands/DeleteCoreNetworkPolicyVersionCommand";
import {
  type DeleteCoreNetworkPrefixListAssociationCommandInput,
  type DeleteCoreNetworkPrefixListAssociationCommandOutput,
  DeleteCoreNetworkPrefixListAssociationCommand,
} from "./commands/DeleteCoreNetworkPrefixListAssociationCommand";
import {
  type DeleteDeviceCommandInput,
  type DeleteDeviceCommandOutput,
  DeleteDeviceCommand,
} from "./commands/DeleteDeviceCommand";
import {
  type DeleteGlobalNetworkCommandInput,
  type DeleteGlobalNetworkCommandOutput,
  DeleteGlobalNetworkCommand,
} from "./commands/DeleteGlobalNetworkCommand";
import {
  type DeleteLinkCommandInput,
  type DeleteLinkCommandOutput,
  DeleteLinkCommand,
} from "./commands/DeleteLinkCommand";
import {
  type DeleteNetworkScopeCommandInput,
  type DeleteNetworkScopeCommandOutput,
  DeleteNetworkScopeCommand,
} from "./commands/DeleteNetworkScopeCommand";
import {
  type DeletePeeringCommandInput,
  type DeletePeeringCommandOutput,
  DeletePeeringCommand,
} from "./commands/DeletePeeringCommand";
import {
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeleteResourcePolicyCommand,
} from "./commands/DeleteResourcePolicyCommand";
import {
  type DeleteSiteCommandInput,
  type DeleteSiteCommandOutput,
  DeleteSiteCommand,
} from "./commands/DeleteSiteCommand";
import {
  type DeleteSseConnectCommandInput,
  type DeleteSseConnectCommandOutput,
  DeleteSseConnectCommand,
} from "./commands/DeleteSseConnectCommand";
import {
  type DeleteSseConnectTransitGatewayAttachmentCommandInput,
  type DeleteSseConnectTransitGatewayAttachmentCommandOutput,
  DeleteSseConnectTransitGatewayAttachmentCommand,
} from "./commands/DeleteSseConnectTransitGatewayAttachmentCommand";
import {
  type DeregisterTransitGatewayCommandInput,
  type DeregisterTransitGatewayCommandOutput,
  DeregisterTransitGatewayCommand,
} from "./commands/DeregisterTransitGatewayCommand";
import {
  type DescribeGlobalNetworksCommandInput,
  type DescribeGlobalNetworksCommandOutput,
  DescribeGlobalNetworksCommand,
} from "./commands/DescribeGlobalNetworksCommand";
import {
  type DisassociateConnectPeerCommandInput,
  type DisassociateConnectPeerCommandOutput,
  DisassociateConnectPeerCommand,
} from "./commands/DisassociateConnectPeerCommand";
import {
  type DisassociateContextStoreCommandInput,
  type DisassociateContextStoreCommandOutput,
  DisassociateContextStoreCommand,
} from "./commands/DisassociateContextStoreCommand";
import {
  type DisassociateCustomerGatewayCommandInput,
  type DisassociateCustomerGatewayCommandOutput,
  DisassociateCustomerGatewayCommand,
} from "./commands/DisassociateCustomerGatewayCommand";
import {
  type DisassociateLinkCommandInput,
  type DisassociateLinkCommandOutput,
  DisassociateLinkCommand,
} from "./commands/DisassociateLinkCommand";
import {
  type DisassociateNetworkScopePrincipalCommandInput,
  type DisassociateNetworkScopePrincipalCommandOutput,
  DisassociateNetworkScopePrincipalCommand,
} from "./commands/DisassociateNetworkScopePrincipalCommand";
import {
  type DisassociateTransitGatewayConnectPeerCommandInput,
  type DisassociateTransitGatewayConnectPeerCommandOutput,
  DisassociateTransitGatewayConnectPeerCommand,
} from "./commands/DisassociateTransitGatewayConnectPeerCommand";
import {
  type ExecuteCoreNetworkChangeSetCommandInput,
  type ExecuteCoreNetworkChangeSetCommandOutput,
  ExecuteCoreNetworkChangeSetCommand,
} from "./commands/ExecuteCoreNetworkChangeSetCommand";
import {
  type GetConnectAttachmentCommandInput,
  type GetConnectAttachmentCommandOutput,
  GetConnectAttachmentCommand,
} from "./commands/GetConnectAttachmentCommand";
import {
  type GetConnectionsCommandInput,
  type GetConnectionsCommandOutput,
  GetConnectionsCommand,
} from "./commands/GetConnectionsCommand";
import {
  type GetConnectPeerAssociationsCommandInput,
  type GetConnectPeerAssociationsCommandOutput,
  GetConnectPeerAssociationsCommand,
} from "./commands/GetConnectPeerAssociationsCommand";
import {
  type GetConnectPeerCommandInput,
  type GetConnectPeerCommandOutput,
  GetConnectPeerCommand,
} from "./commands/GetConnectPeerCommand";
import {
  type GetContextStoreAssociationCommandInput,
  type GetContextStoreAssociationCommandOutput,
  GetContextStoreAssociationCommand,
} from "./commands/GetContextStoreAssociationCommand";
import {
  type GetContextStoreCommandInput,
  type GetContextStoreCommandOutput,
  GetContextStoreCommand,
} from "./commands/GetContextStoreCommand";
import {
  type GetContextVersionCommandInput,
  type GetContextVersionCommandOutput,
  GetContextVersionCommand,
} from "./commands/GetContextVersionCommand";
import {
  type GetCoreNetworkChangeEventsCommandInput,
  type GetCoreNetworkChangeEventsCommandOutput,
  GetCoreNetworkChangeEventsCommand,
} from "./commands/GetCoreNetworkChangeEventsCommand";
import {
  type GetCoreNetworkChangeSetCommandInput,
  type GetCoreNetworkChangeSetCommandOutput,
  GetCoreNetworkChangeSetCommand,
} from "./commands/GetCoreNetworkChangeSetCommand";
import {
  type GetCoreNetworkCommandInput,
  type GetCoreNetworkCommandOutput,
  GetCoreNetworkCommand,
} from "./commands/GetCoreNetworkCommand";
import {
  type GetCoreNetworkPolicyCommandInput,
  type GetCoreNetworkPolicyCommandOutput,
  GetCoreNetworkPolicyCommand,
} from "./commands/GetCoreNetworkPolicyCommand";
import {
  type GetCustomerGatewayAssociationsCommandInput,
  type GetCustomerGatewayAssociationsCommandOutput,
  GetCustomerGatewayAssociationsCommand,
} from "./commands/GetCustomerGatewayAssociationsCommand";
import {
  type GetDevicesCommandInput,
  type GetDevicesCommandOutput,
  GetDevicesCommand,
} from "./commands/GetDevicesCommand";
import {
  type GetDirectConnectGatewayAttachmentCommandInput,
  type GetDirectConnectGatewayAttachmentCommandOutput,
  GetDirectConnectGatewayAttachmentCommand,
} from "./commands/GetDirectConnectGatewayAttachmentCommand";
import {
  type GetLinkAssociationsCommandInput,
  type GetLinkAssociationsCommandOutput,
  GetLinkAssociationsCommand,
} from "./commands/GetLinkAssociationsCommand";
import { type GetLinksCommandInput, type GetLinksCommandOutput, GetLinksCommand } from "./commands/GetLinksCommand";
import {
  type GetNetworkResourceCountsCommandInput,
  type GetNetworkResourceCountsCommandOutput,
  GetNetworkResourceCountsCommand,
} from "./commands/GetNetworkResourceCountsCommand";
import {
  type GetNetworkResourceRelationshipsCommandInput,
  type GetNetworkResourceRelationshipsCommandOutput,
  GetNetworkResourceRelationshipsCommand,
} from "./commands/GetNetworkResourceRelationshipsCommand";
import {
  type GetNetworkResourcesCommandInput,
  type GetNetworkResourcesCommandOutput,
  GetNetworkResourcesCommand,
} from "./commands/GetNetworkResourcesCommand";
import {
  type GetNetworkRoutesCommandInput,
  type GetNetworkRoutesCommandOutput,
  GetNetworkRoutesCommand,
} from "./commands/GetNetworkRoutesCommand";
import {
  type GetNetworkScopeCommandInput,
  type GetNetworkScopeCommandOutput,
  GetNetworkScopeCommand,
} from "./commands/GetNetworkScopeCommand";
import {
  type GetNetworkTelemetryCommandInput,
  type GetNetworkTelemetryCommandOutput,
  GetNetworkTelemetryCommand,
} from "./commands/GetNetworkTelemetryCommand";
import {
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetResourcePolicyCommand,
} from "./commands/GetResourcePolicyCommand";
import {
  type GetRouteAnalysisCommandInput,
  type GetRouteAnalysisCommandOutput,
  GetRouteAnalysisCommand,
} from "./commands/GetRouteAnalysisCommand";
import { type GetSitesCommandInput, type GetSitesCommandOutput, GetSitesCommand } from "./commands/GetSitesCommand";
import {
  type GetSiteToSiteVpnAttachmentCommandInput,
  type GetSiteToSiteVpnAttachmentCommandOutput,
  GetSiteToSiteVpnAttachmentCommand,
} from "./commands/GetSiteToSiteVpnAttachmentCommand";
import {
  type GetSseConnectAttachmentCommandInput,
  type GetSseConnectAttachmentCommandOutput,
  GetSseConnectAttachmentCommand,
} from "./commands/GetSseConnectAttachmentCommand";
import {
  type GetSseConnectCommandInput,
  type GetSseConnectCommandOutput,
  GetSseConnectCommand,
} from "./commands/GetSseConnectCommand";
import {
  type GetSseConnectRoutesCommandInput,
  type GetSseConnectRoutesCommandOutput,
  GetSseConnectRoutesCommand,
} from "./commands/GetSseConnectRoutesCommand";
import {
  type GetSseConnectTransitGatewayAttachmentCommandInput,
  type GetSseConnectTransitGatewayAttachmentCommandOutput,
  GetSseConnectTransitGatewayAttachmentCommand,
} from "./commands/GetSseConnectTransitGatewayAttachmentCommand";
import {
  type GetTransitGatewayConnectPeerAssociationsCommandInput,
  type GetTransitGatewayConnectPeerAssociationsCommandOutput,
  GetTransitGatewayConnectPeerAssociationsCommand,
} from "./commands/GetTransitGatewayConnectPeerAssociationsCommand";
import {
  type GetTransitGatewayPeeringCommandInput,
  type GetTransitGatewayPeeringCommandOutput,
  GetTransitGatewayPeeringCommand,
} from "./commands/GetTransitGatewayPeeringCommand";
import {
  type GetTransitGatewayRegistrationsCommandInput,
  type GetTransitGatewayRegistrationsCommandOutput,
  GetTransitGatewayRegistrationsCommand,
} from "./commands/GetTransitGatewayRegistrationsCommand";
import {
  type GetTransitGatewayRouteTableAttachmentCommandInput,
  type GetTransitGatewayRouteTableAttachmentCommandOutput,
  GetTransitGatewayRouteTableAttachmentCommand,
} from "./commands/GetTransitGatewayRouteTableAttachmentCommand";
import {
  type GetVpcAttachmentCommandInput,
  type GetVpcAttachmentCommandOutput,
  GetVpcAttachmentCommand,
} from "./commands/GetVpcAttachmentCommand";
import {
  type ListAttachmentNatConfigurationsCommandInput,
  type ListAttachmentNatConfigurationsCommandOutput,
  ListAttachmentNatConfigurationsCommand,
} from "./commands/ListAttachmentNatConfigurationsCommand";
import {
  type ListAttachmentRoutingPolicyAssociationsCommandInput,
  type ListAttachmentRoutingPolicyAssociationsCommandOutput,
  ListAttachmentRoutingPolicyAssociationsCommand,
} from "./commands/ListAttachmentRoutingPolicyAssociationsCommand";
import {
  type ListAttachmentsCommandInput,
  type ListAttachmentsCommandOutput,
  ListAttachmentsCommand,
} from "./commands/ListAttachmentsCommand";
import {
  type ListConnectPeersCommandInput,
  type ListConnectPeersCommandOutput,
  ListConnectPeersCommand,
} from "./commands/ListConnectPeersCommand";
import {
  type ListContextChangesCommandInput,
  type ListContextChangesCommandOutput,
  ListContextChangesCommand,
} from "./commands/ListContextChangesCommand";
import {
  type ListContextsCommandInput,
  type ListContextsCommandOutput,
  ListContextsCommand,
} from "./commands/ListContextsCommand";
import {
  type ListContextStoreAssociationsCommandInput,
  type ListContextStoreAssociationsCommandOutput,
  ListContextStoreAssociationsCommand,
} from "./commands/ListContextStoreAssociationsCommand";
import {
  type ListContextStoresCommandInput,
  type ListContextStoresCommandOutput,
  ListContextStoresCommand,
} from "./commands/ListContextStoresCommand";
import {
  type ListCoreNetworkDryRunRoutesCommandInput,
  type ListCoreNetworkDryRunRoutesCommandOutput,
  ListCoreNetworkDryRunRoutesCommand,
} from "./commands/ListCoreNetworkDryRunRoutesCommand";
import {
  type ListCoreNetworkPolicyVersionsCommandInput,
  type ListCoreNetworkPolicyVersionsCommandOutput,
  ListCoreNetworkPolicyVersionsCommand,
} from "./commands/ListCoreNetworkPolicyVersionsCommand";
import {
  type ListCoreNetworkPrefixListAssociationsCommandInput,
  type ListCoreNetworkPrefixListAssociationsCommandOutput,
  ListCoreNetworkPrefixListAssociationsCommand,
} from "./commands/ListCoreNetworkPrefixListAssociationsCommand";
import {
  type ListCoreNetworkRoutingInformationCommandInput,
  type ListCoreNetworkRoutingInformationCommandOutput,
  ListCoreNetworkRoutingInformationCommand,
} from "./commands/ListCoreNetworkRoutingInformationCommand";
import {
  type ListCoreNetworksCommandInput,
  type ListCoreNetworksCommandOutput,
  ListCoreNetworksCommand,
} from "./commands/ListCoreNetworksCommand";
import {
  type ListNetworkScopePrincipalsCommandInput,
  type ListNetworkScopePrincipalsCommandOutput,
  ListNetworkScopePrincipalsCommand,
} from "./commands/ListNetworkScopePrincipalsCommand";
import {
  type ListNetworkScopesCommandInput,
  type ListNetworkScopesCommandOutput,
  ListNetworkScopesCommand,
} from "./commands/ListNetworkScopesCommand";
import {
  type ListOrganizationServiceAccessStatusCommandInput,
  type ListOrganizationServiceAccessStatusCommandOutput,
  ListOrganizationServiceAccessStatusCommand,
} from "./commands/ListOrganizationServiceAccessStatusCommand";
import {
  type ListPeeringsCommandInput,
  type ListPeeringsCommandOutput,
  ListPeeringsCommand,
} from "./commands/ListPeeringsCommand";
import {
  type ListSseConnectsCommandInput,
  type ListSseConnectsCommandOutput,
  ListSseConnectsCommand,
} from "./commands/ListSseConnectsCommand";
import {
  type ListSseConnectTransitGatewayAttachmentsCommandInput,
  type ListSseConnectTransitGatewayAttachmentsCommandOutput,
  ListSseConnectTransitGatewayAttachmentsCommand,
} from "./commands/ListSseConnectTransitGatewayAttachmentsCommand";
import {
  type ListSSERegionsCommandInput,
  type ListSSERegionsCommandOutput,
  ListSSERegionsCommand,
} from "./commands/ListSSERegionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutAttachmentRoutingPolicyLabelCommandInput,
  type PutAttachmentRoutingPolicyLabelCommandOutput,
  PutAttachmentRoutingPolicyLabelCommand,
} from "./commands/PutAttachmentRoutingPolicyLabelCommand";
import {
  type PutCoreNetworkPolicyCommandInput,
  type PutCoreNetworkPolicyCommandOutput,
  PutCoreNetworkPolicyCommand,
} from "./commands/PutCoreNetworkPolicyCommand";
import {
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutResourcePolicyCommand,
} from "./commands/PutResourcePolicyCommand";
import {
  type RegisterTransitGatewayCommandInput,
  type RegisterTransitGatewayCommandOutput,
  RegisterTransitGatewayCommand,
} from "./commands/RegisterTransitGatewayCommand";
import {
  type RejectAttachmentCommandInput,
  type RejectAttachmentCommandOutput,
  RejectAttachmentCommand,
} from "./commands/RejectAttachmentCommand";
import {
  type RemoveAttachmentRoutingPolicyLabelCommandInput,
  type RemoveAttachmentRoutingPolicyLabelCommandOutput,
  RemoveAttachmentRoutingPolicyLabelCommand,
} from "./commands/RemoveAttachmentRoutingPolicyLabelCommand";
import {
  type RestoreCoreNetworkPolicyVersionCommandInput,
  type RestoreCoreNetworkPolicyVersionCommandOutput,
  RestoreCoreNetworkPolicyVersionCommand,
} from "./commands/RestoreCoreNetworkPolicyVersionCommand";
import {
  type StartCoreNetworkPolicyDryRunCommandInput,
  type StartCoreNetworkPolicyDryRunCommandOutput,
  StartCoreNetworkPolicyDryRunCommand,
} from "./commands/StartCoreNetworkPolicyDryRunCommand";
import {
  type StartOrganizationServiceAccessUpdateCommandInput,
  type StartOrganizationServiceAccessUpdateCommandOutput,
  StartOrganizationServiceAccessUpdateCommand,
} from "./commands/StartOrganizationServiceAccessUpdateCommand";
import {
  type StartRouteAnalysisCommandInput,
  type StartRouteAnalysisCommandOutput,
  StartRouteAnalysisCommand,
} from "./commands/StartRouteAnalysisCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateAttachmentNatConfigurationCommandInput,
  type UpdateAttachmentNatConfigurationCommandOutput,
  UpdateAttachmentNatConfigurationCommand,
} from "./commands/UpdateAttachmentNatConfigurationCommand";
import {
  type UpdateConnectionCommandInput,
  type UpdateConnectionCommandOutput,
  UpdateConnectionCommand,
} from "./commands/UpdateConnectionCommand";
import {
  type UpdateContextStoreCommandInput,
  type UpdateContextStoreCommandOutput,
  UpdateContextStoreCommand,
} from "./commands/UpdateContextStoreCommand";
import {
  type UpdateCoreNetworkCommandInput,
  type UpdateCoreNetworkCommandOutput,
  UpdateCoreNetworkCommand,
} from "./commands/UpdateCoreNetworkCommand";
import {
  type UpdateDeviceCommandInput,
  type UpdateDeviceCommandOutput,
  UpdateDeviceCommand,
} from "./commands/UpdateDeviceCommand";
import {
  type UpdateDirectConnectGatewayAttachmentCommandInput,
  type UpdateDirectConnectGatewayAttachmentCommandOutput,
  UpdateDirectConnectGatewayAttachmentCommand,
} from "./commands/UpdateDirectConnectGatewayAttachmentCommand";
import {
  type UpdateGlobalNetworkCommandInput,
  type UpdateGlobalNetworkCommandOutput,
  UpdateGlobalNetworkCommand,
} from "./commands/UpdateGlobalNetworkCommand";
import {
  type UpdateLinkCommandInput,
  type UpdateLinkCommandOutput,
  UpdateLinkCommand,
} from "./commands/UpdateLinkCommand";
import {
  type UpdateNetworkResourceMetadataCommandInput,
  type UpdateNetworkResourceMetadataCommandOutput,
  UpdateNetworkResourceMetadataCommand,
} from "./commands/UpdateNetworkResourceMetadataCommand";
import {
  type UpdateNetworkScopeCommandInput,
  type UpdateNetworkScopeCommandOutput,
  UpdateNetworkScopeCommand,
} from "./commands/UpdateNetworkScopeCommand";
import {
  type UpdateSiteCommandInput,
  type UpdateSiteCommandOutput,
  UpdateSiteCommand,
} from "./commands/UpdateSiteCommand";
import {
  type UpdateSseConnectCommandInput,
  type UpdateSseConnectCommandOutput,
  UpdateSseConnectCommand,
} from "./commands/UpdateSseConnectCommand";
import {
  type UpdateVpcAttachmentCommandInput,
  type UpdateVpcAttachmentCommandOutput,
  UpdateVpcAttachmentCommand,
} from "./commands/UpdateVpcAttachmentCommand";
import { NetworkManagerClient } from "./NetworkManagerClient";
import { paginateDescribeGlobalNetworks } from "./pagination/DescribeGlobalNetworksPaginator";
import { paginateGetConnections } from "./pagination/GetConnectionsPaginator";
import { paginateGetConnectPeerAssociations } from "./pagination/GetConnectPeerAssociationsPaginator";
import { paginateGetCoreNetworkChangeEvents } from "./pagination/GetCoreNetworkChangeEventsPaginator";
import { paginateGetCoreNetworkChangeSet } from "./pagination/GetCoreNetworkChangeSetPaginator";
import { paginateGetCustomerGatewayAssociations } from "./pagination/GetCustomerGatewayAssociationsPaginator";
import { paginateGetDevices } from "./pagination/GetDevicesPaginator";
import { paginateGetLinkAssociations } from "./pagination/GetLinkAssociationsPaginator";
import { paginateGetLinks } from "./pagination/GetLinksPaginator";
import { paginateGetNetworkResourceCounts } from "./pagination/GetNetworkResourceCountsPaginator";
import { paginateGetNetworkResourceRelationships } from "./pagination/GetNetworkResourceRelationshipsPaginator";
import { paginateGetNetworkResources } from "./pagination/GetNetworkResourcesPaginator";
import { paginateGetNetworkRoutes } from "./pagination/GetNetworkRoutesPaginator";
import { paginateGetNetworkTelemetry } from "./pagination/GetNetworkTelemetryPaginator";
import { paginateGetSites } from "./pagination/GetSitesPaginator";
import { paginateGetSseConnectRoutes } from "./pagination/GetSseConnectRoutesPaginator";
import {
  paginateGetTransitGatewayConnectPeerAssociations,
} from "./pagination/GetTransitGatewayConnectPeerAssociationsPaginator";
import { paginateGetTransitGatewayRegistrations } from "./pagination/GetTransitGatewayRegistrationsPaginator";
import { paginateListAttachmentNatConfigurations } from "./pagination/ListAttachmentNatConfigurationsPaginator";
import {
  paginateListAttachmentRoutingPolicyAssociations,
} from "./pagination/ListAttachmentRoutingPolicyAssociationsPaginator";
import { paginateListAttachments } from "./pagination/ListAttachmentsPaginator";
import { paginateListConnectPeers } from "./pagination/ListConnectPeersPaginator";
import { paginateListContextChanges } from "./pagination/ListContextChangesPaginator";
import { paginateListContexts } from "./pagination/ListContextsPaginator";
import { paginateListContextStoreAssociations } from "./pagination/ListContextStoreAssociationsPaginator";
import { paginateListContextStores } from "./pagination/ListContextStoresPaginator";
import { paginateListCoreNetworkDryRunRoutes } from "./pagination/ListCoreNetworkDryRunRoutesPaginator";
import { paginateListCoreNetworkPolicyVersions } from "./pagination/ListCoreNetworkPolicyVersionsPaginator";
import {
  paginateListCoreNetworkPrefixListAssociations,
} from "./pagination/ListCoreNetworkPrefixListAssociationsPaginator";
import { paginateListCoreNetworkRoutingInformation } from "./pagination/ListCoreNetworkRoutingInformationPaginator";
import { paginateListCoreNetworks } from "./pagination/ListCoreNetworksPaginator";
import { paginateListNetworkScopePrincipals } from "./pagination/ListNetworkScopePrincipalsPaginator";
import { paginateListNetworkScopes } from "./pagination/ListNetworkScopesPaginator";
import { paginateListPeerings } from "./pagination/ListPeeringsPaginator";
import { paginateListSseConnects } from "./pagination/ListSseConnectsPaginator";
import {
  paginateListSseConnectTransitGatewayAttachments,
} from "./pagination/ListSseConnectTransitGatewayAttachmentsPaginator";
import { paginateListSSERegions } from "./pagination/ListSSERegionsPaginator";

const commands = {
  AcceptAttachmentCommand,
  AssociateConnectPeerCommand,
  AssociateContextStoreCommand,
  AssociateCustomerGatewayCommand,
  AssociateLinkCommand,
  AssociateNetworkScopePrincipalCommand,
  AssociateTransitGatewayConnectPeerCommand,
  CreateConnectAttachmentCommand,
  CreateConnectionCommand,
  CreateConnectPeerCommand,
  CreateContextStoreCommand,
  CreateCoreNetworkCommand,
  CreateCoreNetworkPrefixListAssociationCommand,
  CreateDeviceCommand,
  CreateDirectConnectGatewayAttachmentCommand,
  CreateGlobalNetworkCommand,
  CreateLinkCommand,
  CreateNetworkScopeCommand,
  CreateSiteCommand,
  CreateSiteToSiteVpnAttachmentCommand,
  CreateSseConnectCommand,
  CreateSseConnectAttachmentCommand,
  CreateSseConnectTransitGatewayAttachmentCommand,
  CreateTransitGatewayPeeringCommand,
  CreateTransitGatewayRouteTableAttachmentCommand,
  CreateVpcAttachmentCommand,
  DeleteAttachmentCommand,
  DeleteConnectionCommand,
  DeleteConnectPeerCommand,
  DeleteContextStoreCommand,
  DeleteCoreNetworkCommand,
  DeleteCoreNetworkPolicyVersionCommand,
  DeleteCoreNetworkPrefixListAssociationCommand,
  DeleteDeviceCommand,
  DeleteGlobalNetworkCommand,
  DeleteLinkCommand,
  DeleteNetworkScopeCommand,
  DeletePeeringCommand,
  DeleteResourcePolicyCommand,
  DeleteSiteCommand,
  DeleteSseConnectCommand,
  DeleteSseConnectTransitGatewayAttachmentCommand,
  DeregisterTransitGatewayCommand,
  DescribeGlobalNetworksCommand,
  DisassociateConnectPeerCommand,
  DisassociateContextStoreCommand,
  DisassociateCustomerGatewayCommand,
  DisassociateLinkCommand,
  DisassociateNetworkScopePrincipalCommand,
  DisassociateTransitGatewayConnectPeerCommand,
  ExecuteCoreNetworkChangeSetCommand,
  GetConnectAttachmentCommand,
  GetConnectionsCommand,
  GetConnectPeerCommand,
  GetConnectPeerAssociationsCommand,
  GetContextStoreCommand,
  GetContextStoreAssociationCommand,
  GetContextVersionCommand,
  GetCoreNetworkCommand,
  GetCoreNetworkChangeEventsCommand,
  GetCoreNetworkChangeSetCommand,
  GetCoreNetworkPolicyCommand,
  GetCustomerGatewayAssociationsCommand,
  GetDevicesCommand,
  GetDirectConnectGatewayAttachmentCommand,
  GetLinkAssociationsCommand,
  GetLinksCommand,
  GetNetworkResourceCountsCommand,
  GetNetworkResourceRelationshipsCommand,
  GetNetworkResourcesCommand,
  GetNetworkRoutesCommand,
  GetNetworkScopeCommand,
  GetNetworkTelemetryCommand,
  GetResourcePolicyCommand,
  GetRouteAnalysisCommand,
  GetSitesCommand,
  GetSiteToSiteVpnAttachmentCommand,
  GetSseConnectCommand,
  GetSseConnectAttachmentCommand,
  GetSseConnectRoutesCommand,
  GetSseConnectTransitGatewayAttachmentCommand,
  GetTransitGatewayConnectPeerAssociationsCommand,
  GetTransitGatewayPeeringCommand,
  GetTransitGatewayRegistrationsCommand,
  GetTransitGatewayRouteTableAttachmentCommand,
  GetVpcAttachmentCommand,
  ListAttachmentNatConfigurationsCommand,
  ListAttachmentRoutingPolicyAssociationsCommand,
  ListAttachmentsCommand,
  ListConnectPeersCommand,
  ListContextChangesCommand,
  ListContextsCommand,
  ListContextStoreAssociationsCommand,
  ListContextStoresCommand,
  ListCoreNetworkDryRunRoutesCommand,
  ListCoreNetworkPolicyVersionsCommand,
  ListCoreNetworkPrefixListAssociationsCommand,
  ListCoreNetworkRoutingInformationCommand,
  ListCoreNetworksCommand,
  ListNetworkScopePrincipalsCommand,
  ListNetworkScopesCommand,
  ListOrganizationServiceAccessStatusCommand,
  ListPeeringsCommand,
  ListSseConnectsCommand,
  ListSseConnectTransitGatewayAttachmentsCommand,
  ListSSERegionsCommand,
  ListTagsForResourceCommand,
  PutAttachmentRoutingPolicyLabelCommand,
  PutCoreNetworkPolicyCommand,
  PutResourcePolicyCommand,
  RegisterTransitGatewayCommand,
  RejectAttachmentCommand,
  RemoveAttachmentRoutingPolicyLabelCommand,
  RestoreCoreNetworkPolicyVersionCommand,
  StartCoreNetworkPolicyDryRunCommand,
  StartOrganizationServiceAccessUpdateCommand,
  StartRouteAnalysisCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAttachmentNatConfigurationCommand,
  UpdateConnectionCommand,
  UpdateContextStoreCommand,
  UpdateCoreNetworkCommand,
  UpdateDeviceCommand,
  UpdateDirectConnectGatewayAttachmentCommand,
  UpdateGlobalNetworkCommand,
  UpdateLinkCommand,
  UpdateNetworkResourceMetadataCommand,
  UpdateNetworkScopeCommand,
  UpdateSiteCommand,
  UpdateSseConnectCommand,
  UpdateVpcAttachmentCommand,
};
const paginators = {
  paginateDescribeGlobalNetworks,
  paginateGetConnections,
  paginateGetConnectPeerAssociations,
  paginateGetCoreNetworkChangeEvents,
  paginateGetCoreNetworkChangeSet,
  paginateGetCustomerGatewayAssociations,
  paginateGetDevices,
  paginateGetLinkAssociations,
  paginateGetLinks,
  paginateGetNetworkResourceCounts,
  paginateGetNetworkResourceRelationships,
  paginateGetNetworkResources,
  paginateGetNetworkRoutes,
  paginateGetNetworkTelemetry,
  paginateGetSites,
  paginateGetSseConnectRoutes,
  paginateGetTransitGatewayConnectPeerAssociations,
  paginateGetTransitGatewayRegistrations,
  paginateListAttachmentNatConfigurations,
  paginateListAttachmentRoutingPolicyAssociations,
  paginateListAttachments,
  paginateListConnectPeers,
  paginateListContextChanges,
  paginateListContexts,
  paginateListContextStoreAssociations,
  paginateListContextStores,
  paginateListCoreNetworkDryRunRoutes,
  paginateListCoreNetworkPolicyVersions,
  paginateListCoreNetworkPrefixListAssociations,
  paginateListCoreNetworkRoutingInformation,
  paginateListCoreNetworks,
  paginateListNetworkScopePrincipals,
  paginateListNetworkScopes,
  paginateListPeerings,
  paginateListSseConnects,
  paginateListSseConnectTransitGatewayAttachments,
  paginateListSSERegions,
};

/**
 * @public
 */
export interface NetworkManagerRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface NetworkManager {
  /**
   * @see {@link AcceptAttachmentCommand}
   */
  acceptAttachment(
    args: AcceptAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AcceptAttachmentCommandOutput>;
  acceptAttachment(
    args: AcceptAttachmentCommandInput,
    cb: (err: any, data?: AcceptAttachmentCommandOutput) => void
  ): void;
  acceptAttachment(
    args: AcceptAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AcceptAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateConnectPeerCommand}
   */
  associateConnectPeer(
    args: AssociateConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AssociateConnectPeerCommandOutput>;
  associateConnectPeer(
    args: AssociateConnectPeerCommandInput,
    cb: (err: any, data?: AssociateConnectPeerCommandOutput) => void
  ): void;
  associateConnectPeer(
    args: AssociateConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AssociateConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateContextStoreCommand}
   */
  associateContextStore(
    args: AssociateContextStoreCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AssociateContextStoreCommandOutput>;
  associateContextStore(
    args: AssociateContextStoreCommandInput,
    cb: (err: any, data?: AssociateContextStoreCommandOutput) => void
  ): void;
  associateContextStore(
    args: AssociateContextStoreCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AssociateContextStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateCustomerGatewayCommand}
   */
  associateCustomerGateway(
    args: AssociateCustomerGatewayCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AssociateCustomerGatewayCommandOutput>;
  associateCustomerGateway(
    args: AssociateCustomerGatewayCommandInput,
    cb: (err: any, data?: AssociateCustomerGatewayCommandOutput) => void
  ): void;
  associateCustomerGateway(
    args: AssociateCustomerGatewayCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AssociateCustomerGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateLinkCommand}
   */
  associateLink(
    args: AssociateLinkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AssociateLinkCommandOutput>;
  associateLink(
    args: AssociateLinkCommandInput,
    cb: (err: any, data?: AssociateLinkCommandOutput) => void
  ): void;
  associateLink(
    args: AssociateLinkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AssociateLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateNetworkScopePrincipalCommand}
   */
  associateNetworkScopePrincipal(
    args: AssociateNetworkScopePrincipalCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AssociateNetworkScopePrincipalCommandOutput>;
  associateNetworkScopePrincipal(
    args: AssociateNetworkScopePrincipalCommandInput,
    cb: (err: any, data?: AssociateNetworkScopePrincipalCommandOutput) => void
  ): void;
  associateNetworkScopePrincipal(
    args: AssociateNetworkScopePrincipalCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AssociateNetworkScopePrincipalCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateTransitGatewayConnectPeerCommand}
   */
  associateTransitGatewayConnectPeer(
    args: AssociateTransitGatewayConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<AssociateTransitGatewayConnectPeerCommandOutput>;
  associateTransitGatewayConnectPeer(
    args: AssociateTransitGatewayConnectPeerCommandInput,
    cb: (err: any, data?: AssociateTransitGatewayConnectPeerCommandOutput) => void
  ): void;
  associateTransitGatewayConnectPeer(
    args: AssociateTransitGatewayConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: AssociateTransitGatewayConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectAttachmentCommand}
   */
  createConnectAttachment(
    args: CreateConnectAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateConnectAttachmentCommandOutput>;
  createConnectAttachment(
    args: CreateConnectAttachmentCommandInput,
    cb: (err: any, data?: CreateConnectAttachmentCommandOutput) => void
  ): void;
  createConnectAttachment(
    args: CreateConnectAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateConnectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectionCommand}
   */
  createConnection(
    args: CreateConnectionCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateConnectionCommandOutput>;
  createConnection(
    args: CreateConnectionCommandInput,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;
  createConnection(
    args: CreateConnectionCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConnectPeerCommand}
   */
  createConnectPeer(
    args: CreateConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateConnectPeerCommandOutput>;
  createConnectPeer(
    args: CreateConnectPeerCommandInput,
    cb: (err: any, data?: CreateConnectPeerCommandOutput) => void
  ): void;
  createConnectPeer(
    args: CreateConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContextStoreCommand}
   */
  createContextStore(
    args: CreateContextStoreCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateContextStoreCommandOutput>;
  createContextStore(
    args: CreateContextStoreCommandInput,
    cb: (err: any, data?: CreateContextStoreCommandOutput) => void
  ): void;
  createContextStore(
    args: CreateContextStoreCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateContextStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCoreNetworkCommand}
   */
  createCoreNetwork(
    args: CreateCoreNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateCoreNetworkCommandOutput>;
  createCoreNetwork(
    args: CreateCoreNetworkCommandInput,
    cb: (err: any, data?: CreateCoreNetworkCommandOutput) => void
  ): void;
  createCoreNetwork(
    args: CreateCoreNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateCoreNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCoreNetworkPrefixListAssociationCommand}
   */
  createCoreNetworkPrefixListAssociation(
    args: CreateCoreNetworkPrefixListAssociationCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateCoreNetworkPrefixListAssociationCommandOutput>;
  createCoreNetworkPrefixListAssociation(
    args: CreateCoreNetworkPrefixListAssociationCommandInput,
    cb: (err: any, data?: CreateCoreNetworkPrefixListAssociationCommandOutput) => void
  ): void;
  createCoreNetworkPrefixListAssociation(
    args: CreateCoreNetworkPrefixListAssociationCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateCoreNetworkPrefixListAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDeviceCommand}
   */
  createDevice(
    args: CreateDeviceCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateDeviceCommandOutput>;
  createDevice(
    args: CreateDeviceCommandInput,
    cb: (err: any, data?: CreateDeviceCommandOutput) => void
  ): void;
  createDevice(
    args: CreateDeviceCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateDeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDirectConnectGatewayAttachmentCommand}
   */
  createDirectConnectGatewayAttachment(
    args: CreateDirectConnectGatewayAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateDirectConnectGatewayAttachmentCommandOutput>;
  createDirectConnectGatewayAttachment(
    args: CreateDirectConnectGatewayAttachmentCommandInput,
    cb: (err: any, data?: CreateDirectConnectGatewayAttachmentCommandOutput) => void
  ): void;
  createDirectConnectGatewayAttachment(
    args: CreateDirectConnectGatewayAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateDirectConnectGatewayAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateGlobalNetworkCommand}
   */
  createGlobalNetwork(): Promise<CreateGlobalNetworkCommandOutput>;
  createGlobalNetwork(
    args: CreateGlobalNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateGlobalNetworkCommandOutput>;
  createGlobalNetwork(
    args: CreateGlobalNetworkCommandInput,
    cb: (err: any, data?: CreateGlobalNetworkCommandOutput) => void
  ): void;
  createGlobalNetwork(
    args: CreateGlobalNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateGlobalNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLinkCommand}
   */
  createLink(
    args: CreateLinkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateLinkCommandOutput>;
  createLink(
    args: CreateLinkCommandInput,
    cb: (err: any, data?: CreateLinkCommandOutput) => void
  ): void;
  createLink(
    args: CreateLinkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateNetworkScopeCommand}
   */
  createNetworkScope(
    args: CreateNetworkScopeCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateNetworkScopeCommandOutput>;
  createNetworkScope(
    args: CreateNetworkScopeCommandInput,
    cb: (err: any, data?: CreateNetworkScopeCommandOutput) => void
  ): void;
  createNetworkScope(
    args: CreateNetworkScopeCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateNetworkScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSiteCommand}
   */
  createSite(
    args: CreateSiteCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateSiteCommandOutput>;
  createSite(
    args: CreateSiteCommandInput,
    cb: (err: any, data?: CreateSiteCommandOutput) => void
  ): void;
  createSite(
    args: CreateSiteCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateSiteCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSiteToSiteVpnAttachmentCommand}
   */
  createSiteToSiteVpnAttachment(
    args: CreateSiteToSiteVpnAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateSiteToSiteVpnAttachmentCommandOutput>;
  createSiteToSiteVpnAttachment(
    args: CreateSiteToSiteVpnAttachmentCommandInput,
    cb: (err: any, data?: CreateSiteToSiteVpnAttachmentCommandOutput) => void
  ): void;
  createSiteToSiteVpnAttachment(
    args: CreateSiteToSiteVpnAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateSiteToSiteVpnAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSseConnectCommand}
   */
  createSseConnect(
    args: CreateSseConnectCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateSseConnectCommandOutput>;
  createSseConnect(
    args: CreateSseConnectCommandInput,
    cb: (err: any, data?: CreateSseConnectCommandOutput) => void
  ): void;
  createSseConnect(
    args: CreateSseConnectCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateSseConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSseConnectAttachmentCommand}
   */
  createSseConnectAttachment(
    args: CreateSseConnectAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateSseConnectAttachmentCommandOutput>;
  createSseConnectAttachment(
    args: CreateSseConnectAttachmentCommandInput,
    cb: (err: any, data?: CreateSseConnectAttachmentCommandOutput) => void
  ): void;
  createSseConnectAttachment(
    args: CreateSseConnectAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateSseConnectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSseConnectTransitGatewayAttachmentCommand}
   */
  createSseConnectTransitGatewayAttachment(
    args: CreateSseConnectTransitGatewayAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateSseConnectTransitGatewayAttachmentCommandOutput>;
  createSseConnectTransitGatewayAttachment(
    args: CreateSseConnectTransitGatewayAttachmentCommandInput,
    cb: (err: any, data?: CreateSseConnectTransitGatewayAttachmentCommandOutput) => void
  ): void;
  createSseConnectTransitGatewayAttachment(
    args: CreateSseConnectTransitGatewayAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateSseConnectTransitGatewayAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayPeeringCommand}
   */
  createTransitGatewayPeering(
    args: CreateTransitGatewayPeeringCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateTransitGatewayPeeringCommandOutput>;
  createTransitGatewayPeering(
    args: CreateTransitGatewayPeeringCommandInput,
    cb: (err: any, data?: CreateTransitGatewayPeeringCommandOutput) => void
  ): void;
  createTransitGatewayPeering(
    args: CreateTransitGatewayPeeringCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateTransitGatewayPeeringCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTransitGatewayRouteTableAttachmentCommand}
   */
  createTransitGatewayRouteTableAttachment(
    args: CreateTransitGatewayRouteTableAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateTransitGatewayRouteTableAttachmentCommandOutput>;
  createTransitGatewayRouteTableAttachment(
    args: CreateTransitGatewayRouteTableAttachmentCommandInput,
    cb: (err: any, data?: CreateTransitGatewayRouteTableAttachmentCommandOutput) => void
  ): void;
  createTransitGatewayRouteTableAttachment(
    args: CreateTransitGatewayRouteTableAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateTransitGatewayRouteTableAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateVpcAttachmentCommand}
   */
  createVpcAttachment(
    args: CreateVpcAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<CreateVpcAttachmentCommandOutput>;
  createVpcAttachment(
    args: CreateVpcAttachmentCommandInput,
    cb: (err: any, data?: CreateVpcAttachmentCommandOutput) => void
  ): void;
  createVpcAttachment(
    args: CreateVpcAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: CreateVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAttachmentCommand}
   */
  deleteAttachment(
    args: DeleteAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteAttachmentCommandOutput>;
  deleteAttachment(
    args: DeleteAttachmentCommandInput,
    cb: (err: any, data?: DeleteAttachmentCommandOutput) => void
  ): void;
  deleteAttachment(
    args: DeleteAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectionCommand}
   */
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteConnectionCommandOutput>;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;
  deleteConnection(
    args: DeleteConnectionCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConnectPeerCommand}
   */
  deleteConnectPeer(
    args: DeleteConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteConnectPeerCommandOutput>;
  deleteConnectPeer(
    args: DeleteConnectPeerCommandInput,
    cb: (err: any, data?: DeleteConnectPeerCommandOutput) => void
  ): void;
  deleteConnectPeer(
    args: DeleteConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContextStoreCommand}
   */
  deleteContextStore(
    args: DeleteContextStoreCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteContextStoreCommandOutput>;
  deleteContextStore(
    args: DeleteContextStoreCommandInput,
    cb: (err: any, data?: DeleteContextStoreCommandOutput) => void
  ): void;
  deleteContextStore(
    args: DeleteContextStoreCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteContextStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCoreNetworkCommand}
   */
  deleteCoreNetwork(
    args: DeleteCoreNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteCoreNetworkCommandOutput>;
  deleteCoreNetwork(
    args: DeleteCoreNetworkCommandInput,
    cb: (err: any, data?: DeleteCoreNetworkCommandOutput) => void
  ): void;
  deleteCoreNetwork(
    args: DeleteCoreNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteCoreNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCoreNetworkPolicyVersionCommand}
   */
  deleteCoreNetworkPolicyVersion(
    args: DeleteCoreNetworkPolicyVersionCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteCoreNetworkPolicyVersionCommandOutput>;
  deleteCoreNetworkPolicyVersion(
    args: DeleteCoreNetworkPolicyVersionCommandInput,
    cb: (err: any, data?: DeleteCoreNetworkPolicyVersionCommandOutput) => void
  ): void;
  deleteCoreNetworkPolicyVersion(
    args: DeleteCoreNetworkPolicyVersionCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteCoreNetworkPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCoreNetworkPrefixListAssociationCommand}
   */
  deleteCoreNetworkPrefixListAssociation(
    args: DeleteCoreNetworkPrefixListAssociationCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteCoreNetworkPrefixListAssociationCommandOutput>;
  deleteCoreNetworkPrefixListAssociation(
    args: DeleteCoreNetworkPrefixListAssociationCommandInput,
    cb: (err: any, data?: DeleteCoreNetworkPrefixListAssociationCommandOutput) => void
  ): void;
  deleteCoreNetworkPrefixListAssociation(
    args: DeleteCoreNetworkPrefixListAssociationCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteCoreNetworkPrefixListAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDeviceCommand}
   */
  deleteDevice(
    args: DeleteDeviceCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteDeviceCommandOutput>;
  deleteDevice(
    args: DeleteDeviceCommandInput,
    cb: (err: any, data?: DeleteDeviceCommandOutput) => void
  ): void;
  deleteDevice(
    args: DeleteDeviceCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteDeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteGlobalNetworkCommand}
   */
  deleteGlobalNetwork(
    args: DeleteGlobalNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteGlobalNetworkCommandOutput>;
  deleteGlobalNetwork(
    args: DeleteGlobalNetworkCommandInput,
    cb: (err: any, data?: DeleteGlobalNetworkCommandOutput) => void
  ): void;
  deleteGlobalNetwork(
    args: DeleteGlobalNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteGlobalNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLinkCommand}
   */
  deleteLink(
    args: DeleteLinkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteLinkCommandOutput>;
  deleteLink(
    args: DeleteLinkCommandInput,
    cb: (err: any, data?: DeleteLinkCommandOutput) => void
  ): void;
  deleteLink(
    args: DeleteLinkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteNetworkScopeCommand}
   */
  deleteNetworkScope(
    args: DeleteNetworkScopeCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteNetworkScopeCommandOutput>;
  deleteNetworkScope(
    args: DeleteNetworkScopeCommandInput,
    cb: (err: any, data?: DeleteNetworkScopeCommandOutput) => void
  ): void;
  deleteNetworkScope(
    args: DeleteNetworkScopeCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteNetworkScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePeeringCommand}
   */
  deletePeering(
    args: DeletePeeringCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeletePeeringCommandOutput>;
  deletePeering(
    args: DeletePeeringCommandInput,
    cb: (err: any, data?: DeletePeeringCommandOutput) => void
  ): void;
  deletePeering(
    args: DeletePeeringCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeletePeeringCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteResourcePolicyCommandOutput>;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSiteCommand}
   */
  deleteSite(
    args: DeleteSiteCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteSiteCommandOutput>;
  deleteSite(
    args: DeleteSiteCommandInput,
    cb: (err: any, data?: DeleteSiteCommandOutput) => void
  ): void;
  deleteSite(
    args: DeleteSiteCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteSiteCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSseConnectCommand}
   */
  deleteSseConnect(
    args: DeleteSseConnectCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteSseConnectCommandOutput>;
  deleteSseConnect(
    args: DeleteSseConnectCommandInput,
    cb: (err: any, data?: DeleteSseConnectCommandOutput) => void
  ): void;
  deleteSseConnect(
    args: DeleteSseConnectCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteSseConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSseConnectTransitGatewayAttachmentCommand}
   */
  deleteSseConnectTransitGatewayAttachment(
    args: DeleteSseConnectTransitGatewayAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeleteSseConnectTransitGatewayAttachmentCommandOutput>;
  deleteSseConnectTransitGatewayAttachment(
    args: DeleteSseConnectTransitGatewayAttachmentCommandInput,
    cb: (err: any, data?: DeleteSseConnectTransitGatewayAttachmentCommandOutput) => void
  ): void;
  deleteSseConnectTransitGatewayAttachment(
    args: DeleteSseConnectTransitGatewayAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeleteSseConnectTransitGatewayAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeregisterTransitGatewayCommand}
   */
  deregisterTransitGateway(
    args: DeregisterTransitGatewayCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DeregisterTransitGatewayCommandOutput>;
  deregisterTransitGateway(
    args: DeregisterTransitGatewayCommandInput,
    cb: (err: any, data?: DeregisterTransitGatewayCommandOutput) => void
  ): void;
  deregisterTransitGateway(
    args: DeregisterTransitGatewayCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DeregisterTransitGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGlobalNetworksCommand}
   */
  describeGlobalNetworks(): Promise<DescribeGlobalNetworksCommandOutput>;
  describeGlobalNetworks(
    args: DescribeGlobalNetworksCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DescribeGlobalNetworksCommandOutput>;
  describeGlobalNetworks(
    args: DescribeGlobalNetworksCommandInput,
    cb: (err: any, data?: DescribeGlobalNetworksCommandOutput) => void
  ): void;
  describeGlobalNetworks(
    args: DescribeGlobalNetworksCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DescribeGlobalNetworksCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateConnectPeerCommand}
   */
  disassociateConnectPeer(
    args: DisassociateConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DisassociateConnectPeerCommandOutput>;
  disassociateConnectPeer(
    args: DisassociateConnectPeerCommandInput,
    cb: (err: any, data?: DisassociateConnectPeerCommandOutput) => void
  ): void;
  disassociateConnectPeer(
    args: DisassociateConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DisassociateConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateContextStoreCommand}
   */
  disassociateContextStore(
    args: DisassociateContextStoreCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DisassociateContextStoreCommandOutput>;
  disassociateContextStore(
    args: DisassociateContextStoreCommandInput,
    cb: (err: any, data?: DisassociateContextStoreCommandOutput) => void
  ): void;
  disassociateContextStore(
    args: DisassociateContextStoreCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DisassociateContextStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCustomerGatewayCommand}
   */
  disassociateCustomerGateway(
    args: DisassociateCustomerGatewayCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DisassociateCustomerGatewayCommandOutput>;
  disassociateCustomerGateway(
    args: DisassociateCustomerGatewayCommandInput,
    cb: (err: any, data?: DisassociateCustomerGatewayCommandOutput) => void
  ): void;
  disassociateCustomerGateway(
    args: DisassociateCustomerGatewayCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DisassociateCustomerGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateLinkCommand}
   */
  disassociateLink(
    args: DisassociateLinkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DisassociateLinkCommandOutput>;
  disassociateLink(
    args: DisassociateLinkCommandInput,
    cb: (err: any, data?: DisassociateLinkCommandOutput) => void
  ): void;
  disassociateLink(
    args: DisassociateLinkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DisassociateLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateNetworkScopePrincipalCommand}
   */
  disassociateNetworkScopePrincipal(
    args: DisassociateNetworkScopePrincipalCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DisassociateNetworkScopePrincipalCommandOutput>;
  disassociateNetworkScopePrincipal(
    args: DisassociateNetworkScopePrincipalCommandInput,
    cb: (err: any, data?: DisassociateNetworkScopePrincipalCommandOutput) => void
  ): void;
  disassociateNetworkScopePrincipal(
    args: DisassociateNetworkScopePrincipalCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DisassociateNetworkScopePrincipalCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateTransitGatewayConnectPeerCommand}
   */
  disassociateTransitGatewayConnectPeer(
    args: DisassociateTransitGatewayConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<DisassociateTransitGatewayConnectPeerCommandOutput>;
  disassociateTransitGatewayConnectPeer(
    args: DisassociateTransitGatewayConnectPeerCommandInput,
    cb: (err: any, data?: DisassociateTransitGatewayConnectPeerCommandOutput) => void
  ): void;
  disassociateTransitGatewayConnectPeer(
    args: DisassociateTransitGatewayConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: DisassociateTransitGatewayConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteCoreNetworkChangeSetCommand}
   */
  executeCoreNetworkChangeSet(
    args: ExecuteCoreNetworkChangeSetCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ExecuteCoreNetworkChangeSetCommandOutput>;
  executeCoreNetworkChangeSet(
    args: ExecuteCoreNetworkChangeSetCommandInput,
    cb: (err: any, data?: ExecuteCoreNetworkChangeSetCommandOutput) => void
  ): void;
  executeCoreNetworkChangeSet(
    args: ExecuteCoreNetworkChangeSetCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ExecuteCoreNetworkChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectAttachmentCommand}
   */
  getConnectAttachment(
    args: GetConnectAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetConnectAttachmentCommandOutput>;
  getConnectAttachment(
    args: GetConnectAttachmentCommandInput,
    cb: (err: any, data?: GetConnectAttachmentCommandOutput) => void
  ): void;
  getConnectAttachment(
    args: GetConnectAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetConnectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectionsCommand}
   */
  getConnections(
    args: GetConnectionsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetConnectionsCommandOutput>;
  getConnections(
    args: GetConnectionsCommandInput,
    cb: (err: any, data?: GetConnectionsCommandOutput) => void
  ): void;
  getConnections(
    args: GetConnectionsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetConnectionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectPeerCommand}
   */
  getConnectPeer(
    args: GetConnectPeerCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetConnectPeerCommandOutput>;
  getConnectPeer(
    args: GetConnectPeerCommandInput,
    cb: (err: any, data?: GetConnectPeerCommandOutput) => void
  ): void;
  getConnectPeer(
    args: GetConnectPeerCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetConnectPeerCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConnectPeerAssociationsCommand}
   */
  getConnectPeerAssociations(
    args: GetConnectPeerAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetConnectPeerAssociationsCommandOutput>;
  getConnectPeerAssociations(
    args: GetConnectPeerAssociationsCommandInput,
    cb: (err: any, data?: GetConnectPeerAssociationsCommandOutput) => void
  ): void;
  getConnectPeerAssociations(
    args: GetConnectPeerAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetConnectPeerAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContextStoreCommand}
   */
  getContextStore(
    args: GetContextStoreCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetContextStoreCommandOutput>;
  getContextStore(
    args: GetContextStoreCommandInput,
    cb: (err: any, data?: GetContextStoreCommandOutput) => void
  ): void;
  getContextStore(
    args: GetContextStoreCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetContextStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContextStoreAssociationCommand}
   */
  getContextStoreAssociation(
    args: GetContextStoreAssociationCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetContextStoreAssociationCommandOutput>;
  getContextStoreAssociation(
    args: GetContextStoreAssociationCommandInput,
    cb: (err: any, data?: GetContextStoreAssociationCommandOutput) => void
  ): void;
  getContextStoreAssociation(
    args: GetContextStoreAssociationCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetContextStoreAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContextVersionCommand}
   */
  getContextVersion(
    args: GetContextVersionCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetContextVersionCommandOutput>;
  getContextVersion(
    args: GetContextVersionCommandInput,
    cb: (err: any, data?: GetContextVersionCommandOutput) => void
  ): void;
  getContextVersion(
    args: GetContextVersionCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetContextVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCoreNetworkCommand}
   */
  getCoreNetwork(
    args: GetCoreNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetCoreNetworkCommandOutput>;
  getCoreNetwork(
    args: GetCoreNetworkCommandInput,
    cb: (err: any, data?: GetCoreNetworkCommandOutput) => void
  ): void;
  getCoreNetwork(
    args: GetCoreNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetCoreNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCoreNetworkChangeEventsCommand}
   */
  getCoreNetworkChangeEvents(
    args: GetCoreNetworkChangeEventsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetCoreNetworkChangeEventsCommandOutput>;
  getCoreNetworkChangeEvents(
    args: GetCoreNetworkChangeEventsCommandInput,
    cb: (err: any, data?: GetCoreNetworkChangeEventsCommandOutput) => void
  ): void;
  getCoreNetworkChangeEvents(
    args: GetCoreNetworkChangeEventsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetCoreNetworkChangeEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCoreNetworkChangeSetCommand}
   */
  getCoreNetworkChangeSet(
    args: GetCoreNetworkChangeSetCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetCoreNetworkChangeSetCommandOutput>;
  getCoreNetworkChangeSet(
    args: GetCoreNetworkChangeSetCommandInput,
    cb: (err: any, data?: GetCoreNetworkChangeSetCommandOutput) => void
  ): void;
  getCoreNetworkChangeSet(
    args: GetCoreNetworkChangeSetCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetCoreNetworkChangeSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCoreNetworkPolicyCommand}
   */
  getCoreNetworkPolicy(
    args: GetCoreNetworkPolicyCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetCoreNetworkPolicyCommandOutput>;
  getCoreNetworkPolicy(
    args: GetCoreNetworkPolicyCommandInput,
    cb: (err: any, data?: GetCoreNetworkPolicyCommandOutput) => void
  ): void;
  getCoreNetworkPolicy(
    args: GetCoreNetworkPolicyCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetCoreNetworkPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCustomerGatewayAssociationsCommand}
   */
  getCustomerGatewayAssociations(
    args: GetCustomerGatewayAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetCustomerGatewayAssociationsCommandOutput>;
  getCustomerGatewayAssociations(
    args: GetCustomerGatewayAssociationsCommandInput,
    cb: (err: any, data?: GetCustomerGatewayAssociationsCommandOutput) => void
  ): void;
  getCustomerGatewayAssociations(
    args: GetCustomerGatewayAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetCustomerGatewayAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDevicesCommand}
   */
  getDevices(
    args: GetDevicesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetDevicesCommandOutput>;
  getDevices(
    args: GetDevicesCommandInput,
    cb: (err: any, data?: GetDevicesCommandOutput) => void
  ): void;
  getDevices(
    args: GetDevicesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetDevicesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDirectConnectGatewayAttachmentCommand}
   */
  getDirectConnectGatewayAttachment(
    args: GetDirectConnectGatewayAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetDirectConnectGatewayAttachmentCommandOutput>;
  getDirectConnectGatewayAttachment(
    args: GetDirectConnectGatewayAttachmentCommandInput,
    cb: (err: any, data?: GetDirectConnectGatewayAttachmentCommandOutput) => void
  ): void;
  getDirectConnectGatewayAttachment(
    args: GetDirectConnectGatewayAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetDirectConnectGatewayAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLinkAssociationsCommand}
   */
  getLinkAssociations(
    args: GetLinkAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetLinkAssociationsCommandOutput>;
  getLinkAssociations(
    args: GetLinkAssociationsCommandInput,
    cb: (err: any, data?: GetLinkAssociationsCommandOutput) => void
  ): void;
  getLinkAssociations(
    args: GetLinkAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetLinkAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLinksCommand}
   */
  getLinks(
    args: GetLinksCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetLinksCommandOutput>;
  getLinks(
    args: GetLinksCommandInput,
    cb: (err: any, data?: GetLinksCommandOutput) => void
  ): void;
  getLinks(
    args: GetLinksCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetLinksCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkResourceCountsCommand}
   */
  getNetworkResourceCounts(
    args: GetNetworkResourceCountsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetNetworkResourceCountsCommandOutput>;
  getNetworkResourceCounts(
    args: GetNetworkResourceCountsCommandInput,
    cb: (err: any, data?: GetNetworkResourceCountsCommandOutput) => void
  ): void;
  getNetworkResourceCounts(
    args: GetNetworkResourceCountsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetNetworkResourceCountsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkResourceRelationshipsCommand}
   */
  getNetworkResourceRelationships(
    args: GetNetworkResourceRelationshipsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetNetworkResourceRelationshipsCommandOutput>;
  getNetworkResourceRelationships(
    args: GetNetworkResourceRelationshipsCommandInput,
    cb: (err: any, data?: GetNetworkResourceRelationshipsCommandOutput) => void
  ): void;
  getNetworkResourceRelationships(
    args: GetNetworkResourceRelationshipsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetNetworkResourceRelationshipsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkResourcesCommand}
   */
  getNetworkResources(
    args: GetNetworkResourcesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetNetworkResourcesCommandOutput>;
  getNetworkResources(
    args: GetNetworkResourcesCommandInput,
    cb: (err: any, data?: GetNetworkResourcesCommandOutput) => void
  ): void;
  getNetworkResources(
    args: GetNetworkResourcesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetNetworkResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkRoutesCommand}
   */
  getNetworkRoutes(
    args: GetNetworkRoutesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetNetworkRoutesCommandOutput>;
  getNetworkRoutes(
    args: GetNetworkRoutesCommandInput,
    cb: (err: any, data?: GetNetworkRoutesCommandOutput) => void
  ): void;
  getNetworkRoutes(
    args: GetNetworkRoutesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetNetworkRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkScopeCommand}
   */
  getNetworkScope(
    args: GetNetworkScopeCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetNetworkScopeCommandOutput>;
  getNetworkScope(
    args: GetNetworkScopeCommandInput,
    cb: (err: any, data?: GetNetworkScopeCommandOutput) => void
  ): void;
  getNetworkScope(
    args: GetNetworkScopeCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetNetworkScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link GetNetworkTelemetryCommand}
   */
  getNetworkTelemetry(
    args: GetNetworkTelemetryCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetNetworkTelemetryCommandOutput>;
  getNetworkTelemetry(
    args: GetNetworkTelemetryCommandInput,
    cb: (err: any, data?: GetNetworkTelemetryCommandOutput) => void
  ): void;
  getNetworkTelemetry(
    args: GetNetworkTelemetryCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetNetworkTelemetryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetResourcePolicyCommandOutput>;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRouteAnalysisCommand}
   */
  getRouteAnalysis(
    args: GetRouteAnalysisCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetRouteAnalysisCommandOutput>;
  getRouteAnalysis(
    args: GetRouteAnalysisCommandInput,
    cb: (err: any, data?: GetRouteAnalysisCommandOutput) => void
  ): void;
  getRouteAnalysis(
    args: GetRouteAnalysisCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetRouteAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSitesCommand}
   */
  getSites(
    args: GetSitesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetSitesCommandOutput>;
  getSites(
    args: GetSitesCommandInput,
    cb: (err: any, data?: GetSitesCommandOutput) => void
  ): void;
  getSites(
    args: GetSitesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetSitesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSiteToSiteVpnAttachmentCommand}
   */
  getSiteToSiteVpnAttachment(
    args: GetSiteToSiteVpnAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetSiteToSiteVpnAttachmentCommandOutput>;
  getSiteToSiteVpnAttachment(
    args: GetSiteToSiteVpnAttachmentCommandInput,
    cb: (err: any, data?: GetSiteToSiteVpnAttachmentCommandOutput) => void
  ): void;
  getSiteToSiteVpnAttachment(
    args: GetSiteToSiteVpnAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetSiteToSiteVpnAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSseConnectCommand}
   */
  getSseConnect(
    args: GetSseConnectCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetSseConnectCommandOutput>;
  getSseConnect(
    args: GetSseConnectCommandInput,
    cb: (err: any, data?: GetSseConnectCommandOutput) => void
  ): void;
  getSseConnect(
    args: GetSseConnectCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetSseConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSseConnectAttachmentCommand}
   */
  getSseConnectAttachment(
    args: GetSseConnectAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetSseConnectAttachmentCommandOutput>;
  getSseConnectAttachment(
    args: GetSseConnectAttachmentCommandInput,
    cb: (err: any, data?: GetSseConnectAttachmentCommandOutput) => void
  ): void;
  getSseConnectAttachment(
    args: GetSseConnectAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetSseConnectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSseConnectRoutesCommand}
   */
  getSseConnectRoutes(
    args: GetSseConnectRoutesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetSseConnectRoutesCommandOutput>;
  getSseConnectRoutes(
    args: GetSseConnectRoutesCommandInput,
    cb: (err: any, data?: GetSseConnectRoutesCommandOutput) => void
  ): void;
  getSseConnectRoutes(
    args: GetSseConnectRoutesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetSseConnectRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSseConnectTransitGatewayAttachmentCommand}
   */
  getSseConnectTransitGatewayAttachment(
    args: GetSseConnectTransitGatewayAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetSseConnectTransitGatewayAttachmentCommandOutput>;
  getSseConnectTransitGatewayAttachment(
    args: GetSseConnectTransitGatewayAttachmentCommandInput,
    cb: (err: any, data?: GetSseConnectTransitGatewayAttachmentCommandOutput) => void
  ): void;
  getSseConnectTransitGatewayAttachment(
    args: GetSseConnectTransitGatewayAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetSseConnectTransitGatewayAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayConnectPeerAssociationsCommand}
   */
  getTransitGatewayConnectPeerAssociations(
    args: GetTransitGatewayConnectPeerAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetTransitGatewayConnectPeerAssociationsCommandOutput>;
  getTransitGatewayConnectPeerAssociations(
    args: GetTransitGatewayConnectPeerAssociationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayConnectPeerAssociationsCommandOutput) => void
  ): void;
  getTransitGatewayConnectPeerAssociations(
    args: GetTransitGatewayConnectPeerAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetTransitGatewayConnectPeerAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayPeeringCommand}
   */
  getTransitGatewayPeering(
    args: GetTransitGatewayPeeringCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetTransitGatewayPeeringCommandOutput>;
  getTransitGatewayPeering(
    args: GetTransitGatewayPeeringCommandInput,
    cb: (err: any, data?: GetTransitGatewayPeeringCommandOutput) => void
  ): void;
  getTransitGatewayPeering(
    args: GetTransitGatewayPeeringCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetTransitGatewayPeeringCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayRegistrationsCommand}
   */
  getTransitGatewayRegistrations(
    args: GetTransitGatewayRegistrationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetTransitGatewayRegistrationsCommandOutput>;
  getTransitGatewayRegistrations(
    args: GetTransitGatewayRegistrationsCommandInput,
    cb: (err: any, data?: GetTransitGatewayRegistrationsCommandOutput) => void
  ): void;
  getTransitGatewayRegistrations(
    args: GetTransitGatewayRegistrationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetTransitGatewayRegistrationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTransitGatewayRouteTableAttachmentCommand}
   */
  getTransitGatewayRouteTableAttachment(
    args: GetTransitGatewayRouteTableAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetTransitGatewayRouteTableAttachmentCommandOutput>;
  getTransitGatewayRouteTableAttachment(
    args: GetTransitGatewayRouteTableAttachmentCommandInput,
    cb: (err: any, data?: GetTransitGatewayRouteTableAttachmentCommandOutput) => void
  ): void;
  getTransitGatewayRouteTableAttachment(
    args: GetTransitGatewayRouteTableAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetTransitGatewayRouteTableAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetVpcAttachmentCommand}
   */
  getVpcAttachment(
    args: GetVpcAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<GetVpcAttachmentCommandOutput>;
  getVpcAttachment(
    args: GetVpcAttachmentCommandInput,
    cb: (err: any, data?: GetVpcAttachmentCommandOutput) => void
  ): void;
  getVpcAttachment(
    args: GetVpcAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: GetVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachmentNatConfigurationsCommand}
   */
  listAttachmentNatConfigurations(): Promise<ListAttachmentNatConfigurationsCommandOutput>;
  listAttachmentNatConfigurations(
    args: ListAttachmentNatConfigurationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListAttachmentNatConfigurationsCommandOutput>;
  listAttachmentNatConfigurations(
    args: ListAttachmentNatConfigurationsCommandInput,
    cb: (err: any, data?: ListAttachmentNatConfigurationsCommandOutput) => void
  ): void;
  listAttachmentNatConfigurations(
    args: ListAttachmentNatConfigurationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListAttachmentNatConfigurationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachmentRoutingPolicyAssociationsCommand}
   */
  listAttachmentRoutingPolicyAssociations(
    args: ListAttachmentRoutingPolicyAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListAttachmentRoutingPolicyAssociationsCommandOutput>;
  listAttachmentRoutingPolicyAssociations(
    args: ListAttachmentRoutingPolicyAssociationsCommandInput,
    cb: (err: any, data?: ListAttachmentRoutingPolicyAssociationsCommandOutput) => void
  ): void;
  listAttachmentRoutingPolicyAssociations(
    args: ListAttachmentRoutingPolicyAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListAttachmentRoutingPolicyAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAttachmentsCommand}
   */
  listAttachments(): Promise<ListAttachmentsCommandOutput>;
  listAttachments(
    args: ListAttachmentsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListAttachmentsCommandOutput>;
  listAttachments(
    args: ListAttachmentsCommandInput,
    cb: (err: any, data?: ListAttachmentsCommandOutput) => void
  ): void;
  listAttachments(
    args: ListAttachmentsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConnectPeersCommand}
   */
  listConnectPeers(): Promise<ListConnectPeersCommandOutput>;
  listConnectPeers(
    args: ListConnectPeersCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListConnectPeersCommandOutput>;
  listConnectPeers(
    args: ListConnectPeersCommandInput,
    cb: (err: any, data?: ListConnectPeersCommandOutput) => void
  ): void;
  listConnectPeers(
    args: ListConnectPeersCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListConnectPeersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContextChangesCommand}
   */
  listContextChanges(
    args: ListContextChangesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListContextChangesCommandOutput>;
  listContextChanges(
    args: ListContextChangesCommandInput,
    cb: (err: any, data?: ListContextChangesCommandOutput) => void
  ): void;
  listContextChanges(
    args: ListContextChangesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListContextChangesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContextsCommand}
   */
  listContexts(
    args: ListContextsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListContextsCommandOutput>;
  listContexts(
    args: ListContextsCommandInput,
    cb: (err: any, data?: ListContextsCommandOutput) => void
  ): void;
  listContexts(
    args: ListContextsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListContextsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContextStoreAssociationsCommand}
   */
  listContextStoreAssociations(
    args: ListContextStoreAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListContextStoreAssociationsCommandOutput>;
  listContextStoreAssociations(
    args: ListContextStoreAssociationsCommandInput,
    cb: (err: any, data?: ListContextStoreAssociationsCommandOutput) => void
  ): void;
  listContextStoreAssociations(
    args: ListContextStoreAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListContextStoreAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContextStoresCommand}
   */
  listContextStores(): Promise<ListContextStoresCommandOutput>;
  listContextStores(
    args: ListContextStoresCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListContextStoresCommandOutput>;
  listContextStores(
    args: ListContextStoresCommandInput,
    cb: (err: any, data?: ListContextStoresCommandOutput) => void
  ): void;
  listContextStores(
    args: ListContextStoresCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListContextStoresCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoreNetworkDryRunRoutesCommand}
   */
  listCoreNetworkDryRunRoutes(
    args: ListCoreNetworkDryRunRoutesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListCoreNetworkDryRunRoutesCommandOutput>;
  listCoreNetworkDryRunRoutes(
    args: ListCoreNetworkDryRunRoutesCommandInput,
    cb: (err: any, data?: ListCoreNetworkDryRunRoutesCommandOutput) => void
  ): void;
  listCoreNetworkDryRunRoutes(
    args: ListCoreNetworkDryRunRoutesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListCoreNetworkDryRunRoutesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoreNetworkPolicyVersionsCommand}
   */
  listCoreNetworkPolicyVersions(
    args: ListCoreNetworkPolicyVersionsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListCoreNetworkPolicyVersionsCommandOutput>;
  listCoreNetworkPolicyVersions(
    args: ListCoreNetworkPolicyVersionsCommandInput,
    cb: (err: any, data?: ListCoreNetworkPolicyVersionsCommandOutput) => void
  ): void;
  listCoreNetworkPolicyVersions(
    args: ListCoreNetworkPolicyVersionsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListCoreNetworkPolicyVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoreNetworkPrefixListAssociationsCommand}
   */
  listCoreNetworkPrefixListAssociations(
    args: ListCoreNetworkPrefixListAssociationsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListCoreNetworkPrefixListAssociationsCommandOutput>;
  listCoreNetworkPrefixListAssociations(
    args: ListCoreNetworkPrefixListAssociationsCommandInput,
    cb: (err: any, data?: ListCoreNetworkPrefixListAssociationsCommandOutput) => void
  ): void;
  listCoreNetworkPrefixListAssociations(
    args: ListCoreNetworkPrefixListAssociationsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListCoreNetworkPrefixListAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoreNetworkRoutingInformationCommand}
   */
  listCoreNetworkRoutingInformation(
    args: ListCoreNetworkRoutingInformationCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListCoreNetworkRoutingInformationCommandOutput>;
  listCoreNetworkRoutingInformation(
    args: ListCoreNetworkRoutingInformationCommandInput,
    cb: (err: any, data?: ListCoreNetworkRoutingInformationCommandOutput) => void
  ): void;
  listCoreNetworkRoutingInformation(
    args: ListCoreNetworkRoutingInformationCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListCoreNetworkRoutingInformationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCoreNetworksCommand}
   */
  listCoreNetworks(): Promise<ListCoreNetworksCommandOutput>;
  listCoreNetworks(
    args: ListCoreNetworksCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListCoreNetworksCommandOutput>;
  listCoreNetworks(
    args: ListCoreNetworksCommandInput,
    cb: (err: any, data?: ListCoreNetworksCommandOutput) => void
  ): void;
  listCoreNetworks(
    args: ListCoreNetworksCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListCoreNetworksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNetworkScopePrincipalsCommand}
   */
  listNetworkScopePrincipals(
    args: ListNetworkScopePrincipalsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListNetworkScopePrincipalsCommandOutput>;
  listNetworkScopePrincipals(
    args: ListNetworkScopePrincipalsCommandInput,
    cb: (err: any, data?: ListNetworkScopePrincipalsCommandOutput) => void
  ): void;
  listNetworkScopePrincipals(
    args: ListNetworkScopePrincipalsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListNetworkScopePrincipalsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListNetworkScopesCommand}
   */
  listNetworkScopes(): Promise<ListNetworkScopesCommandOutput>;
  listNetworkScopes(
    args: ListNetworkScopesCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListNetworkScopesCommandOutput>;
  listNetworkScopes(
    args: ListNetworkScopesCommandInput,
    cb: (err: any, data?: ListNetworkScopesCommandOutput) => void
  ): void;
  listNetworkScopes(
    args: ListNetworkScopesCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListNetworkScopesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganizationServiceAccessStatusCommand}
   */
  listOrganizationServiceAccessStatus(): Promise<ListOrganizationServiceAccessStatusCommandOutput>;
  listOrganizationServiceAccessStatus(
    args: ListOrganizationServiceAccessStatusCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListOrganizationServiceAccessStatusCommandOutput>;
  listOrganizationServiceAccessStatus(
    args: ListOrganizationServiceAccessStatusCommandInput,
    cb: (err: any, data?: ListOrganizationServiceAccessStatusCommandOutput) => void
  ): void;
  listOrganizationServiceAccessStatus(
    args: ListOrganizationServiceAccessStatusCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListOrganizationServiceAccessStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPeeringsCommand}
   */
  listPeerings(): Promise<ListPeeringsCommandOutput>;
  listPeerings(
    args: ListPeeringsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListPeeringsCommandOutput>;
  listPeerings(
    args: ListPeeringsCommandInput,
    cb: (err: any, data?: ListPeeringsCommandOutput) => void
  ): void;
  listPeerings(
    args: ListPeeringsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListPeeringsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSseConnectsCommand}
   */
  listSseConnects(): Promise<ListSseConnectsCommandOutput>;
  listSseConnects(
    args: ListSseConnectsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListSseConnectsCommandOutput>;
  listSseConnects(
    args: ListSseConnectsCommandInput,
    cb: (err: any, data?: ListSseConnectsCommandOutput) => void
  ): void;
  listSseConnects(
    args: ListSseConnectsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListSseConnectsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSseConnectTransitGatewayAttachmentsCommand}
   */
  listSseConnectTransitGatewayAttachments(): Promise<ListSseConnectTransitGatewayAttachmentsCommandOutput>;
  listSseConnectTransitGatewayAttachments(
    args: ListSseConnectTransitGatewayAttachmentsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListSseConnectTransitGatewayAttachmentsCommandOutput>;
  listSseConnectTransitGatewayAttachments(
    args: ListSseConnectTransitGatewayAttachmentsCommandInput,
    cb: (err: any, data?: ListSseConnectTransitGatewayAttachmentsCommandOutput) => void
  ): void;
  listSseConnectTransitGatewayAttachments(
    args: ListSseConnectTransitGatewayAttachmentsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListSseConnectTransitGatewayAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSSERegionsCommand}
   */
  listSSERegions(
    args: ListSSERegionsCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListSSERegionsCommandOutput>;
  listSSERegions(
    args: ListSSERegionsCommandInput,
    cb: (err: any, data?: ListSSERegionsCommandOutput) => void
  ): void;
  listSSERegions(
    args: ListSSERegionsCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListSSERegionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAttachmentRoutingPolicyLabelCommand}
   */
  putAttachmentRoutingPolicyLabel(
    args: PutAttachmentRoutingPolicyLabelCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<PutAttachmentRoutingPolicyLabelCommandOutput>;
  putAttachmentRoutingPolicyLabel(
    args: PutAttachmentRoutingPolicyLabelCommandInput,
    cb: (err: any, data?: PutAttachmentRoutingPolicyLabelCommandOutput) => void
  ): void;
  putAttachmentRoutingPolicyLabel(
    args: PutAttachmentRoutingPolicyLabelCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: PutAttachmentRoutingPolicyLabelCommandOutput) => void
  ): void;

  /**
   * @see {@link PutCoreNetworkPolicyCommand}
   */
  putCoreNetworkPolicy(
    args: PutCoreNetworkPolicyCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<PutCoreNetworkPolicyCommandOutput>;
  putCoreNetworkPolicy(
    args: PutCoreNetworkPolicyCommandInput,
    cb: (err: any, data?: PutCoreNetworkPolicyCommandOutput) => void
  ): void;
  putCoreNetworkPolicy(
    args: PutCoreNetworkPolicyCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: PutCoreNetworkPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<PutResourcePolicyCommandOutput>;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: PutResourcePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterTransitGatewayCommand}
   */
  registerTransitGateway(
    args: RegisterTransitGatewayCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<RegisterTransitGatewayCommandOutput>;
  registerTransitGateway(
    args: RegisterTransitGatewayCommandInput,
    cb: (err: any, data?: RegisterTransitGatewayCommandOutput) => void
  ): void;
  registerTransitGateway(
    args: RegisterTransitGatewayCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: RegisterTransitGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectAttachmentCommand}
   */
  rejectAttachment(
    args: RejectAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<RejectAttachmentCommandOutput>;
  rejectAttachment(
    args: RejectAttachmentCommandInput,
    cb: (err: any, data?: RejectAttachmentCommandOutput) => void
  ): void;
  rejectAttachment(
    args: RejectAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: RejectAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveAttachmentRoutingPolicyLabelCommand}
   */
  removeAttachmentRoutingPolicyLabel(
    args: RemoveAttachmentRoutingPolicyLabelCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<RemoveAttachmentRoutingPolicyLabelCommandOutput>;
  removeAttachmentRoutingPolicyLabel(
    args: RemoveAttachmentRoutingPolicyLabelCommandInput,
    cb: (err: any, data?: RemoveAttachmentRoutingPolicyLabelCommandOutput) => void
  ): void;
  removeAttachmentRoutingPolicyLabel(
    args: RemoveAttachmentRoutingPolicyLabelCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: RemoveAttachmentRoutingPolicyLabelCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreCoreNetworkPolicyVersionCommand}
   */
  restoreCoreNetworkPolicyVersion(
    args: RestoreCoreNetworkPolicyVersionCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<RestoreCoreNetworkPolicyVersionCommandOutput>;
  restoreCoreNetworkPolicyVersion(
    args: RestoreCoreNetworkPolicyVersionCommandInput,
    cb: (err: any, data?: RestoreCoreNetworkPolicyVersionCommandOutput) => void
  ): void;
  restoreCoreNetworkPolicyVersion(
    args: RestoreCoreNetworkPolicyVersionCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: RestoreCoreNetworkPolicyVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCoreNetworkPolicyDryRunCommand}
   */
  startCoreNetworkPolicyDryRun(
    args: StartCoreNetworkPolicyDryRunCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<StartCoreNetworkPolicyDryRunCommandOutput>;
  startCoreNetworkPolicyDryRun(
    args: StartCoreNetworkPolicyDryRunCommandInput,
    cb: (err: any, data?: StartCoreNetworkPolicyDryRunCommandOutput) => void
  ): void;
  startCoreNetworkPolicyDryRun(
    args: StartCoreNetworkPolicyDryRunCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: StartCoreNetworkPolicyDryRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOrganizationServiceAccessUpdateCommand}
   */
  startOrganizationServiceAccessUpdate(
    args: StartOrganizationServiceAccessUpdateCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<StartOrganizationServiceAccessUpdateCommandOutput>;
  startOrganizationServiceAccessUpdate(
    args: StartOrganizationServiceAccessUpdateCommandInput,
    cb: (err: any, data?: StartOrganizationServiceAccessUpdateCommandOutput) => void
  ): void;
  startOrganizationServiceAccessUpdate(
    args: StartOrganizationServiceAccessUpdateCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: StartOrganizationServiceAccessUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link StartRouteAnalysisCommand}
   */
  startRouteAnalysis(
    args: StartRouteAnalysisCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<StartRouteAnalysisCommandOutput>;
  startRouteAnalysis(
    args: StartRouteAnalysisCommandInput,
    cb: (err: any, data?: StartRouteAnalysisCommandOutput) => void
  ): void;
  startRouteAnalysis(
    args: StartRouteAnalysisCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: StartRouteAnalysisCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAttachmentNatConfigurationCommand}
   */
  updateAttachmentNatConfiguration(
    args: UpdateAttachmentNatConfigurationCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateAttachmentNatConfigurationCommandOutput>;
  updateAttachmentNatConfiguration(
    args: UpdateAttachmentNatConfigurationCommandInput,
    cb: (err: any, data?: UpdateAttachmentNatConfigurationCommandOutput) => void
  ): void;
  updateAttachmentNatConfiguration(
    args: UpdateAttachmentNatConfigurationCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateAttachmentNatConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConnectionCommand}
   */
  updateConnection(
    args: UpdateConnectionCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateConnectionCommandOutput>;
  updateConnection(
    args: UpdateConnectionCommandInput,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;
  updateConnection(
    args: UpdateConnectionCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateConnectionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContextStoreCommand}
   */
  updateContextStore(
    args: UpdateContextStoreCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateContextStoreCommandOutput>;
  updateContextStore(
    args: UpdateContextStoreCommandInput,
    cb: (err: any, data?: UpdateContextStoreCommandOutput) => void
  ): void;
  updateContextStore(
    args: UpdateContextStoreCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateContextStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCoreNetworkCommand}
   */
  updateCoreNetwork(
    args: UpdateCoreNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateCoreNetworkCommandOutput>;
  updateCoreNetwork(
    args: UpdateCoreNetworkCommandInput,
    cb: (err: any, data?: UpdateCoreNetworkCommandOutput) => void
  ): void;
  updateCoreNetwork(
    args: UpdateCoreNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateCoreNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDeviceCommand}
   */
  updateDevice(
    args: UpdateDeviceCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateDeviceCommandOutput>;
  updateDevice(
    args: UpdateDeviceCommandInput,
    cb: (err: any, data?: UpdateDeviceCommandOutput) => void
  ): void;
  updateDevice(
    args: UpdateDeviceCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateDeviceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDirectConnectGatewayAttachmentCommand}
   */
  updateDirectConnectGatewayAttachment(
    args: UpdateDirectConnectGatewayAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateDirectConnectGatewayAttachmentCommandOutput>;
  updateDirectConnectGatewayAttachment(
    args: UpdateDirectConnectGatewayAttachmentCommandInput,
    cb: (err: any, data?: UpdateDirectConnectGatewayAttachmentCommandOutput) => void
  ): void;
  updateDirectConnectGatewayAttachment(
    args: UpdateDirectConnectGatewayAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateDirectConnectGatewayAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateGlobalNetworkCommand}
   */
  updateGlobalNetwork(
    args: UpdateGlobalNetworkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateGlobalNetworkCommandOutput>;
  updateGlobalNetwork(
    args: UpdateGlobalNetworkCommandInput,
    cb: (err: any, data?: UpdateGlobalNetworkCommandOutput) => void
  ): void;
  updateGlobalNetwork(
    args: UpdateGlobalNetworkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateGlobalNetworkCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLinkCommand}
   */
  updateLink(
    args: UpdateLinkCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateLinkCommandOutput>;
  updateLink(
    args: UpdateLinkCommandInput,
    cb: (err: any, data?: UpdateLinkCommandOutput) => void
  ): void;
  updateLink(
    args: UpdateLinkCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNetworkResourceMetadataCommand}
   */
  updateNetworkResourceMetadata(
    args: UpdateNetworkResourceMetadataCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateNetworkResourceMetadataCommandOutput>;
  updateNetworkResourceMetadata(
    args: UpdateNetworkResourceMetadataCommandInput,
    cb: (err: any, data?: UpdateNetworkResourceMetadataCommandOutput) => void
  ): void;
  updateNetworkResourceMetadata(
    args: UpdateNetworkResourceMetadataCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateNetworkResourceMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateNetworkScopeCommand}
   */
  updateNetworkScope(
    args: UpdateNetworkScopeCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateNetworkScopeCommandOutput>;
  updateNetworkScope(
    args: UpdateNetworkScopeCommandInput,
    cb: (err: any, data?: UpdateNetworkScopeCommandOutput) => void
  ): void;
  updateNetworkScope(
    args: UpdateNetworkScopeCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateNetworkScopeCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSiteCommand}
   */
  updateSite(
    args: UpdateSiteCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateSiteCommandOutput>;
  updateSite(
    args: UpdateSiteCommandInput,
    cb: (err: any, data?: UpdateSiteCommandOutput) => void
  ): void;
  updateSite(
    args: UpdateSiteCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateSiteCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSseConnectCommand}
   */
  updateSseConnect(
    args: UpdateSseConnectCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateSseConnectCommandOutput>;
  updateSseConnect(
    args: UpdateSseConnectCommandInput,
    cb: (err: any, data?: UpdateSseConnectCommandOutput) => void
  ): void;
  updateSseConnect(
    args: UpdateSseConnectCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateSseConnectCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateVpcAttachmentCommand}
   */
  updateVpcAttachment(
    args: UpdateVpcAttachmentCommandInput,
    options?: NetworkManagerRequestOptions
  ): Promise<UpdateVpcAttachmentCommandOutput>;
  updateVpcAttachment(
    args: UpdateVpcAttachmentCommandInput,
    cb: (err: any, data?: UpdateVpcAttachmentCommandOutput) => void
  ): void;
  updateVpcAttachment(
    args: UpdateVpcAttachmentCommandInput,
    options: NetworkManagerRequestOptions,
    cb: (err: any, data?: UpdateVpcAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeGlobalNetworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeGlobalNetworksCommandOutput}.
   */
  paginateDescribeGlobalNetworks(
    args?: DescribeGlobalNetworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeGlobalNetworksCommandOutput, NonNullable<DescribeGlobalNetworksCommandOutput["GlobalNetworks"]>[number]>;

  /**
   * @see {@link GetConnectionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetConnectionsCommandOutput}.
   */
  paginateGetConnections(
    args: GetConnectionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetConnectionsCommandOutput, NonNullable<GetConnectionsCommandOutput["Connections"]>[number]>;

  /**
   * @see {@link GetConnectPeerAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetConnectPeerAssociationsCommandOutput}.
   */
  paginateGetConnectPeerAssociations(
    args: GetConnectPeerAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetConnectPeerAssociationsCommandOutput, NonNullable<GetConnectPeerAssociationsCommandOutput["ConnectPeerAssociations"]>[number]>;

  /**
   * @see {@link GetCoreNetworkChangeEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCoreNetworkChangeEventsCommandOutput}.
   */
  paginateGetCoreNetworkChangeEvents(
    args: GetCoreNetworkChangeEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCoreNetworkChangeEventsCommandOutput, NonNullable<GetCoreNetworkChangeEventsCommandOutput["CoreNetworkChangeEvents"]>[number]>;

  /**
   * @see {@link GetCoreNetworkChangeSetCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCoreNetworkChangeSetCommandOutput}.
   */
  paginateGetCoreNetworkChangeSet(
    args: GetCoreNetworkChangeSetCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCoreNetworkChangeSetCommandOutput, NonNullable<GetCoreNetworkChangeSetCommandOutput["CoreNetworkChanges"]>[number]>;

  /**
   * @see {@link GetCustomerGatewayAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetCustomerGatewayAssociationsCommandOutput}.
   */
  paginateGetCustomerGatewayAssociations(
    args: GetCustomerGatewayAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetCustomerGatewayAssociationsCommandOutput, NonNullable<GetCustomerGatewayAssociationsCommandOutput["CustomerGatewayAssociations"]>[number]>;

  /**
   * @see {@link GetDevicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetDevicesCommandOutput}.
   */
  paginateGetDevices(
    args: GetDevicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetDevicesCommandOutput, NonNullable<GetDevicesCommandOutput["Devices"]>[number]>;

  /**
   * @see {@link GetLinkAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetLinkAssociationsCommandOutput}.
   */
  paginateGetLinkAssociations(
    args: GetLinkAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetLinkAssociationsCommandOutput, NonNullable<GetLinkAssociationsCommandOutput["LinkAssociations"]>[number]>;

  /**
   * @see {@link GetLinksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetLinksCommandOutput}.
   */
  paginateGetLinks(
    args: GetLinksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetLinksCommandOutput, NonNullable<GetLinksCommandOutput["Links"]>[number]>;

  /**
   * @see {@link GetNetworkResourceCountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetNetworkResourceCountsCommandOutput}.
   */
  paginateGetNetworkResourceCounts(
    args: GetNetworkResourceCountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetNetworkResourceCountsCommandOutput, NonNullable<GetNetworkResourceCountsCommandOutput["NetworkResourceCounts"]>[number]>;

  /**
   * @see {@link GetNetworkResourceRelationshipsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetNetworkResourceRelationshipsCommandOutput}.
   */
  paginateGetNetworkResourceRelationships(
    args: GetNetworkResourceRelationshipsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetNetworkResourceRelationshipsCommandOutput, NonNullable<GetNetworkResourceRelationshipsCommandOutput["Relationships"]>[number]>;

  /**
   * @see {@link GetNetworkResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetNetworkResourcesCommandOutput}.
   */
  paginateGetNetworkResources(
    args: GetNetworkResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetNetworkResourcesCommandOutput, NonNullable<GetNetworkResourcesCommandOutput["NetworkResources"]>[number]>;

  /**
   * @see {@link GetNetworkRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetNetworkRoutesCommandOutput}.
   */
  paginateGetNetworkRoutes(
    args: GetNetworkRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetNetworkRoutesCommandOutput, NonNullable<GetNetworkRoutesCommandOutput["NetworkRoutes"]>[number]>;

  /**
   * @see {@link GetNetworkTelemetryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetNetworkTelemetryCommandOutput}.
   */
  paginateGetNetworkTelemetry(
    args: GetNetworkTelemetryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetNetworkTelemetryCommandOutput, NonNullable<GetNetworkTelemetryCommandOutput["NetworkTelemetry"]>[number]>;

  /**
   * @see {@link GetSitesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSitesCommandOutput}.
   */
  paginateGetSites(
    args: GetSitesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSitesCommandOutput, NonNullable<GetSitesCommandOutput["Sites"]>[number]>;

  /**
   * @see {@link GetSseConnectRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetSseConnectRoutesCommandOutput}.
   */
  paginateGetSseConnectRoutes(
    args: GetSseConnectRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetSseConnectRoutesCommandOutput, NonNullable<GetSseConnectRoutesCommandOutput["Routes"]>[number]>;

  /**
   * @see {@link GetTransitGatewayConnectPeerAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayConnectPeerAssociationsCommandOutput}.
   */
  paginateGetTransitGatewayConnectPeerAssociations(
    args: GetTransitGatewayConnectPeerAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayConnectPeerAssociationsCommandOutput, NonNullable<GetTransitGatewayConnectPeerAssociationsCommandOutput["TransitGatewayConnectPeerAssociations"]>[number]>;

  /**
   * @see {@link GetTransitGatewayRegistrationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetTransitGatewayRegistrationsCommandOutput}.
   */
  paginateGetTransitGatewayRegistrations(
    args: GetTransitGatewayRegistrationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetTransitGatewayRegistrationsCommandOutput, NonNullable<GetTransitGatewayRegistrationsCommandOutput["TransitGatewayRegistrations"]>[number]>;

  /**
   * @see {@link ListAttachmentNatConfigurationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachmentNatConfigurationsCommandOutput}.
   */
  paginateListAttachmentNatConfigurations(
    args?: ListAttachmentNatConfigurationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachmentNatConfigurationsCommandOutput, NonNullable<ListAttachmentNatConfigurationsCommandOutput["AttachmentNatConfigurations"]>[number]>;

  /**
   * @see {@link ListAttachmentRoutingPolicyAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachmentRoutingPolicyAssociationsCommandOutput}.
   */
  paginateListAttachmentRoutingPolicyAssociations(
    args: ListAttachmentRoutingPolicyAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachmentRoutingPolicyAssociationsCommandOutput, NonNullable<ListAttachmentRoutingPolicyAssociationsCommandOutput["AttachmentRoutingPolicyAssociations"]>[number]>;

  /**
   * @see {@link ListAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAttachmentsCommandOutput}.
   */
  paginateListAttachments(
    args?: ListAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAttachmentsCommandOutput, NonNullable<ListAttachmentsCommandOutput["Attachments"]>[number]>;

  /**
   * @see {@link ListConnectPeersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConnectPeersCommandOutput}.
   */
  paginateListConnectPeers(
    args?: ListConnectPeersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConnectPeersCommandOutput, NonNullable<ListConnectPeersCommandOutput["ConnectPeers"]>[number]>;

  /**
   * @see {@link ListContextChangesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContextChangesCommandOutput}.
   */
  paginateListContextChanges(
    args: ListContextChangesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContextChangesCommandOutput, NonNullable<ListContextChangesCommandOutput["ContextChanges"]>[number]>;

  /**
   * @see {@link ListContextsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContextsCommandOutput}.
   */
  paginateListContexts(
    args: ListContextsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContextsCommandOutput, NonNullable<ListContextsCommandOutput["Contexts"]>[number]>;

  /**
   * @see {@link ListContextStoreAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContextStoreAssociationsCommandOutput}.
   */
  paginateListContextStoreAssociations(
    args: ListContextStoreAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContextStoreAssociationsCommandOutput, NonNullable<ListContextStoreAssociationsCommandOutput["ContextStoreAssociations"]>[number]>;

  /**
   * @see {@link ListContextStoresCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContextStoresCommandOutput}.
   */
  paginateListContextStores(
    args?: ListContextStoresCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContextStoresCommandOutput, NonNullable<ListContextStoresCommandOutput["ContextStores"]>[number]>;

  /**
   * @see {@link ListCoreNetworkDryRunRoutesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoreNetworkDryRunRoutesCommandOutput}.
   */
  paginateListCoreNetworkDryRunRoutes(
    args: ListCoreNetworkDryRunRoutesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoreNetworkDryRunRoutesCommandOutput, NonNullable<ListCoreNetworkDryRunRoutesCommandOutput["NetworkRoutes"]>[number]>;

  /**
   * @see {@link ListCoreNetworkPolicyVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoreNetworkPolicyVersionsCommandOutput}.
   */
  paginateListCoreNetworkPolicyVersions(
    args: ListCoreNetworkPolicyVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoreNetworkPolicyVersionsCommandOutput, NonNullable<ListCoreNetworkPolicyVersionsCommandOutput["CoreNetworkPolicyVersions"]>[number]>;

  /**
   * @see {@link ListCoreNetworkPrefixListAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoreNetworkPrefixListAssociationsCommandOutput}.
   */
  paginateListCoreNetworkPrefixListAssociations(
    args: ListCoreNetworkPrefixListAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoreNetworkPrefixListAssociationsCommandOutput, NonNullable<ListCoreNetworkPrefixListAssociationsCommandOutput["PrefixListAssociations"]>[number]>;

  /**
   * @see {@link ListCoreNetworkRoutingInformationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoreNetworkRoutingInformationCommandOutput}.
   */
  paginateListCoreNetworkRoutingInformation(
    args: ListCoreNetworkRoutingInformationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoreNetworkRoutingInformationCommandOutput, NonNullable<ListCoreNetworkRoutingInformationCommandOutput["CoreNetworkRoutingInformation"]>[number]>;

  /**
   * @see {@link ListCoreNetworksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCoreNetworksCommandOutput}.
   */
  paginateListCoreNetworks(
    args?: ListCoreNetworksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCoreNetworksCommandOutput, NonNullable<ListCoreNetworksCommandOutput["CoreNetworks"]>[number]>;

  /**
   * @see {@link ListNetworkScopePrincipalsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNetworkScopePrincipalsCommandOutput}.
   */
  paginateListNetworkScopePrincipals(
    args: ListNetworkScopePrincipalsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNetworkScopePrincipalsCommandOutput, NonNullable<ListNetworkScopePrincipalsCommandOutput["NetworkScopePrincipals"]>[number]>;

  /**
   * @see {@link ListNetworkScopesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListNetworkScopesCommandOutput}.
   */
  paginateListNetworkScopes(
    args?: ListNetworkScopesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListNetworkScopesCommandOutput, NonNullable<ListNetworkScopesCommandOutput["NetworkScopes"]>[number]>;

  /**
   * @see {@link ListPeeringsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPeeringsCommandOutput}.
   */
  paginateListPeerings(
    args?: ListPeeringsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPeeringsCommandOutput, NonNullable<ListPeeringsCommandOutput["Peerings"]>[number]>;

  /**
   * @see {@link ListSseConnectsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSseConnectsCommandOutput}.
   */
  paginateListSseConnects(
    args?: ListSseConnectsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSseConnectsCommandOutput, NonNullable<ListSseConnectsCommandOutput["SseConnects"]>[number]>;

  /**
   * @see {@link ListSseConnectTransitGatewayAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSseConnectTransitGatewayAttachmentsCommandOutput}.
   */
  paginateListSseConnectTransitGatewayAttachments(
    args?: ListSseConnectTransitGatewayAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSseConnectTransitGatewayAttachmentsCommandOutput, NonNullable<ListSseConnectTransitGatewayAttachmentsCommandOutput["SseConnectTransitGatewayAttachments"]>[number]>;

  /**
   * @see {@link ListSSERegionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSSERegionsCommandOutput}.
   */
  paginateListSSERegions(
    args: ListSSERegionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSSERegionsCommandOutput, NonNullable<ListSSERegionsCommandOutput["Regions"]>[number]>;
}

/**
 * Amazon Web Services enables you to centrally manage your Amazon Web Services Cloud WAN core network and your Transit Gateway network
 * across Amazon Web Services accounts, Regions, and on-premises locations.
 *
 * @public
 */
export class NetworkManager extends NetworkManagerClient implements NetworkManager {}
createAggregatedClient(commands, NetworkManager, { paginators });
