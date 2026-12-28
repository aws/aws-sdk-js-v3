// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type AssociateEmailIdentityCertificateCommandInput,
  type AssociateEmailIdentityCertificateCommandOutput,
  AssociateEmailIdentityCertificateCommand,
} from "./commands/AssociateEmailIdentityCertificateCommand";
import {
  type BatchGetMetricDataCommandInput,
  type BatchGetMetricDataCommandOutput,
  BatchGetMetricDataCommand,
} from "./commands/BatchGetMetricDataCommand";
import {
  type CancelExportJobCommandInput,
  type CancelExportJobCommandOutput,
  CancelExportJobCommand,
} from "./commands/CancelExportJobCommand";
import {
  type CreateConfigurationSetCommandInput,
  type CreateConfigurationSetCommandOutput,
  CreateConfigurationSetCommand,
} from "./commands/CreateConfigurationSetCommand";
import {
  type CreateConfigurationSetEventDestinationCommandInput,
  type CreateConfigurationSetEventDestinationCommandOutput,
  CreateConfigurationSetEventDestinationCommand,
} from "./commands/CreateConfigurationSetEventDestinationCommand";
import {
  type CreateContactCommandInput,
  type CreateContactCommandOutput,
  CreateContactCommand,
} from "./commands/CreateContactCommand";
import {
  type CreateContactListCommandInput,
  type CreateContactListCommandOutput,
  CreateContactListCommand,
} from "./commands/CreateContactListCommand";
import {
  type CreateCustomVerificationEmailTemplateCommandInput,
  type CreateCustomVerificationEmailTemplateCommandOutput,
  CreateCustomVerificationEmailTemplateCommand,
} from "./commands/CreateCustomVerificationEmailTemplateCommand";
import {
  type CreateDedicatedIpPoolCommandInput,
  type CreateDedicatedIpPoolCommandOutput,
  CreateDedicatedIpPoolCommand,
} from "./commands/CreateDedicatedIpPoolCommand";
import {
  type CreateDeliverabilityTestReportCommandInput,
  type CreateDeliverabilityTestReportCommandOutput,
  CreateDeliverabilityTestReportCommand,
} from "./commands/CreateDeliverabilityTestReportCommand";
import {
  type CreateDnsSetupUrlCommandInput,
  type CreateDnsSetupUrlCommandOutput,
  CreateDnsSetupUrlCommand,
} from "./commands/CreateDnsSetupUrlCommand";
import {
  type CreateEmailIdentityCommandInput,
  type CreateEmailIdentityCommandOutput,
  CreateEmailIdentityCommand,
} from "./commands/CreateEmailIdentityCommand";
import {
  type CreateEmailIdentityPolicyCommandInput,
  type CreateEmailIdentityPolicyCommandOutput,
  CreateEmailIdentityPolicyCommand,
} from "./commands/CreateEmailIdentityPolicyCommand";
import {
  type CreateEmailTemplateCommandInput,
  type CreateEmailTemplateCommandOutput,
  CreateEmailTemplateCommand,
} from "./commands/CreateEmailTemplateCommand";
import {
  type CreateExportJobCommandInput,
  type CreateExportJobCommandOutput,
  CreateExportJobCommand,
} from "./commands/CreateExportJobCommand";
import {
  type CreateImportJobCommandInput,
  type CreateImportJobCommandOutput,
  CreateImportJobCommand,
} from "./commands/CreateImportJobCommand";
import {
  type CreateMultiRegionEndpointCommandInput,
  type CreateMultiRegionEndpointCommandOutput,
  CreateMultiRegionEndpointCommand,
} from "./commands/CreateMultiRegionEndpointCommand";
import {
  type CreateTenantCommandInput,
  type CreateTenantCommandOutput,
  CreateTenantCommand,
} from "./commands/CreateTenantCommand";
import {
  type CreateTenantResourceAssociationCommandInput,
  type CreateTenantResourceAssociationCommandOutput,
  CreateTenantResourceAssociationCommand,
} from "./commands/CreateTenantResourceAssociationCommand";
import {
  type DeleteConfigurationSetCommandInput,
  type DeleteConfigurationSetCommandOutput,
  DeleteConfigurationSetCommand,
} from "./commands/DeleteConfigurationSetCommand";
import {
  type DeleteConfigurationSetEventDestinationCommandInput,
  type DeleteConfigurationSetEventDestinationCommandOutput,
  DeleteConfigurationSetEventDestinationCommand,
} from "./commands/DeleteConfigurationSetEventDestinationCommand";
import {
  type DeleteContactCommandInput,
  type DeleteContactCommandOutput,
  DeleteContactCommand,
} from "./commands/DeleteContactCommand";
import {
  type DeleteContactListCommandInput,
  type DeleteContactListCommandOutput,
  DeleteContactListCommand,
} from "./commands/DeleteContactListCommand";
import {
  type DeleteCustomVerificationEmailTemplateCommandInput,
  type DeleteCustomVerificationEmailTemplateCommandOutput,
  DeleteCustomVerificationEmailTemplateCommand,
} from "./commands/DeleteCustomVerificationEmailTemplateCommand";
import {
  type DeleteDedicatedIpPoolCommandInput,
  type DeleteDedicatedIpPoolCommandOutput,
  DeleteDedicatedIpPoolCommand,
} from "./commands/DeleteDedicatedIpPoolCommand";
import {
  type DeleteEmailIdentityCommandInput,
  type DeleteEmailIdentityCommandOutput,
  DeleteEmailIdentityCommand,
} from "./commands/DeleteEmailIdentityCommand";
import {
  type DeleteEmailIdentityPolicyCommandInput,
  type DeleteEmailIdentityPolicyCommandOutput,
  DeleteEmailIdentityPolicyCommand,
} from "./commands/DeleteEmailIdentityPolicyCommand";
import {
  type DeleteEmailTemplateCommandInput,
  type DeleteEmailTemplateCommandOutput,
  DeleteEmailTemplateCommand,
} from "./commands/DeleteEmailTemplateCommand";
import {
  type DeleteMultiRegionEndpointCommandInput,
  type DeleteMultiRegionEndpointCommandOutput,
  DeleteMultiRegionEndpointCommand,
} from "./commands/DeleteMultiRegionEndpointCommand";
import {
  type DeleteSuppressedDestinationCommandInput,
  type DeleteSuppressedDestinationCommandOutput,
  DeleteSuppressedDestinationCommand,
} from "./commands/DeleteSuppressedDestinationCommand";
import {
  type DeleteTenantCommandInput,
  type DeleteTenantCommandOutput,
  DeleteTenantCommand,
} from "./commands/DeleteTenantCommand";
import {
  type DeleteTenantResourceAssociationCommandInput,
  type DeleteTenantResourceAssociationCommandOutput,
  DeleteTenantResourceAssociationCommand,
} from "./commands/DeleteTenantResourceAssociationCommand";
import {
  type DisassociateEmailIdentityCertificateCommandInput,
  type DisassociateEmailIdentityCertificateCommandOutput,
  DisassociateEmailIdentityCertificateCommand,
} from "./commands/DisassociateEmailIdentityCertificateCommand";
import {
  type GetAccountCommandInput,
  type GetAccountCommandOutput,
  GetAccountCommand,
} from "./commands/GetAccountCommand";
import {
  type GetBlacklistReportsCommandInput,
  type GetBlacklistReportsCommandOutput,
  GetBlacklistReportsCommand,
} from "./commands/GetBlacklistReportsCommand";
import {
  type GetConfigurationSetCommandInput,
  type GetConfigurationSetCommandOutput,
  GetConfigurationSetCommand,
} from "./commands/GetConfigurationSetCommand";
import {
  type GetConfigurationSetEventDestinationsCommandInput,
  type GetConfigurationSetEventDestinationsCommandOutput,
  GetConfigurationSetEventDestinationsCommand,
} from "./commands/GetConfigurationSetEventDestinationsCommand";
import {
  type GetContactCommandInput,
  type GetContactCommandOutput,
  GetContactCommand,
} from "./commands/GetContactCommand";
import {
  type GetContactListCommandInput,
  type GetContactListCommandOutput,
  GetContactListCommand,
} from "./commands/GetContactListCommand";
import {
  type GetCustomVerificationEmailTemplateCommandInput,
  type GetCustomVerificationEmailTemplateCommandOutput,
  GetCustomVerificationEmailTemplateCommand,
} from "./commands/GetCustomVerificationEmailTemplateCommand";
import {
  type GetDedicatedIpCommandInput,
  type GetDedicatedIpCommandOutput,
  GetDedicatedIpCommand,
} from "./commands/GetDedicatedIpCommand";
import {
  type GetDedicatedIpPoolCommandInput,
  type GetDedicatedIpPoolCommandOutput,
  GetDedicatedIpPoolCommand,
} from "./commands/GetDedicatedIpPoolCommand";
import {
  type GetDedicatedIpsCommandInput,
  type GetDedicatedIpsCommandOutput,
  GetDedicatedIpsCommand,
} from "./commands/GetDedicatedIpsCommand";
import {
  type GetDeliverabilityDashboardOptionsCommandInput,
  type GetDeliverabilityDashboardOptionsCommandOutput,
  GetDeliverabilityDashboardOptionsCommand,
} from "./commands/GetDeliverabilityDashboardOptionsCommand";
import {
  type GetDeliverabilityTestReportCommandInput,
  type GetDeliverabilityTestReportCommandOutput,
  GetDeliverabilityTestReportCommand,
} from "./commands/GetDeliverabilityTestReportCommand";
import {
  type GetDomainDeliverabilityCampaignCommandInput,
  type GetDomainDeliverabilityCampaignCommandOutput,
  GetDomainDeliverabilityCampaignCommand,
} from "./commands/GetDomainDeliverabilityCampaignCommand";
import {
  type GetDomainStatisticsReportCommandInput,
  type GetDomainStatisticsReportCommandOutput,
  GetDomainStatisticsReportCommand,
} from "./commands/GetDomainStatisticsReportCommand";
import {
  type GetEmailAddressInsightsCommandInput,
  type GetEmailAddressInsightsCommandOutput,
  GetEmailAddressInsightsCommand,
} from "./commands/GetEmailAddressInsightsCommand";
import {
  type GetEmailIdentityCommandInput,
  type GetEmailIdentityCommandOutput,
  GetEmailIdentityCommand,
} from "./commands/GetEmailIdentityCommand";
import {
  type GetEmailIdentityPoliciesCommandInput,
  type GetEmailIdentityPoliciesCommandOutput,
  GetEmailIdentityPoliciesCommand,
} from "./commands/GetEmailIdentityPoliciesCommand";
import {
  type GetEmailTemplateCommandInput,
  type GetEmailTemplateCommandOutput,
  GetEmailTemplateCommand,
} from "./commands/GetEmailTemplateCommand";
import {
  type GetExportJobCommandInput,
  type GetExportJobCommandOutput,
  GetExportJobCommand,
} from "./commands/GetExportJobCommand";
import { type GetHealthCommandInput, type GetHealthCommandOutput, GetHealthCommand } from "./commands/GetHealthCommand";
import {
  type GetImportJobCommandInput,
  type GetImportJobCommandOutput,
  GetImportJobCommand,
} from "./commands/GetImportJobCommand";
import {
  type GetMessageInsightsCommandInput,
  type GetMessageInsightsCommandOutput,
  GetMessageInsightsCommand,
} from "./commands/GetMessageInsightsCommand";
import {
  type GetMultiRegionEndpointCommandInput,
  type GetMultiRegionEndpointCommandOutput,
  GetMultiRegionEndpointCommand,
} from "./commands/GetMultiRegionEndpointCommand";
import {
  type GetRecommendationCommandInput,
  type GetRecommendationCommandOutput,
  GetRecommendationCommand,
} from "./commands/GetRecommendationCommand";
import {
  type GetReputationEntityCommandInput,
  type GetReputationEntityCommandOutput,
  GetReputationEntityCommand,
} from "./commands/GetReputationEntityCommand";
import {
  type GetSuppressedDestinationCommandInput,
  type GetSuppressedDestinationCommandOutput,
  GetSuppressedDestinationCommand,
} from "./commands/GetSuppressedDestinationCommand";
import { type GetTenantCommandInput, type GetTenantCommandOutput, GetTenantCommand } from "./commands/GetTenantCommand";
import {
  type ListConfigurationSetsCommandInput,
  type ListConfigurationSetsCommandOutput,
  ListConfigurationSetsCommand,
} from "./commands/ListConfigurationSetsCommand";
import {
  type ListContactListsCommandInput,
  type ListContactListsCommandOutput,
  ListContactListsCommand,
} from "./commands/ListContactListsCommand";
import {
  type ListContactsCommandInput,
  type ListContactsCommandOutput,
  ListContactsCommand,
} from "./commands/ListContactsCommand";
import {
  type ListCustomVerificationEmailTemplatesCommandInput,
  type ListCustomVerificationEmailTemplatesCommandOutput,
  ListCustomVerificationEmailTemplatesCommand,
} from "./commands/ListCustomVerificationEmailTemplatesCommand";
import {
  type ListDedicatedIpPoolsCommandInput,
  type ListDedicatedIpPoolsCommandOutput,
  ListDedicatedIpPoolsCommand,
} from "./commands/ListDedicatedIpPoolsCommand";
import {
  type ListDeliverabilityTestReportsCommandInput,
  type ListDeliverabilityTestReportsCommandOutput,
  ListDeliverabilityTestReportsCommand,
} from "./commands/ListDeliverabilityTestReportsCommand";
import {
  type ListDomainDeliverabilityCampaignsCommandInput,
  type ListDomainDeliverabilityCampaignsCommandOutput,
  ListDomainDeliverabilityCampaignsCommand,
} from "./commands/ListDomainDeliverabilityCampaignsCommand";
import {
  type ListEmailIdentitiesCommandInput,
  type ListEmailIdentitiesCommandOutput,
  ListEmailIdentitiesCommand,
} from "./commands/ListEmailIdentitiesCommand";
import {
  type ListEmailIdentityCertificatesCommandInput,
  type ListEmailIdentityCertificatesCommandOutput,
  ListEmailIdentityCertificatesCommand,
} from "./commands/ListEmailIdentityCertificatesCommand";
import {
  type ListEmailTemplatesCommandInput,
  type ListEmailTemplatesCommandOutput,
  ListEmailTemplatesCommand,
} from "./commands/ListEmailTemplatesCommand";
import {
  type ListExportJobsCommandInput,
  type ListExportJobsCommandOutput,
  ListExportJobsCommand,
} from "./commands/ListExportJobsCommand";
import {
  type ListImportJobsCommandInput,
  type ListImportJobsCommandOutput,
  ListImportJobsCommand,
} from "./commands/ListImportJobsCommand";
import {
  type ListMultiRegionEndpointsCommandInput,
  type ListMultiRegionEndpointsCommandOutput,
  ListMultiRegionEndpointsCommand,
} from "./commands/ListMultiRegionEndpointsCommand";
import {
  type ListRecommendationEventsCommandInput,
  type ListRecommendationEventsCommandOutput,
  ListRecommendationEventsCommand,
} from "./commands/ListRecommendationEventsCommand";
import {
  type ListRecommendationsCommandInput,
  type ListRecommendationsCommandOutput,
  ListRecommendationsCommand,
} from "./commands/ListRecommendationsCommand";
import {
  type ListReputationEntitiesCommandInput,
  type ListReputationEntitiesCommandOutput,
  ListReputationEntitiesCommand,
} from "./commands/ListReputationEntitiesCommand";
import {
  type ListResourceTenantsCommandInput,
  type ListResourceTenantsCommandOutput,
  ListResourceTenantsCommand,
} from "./commands/ListResourceTenantsCommand";
import {
  type ListSuppressedDestinationsCommandInput,
  type ListSuppressedDestinationsCommandOutput,
  ListSuppressedDestinationsCommand,
} from "./commands/ListSuppressedDestinationsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTenantResourcesCommandInput,
  type ListTenantResourcesCommandOutput,
  ListTenantResourcesCommand,
} from "./commands/ListTenantResourcesCommand";
import {
  type ListTenantsCommandInput,
  type ListTenantsCommandOutput,
  ListTenantsCommand,
} from "./commands/ListTenantsCommand";
import {
  type PutAccountDedicatedIpWarmupAttributesCommandInput,
  type PutAccountDedicatedIpWarmupAttributesCommandOutput,
  PutAccountDedicatedIpWarmupAttributesCommand,
} from "./commands/PutAccountDedicatedIpWarmupAttributesCommand";
import {
  type PutAccountDeliveryAttributesCommandInput,
  type PutAccountDeliveryAttributesCommandOutput,
  PutAccountDeliveryAttributesCommand,
} from "./commands/PutAccountDeliveryAttributesCommand";
import {
  type PutAccountDetailsCommandInput,
  type PutAccountDetailsCommandOutput,
  PutAccountDetailsCommand,
} from "./commands/PutAccountDetailsCommand";
import {
  type PutAccountPricingAttributesCommandInput,
  type PutAccountPricingAttributesCommandOutput,
  PutAccountPricingAttributesCommand,
} from "./commands/PutAccountPricingAttributesCommand";
import {
  type PutAccountSendingAttributesCommandInput,
  type PutAccountSendingAttributesCommandOutput,
  PutAccountSendingAttributesCommand,
} from "./commands/PutAccountSendingAttributesCommand";
import {
  type PutAccountSuppressionAttributesCommandInput,
  type PutAccountSuppressionAttributesCommandOutput,
  PutAccountSuppressionAttributesCommand,
} from "./commands/PutAccountSuppressionAttributesCommand";
import {
  type PutAccountVdmAttributesCommandInput,
  type PutAccountVdmAttributesCommandOutput,
  PutAccountVdmAttributesCommand,
} from "./commands/PutAccountVdmAttributesCommand";
import {
  type PutConfigurationSetArchivingOptionsCommandInput,
  type PutConfigurationSetArchivingOptionsCommandOutput,
  PutConfigurationSetArchivingOptionsCommand,
} from "./commands/PutConfigurationSetArchivingOptionsCommand";
import {
  type PutConfigurationSetDeliveryOptionsCommandInput,
  type PutConfigurationSetDeliveryOptionsCommandOutput,
  PutConfigurationSetDeliveryOptionsCommand,
} from "./commands/PutConfigurationSetDeliveryOptionsCommand";
import {
  type PutConfigurationSetReputationOptionsCommandInput,
  type PutConfigurationSetReputationOptionsCommandOutput,
  PutConfigurationSetReputationOptionsCommand,
} from "./commands/PutConfigurationSetReputationOptionsCommand";
import {
  type PutConfigurationSetSendingOptionsCommandInput,
  type PutConfigurationSetSendingOptionsCommandOutput,
  PutConfigurationSetSendingOptionsCommand,
} from "./commands/PutConfigurationSetSendingOptionsCommand";
import {
  type PutConfigurationSetSuppressionOptionsCommandInput,
  type PutConfigurationSetSuppressionOptionsCommandOutput,
  PutConfigurationSetSuppressionOptionsCommand,
} from "./commands/PutConfigurationSetSuppressionOptionsCommand";
import {
  type PutConfigurationSetTrackingOptionsCommandInput,
  type PutConfigurationSetTrackingOptionsCommandOutput,
  PutConfigurationSetTrackingOptionsCommand,
} from "./commands/PutConfigurationSetTrackingOptionsCommand";
import {
  type PutConfigurationSetVdmOptionsCommandInput,
  type PutConfigurationSetVdmOptionsCommandOutput,
  PutConfigurationSetVdmOptionsCommand,
} from "./commands/PutConfigurationSetVdmOptionsCommand";
import {
  type PutDedicatedIpInPoolCommandInput,
  type PutDedicatedIpInPoolCommandOutput,
  PutDedicatedIpInPoolCommand,
} from "./commands/PutDedicatedIpInPoolCommand";
import {
  type PutDedicatedIpPoolScalingAttributesCommandInput,
  type PutDedicatedIpPoolScalingAttributesCommandOutput,
  PutDedicatedIpPoolScalingAttributesCommand,
} from "./commands/PutDedicatedIpPoolScalingAttributesCommand";
import {
  type PutDedicatedIpWarmupAttributesCommandInput,
  type PutDedicatedIpWarmupAttributesCommandOutput,
  PutDedicatedIpWarmupAttributesCommand,
} from "./commands/PutDedicatedIpWarmupAttributesCommand";
import {
  type PutDeliverabilityDashboardOptionCommandInput,
  type PutDeliverabilityDashboardOptionCommandOutput,
  PutDeliverabilityDashboardOptionCommand,
} from "./commands/PutDeliverabilityDashboardOptionCommand";
import {
  type PutEmailIdentityConfigurationSetAttributesCommandInput,
  type PutEmailIdentityConfigurationSetAttributesCommandOutput,
  PutEmailIdentityConfigurationSetAttributesCommand,
} from "./commands/PutEmailIdentityConfigurationSetAttributesCommand";
import {
  type PutEmailIdentityDkimAttributesCommandInput,
  type PutEmailIdentityDkimAttributesCommandOutput,
  PutEmailIdentityDkimAttributesCommand,
} from "./commands/PutEmailIdentityDkimAttributesCommand";
import {
  type PutEmailIdentityDkimSigningAttributesCommandInput,
  type PutEmailIdentityDkimSigningAttributesCommandOutput,
  PutEmailIdentityDkimSigningAttributesCommand,
} from "./commands/PutEmailIdentityDkimSigningAttributesCommand";
import {
  type PutEmailIdentityFeedbackAttributesCommandInput,
  type PutEmailIdentityFeedbackAttributesCommandOutput,
  PutEmailIdentityFeedbackAttributesCommand,
} from "./commands/PutEmailIdentityFeedbackAttributesCommand";
import {
  type PutEmailIdentityMailFromAttributesCommandInput,
  type PutEmailIdentityMailFromAttributesCommandOutput,
  PutEmailIdentityMailFromAttributesCommand,
} from "./commands/PutEmailIdentityMailFromAttributesCommand";
import {
  type PutSuppressedDestinationCommandInput,
  type PutSuppressedDestinationCommandOutput,
  PutSuppressedDestinationCommand,
} from "./commands/PutSuppressedDestinationCommand";
import {
  type PutTenantSuppressionAttributesCommandInput,
  type PutTenantSuppressionAttributesCommandOutput,
  PutTenantSuppressionAttributesCommand,
} from "./commands/PutTenantSuppressionAttributesCommand";
import {
  type SendBulkEmailCommandInput,
  type SendBulkEmailCommandOutput,
  SendBulkEmailCommand,
} from "./commands/SendBulkEmailCommand";
import {
  type SendCustomVerificationEmailCommandInput,
  type SendCustomVerificationEmailCommandOutput,
  SendCustomVerificationEmailCommand,
} from "./commands/SendCustomVerificationEmailCommand";
import { type SendEmailCommandInput, type SendEmailCommandOutput, SendEmailCommand } from "./commands/SendEmailCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type TestRenderEmailTemplateCommandInput,
  type TestRenderEmailTemplateCommandOutput,
  TestRenderEmailTemplateCommand,
} from "./commands/TestRenderEmailTemplateCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateConfigurationSetCommandInput,
  type UpdateConfigurationSetCommandOutput,
  UpdateConfigurationSetCommand,
} from "./commands/UpdateConfigurationSetCommand";
import {
  type UpdateConfigurationSetEventDestinationCommandInput,
  type UpdateConfigurationSetEventDestinationCommandOutput,
  UpdateConfigurationSetEventDestinationCommand,
} from "./commands/UpdateConfigurationSetEventDestinationCommand";
import {
  type UpdateContactCommandInput,
  type UpdateContactCommandOutput,
  UpdateContactCommand,
} from "./commands/UpdateContactCommand";
import {
  type UpdateContactListCommandInput,
  type UpdateContactListCommandOutput,
  UpdateContactListCommand,
} from "./commands/UpdateContactListCommand";
import {
  type UpdateCustomVerificationEmailTemplateCommandInput,
  type UpdateCustomVerificationEmailTemplateCommandOutput,
  UpdateCustomVerificationEmailTemplateCommand,
} from "./commands/UpdateCustomVerificationEmailTemplateCommand";
import {
  type UpdateEmailIdentityPolicyCommandInput,
  type UpdateEmailIdentityPolicyCommandOutput,
  UpdateEmailIdentityPolicyCommand,
} from "./commands/UpdateEmailIdentityPolicyCommand";
import {
  type UpdateEmailTemplateCommandInput,
  type UpdateEmailTemplateCommandOutput,
  UpdateEmailTemplateCommand,
} from "./commands/UpdateEmailTemplateCommand";
import {
  type UpdateRecommendationCommandInput,
  type UpdateRecommendationCommandOutput,
  UpdateRecommendationCommand,
} from "./commands/UpdateRecommendationCommand";
import {
  type UpdateReputationEntityCustomerManagedStatusCommandInput,
  type UpdateReputationEntityCustomerManagedStatusCommandOutput,
  UpdateReputationEntityCustomerManagedStatusCommand,
} from "./commands/UpdateReputationEntityCustomerManagedStatusCommand";
import {
  type UpdateReputationEntityPolicyCommandInput,
  type UpdateReputationEntityPolicyCommandOutput,
  UpdateReputationEntityPolicyCommand,
} from "./commands/UpdateReputationEntityPolicyCommand";
import { paginateGetDedicatedIps } from "./pagination/GetDedicatedIpsPaginator";
import { paginateListConfigurationSets } from "./pagination/ListConfigurationSetsPaginator";
import { paginateListContactLists } from "./pagination/ListContactListsPaginator";
import { paginateListContacts } from "./pagination/ListContactsPaginator";
import {
  paginateListCustomVerificationEmailTemplates,
} from "./pagination/ListCustomVerificationEmailTemplatesPaginator";
import { paginateListDedicatedIpPools } from "./pagination/ListDedicatedIpPoolsPaginator";
import { paginateListDeliverabilityTestReports } from "./pagination/ListDeliverabilityTestReportsPaginator";
import { paginateListDomainDeliverabilityCampaigns } from "./pagination/ListDomainDeliverabilityCampaignsPaginator";
import { paginateListEmailIdentities } from "./pagination/ListEmailIdentitiesPaginator";
import { paginateListEmailIdentityCertificates } from "./pagination/ListEmailIdentityCertificatesPaginator";
import { paginateListEmailTemplates } from "./pagination/ListEmailTemplatesPaginator";
import { paginateListExportJobs } from "./pagination/ListExportJobsPaginator";
import { paginateListImportJobs } from "./pagination/ListImportJobsPaginator";
import { paginateListMultiRegionEndpoints } from "./pagination/ListMultiRegionEndpointsPaginator";
import { paginateListRecommendationEvents } from "./pagination/ListRecommendationEventsPaginator";
import { paginateListRecommendations } from "./pagination/ListRecommendationsPaginator";
import { paginateListReputationEntities } from "./pagination/ListReputationEntitiesPaginator";
import { paginateListResourceTenants } from "./pagination/ListResourceTenantsPaginator";
import { paginateListSuppressedDestinations } from "./pagination/ListSuppressedDestinationsPaginator";
import { paginateListTenantResources } from "./pagination/ListTenantResourcesPaginator";
import { paginateListTenants } from "./pagination/ListTenantsPaginator";
import { SESv2Client } from "./SESv2Client";

const commands = {
  AssociateEmailIdentityCertificateCommand,
  BatchGetMetricDataCommand,
  CancelExportJobCommand,
  CreateConfigurationSetCommand,
  CreateConfigurationSetEventDestinationCommand,
  CreateContactCommand,
  CreateContactListCommand,
  CreateCustomVerificationEmailTemplateCommand,
  CreateDedicatedIpPoolCommand,
  CreateDeliverabilityTestReportCommand,
  CreateDnsSetupUrlCommand,
  CreateEmailIdentityCommand,
  CreateEmailIdentityPolicyCommand,
  CreateEmailTemplateCommand,
  CreateExportJobCommand,
  CreateImportJobCommand,
  CreateMultiRegionEndpointCommand,
  CreateTenantCommand,
  CreateTenantResourceAssociationCommand,
  DeleteConfigurationSetCommand,
  DeleteConfigurationSetEventDestinationCommand,
  DeleteContactCommand,
  DeleteContactListCommand,
  DeleteCustomVerificationEmailTemplateCommand,
  DeleteDedicatedIpPoolCommand,
  DeleteEmailIdentityCommand,
  DeleteEmailIdentityPolicyCommand,
  DeleteEmailTemplateCommand,
  DeleteMultiRegionEndpointCommand,
  DeleteSuppressedDestinationCommand,
  DeleteTenantCommand,
  DeleteTenantResourceAssociationCommand,
  DisassociateEmailIdentityCertificateCommand,
  GetAccountCommand,
  GetBlacklistReportsCommand,
  GetConfigurationSetCommand,
  GetConfigurationSetEventDestinationsCommand,
  GetContactCommand,
  GetContactListCommand,
  GetCustomVerificationEmailTemplateCommand,
  GetDedicatedIpCommand,
  GetDedicatedIpPoolCommand,
  GetDedicatedIpsCommand,
  GetDeliverabilityDashboardOptionsCommand,
  GetDeliverabilityTestReportCommand,
  GetDomainDeliverabilityCampaignCommand,
  GetDomainStatisticsReportCommand,
  GetEmailAddressInsightsCommand,
  GetEmailIdentityCommand,
  GetEmailIdentityPoliciesCommand,
  GetEmailTemplateCommand,
  GetExportJobCommand,
  GetHealthCommand,
  GetImportJobCommand,
  GetMessageInsightsCommand,
  GetMultiRegionEndpointCommand,
  GetRecommendationCommand,
  GetReputationEntityCommand,
  GetSuppressedDestinationCommand,
  GetTenantCommand,
  ListConfigurationSetsCommand,
  ListContactListsCommand,
  ListContactsCommand,
  ListCustomVerificationEmailTemplatesCommand,
  ListDedicatedIpPoolsCommand,
  ListDeliverabilityTestReportsCommand,
  ListDomainDeliverabilityCampaignsCommand,
  ListEmailIdentitiesCommand,
  ListEmailIdentityCertificatesCommand,
  ListEmailTemplatesCommand,
  ListExportJobsCommand,
  ListImportJobsCommand,
  ListMultiRegionEndpointsCommand,
  ListRecommendationEventsCommand,
  ListRecommendationsCommand,
  ListReputationEntitiesCommand,
  ListResourceTenantsCommand,
  ListSuppressedDestinationsCommand,
  ListTagsForResourceCommand,
  ListTenantResourcesCommand,
  ListTenantsCommand,
  PutAccountDedicatedIpWarmupAttributesCommand,
  PutAccountDeliveryAttributesCommand,
  PutAccountDetailsCommand,
  PutAccountPricingAttributesCommand,
  PutAccountSendingAttributesCommand,
  PutAccountSuppressionAttributesCommand,
  PutAccountVdmAttributesCommand,
  PutConfigurationSetArchivingOptionsCommand,
  PutConfigurationSetDeliveryOptionsCommand,
  PutConfigurationSetReputationOptionsCommand,
  PutConfigurationSetSendingOptionsCommand,
  PutConfigurationSetSuppressionOptionsCommand,
  PutConfigurationSetTrackingOptionsCommand,
  PutConfigurationSetVdmOptionsCommand,
  PutDedicatedIpInPoolCommand,
  PutDedicatedIpPoolScalingAttributesCommand,
  PutDedicatedIpWarmupAttributesCommand,
  PutDeliverabilityDashboardOptionCommand,
  PutEmailIdentityConfigurationSetAttributesCommand,
  PutEmailIdentityDkimAttributesCommand,
  PutEmailIdentityDkimSigningAttributesCommand,
  PutEmailIdentityFeedbackAttributesCommand,
  PutEmailIdentityMailFromAttributesCommand,
  PutSuppressedDestinationCommand,
  PutTenantSuppressionAttributesCommand,
  SendBulkEmailCommand,
  SendCustomVerificationEmailCommand,
  SendEmailCommand,
  TagResourceCommand,
  TestRenderEmailTemplateCommand,
  UntagResourceCommand,
  UpdateConfigurationSetCommand,
  UpdateConfigurationSetEventDestinationCommand,
  UpdateContactCommand,
  UpdateContactListCommand,
  UpdateCustomVerificationEmailTemplateCommand,
  UpdateEmailIdentityPolicyCommand,
  UpdateEmailTemplateCommand,
  UpdateRecommendationCommand,
  UpdateReputationEntityCustomerManagedStatusCommand,
  UpdateReputationEntityPolicyCommand,
};
const paginators = {
  paginateGetDedicatedIps,
  paginateListConfigurationSets,
  paginateListContactLists,
  paginateListContacts,
  paginateListCustomVerificationEmailTemplates,
  paginateListDedicatedIpPools,
  paginateListDeliverabilityTestReports,
  paginateListDomainDeliverabilityCampaigns,
  paginateListEmailIdentities,
  paginateListEmailIdentityCertificates,
  paginateListEmailTemplates,
  paginateListExportJobs,
  paginateListImportJobs,
  paginateListMultiRegionEndpoints,
  paginateListRecommendationEvents,
  paginateListRecommendations,
  paginateListReputationEntities,
  paginateListResourceTenants,
  paginateListSuppressedDestinations,
  paginateListTenantResources,
  paginateListTenants,
};

/**
 * @public
 */
export interface SESv2RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface SESv2 {
  /**
   * @see {@link AssociateEmailIdentityCertificateCommand}
   */
  associateEmailIdentityCertificate(
    args: AssociateEmailIdentityCertificateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<AssociateEmailIdentityCertificateCommandOutput>;
  associateEmailIdentityCertificate(
    args: AssociateEmailIdentityCertificateCommandInput,
    cb: (err: any, data?: AssociateEmailIdentityCertificateCommandOutput) => void
  ): void;
  associateEmailIdentityCertificate(
    args: AssociateEmailIdentityCertificateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: AssociateEmailIdentityCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetMetricDataCommand}
   */
  batchGetMetricData(
    args: BatchGetMetricDataCommandInput,
    options?: SESv2RequestOptions
  ): Promise<BatchGetMetricDataCommandOutput>;
  batchGetMetricData(
    args: BatchGetMetricDataCommandInput,
    cb: (err: any, data?: BatchGetMetricDataCommandOutput) => void
  ): void;
  batchGetMetricData(
    args: BatchGetMetricDataCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: BatchGetMetricDataCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelExportJobCommand}
   */
  cancelExportJob(
    args: CancelExportJobCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CancelExportJobCommandOutput>;
  cancelExportJob(
    args: CancelExportJobCommandInput,
    cb: (err: any, data?: CancelExportJobCommandOutput) => void
  ): void;
  cancelExportJob(
    args: CancelExportJobCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CancelExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConfigurationSetCommand}
   */
  createConfigurationSet(
    args: CreateConfigurationSetCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateConfigurationSetCommandOutput>;
  createConfigurationSet(
    args: CreateConfigurationSetCommandInput,
    cb: (err: any, data?: CreateConfigurationSetCommandOutput) => void
  ): void;
  createConfigurationSet(
    args: CreateConfigurationSetCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateConfigurationSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConfigurationSetEventDestinationCommand}
   */
  createConfigurationSetEventDestination(
    args: CreateConfigurationSetEventDestinationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateConfigurationSetEventDestinationCommandOutput>;
  createConfigurationSetEventDestination(
    args: CreateConfigurationSetEventDestinationCommandInput,
    cb: (err: any, data?: CreateConfigurationSetEventDestinationCommandOutput) => void
  ): void;
  createConfigurationSetEventDestination(
    args: CreateConfigurationSetEventDestinationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateConfigurationSetEventDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactCommand}
   */
  createContact(
    args: CreateContactCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateContactCommandOutput>;
  createContact(
    args: CreateContactCommandInput,
    cb: (err: any, data?: CreateContactCommandOutput) => void
  ): void;
  createContact(
    args: CreateContactCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateContactCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateContactListCommand}
   */
  createContactList(
    args: CreateContactListCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateContactListCommandOutput>;
  createContactList(
    args: CreateContactListCommandInput,
    cb: (err: any, data?: CreateContactListCommandOutput) => void
  ): void;
  createContactList(
    args: CreateContactListCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateContactListCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomVerificationEmailTemplateCommand}
   */
  createCustomVerificationEmailTemplate(
    args: CreateCustomVerificationEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateCustomVerificationEmailTemplateCommandOutput>;
  createCustomVerificationEmailTemplate(
    args: CreateCustomVerificationEmailTemplateCommandInput,
    cb: (err: any, data?: CreateCustomVerificationEmailTemplateCommandOutput) => void
  ): void;
  createCustomVerificationEmailTemplate(
    args: CreateCustomVerificationEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateCustomVerificationEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDedicatedIpPoolCommand}
   */
  createDedicatedIpPool(
    args: CreateDedicatedIpPoolCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateDedicatedIpPoolCommandOutput>;
  createDedicatedIpPool(
    args: CreateDedicatedIpPoolCommandInput,
    cb: (err: any, data?: CreateDedicatedIpPoolCommandOutput) => void
  ): void;
  createDedicatedIpPool(
    args: CreateDedicatedIpPoolCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateDedicatedIpPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDeliverabilityTestReportCommand}
   */
  createDeliverabilityTestReport(
    args: CreateDeliverabilityTestReportCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateDeliverabilityTestReportCommandOutput>;
  createDeliverabilityTestReport(
    args: CreateDeliverabilityTestReportCommandInput,
    cb: (err: any, data?: CreateDeliverabilityTestReportCommandOutput) => void
  ): void;
  createDeliverabilityTestReport(
    args: CreateDeliverabilityTestReportCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateDeliverabilityTestReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDnsSetupUrlCommand}
   */
  createDnsSetupUrl(
    args: CreateDnsSetupUrlCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateDnsSetupUrlCommandOutput>;
  createDnsSetupUrl(
    args: CreateDnsSetupUrlCommandInput,
    cb: (err: any, data?: CreateDnsSetupUrlCommandOutput) => void
  ): void;
  createDnsSetupUrl(
    args: CreateDnsSetupUrlCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateDnsSetupUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEmailIdentityCommand}
   */
  createEmailIdentity(
    args: CreateEmailIdentityCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateEmailIdentityCommandOutput>;
  createEmailIdentity(
    args: CreateEmailIdentityCommandInput,
    cb: (err: any, data?: CreateEmailIdentityCommandOutput) => void
  ): void;
  createEmailIdentity(
    args: CreateEmailIdentityCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateEmailIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEmailIdentityPolicyCommand}
   */
  createEmailIdentityPolicy(
    args: CreateEmailIdentityPolicyCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateEmailIdentityPolicyCommandOutput>;
  createEmailIdentityPolicy(
    args: CreateEmailIdentityPolicyCommandInput,
    cb: (err: any, data?: CreateEmailIdentityPolicyCommandOutput) => void
  ): void;
  createEmailIdentityPolicy(
    args: CreateEmailIdentityPolicyCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateEmailIdentityPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEmailTemplateCommand}
   */
  createEmailTemplate(
    args: CreateEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateEmailTemplateCommandOutput>;
  createEmailTemplate(
    args: CreateEmailTemplateCommandInput,
    cb: (err: any, data?: CreateEmailTemplateCommandOutput) => void
  ): void;
  createEmailTemplate(
    args: CreateEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateExportJobCommand}
   */
  createExportJob(
    args: CreateExportJobCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateExportJobCommandOutput>;
  createExportJob(
    args: CreateExportJobCommandInput,
    cb: (err: any, data?: CreateExportJobCommandOutput) => void
  ): void;
  createExportJob(
    args: CreateExportJobCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateImportJobCommand}
   */
  createImportJob(
    args: CreateImportJobCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateImportJobCommandOutput>;
  createImportJob(
    args: CreateImportJobCommandInput,
    cb: (err: any, data?: CreateImportJobCommandOutput) => void
  ): void;
  createImportJob(
    args: CreateImportJobCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMultiRegionEndpointCommand}
   */
  createMultiRegionEndpoint(
    args: CreateMultiRegionEndpointCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateMultiRegionEndpointCommandOutput>;
  createMultiRegionEndpoint(
    args: CreateMultiRegionEndpointCommandInput,
    cb: (err: any, data?: CreateMultiRegionEndpointCommandOutput) => void
  ): void;
  createMultiRegionEndpoint(
    args: CreateMultiRegionEndpointCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateMultiRegionEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTenantCommand}
   */
  createTenant(
    args: CreateTenantCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateTenantCommandOutput>;
  createTenant(
    args: CreateTenantCommandInput,
    cb: (err: any, data?: CreateTenantCommandOutput) => void
  ): void;
  createTenant(
    args: CreateTenantCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTenantResourceAssociationCommand}
   */
  createTenantResourceAssociation(
    args: CreateTenantResourceAssociationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<CreateTenantResourceAssociationCommandOutput>;
  createTenantResourceAssociation(
    args: CreateTenantResourceAssociationCommandInput,
    cb: (err: any, data?: CreateTenantResourceAssociationCommandOutput) => void
  ): void;
  createTenantResourceAssociation(
    args: CreateTenantResourceAssociationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: CreateTenantResourceAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConfigurationSetCommand}
   */
  deleteConfigurationSet(
    args: DeleteConfigurationSetCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteConfigurationSetCommandOutput>;
  deleteConfigurationSet(
    args: DeleteConfigurationSetCommandInput,
    cb: (err: any, data?: DeleteConfigurationSetCommandOutput) => void
  ): void;
  deleteConfigurationSet(
    args: DeleteConfigurationSetCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteConfigurationSetCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConfigurationSetEventDestinationCommand}
   */
  deleteConfigurationSetEventDestination(
    args: DeleteConfigurationSetEventDestinationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteConfigurationSetEventDestinationCommandOutput>;
  deleteConfigurationSetEventDestination(
    args: DeleteConfigurationSetEventDestinationCommandInput,
    cb: (err: any, data?: DeleteConfigurationSetEventDestinationCommandOutput) => void
  ): void;
  deleteConfigurationSetEventDestination(
    args: DeleteConfigurationSetEventDestinationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteConfigurationSetEventDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactCommand}
   */
  deleteContact(
    args: DeleteContactCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteContactCommandOutput>;
  deleteContact(
    args: DeleteContactCommandInput,
    cb: (err: any, data?: DeleteContactCommandOutput) => void
  ): void;
  deleteContact(
    args: DeleteContactCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteContactCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteContactListCommand}
   */
  deleteContactList(
    args: DeleteContactListCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteContactListCommandOutput>;
  deleteContactList(
    args: DeleteContactListCommandInput,
    cb: (err: any, data?: DeleteContactListCommandOutput) => void
  ): void;
  deleteContactList(
    args: DeleteContactListCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteContactListCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomVerificationEmailTemplateCommand}
   */
  deleteCustomVerificationEmailTemplate(
    args: DeleteCustomVerificationEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteCustomVerificationEmailTemplateCommandOutput>;
  deleteCustomVerificationEmailTemplate(
    args: DeleteCustomVerificationEmailTemplateCommandInput,
    cb: (err: any, data?: DeleteCustomVerificationEmailTemplateCommandOutput) => void
  ): void;
  deleteCustomVerificationEmailTemplate(
    args: DeleteCustomVerificationEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteCustomVerificationEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDedicatedIpPoolCommand}
   */
  deleteDedicatedIpPool(
    args: DeleteDedicatedIpPoolCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteDedicatedIpPoolCommandOutput>;
  deleteDedicatedIpPool(
    args: DeleteDedicatedIpPoolCommandInput,
    cb: (err: any, data?: DeleteDedicatedIpPoolCommandOutput) => void
  ): void;
  deleteDedicatedIpPool(
    args: DeleteDedicatedIpPoolCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteDedicatedIpPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEmailIdentityCommand}
   */
  deleteEmailIdentity(
    args: DeleteEmailIdentityCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteEmailIdentityCommandOutput>;
  deleteEmailIdentity(
    args: DeleteEmailIdentityCommandInput,
    cb: (err: any, data?: DeleteEmailIdentityCommandOutput) => void
  ): void;
  deleteEmailIdentity(
    args: DeleteEmailIdentityCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteEmailIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEmailIdentityPolicyCommand}
   */
  deleteEmailIdentityPolicy(
    args: DeleteEmailIdentityPolicyCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteEmailIdentityPolicyCommandOutput>;
  deleteEmailIdentityPolicy(
    args: DeleteEmailIdentityPolicyCommandInput,
    cb: (err: any, data?: DeleteEmailIdentityPolicyCommandOutput) => void
  ): void;
  deleteEmailIdentityPolicy(
    args: DeleteEmailIdentityPolicyCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteEmailIdentityPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEmailTemplateCommand}
   */
  deleteEmailTemplate(
    args: DeleteEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteEmailTemplateCommandOutput>;
  deleteEmailTemplate(
    args: DeleteEmailTemplateCommandInput,
    cb: (err: any, data?: DeleteEmailTemplateCommandOutput) => void
  ): void;
  deleteEmailTemplate(
    args: DeleteEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMultiRegionEndpointCommand}
   */
  deleteMultiRegionEndpoint(
    args: DeleteMultiRegionEndpointCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteMultiRegionEndpointCommandOutput>;
  deleteMultiRegionEndpoint(
    args: DeleteMultiRegionEndpointCommandInput,
    cb: (err: any, data?: DeleteMultiRegionEndpointCommandOutput) => void
  ): void;
  deleteMultiRegionEndpoint(
    args: DeleteMultiRegionEndpointCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteMultiRegionEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSuppressedDestinationCommand}
   */
  deleteSuppressedDestination(
    args: DeleteSuppressedDestinationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteSuppressedDestinationCommandOutput>;
  deleteSuppressedDestination(
    args: DeleteSuppressedDestinationCommandInput,
    cb: (err: any, data?: DeleteSuppressedDestinationCommandOutput) => void
  ): void;
  deleteSuppressedDestination(
    args: DeleteSuppressedDestinationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteSuppressedDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTenantCommand}
   */
  deleteTenant(
    args: DeleteTenantCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteTenantCommandOutput>;
  deleteTenant(
    args: DeleteTenantCommandInput,
    cb: (err: any, data?: DeleteTenantCommandOutput) => void
  ): void;
  deleteTenant(
    args: DeleteTenantCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTenantResourceAssociationCommand}
   */
  deleteTenantResourceAssociation(
    args: DeleteTenantResourceAssociationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DeleteTenantResourceAssociationCommandOutput>;
  deleteTenantResourceAssociation(
    args: DeleteTenantResourceAssociationCommandInput,
    cb: (err: any, data?: DeleteTenantResourceAssociationCommandOutput) => void
  ): void;
  deleteTenantResourceAssociation(
    args: DeleteTenantResourceAssociationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DeleteTenantResourceAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateEmailIdentityCertificateCommand}
   */
  disassociateEmailIdentityCertificate(
    args: DisassociateEmailIdentityCertificateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<DisassociateEmailIdentityCertificateCommandOutput>;
  disassociateEmailIdentityCertificate(
    args: DisassociateEmailIdentityCertificateCommandInput,
    cb: (err: any, data?: DisassociateEmailIdentityCertificateCommandOutput) => void
  ): void;
  disassociateEmailIdentityCertificate(
    args: DisassociateEmailIdentityCertificateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: DisassociateEmailIdentityCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountCommand}
   */
  getAccount(): Promise<GetAccountCommandOutput>;
  getAccount(
    args: GetAccountCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetAccountCommandOutput>;
  getAccount(
    args: GetAccountCommandInput,
    cb: (err: any, data?: GetAccountCommandOutput) => void
  ): void;
  getAccount(
    args: GetAccountCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link GetBlacklistReportsCommand}
   */
  getBlacklistReports(
    args: GetBlacklistReportsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetBlacklistReportsCommandOutput>;
  getBlacklistReports(
    args: GetBlacklistReportsCommandInput,
    cb: (err: any, data?: GetBlacklistReportsCommandOutput) => void
  ): void;
  getBlacklistReports(
    args: GetBlacklistReportsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetBlacklistReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationSetCommand}
   */
  getConfigurationSet(
    args: GetConfigurationSetCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetConfigurationSetCommandOutput>;
  getConfigurationSet(
    args: GetConfigurationSetCommandInput,
    cb: (err: any, data?: GetConfigurationSetCommandOutput) => void
  ): void;
  getConfigurationSet(
    args: GetConfigurationSetCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetConfigurationSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigurationSetEventDestinationsCommand}
   */
  getConfigurationSetEventDestinations(
    args: GetConfigurationSetEventDestinationsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetConfigurationSetEventDestinationsCommandOutput>;
  getConfigurationSetEventDestinations(
    args: GetConfigurationSetEventDestinationsCommandInput,
    cb: (err: any, data?: GetConfigurationSetEventDestinationsCommandOutput) => void
  ): void;
  getConfigurationSetEventDestinations(
    args: GetConfigurationSetEventDestinationsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetConfigurationSetEventDestinationsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContactCommand}
   */
  getContact(
    args: GetContactCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetContactCommandOutput>;
  getContact(
    args: GetContactCommandInput,
    cb: (err: any, data?: GetContactCommandOutput) => void
  ): void;
  getContact(
    args: GetContactCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetContactCommandOutput) => void
  ): void;

  /**
   * @see {@link GetContactListCommand}
   */
  getContactList(
    args: GetContactListCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetContactListCommandOutput>;
  getContactList(
    args: GetContactListCommandInput,
    cb: (err: any, data?: GetContactListCommandOutput) => void
  ): void;
  getContactList(
    args: GetContactListCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetContactListCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCustomVerificationEmailTemplateCommand}
   */
  getCustomVerificationEmailTemplate(
    args: GetCustomVerificationEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetCustomVerificationEmailTemplateCommandOutput>;
  getCustomVerificationEmailTemplate(
    args: GetCustomVerificationEmailTemplateCommandInput,
    cb: (err: any, data?: GetCustomVerificationEmailTemplateCommandOutput) => void
  ): void;
  getCustomVerificationEmailTemplate(
    args: GetCustomVerificationEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetCustomVerificationEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDedicatedIpCommand}
   */
  getDedicatedIp(
    args: GetDedicatedIpCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDedicatedIpCommandOutput>;
  getDedicatedIp(
    args: GetDedicatedIpCommandInput,
    cb: (err: any, data?: GetDedicatedIpCommandOutput) => void
  ): void;
  getDedicatedIp(
    args: GetDedicatedIpCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDedicatedIpCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDedicatedIpPoolCommand}
   */
  getDedicatedIpPool(
    args: GetDedicatedIpPoolCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDedicatedIpPoolCommandOutput>;
  getDedicatedIpPool(
    args: GetDedicatedIpPoolCommandInput,
    cb: (err: any, data?: GetDedicatedIpPoolCommandOutput) => void
  ): void;
  getDedicatedIpPool(
    args: GetDedicatedIpPoolCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDedicatedIpPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDedicatedIpsCommand}
   */
  getDedicatedIps(): Promise<GetDedicatedIpsCommandOutput>;
  getDedicatedIps(
    args: GetDedicatedIpsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDedicatedIpsCommandOutput>;
  getDedicatedIps(
    args: GetDedicatedIpsCommandInput,
    cb: (err: any, data?: GetDedicatedIpsCommandOutput) => void
  ): void;
  getDedicatedIps(
    args: GetDedicatedIpsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDedicatedIpsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDeliverabilityDashboardOptionsCommand}
   */
  getDeliverabilityDashboardOptions(): Promise<GetDeliverabilityDashboardOptionsCommandOutput>;
  getDeliverabilityDashboardOptions(
    args: GetDeliverabilityDashboardOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDeliverabilityDashboardOptionsCommandOutput>;
  getDeliverabilityDashboardOptions(
    args: GetDeliverabilityDashboardOptionsCommandInput,
    cb: (err: any, data?: GetDeliverabilityDashboardOptionsCommandOutput) => void
  ): void;
  getDeliverabilityDashboardOptions(
    args: GetDeliverabilityDashboardOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDeliverabilityDashboardOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDeliverabilityTestReportCommand}
   */
  getDeliverabilityTestReport(
    args: GetDeliverabilityTestReportCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDeliverabilityTestReportCommandOutput>;
  getDeliverabilityTestReport(
    args: GetDeliverabilityTestReportCommandInput,
    cb: (err: any, data?: GetDeliverabilityTestReportCommandOutput) => void
  ): void;
  getDeliverabilityTestReport(
    args: GetDeliverabilityTestReportCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDeliverabilityTestReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainDeliverabilityCampaignCommand}
   */
  getDomainDeliverabilityCampaign(
    args: GetDomainDeliverabilityCampaignCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDomainDeliverabilityCampaignCommandOutput>;
  getDomainDeliverabilityCampaign(
    args: GetDomainDeliverabilityCampaignCommandInput,
    cb: (err: any, data?: GetDomainDeliverabilityCampaignCommandOutput) => void
  ): void;
  getDomainDeliverabilityCampaign(
    args: GetDomainDeliverabilityCampaignCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDomainDeliverabilityCampaignCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDomainStatisticsReportCommand}
   */
  getDomainStatisticsReport(
    args: GetDomainStatisticsReportCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetDomainStatisticsReportCommandOutput>;
  getDomainStatisticsReport(
    args: GetDomainStatisticsReportCommandInput,
    cb: (err: any, data?: GetDomainStatisticsReportCommandOutput) => void
  ): void;
  getDomainStatisticsReport(
    args: GetDomainStatisticsReportCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetDomainStatisticsReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEmailAddressInsightsCommand}
   */
  getEmailAddressInsights(
    args: GetEmailAddressInsightsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetEmailAddressInsightsCommandOutput>;
  getEmailAddressInsights(
    args: GetEmailAddressInsightsCommandInput,
    cb: (err: any, data?: GetEmailAddressInsightsCommandOutput) => void
  ): void;
  getEmailAddressInsights(
    args: GetEmailAddressInsightsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetEmailAddressInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEmailIdentityCommand}
   */
  getEmailIdentity(
    args: GetEmailIdentityCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetEmailIdentityCommandOutput>;
  getEmailIdentity(
    args: GetEmailIdentityCommandInput,
    cb: (err: any, data?: GetEmailIdentityCommandOutput) => void
  ): void;
  getEmailIdentity(
    args: GetEmailIdentityCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetEmailIdentityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEmailIdentityPoliciesCommand}
   */
  getEmailIdentityPolicies(
    args: GetEmailIdentityPoliciesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetEmailIdentityPoliciesCommandOutput>;
  getEmailIdentityPolicies(
    args: GetEmailIdentityPoliciesCommandInput,
    cb: (err: any, data?: GetEmailIdentityPoliciesCommandOutput) => void
  ): void;
  getEmailIdentityPolicies(
    args: GetEmailIdentityPoliciesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetEmailIdentityPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEmailTemplateCommand}
   */
  getEmailTemplate(
    args: GetEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetEmailTemplateCommandOutput>;
  getEmailTemplate(
    args: GetEmailTemplateCommandInput,
    cb: (err: any, data?: GetEmailTemplateCommandOutput) => void
  ): void;
  getEmailTemplate(
    args: GetEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExportJobCommand}
   */
  getExportJob(
    args: GetExportJobCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetExportJobCommandOutput>;
  getExportJob(
    args: GetExportJobCommandInput,
    cb: (err: any, data?: GetExportJobCommandOutput) => void
  ): void;
  getExportJob(
    args: GetExportJobCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetExportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHealthCommand}
   */
  getHealth(): Promise<GetHealthCommandOutput>;
  getHealth(
    args: GetHealthCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetHealthCommandOutput>;
  getHealth(
    args: GetHealthCommandInput,
    cb: (err: any, data?: GetHealthCommandOutput) => void
  ): void;
  getHealth(
    args: GetHealthCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetHealthCommandOutput) => void
  ): void;

  /**
   * @see {@link GetImportJobCommand}
   */
  getImportJob(
    args: GetImportJobCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetImportJobCommandOutput>;
  getImportJob(
    args: GetImportJobCommandInput,
    cb: (err: any, data?: GetImportJobCommandOutput) => void
  ): void;
  getImportJob(
    args: GetImportJobCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetImportJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMessageInsightsCommand}
   */
  getMessageInsights(
    args: GetMessageInsightsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetMessageInsightsCommandOutput>;
  getMessageInsights(
    args: GetMessageInsightsCommandInput,
    cb: (err: any, data?: GetMessageInsightsCommandOutput) => void
  ): void;
  getMessageInsights(
    args: GetMessageInsightsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetMessageInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMultiRegionEndpointCommand}
   */
  getMultiRegionEndpoint(
    args: GetMultiRegionEndpointCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetMultiRegionEndpointCommandOutput>;
  getMultiRegionEndpoint(
    args: GetMultiRegionEndpointCommandInput,
    cb: (err: any, data?: GetMultiRegionEndpointCommandOutput) => void
  ): void;
  getMultiRegionEndpoint(
    args: GetMultiRegionEndpointCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetMultiRegionEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRecommendationCommand}
   */
  getRecommendation(
    args: GetRecommendationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetRecommendationCommandOutput>;
  getRecommendation(
    args: GetRecommendationCommandInput,
    cb: (err: any, data?: GetRecommendationCommandOutput) => void
  ): void;
  getRecommendation(
    args: GetRecommendationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReputationEntityCommand}
   */
  getReputationEntity(
    args: GetReputationEntityCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetReputationEntityCommandOutput>;
  getReputationEntity(
    args: GetReputationEntityCommandInput,
    cb: (err: any, data?: GetReputationEntityCommandOutput) => void
  ): void;
  getReputationEntity(
    args: GetReputationEntityCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetReputationEntityCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSuppressedDestinationCommand}
   */
  getSuppressedDestination(
    args: GetSuppressedDestinationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetSuppressedDestinationCommandOutput>;
  getSuppressedDestination(
    args: GetSuppressedDestinationCommandInput,
    cb: (err: any, data?: GetSuppressedDestinationCommandOutput) => void
  ): void;
  getSuppressedDestination(
    args: GetSuppressedDestinationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetSuppressedDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTenantCommand}
   */
  getTenant(
    args: GetTenantCommandInput,
    options?: SESv2RequestOptions
  ): Promise<GetTenantCommandOutput>;
  getTenant(
    args: GetTenantCommandInput,
    cb: (err: any, data?: GetTenantCommandOutput) => void
  ): void;
  getTenant(
    args: GetTenantCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: GetTenantCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConfigurationSetsCommand}
   */
  listConfigurationSets(): Promise<ListConfigurationSetsCommandOutput>;
  listConfigurationSets(
    args: ListConfigurationSetsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListConfigurationSetsCommandOutput>;
  listConfigurationSets(
    args: ListConfigurationSetsCommandInput,
    cb: (err: any, data?: ListConfigurationSetsCommandOutput) => void
  ): void;
  listConfigurationSets(
    args: ListConfigurationSetsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListConfigurationSetsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactListsCommand}
   */
  listContactLists(): Promise<ListContactListsCommandOutput>;
  listContactLists(
    args: ListContactListsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListContactListsCommandOutput>;
  listContactLists(
    args: ListContactListsCommandInput,
    cb: (err: any, data?: ListContactListsCommandOutput) => void
  ): void;
  listContactLists(
    args: ListContactListsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListContactListsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactsCommand}
   */
  listContacts(
    args: ListContactsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListContactsCommandOutput>;
  listContacts(
    args: ListContactsCommandInput,
    cb: (err: any, data?: ListContactsCommandOutput) => void
  ): void;
  listContacts(
    args: ListContactsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListContactsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomVerificationEmailTemplatesCommand}
   */
  listCustomVerificationEmailTemplates(): Promise<ListCustomVerificationEmailTemplatesCommandOutput>;
  listCustomVerificationEmailTemplates(
    args: ListCustomVerificationEmailTemplatesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListCustomVerificationEmailTemplatesCommandOutput>;
  listCustomVerificationEmailTemplates(
    args: ListCustomVerificationEmailTemplatesCommandInput,
    cb: (err: any, data?: ListCustomVerificationEmailTemplatesCommandOutput) => void
  ): void;
  listCustomVerificationEmailTemplates(
    args: ListCustomVerificationEmailTemplatesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListCustomVerificationEmailTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDedicatedIpPoolsCommand}
   */
  listDedicatedIpPools(): Promise<ListDedicatedIpPoolsCommandOutput>;
  listDedicatedIpPools(
    args: ListDedicatedIpPoolsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListDedicatedIpPoolsCommandOutput>;
  listDedicatedIpPools(
    args: ListDedicatedIpPoolsCommandInput,
    cb: (err: any, data?: ListDedicatedIpPoolsCommandOutput) => void
  ): void;
  listDedicatedIpPools(
    args: ListDedicatedIpPoolsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListDedicatedIpPoolsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDeliverabilityTestReportsCommand}
   */
  listDeliverabilityTestReports(): Promise<ListDeliverabilityTestReportsCommandOutput>;
  listDeliverabilityTestReports(
    args: ListDeliverabilityTestReportsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListDeliverabilityTestReportsCommandOutput>;
  listDeliverabilityTestReports(
    args: ListDeliverabilityTestReportsCommandInput,
    cb: (err: any, data?: ListDeliverabilityTestReportsCommandOutput) => void
  ): void;
  listDeliverabilityTestReports(
    args: ListDeliverabilityTestReportsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListDeliverabilityTestReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainDeliverabilityCampaignsCommand}
   */
  listDomainDeliverabilityCampaigns(
    args: ListDomainDeliverabilityCampaignsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListDomainDeliverabilityCampaignsCommandOutput>;
  listDomainDeliverabilityCampaigns(
    args: ListDomainDeliverabilityCampaignsCommandInput,
    cb: (err: any, data?: ListDomainDeliverabilityCampaignsCommandOutput) => void
  ): void;
  listDomainDeliverabilityCampaigns(
    args: ListDomainDeliverabilityCampaignsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListDomainDeliverabilityCampaignsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEmailIdentitiesCommand}
   */
  listEmailIdentities(): Promise<ListEmailIdentitiesCommandOutput>;
  listEmailIdentities(
    args: ListEmailIdentitiesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListEmailIdentitiesCommandOutput>;
  listEmailIdentities(
    args: ListEmailIdentitiesCommandInput,
    cb: (err: any, data?: ListEmailIdentitiesCommandOutput) => void
  ): void;
  listEmailIdentities(
    args: ListEmailIdentitiesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListEmailIdentitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEmailIdentityCertificatesCommand}
   */
  listEmailIdentityCertificates(
    args: ListEmailIdentityCertificatesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListEmailIdentityCertificatesCommandOutput>;
  listEmailIdentityCertificates(
    args: ListEmailIdentityCertificatesCommandInput,
    cb: (err: any, data?: ListEmailIdentityCertificatesCommandOutput) => void
  ): void;
  listEmailIdentityCertificates(
    args: ListEmailIdentityCertificatesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListEmailIdentityCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEmailTemplatesCommand}
   */
  listEmailTemplates(): Promise<ListEmailTemplatesCommandOutput>;
  listEmailTemplates(
    args: ListEmailTemplatesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListEmailTemplatesCommandOutput>;
  listEmailTemplates(
    args: ListEmailTemplatesCommandInput,
    cb: (err: any, data?: ListEmailTemplatesCommandOutput) => void
  ): void;
  listEmailTemplates(
    args: ListEmailTemplatesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListEmailTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExportJobsCommand}
   */
  listExportJobs(): Promise<ListExportJobsCommandOutput>;
  listExportJobs(
    args: ListExportJobsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListExportJobsCommandOutput>;
  listExportJobs(
    args: ListExportJobsCommandInput,
    cb: (err: any, data?: ListExportJobsCommandOutput) => void
  ): void;
  listExportJobs(
    args: ListExportJobsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListExportJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListImportJobsCommand}
   */
  listImportJobs(): Promise<ListImportJobsCommandOutput>;
  listImportJobs(
    args: ListImportJobsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListImportJobsCommandOutput>;
  listImportJobs(
    args: ListImportJobsCommandInput,
    cb: (err: any, data?: ListImportJobsCommandOutput) => void
  ): void;
  listImportJobs(
    args: ListImportJobsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListImportJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMultiRegionEndpointsCommand}
   */
  listMultiRegionEndpoints(): Promise<ListMultiRegionEndpointsCommandOutput>;
  listMultiRegionEndpoints(
    args: ListMultiRegionEndpointsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListMultiRegionEndpointsCommandOutput>;
  listMultiRegionEndpoints(
    args: ListMultiRegionEndpointsCommandInput,
    cb: (err: any, data?: ListMultiRegionEndpointsCommandOutput) => void
  ): void;
  listMultiRegionEndpoints(
    args: ListMultiRegionEndpointsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListMultiRegionEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecommendationEventsCommand}
   */
  listRecommendationEvents(
    args: ListRecommendationEventsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListRecommendationEventsCommandOutput>;
  listRecommendationEvents(
    args: ListRecommendationEventsCommandInput,
    cb: (err: any, data?: ListRecommendationEventsCommandOutput) => void
  ): void;
  listRecommendationEvents(
    args: ListRecommendationEventsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListRecommendationEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRecommendationsCommand}
   */
  listRecommendations(): Promise<ListRecommendationsCommandOutput>;
  listRecommendations(
    args: ListRecommendationsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListRecommendationsCommandOutput>;
  listRecommendations(
    args: ListRecommendationsCommandInput,
    cb: (err: any, data?: ListRecommendationsCommandOutput) => void
  ): void;
  listRecommendations(
    args: ListRecommendationsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListRecommendationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReputationEntitiesCommand}
   */
  listReputationEntities(): Promise<ListReputationEntitiesCommandOutput>;
  listReputationEntities(
    args: ListReputationEntitiesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListReputationEntitiesCommandOutput>;
  listReputationEntities(
    args: ListReputationEntitiesCommandInput,
    cb: (err: any, data?: ListReputationEntitiesCommandOutput) => void
  ): void;
  listReputationEntities(
    args: ListReputationEntitiesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListReputationEntitiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourceTenantsCommand}
   */
  listResourceTenants(
    args: ListResourceTenantsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListResourceTenantsCommandOutput>;
  listResourceTenants(
    args: ListResourceTenantsCommandInput,
    cb: (err: any, data?: ListResourceTenantsCommandOutput) => void
  ): void;
  listResourceTenants(
    args: ListResourceTenantsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListResourceTenantsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSuppressedDestinationsCommand}
   */
  listSuppressedDestinations(): Promise<ListSuppressedDestinationsCommandOutput>;
  listSuppressedDestinations(
    args: ListSuppressedDestinationsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListSuppressedDestinationsCommandOutput>;
  listSuppressedDestinations(
    args: ListSuppressedDestinationsCommandInput,
    cb: (err: any, data?: ListSuppressedDestinationsCommandOutput) => void
  ): void;
  listSuppressedDestinations(
    args: ListSuppressedDestinationsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListSuppressedDestinationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTenantResourcesCommand}
   */
  listTenantResources(
    args: ListTenantResourcesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListTenantResourcesCommandOutput>;
  listTenantResources(
    args: ListTenantResourcesCommandInput,
    cb: (err: any, data?: ListTenantResourcesCommandOutput) => void
  ): void;
  listTenantResources(
    args: ListTenantResourcesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListTenantResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTenantsCommand}
   */
  listTenants(): Promise<ListTenantsCommandOutput>;
  listTenants(
    args: ListTenantsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<ListTenantsCommandOutput>;
  listTenants(
    args: ListTenantsCommandInput,
    cb: (err: any, data?: ListTenantsCommandOutput) => void
  ): void;
  listTenants(
    args: ListTenantsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: ListTenantsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountDedicatedIpWarmupAttributesCommand}
   */
  putAccountDedicatedIpWarmupAttributes(): Promise<PutAccountDedicatedIpWarmupAttributesCommandOutput>;
  putAccountDedicatedIpWarmupAttributes(
    args: PutAccountDedicatedIpWarmupAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountDedicatedIpWarmupAttributesCommandOutput>;
  putAccountDedicatedIpWarmupAttributes(
    args: PutAccountDedicatedIpWarmupAttributesCommandInput,
    cb: (err: any, data?: PutAccountDedicatedIpWarmupAttributesCommandOutput) => void
  ): void;
  putAccountDedicatedIpWarmupAttributes(
    args: PutAccountDedicatedIpWarmupAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountDedicatedIpWarmupAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountDeliveryAttributesCommand}
   */
  putAccountDeliveryAttributes(
    args: PutAccountDeliveryAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountDeliveryAttributesCommandOutput>;
  putAccountDeliveryAttributes(
    args: PutAccountDeliveryAttributesCommandInput,
    cb: (err: any, data?: PutAccountDeliveryAttributesCommandOutput) => void
  ): void;
  putAccountDeliveryAttributes(
    args: PutAccountDeliveryAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountDeliveryAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountDetailsCommand}
   */
  putAccountDetails(
    args: PutAccountDetailsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountDetailsCommandOutput>;
  putAccountDetails(
    args: PutAccountDetailsCommandInput,
    cb: (err: any, data?: PutAccountDetailsCommandOutput) => void
  ): void;
  putAccountDetails(
    args: PutAccountDetailsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountDetailsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountPricingAttributesCommand}
   */
  putAccountPricingAttributes(
    args: PutAccountPricingAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountPricingAttributesCommandOutput>;
  putAccountPricingAttributes(
    args: PutAccountPricingAttributesCommandInput,
    cb: (err: any, data?: PutAccountPricingAttributesCommandOutput) => void
  ): void;
  putAccountPricingAttributes(
    args: PutAccountPricingAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountPricingAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountSendingAttributesCommand}
   */
  putAccountSendingAttributes(): Promise<PutAccountSendingAttributesCommandOutput>;
  putAccountSendingAttributes(
    args: PutAccountSendingAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountSendingAttributesCommandOutput>;
  putAccountSendingAttributes(
    args: PutAccountSendingAttributesCommandInput,
    cb: (err: any, data?: PutAccountSendingAttributesCommandOutput) => void
  ): void;
  putAccountSendingAttributes(
    args: PutAccountSendingAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountSendingAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountSuppressionAttributesCommand}
   */
  putAccountSuppressionAttributes(): Promise<PutAccountSuppressionAttributesCommandOutput>;
  putAccountSuppressionAttributes(
    args: PutAccountSuppressionAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountSuppressionAttributesCommandOutput>;
  putAccountSuppressionAttributes(
    args: PutAccountSuppressionAttributesCommandInput,
    cb: (err: any, data?: PutAccountSuppressionAttributesCommandOutput) => void
  ): void;
  putAccountSuppressionAttributes(
    args: PutAccountSuppressionAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountSuppressionAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountVdmAttributesCommand}
   */
  putAccountVdmAttributes(
    args: PutAccountVdmAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutAccountVdmAttributesCommandOutput>;
  putAccountVdmAttributes(
    args: PutAccountVdmAttributesCommandInput,
    cb: (err: any, data?: PutAccountVdmAttributesCommandOutput) => void
  ): void;
  putAccountVdmAttributes(
    args: PutAccountVdmAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutAccountVdmAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetArchivingOptionsCommand}
   */
  putConfigurationSetArchivingOptions(
    args: PutConfigurationSetArchivingOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetArchivingOptionsCommandOutput>;
  putConfigurationSetArchivingOptions(
    args: PutConfigurationSetArchivingOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetArchivingOptionsCommandOutput) => void
  ): void;
  putConfigurationSetArchivingOptions(
    args: PutConfigurationSetArchivingOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetArchivingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetDeliveryOptionsCommand}
   */
  putConfigurationSetDeliveryOptions(
    args: PutConfigurationSetDeliveryOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetDeliveryOptionsCommandOutput>;
  putConfigurationSetDeliveryOptions(
    args: PutConfigurationSetDeliveryOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetDeliveryOptionsCommandOutput) => void
  ): void;
  putConfigurationSetDeliveryOptions(
    args: PutConfigurationSetDeliveryOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetDeliveryOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetReputationOptionsCommand}
   */
  putConfigurationSetReputationOptions(
    args: PutConfigurationSetReputationOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetReputationOptionsCommandOutput>;
  putConfigurationSetReputationOptions(
    args: PutConfigurationSetReputationOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetReputationOptionsCommandOutput) => void
  ): void;
  putConfigurationSetReputationOptions(
    args: PutConfigurationSetReputationOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetReputationOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetSendingOptionsCommand}
   */
  putConfigurationSetSendingOptions(
    args: PutConfigurationSetSendingOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetSendingOptionsCommandOutput>;
  putConfigurationSetSendingOptions(
    args: PutConfigurationSetSendingOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetSendingOptionsCommandOutput) => void
  ): void;
  putConfigurationSetSendingOptions(
    args: PutConfigurationSetSendingOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetSendingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetSuppressionOptionsCommand}
   */
  putConfigurationSetSuppressionOptions(
    args: PutConfigurationSetSuppressionOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetSuppressionOptionsCommandOutput>;
  putConfigurationSetSuppressionOptions(
    args: PutConfigurationSetSuppressionOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetSuppressionOptionsCommandOutput) => void
  ): void;
  putConfigurationSetSuppressionOptions(
    args: PutConfigurationSetSuppressionOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetSuppressionOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetTrackingOptionsCommand}
   */
  putConfigurationSetTrackingOptions(
    args: PutConfigurationSetTrackingOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetTrackingOptionsCommandOutput>;
  putConfigurationSetTrackingOptions(
    args: PutConfigurationSetTrackingOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetTrackingOptionsCommandOutput) => void
  ): void;
  putConfigurationSetTrackingOptions(
    args: PutConfigurationSetTrackingOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetTrackingOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutConfigurationSetVdmOptionsCommand}
   */
  putConfigurationSetVdmOptions(
    args: PutConfigurationSetVdmOptionsCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutConfigurationSetVdmOptionsCommandOutput>;
  putConfigurationSetVdmOptions(
    args: PutConfigurationSetVdmOptionsCommandInput,
    cb: (err: any, data?: PutConfigurationSetVdmOptionsCommandOutput) => void
  ): void;
  putConfigurationSetVdmOptions(
    args: PutConfigurationSetVdmOptionsCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutConfigurationSetVdmOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDedicatedIpInPoolCommand}
   */
  putDedicatedIpInPool(
    args: PutDedicatedIpInPoolCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutDedicatedIpInPoolCommandOutput>;
  putDedicatedIpInPool(
    args: PutDedicatedIpInPoolCommandInput,
    cb: (err: any, data?: PutDedicatedIpInPoolCommandOutput) => void
  ): void;
  putDedicatedIpInPool(
    args: PutDedicatedIpInPoolCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutDedicatedIpInPoolCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDedicatedIpPoolScalingAttributesCommand}
   */
  putDedicatedIpPoolScalingAttributes(
    args: PutDedicatedIpPoolScalingAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutDedicatedIpPoolScalingAttributesCommandOutput>;
  putDedicatedIpPoolScalingAttributes(
    args: PutDedicatedIpPoolScalingAttributesCommandInput,
    cb: (err: any, data?: PutDedicatedIpPoolScalingAttributesCommandOutput) => void
  ): void;
  putDedicatedIpPoolScalingAttributes(
    args: PutDedicatedIpPoolScalingAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutDedicatedIpPoolScalingAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDedicatedIpWarmupAttributesCommand}
   */
  putDedicatedIpWarmupAttributes(
    args: PutDedicatedIpWarmupAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutDedicatedIpWarmupAttributesCommandOutput>;
  putDedicatedIpWarmupAttributes(
    args: PutDedicatedIpWarmupAttributesCommandInput,
    cb: (err: any, data?: PutDedicatedIpWarmupAttributesCommandOutput) => void
  ): void;
  putDedicatedIpWarmupAttributes(
    args: PutDedicatedIpWarmupAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutDedicatedIpWarmupAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutDeliverabilityDashboardOptionCommand}
   */
  putDeliverabilityDashboardOption(
    args: PutDeliverabilityDashboardOptionCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutDeliverabilityDashboardOptionCommandOutput>;
  putDeliverabilityDashboardOption(
    args: PutDeliverabilityDashboardOptionCommandInput,
    cb: (err: any, data?: PutDeliverabilityDashboardOptionCommandOutput) => void
  ): void;
  putDeliverabilityDashboardOption(
    args: PutDeliverabilityDashboardOptionCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutDeliverabilityDashboardOptionCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEmailIdentityConfigurationSetAttributesCommand}
   */
  putEmailIdentityConfigurationSetAttributes(
    args: PutEmailIdentityConfigurationSetAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutEmailIdentityConfigurationSetAttributesCommandOutput>;
  putEmailIdentityConfigurationSetAttributes(
    args: PutEmailIdentityConfigurationSetAttributesCommandInput,
    cb: (err: any, data?: PutEmailIdentityConfigurationSetAttributesCommandOutput) => void
  ): void;
  putEmailIdentityConfigurationSetAttributes(
    args: PutEmailIdentityConfigurationSetAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutEmailIdentityConfigurationSetAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEmailIdentityDkimAttributesCommand}
   */
  putEmailIdentityDkimAttributes(
    args: PutEmailIdentityDkimAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutEmailIdentityDkimAttributesCommandOutput>;
  putEmailIdentityDkimAttributes(
    args: PutEmailIdentityDkimAttributesCommandInput,
    cb: (err: any, data?: PutEmailIdentityDkimAttributesCommandOutput) => void
  ): void;
  putEmailIdentityDkimAttributes(
    args: PutEmailIdentityDkimAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutEmailIdentityDkimAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEmailIdentityDkimSigningAttributesCommand}
   */
  putEmailIdentityDkimSigningAttributes(
    args: PutEmailIdentityDkimSigningAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutEmailIdentityDkimSigningAttributesCommandOutput>;
  putEmailIdentityDkimSigningAttributes(
    args: PutEmailIdentityDkimSigningAttributesCommandInput,
    cb: (err: any, data?: PutEmailIdentityDkimSigningAttributesCommandOutput) => void
  ): void;
  putEmailIdentityDkimSigningAttributes(
    args: PutEmailIdentityDkimSigningAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutEmailIdentityDkimSigningAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEmailIdentityFeedbackAttributesCommand}
   */
  putEmailIdentityFeedbackAttributes(
    args: PutEmailIdentityFeedbackAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutEmailIdentityFeedbackAttributesCommandOutput>;
  putEmailIdentityFeedbackAttributes(
    args: PutEmailIdentityFeedbackAttributesCommandInput,
    cb: (err: any, data?: PutEmailIdentityFeedbackAttributesCommandOutput) => void
  ): void;
  putEmailIdentityFeedbackAttributes(
    args: PutEmailIdentityFeedbackAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutEmailIdentityFeedbackAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutEmailIdentityMailFromAttributesCommand}
   */
  putEmailIdentityMailFromAttributes(
    args: PutEmailIdentityMailFromAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutEmailIdentityMailFromAttributesCommandOutput>;
  putEmailIdentityMailFromAttributes(
    args: PutEmailIdentityMailFromAttributesCommandInput,
    cb: (err: any, data?: PutEmailIdentityMailFromAttributesCommandOutput) => void
  ): void;
  putEmailIdentityMailFromAttributes(
    args: PutEmailIdentityMailFromAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutEmailIdentityMailFromAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutSuppressedDestinationCommand}
   */
  putSuppressedDestination(
    args: PutSuppressedDestinationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutSuppressedDestinationCommandOutput>;
  putSuppressedDestination(
    args: PutSuppressedDestinationCommandInput,
    cb: (err: any, data?: PutSuppressedDestinationCommandOutput) => void
  ): void;
  putSuppressedDestination(
    args: PutSuppressedDestinationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutSuppressedDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link PutTenantSuppressionAttributesCommand}
   */
  putTenantSuppressionAttributes(
    args: PutTenantSuppressionAttributesCommandInput,
    options?: SESv2RequestOptions
  ): Promise<PutTenantSuppressionAttributesCommandOutput>;
  putTenantSuppressionAttributes(
    args: PutTenantSuppressionAttributesCommandInput,
    cb: (err: any, data?: PutTenantSuppressionAttributesCommandOutput) => void
  ): void;
  putTenantSuppressionAttributes(
    args: PutTenantSuppressionAttributesCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: PutTenantSuppressionAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link SendBulkEmailCommand}
   */
  sendBulkEmail(
    args: SendBulkEmailCommandInput,
    options?: SESv2RequestOptions
  ): Promise<SendBulkEmailCommandOutput>;
  sendBulkEmail(
    args: SendBulkEmailCommandInput,
    cb: (err: any, data?: SendBulkEmailCommandOutput) => void
  ): void;
  sendBulkEmail(
    args: SendBulkEmailCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: SendBulkEmailCommandOutput) => void
  ): void;

  /**
   * @see {@link SendCustomVerificationEmailCommand}
   */
  sendCustomVerificationEmail(
    args: SendCustomVerificationEmailCommandInput,
    options?: SESv2RequestOptions
  ): Promise<SendCustomVerificationEmailCommandOutput>;
  sendCustomVerificationEmail(
    args: SendCustomVerificationEmailCommandInput,
    cb: (err: any, data?: SendCustomVerificationEmailCommandOutput) => void
  ): void;
  sendCustomVerificationEmail(
    args: SendCustomVerificationEmailCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: SendCustomVerificationEmailCommandOutput) => void
  ): void;

  /**
   * @see {@link SendEmailCommand}
   */
  sendEmail(
    args: SendEmailCommandInput,
    options?: SESv2RequestOptions
  ): Promise<SendEmailCommandOutput>;
  sendEmail(
    args: SendEmailCommandInput,
    cb: (err: any, data?: SendEmailCommandOutput) => void
  ): void;
  sendEmail(
    args: SendEmailCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: SendEmailCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: SESv2RequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TestRenderEmailTemplateCommand}
   */
  testRenderEmailTemplate(
    args: TestRenderEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<TestRenderEmailTemplateCommandOutput>;
  testRenderEmailTemplate(
    args: TestRenderEmailTemplateCommandInput,
    cb: (err: any, data?: TestRenderEmailTemplateCommandOutput) => void
  ): void;
  testRenderEmailTemplate(
    args: TestRenderEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: TestRenderEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConfigurationSetCommand}
   */
  updateConfigurationSet(
    args: UpdateConfigurationSetCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateConfigurationSetCommandOutput>;
  updateConfigurationSet(
    args: UpdateConfigurationSetCommandInput,
    cb: (err: any, data?: UpdateConfigurationSetCommandOutput) => void
  ): void;
  updateConfigurationSet(
    args: UpdateConfigurationSetCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateConfigurationSetCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConfigurationSetEventDestinationCommand}
   */
  updateConfigurationSetEventDestination(
    args: UpdateConfigurationSetEventDestinationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateConfigurationSetEventDestinationCommandOutput>;
  updateConfigurationSetEventDestination(
    args: UpdateConfigurationSetEventDestinationCommandInput,
    cb: (err: any, data?: UpdateConfigurationSetEventDestinationCommandOutput) => void
  ): void;
  updateConfigurationSetEventDestination(
    args: UpdateConfigurationSetEventDestinationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateConfigurationSetEventDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactCommand}
   */
  updateContact(
    args: UpdateContactCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateContactCommandOutput>;
  updateContact(
    args: UpdateContactCommandInput,
    cb: (err: any, data?: UpdateContactCommandOutput) => void
  ): void;
  updateContact(
    args: UpdateContactCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateContactCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactListCommand}
   */
  updateContactList(
    args: UpdateContactListCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateContactListCommandOutput>;
  updateContactList(
    args: UpdateContactListCommandInput,
    cb: (err: any, data?: UpdateContactListCommandOutput) => void
  ): void;
  updateContactList(
    args: UpdateContactListCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateContactListCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomVerificationEmailTemplateCommand}
   */
  updateCustomVerificationEmailTemplate(
    args: UpdateCustomVerificationEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateCustomVerificationEmailTemplateCommandOutput>;
  updateCustomVerificationEmailTemplate(
    args: UpdateCustomVerificationEmailTemplateCommandInput,
    cb: (err: any, data?: UpdateCustomVerificationEmailTemplateCommandOutput) => void
  ): void;
  updateCustomVerificationEmailTemplate(
    args: UpdateCustomVerificationEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateCustomVerificationEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEmailIdentityPolicyCommand}
   */
  updateEmailIdentityPolicy(
    args: UpdateEmailIdentityPolicyCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateEmailIdentityPolicyCommandOutput>;
  updateEmailIdentityPolicy(
    args: UpdateEmailIdentityPolicyCommandInput,
    cb: (err: any, data?: UpdateEmailIdentityPolicyCommandOutput) => void
  ): void;
  updateEmailIdentityPolicy(
    args: UpdateEmailIdentityPolicyCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateEmailIdentityPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEmailTemplateCommand}
   */
  updateEmailTemplate(
    args: UpdateEmailTemplateCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateEmailTemplateCommandOutput>;
  updateEmailTemplate(
    args: UpdateEmailTemplateCommandInput,
    cb: (err: any, data?: UpdateEmailTemplateCommandOutput) => void
  ): void;
  updateEmailTemplate(
    args: UpdateEmailTemplateCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateEmailTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRecommendationCommand}
   */
  updateRecommendation(
    args: UpdateRecommendationCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateRecommendationCommandOutput>;
  updateRecommendation(
    args: UpdateRecommendationCommandInput,
    cb: (err: any, data?: UpdateRecommendationCommandOutput) => void
  ): void;
  updateRecommendation(
    args: UpdateRecommendationCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateRecommendationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateReputationEntityCustomerManagedStatusCommand}
   */
  updateReputationEntityCustomerManagedStatus(
    args: UpdateReputationEntityCustomerManagedStatusCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateReputationEntityCustomerManagedStatusCommandOutput>;
  updateReputationEntityCustomerManagedStatus(
    args: UpdateReputationEntityCustomerManagedStatusCommandInput,
    cb: (err: any, data?: UpdateReputationEntityCustomerManagedStatusCommandOutput) => void
  ): void;
  updateReputationEntityCustomerManagedStatus(
    args: UpdateReputationEntityCustomerManagedStatusCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateReputationEntityCustomerManagedStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateReputationEntityPolicyCommand}
   */
  updateReputationEntityPolicy(
    args: UpdateReputationEntityPolicyCommandInput,
    options?: SESv2RequestOptions
  ): Promise<UpdateReputationEntityPolicyCommandOutput>;
  updateReputationEntityPolicy(
    args: UpdateReputationEntityPolicyCommandInput,
    cb: (err: any, data?: UpdateReputationEntityPolicyCommandOutput) => void
  ): void;
  updateReputationEntityPolicy(
    args: UpdateReputationEntityPolicyCommandInput,
    options: SESv2RequestOptions,
    cb: (err: any, data?: UpdateReputationEntityPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDedicatedIpsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetDedicatedIpsCommandOutput}.
   */
  paginateGetDedicatedIps(
    args?: GetDedicatedIpsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetDedicatedIpsCommandOutput>;

  /**
   * @see {@link ListConfigurationSetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConfigurationSetsCommandOutput}.
   */
  paginateListConfigurationSets(
    args?: ListConfigurationSetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListConfigurationSetsCommandOutput>;

  /**
   * @see {@link ListContactListsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactListsCommandOutput}.
   */
  paginateListContactLists(
    args?: ListContactListsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListContactListsCommandOutput>;

  /**
   * @see {@link ListContactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactsCommandOutput}.
   */
  paginateListContacts(
    args: ListContactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListContactsCommandOutput>;

  /**
   * @see {@link ListCustomVerificationEmailTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomVerificationEmailTemplatesCommandOutput}.
   */
  paginateListCustomVerificationEmailTemplates(
    args?: ListCustomVerificationEmailTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListCustomVerificationEmailTemplatesCommandOutput>;

  /**
   * @see {@link ListDedicatedIpPoolsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDedicatedIpPoolsCommandOutput}.
   */
  paginateListDedicatedIpPools(
    args?: ListDedicatedIpPoolsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDedicatedIpPoolsCommandOutput>;

  /**
   * @see {@link ListDeliverabilityTestReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDeliverabilityTestReportsCommandOutput}.
   */
  paginateListDeliverabilityTestReports(
    args?: ListDeliverabilityTestReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDeliverabilityTestReportsCommandOutput>;

  /**
   * @see {@link ListDomainDeliverabilityCampaignsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainDeliverabilityCampaignsCommandOutput}.
   */
  paginateListDomainDeliverabilityCampaigns(
    args: ListDomainDeliverabilityCampaignsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListDomainDeliverabilityCampaignsCommandOutput>;

  /**
   * @see {@link ListEmailIdentitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEmailIdentitiesCommandOutput}.
   */
  paginateListEmailIdentities(
    args?: ListEmailIdentitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEmailIdentitiesCommandOutput>;

  /**
   * @see {@link ListEmailIdentityCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEmailIdentityCertificatesCommandOutput}.
   */
  paginateListEmailIdentityCertificates(
    args: ListEmailIdentityCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEmailIdentityCertificatesCommandOutput, NonNullable<ListEmailIdentityCertificatesCommandOutput["Certificates"]>[number]>;

  /**
   * @see {@link ListEmailTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEmailTemplatesCommandOutput}.
   */
  paginateListEmailTemplates(
    args?: ListEmailTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListEmailTemplatesCommandOutput>;

  /**
   * @see {@link ListExportJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExportJobsCommandOutput}.
   */
  paginateListExportJobs(
    args?: ListExportJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListExportJobsCommandOutput>;

  /**
   * @see {@link ListImportJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListImportJobsCommandOutput}.
   */
  paginateListImportJobs(
    args?: ListImportJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListImportJobsCommandOutput>;

  /**
   * @see {@link ListMultiRegionEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMultiRegionEndpointsCommandOutput}.
   */
  paginateListMultiRegionEndpoints(
    args?: ListMultiRegionEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMultiRegionEndpointsCommandOutput, NonNullable<ListMultiRegionEndpointsCommandOutput["MultiRegionEndpoints"]>[number]>;

  /**
   * @see {@link ListRecommendationEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecommendationEventsCommandOutput}.
   */
  paginateListRecommendationEvents(
    args: ListRecommendationEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRecommendationEventsCommandOutput, NonNullable<ListRecommendationEventsCommandOutput["Events"]>[number]>;

  /**
   * @see {@link ListRecommendationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRecommendationsCommandOutput}.
   */
  paginateListRecommendations(
    args?: ListRecommendationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListRecommendationsCommandOutput>;

  /**
   * @see {@link ListReputationEntitiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReputationEntitiesCommandOutput}.
   */
  paginateListReputationEntities(
    args?: ListReputationEntitiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReputationEntitiesCommandOutput, NonNullable<ListReputationEntitiesCommandOutput["ReputationEntities"]>[number]>;

  /**
   * @see {@link ListResourceTenantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourceTenantsCommandOutput}.
   */
  paginateListResourceTenants(
    args: ListResourceTenantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourceTenantsCommandOutput, NonNullable<ListResourceTenantsCommandOutput["ResourceTenants"]>[number]>;

  /**
   * @see {@link ListSuppressedDestinationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSuppressedDestinationsCommandOutput}.
   */
  paginateListSuppressedDestinations(
    args?: ListSuppressedDestinationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<ListSuppressedDestinationsCommandOutput>;

  /**
   * @see {@link ListTenantResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTenantResourcesCommandOutput}.
   */
  paginateListTenantResources(
    args: ListTenantResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTenantResourcesCommandOutput, NonNullable<ListTenantResourcesCommandOutput["TenantResources"]>[number]>;

  /**
   * @see {@link ListTenantsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTenantsCommandOutput}.
   */
  paginateListTenants(
    args?: ListTenantsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTenantsCommandOutput, NonNullable<ListTenantsCommandOutput["Tenants"]>[number]>;
}

/**
 * Amazon SES API v2
 *
 * [Amazon SES](http://aws.amazon.com/ses) is an Amazon Web Services service that you can use to send email messages to your customers.
 *
 * If you're new to Amazon SES API v2, you might find it helpful to review the [Amazon Simple Email Service Developer
 * Guide](https://docs.aws.amazon.com/ses/latest/DeveloperGuide/). The *Amazon SES Developer Guide* provides information and code samples
 * that demonstrate how to use Amazon SES API v2 features programmatically.
 *
 * @public
 */
export class SESv2 extends SESv2Client implements SESv2 {}
createAggregatedClient(commands, SESv2, { paginators });
