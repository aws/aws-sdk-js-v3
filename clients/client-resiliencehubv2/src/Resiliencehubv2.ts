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
  type CreateAssertionCommandInput,
  type CreateAssertionCommandOutput,
  CreateAssertionCommand,
} from "./commands/CreateAssertionCommand";
import {
  type CreateInputSourceCommandInput,
  type CreateInputSourceCommandOutput,
  CreateInputSourceCommand,
} from "./commands/CreateInputSourceCommand";
import {
  type CreatePolicyCommandInput,
  type CreatePolicyCommandOutput,
  CreatePolicyCommand,
} from "./commands/CreatePolicyCommand";
import {
  type CreateReportCommandInput,
  type CreateReportCommandOutput,
  CreateReportCommand,
} from "./commands/CreateReportCommand";
import {
  type CreateServiceCommandInput,
  type CreateServiceCommandOutput,
  CreateServiceCommand,
} from "./commands/CreateServiceCommand";
import {
  type CreateServiceFunctionCommandInput,
  type CreateServiceFunctionCommandOutput,
  CreateServiceFunctionCommand,
} from "./commands/CreateServiceFunctionCommand";
import {
  type CreateServiceFunctionResourcesCommandInput,
  type CreateServiceFunctionResourcesCommandOutput,
  CreateServiceFunctionResourcesCommand,
} from "./commands/CreateServiceFunctionResourcesCommand";
import {
  type CreateSystemCommandInput,
  type CreateSystemCommandOutput,
  CreateSystemCommand,
} from "./commands/CreateSystemCommand";
import {
  type CreateTestCommandInput,
  type CreateTestCommandOutput,
  CreateTestCommand,
} from "./commands/CreateTestCommand";
import {
  type CreateTestTemplateCommandInput,
  type CreateTestTemplateCommandOutput,
  CreateTestTemplateCommand,
} from "./commands/CreateTestTemplateCommand";
import {
  type CreateTestTemplateVersionCommandInput,
  type CreateTestTemplateVersionCommandOutput,
  CreateTestTemplateVersionCommand,
} from "./commands/CreateTestTemplateVersionCommand";
import {
  type CreateUserJourneyCommandInput,
  type CreateUserJourneyCommandOutput,
  CreateUserJourneyCommand,
} from "./commands/CreateUserJourneyCommand";
import {
  type DeleteAssertionCommandInput,
  type DeleteAssertionCommandOutput,
  DeleteAssertionCommand,
} from "./commands/DeleteAssertionCommand";
import {
  type DeleteInputSourceCommandInput,
  type DeleteInputSourceCommandOutput,
  DeleteInputSourceCommand,
} from "./commands/DeleteInputSourceCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DeleteServiceCommandInput,
  type DeleteServiceCommandOutput,
  DeleteServiceCommand,
} from "./commands/DeleteServiceCommand";
import {
  type DeleteServiceFunctionCommandInput,
  type DeleteServiceFunctionCommandOutput,
  DeleteServiceFunctionCommand,
} from "./commands/DeleteServiceFunctionCommand";
import {
  type DeleteServiceFunctionResourcesCommandInput,
  type DeleteServiceFunctionResourcesCommandOutput,
  DeleteServiceFunctionResourcesCommand,
} from "./commands/DeleteServiceFunctionResourcesCommand";
import {
  type DeleteSystemCommandInput,
  type DeleteSystemCommandOutput,
  DeleteSystemCommand,
} from "./commands/DeleteSystemCommand";
import {
  type DeleteTestCommandInput,
  type DeleteTestCommandOutput,
  DeleteTestCommand,
} from "./commands/DeleteTestCommand";
import {
  type DeleteTestSourcesCommandInput,
  type DeleteTestSourcesCommandOutput,
  DeleteTestSourcesCommand,
} from "./commands/DeleteTestSourcesCommand";
import {
  type DeleteTestTemplateCommandInput,
  type DeleteTestTemplateCommandOutput,
  DeleteTestTemplateCommand,
} from "./commands/DeleteTestTemplateCommand";
import {
  type DeleteUserJourneyCommandInput,
  type DeleteUserJourneyCommandOutput,
  DeleteUserJourneyCommand,
} from "./commands/DeleteUserJourneyCommand";
import {
  type GetDependencyInsightsCommandInput,
  type GetDependencyInsightsCommandOutput,
  GetDependencyInsightsCommand,
} from "./commands/GetDependencyInsightsCommand";
import {
  type GetFailureModeFindingCommandInput,
  type GetFailureModeFindingCommandOutput,
  GetFailureModeFindingCommand,
} from "./commands/GetFailureModeFindingCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type GetResilienceScoreCommandInput,
  type GetResilienceScoreCommandOutput,
  GetResilienceScoreCommand,
} from "./commands/GetResilienceScoreCommand";
import {
  type GetScoringConfigurationCommandInput,
  type GetScoringConfigurationCommandOutput,
  GetScoringConfigurationCommand,
} from "./commands/GetScoringConfigurationCommand";
import {
  type GetServiceCommandInput,
  type GetServiceCommandOutput,
  GetServiceCommand,
} from "./commands/GetServiceCommand";
import { type GetSystemCommandInput, type GetSystemCommandOutput, GetSystemCommand } from "./commands/GetSystemCommand";
import { type GetTestCommandInput, type GetTestCommandOutput, GetTestCommand } from "./commands/GetTestCommand";
import {
  type GetTestRunCommandInput,
  type GetTestRunCommandOutput,
  GetTestRunCommand,
} from "./commands/GetTestRunCommand";
import {
  type GetTestTemplateCommandInput,
  type GetTestTemplateCommandOutput,
  GetTestTemplateCommand,
} from "./commands/GetTestTemplateCommand";
import {
  type GetUserJourneyCommandInput,
  type GetUserJourneyCommandOutput,
  GetUserJourneyCommand,
} from "./commands/GetUserJourneyCommand";
import { type ImportAppCommandInput, type ImportAppCommandOutput, ImportAppCommand } from "./commands/ImportAppCommand";
import {
  type ImportPolicyCommandInput,
  type ImportPolicyCommandOutput,
  ImportPolicyCommand,
} from "./commands/ImportPolicyCommand";
import {
  type ListAssertionsCommandInput,
  type ListAssertionsCommandOutput,
  ListAssertionsCommand,
} from "./commands/ListAssertionsCommand";
import {
  type ListDependenciesCommandInput,
  type ListDependenciesCommandOutput,
  ListDependenciesCommand,
} from "./commands/ListDependenciesCommand";
import {
  type ListFailureModeAssessmentsCommandInput,
  type ListFailureModeAssessmentsCommandOutput,
  ListFailureModeAssessmentsCommand,
} from "./commands/ListFailureModeAssessmentsCommand";
import {
  type ListFailureModeFindingsCommandInput,
  type ListFailureModeFindingsCommandOutput,
  ListFailureModeFindingsCommand,
} from "./commands/ListFailureModeFindingsCommand";
import {
  type ListInputSourcesCommandInput,
  type ListInputSourcesCommandOutput,
  ListInputSourcesCommand,
} from "./commands/ListInputSourcesCommand";
import {
  type ListPoliciesCommandInput,
  type ListPoliciesCommandOutput,
  ListPoliciesCommand,
} from "./commands/ListPoliciesCommand";
import {
  type ListPolicyEventsCommandInput,
  type ListPolicyEventsCommandOutput,
  ListPolicyEventsCommand,
} from "./commands/ListPolicyEventsCommand";
import {
  type ListReportsCommandInput,
  type ListReportsCommandOutput,
  ListReportsCommand,
} from "./commands/ListReportsCommand";
import {
  type ListResolvedTestRunTargetResourcesCommandInput,
  type ListResolvedTestRunTargetResourcesCommandOutput,
  ListResolvedTestRunTargetResourcesCommand,
} from "./commands/ListResolvedTestRunTargetResourcesCommand";
import {
  type ListResourcesCommandInput,
  type ListResourcesCommandOutput,
  ListResourcesCommand,
} from "./commands/ListResourcesCommand";
import {
  type ListServiceEventsCommandInput,
  type ListServiceEventsCommandOutput,
  ListServiceEventsCommand,
} from "./commands/ListServiceEventsCommand";
import {
  type ListServiceFunctionsCommandInput,
  type ListServiceFunctionsCommandOutput,
  ListServiceFunctionsCommand,
} from "./commands/ListServiceFunctionsCommand";
import {
  type ListServicesCommandInput,
  type ListServicesCommandOutput,
  ListServicesCommand,
} from "./commands/ListServicesCommand";
import {
  type ListServiceScoreEventsCommandInput,
  type ListServiceScoreEventsCommandOutput,
  ListServiceScoreEventsCommand,
} from "./commands/ListServiceScoreEventsCommand";
import {
  type ListServiceTopologyEdgesCommandInput,
  type ListServiceTopologyEdgesCommandOutput,
  ListServiceTopologyEdgesCommand,
} from "./commands/ListServiceTopologyEdgesCommand";
import {
  type ListSystemEventsCommandInput,
  type ListSystemEventsCommandOutput,
  ListSystemEventsCommand,
} from "./commands/ListSystemEventsCommand";
import {
  type ListSystemsCommandInput,
  type ListSystemsCommandOutput,
  ListSystemsCommand,
} from "./commands/ListSystemsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListTestRunDependenciesCommandInput,
  type ListTestRunDependenciesCommandOutput,
  ListTestRunDependenciesCommand,
} from "./commands/ListTestRunDependenciesCommand";
import {
  type ListTestRunEventsCommandInput,
  type ListTestRunEventsCommandOutput,
  ListTestRunEventsCommand,
} from "./commands/ListTestRunEventsCommand";
import {
  type ListTestRunsCommandInput,
  type ListTestRunsCommandOutput,
  ListTestRunsCommand,
} from "./commands/ListTestRunsCommand";
import {
  type ListTestRunSourceEventsCommandInput,
  type ListTestRunSourceEventsCommandOutput,
  ListTestRunSourceEventsCommand,
} from "./commands/ListTestRunSourceEventsCommand";
import {
  type ListTestRunSourcesCommandInput,
  type ListTestRunSourcesCommandOutput,
  ListTestRunSourcesCommand,
} from "./commands/ListTestRunSourcesCommand";
import { type ListTestsCommandInput, type ListTestsCommandOutput, ListTestsCommand } from "./commands/ListTestsCommand";
import {
  type ListTestSourcesCommandInput,
  type ListTestSourcesCommandOutput,
  ListTestSourcesCommand,
} from "./commands/ListTestSourcesCommand";
import {
  type ListTestTemplatesCommandInput,
  type ListTestTemplatesCommandOutput,
  ListTestTemplatesCommand,
} from "./commands/ListTestTemplatesCommand";
import {
  type ListTestTemplateVersionsCommandInput,
  type ListTestTemplateVersionsCommandOutput,
  ListTestTemplateVersionsCommand,
} from "./commands/ListTestTemplateVersionsCommand";
import {
  type ListUserJourneysCommandInput,
  type ListUserJourneysCommandOutput,
  ListUserJourneysCommand,
} from "./commands/ListUserJourneysCommand";
import {
  type PutScoringConfigurationCommandInput,
  type PutScoringConfigurationCommandOutput,
  PutScoringConfigurationCommand,
} from "./commands/PutScoringConfigurationCommand";
import {
  type PutTestSourcesCommandInput,
  type PutTestSourcesCommandOutput,
  PutTestSourcesCommand,
} from "./commands/PutTestSourcesCommand";
import {
  type StartDependencyInsightsCommandInput,
  type StartDependencyInsightsCommandOutput,
  StartDependencyInsightsCommand,
} from "./commands/StartDependencyInsightsCommand";
import {
  type StartFailureModeAssessmentCommandInput,
  type StartFailureModeAssessmentCommandOutput,
  StartFailureModeAssessmentCommand,
} from "./commands/StartFailureModeAssessmentCommand";
import {
  type StartTestRunCommandInput,
  type StartTestRunCommandOutput,
  StartTestRunCommand,
} from "./commands/StartTestRunCommand";
import {
  type StopTestRunCommandInput,
  type StopTestRunCommandOutput,
  StopTestRunCommand,
} from "./commands/StopTestRunCommand";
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
  type UpdateAssertionCommandInput,
  type UpdateAssertionCommandOutput,
  UpdateAssertionCommand,
} from "./commands/UpdateAssertionCommand";
import {
  type UpdateDependencyCommandInput,
  type UpdateDependencyCommandOutput,
  UpdateDependencyCommand,
} from "./commands/UpdateDependencyCommand";
import {
  type UpdateFailureModeFindingCommandInput,
  type UpdateFailureModeFindingCommandOutput,
  UpdateFailureModeFindingCommand,
} from "./commands/UpdateFailureModeFindingCommand";
import {
  type UpdatePolicyCommandInput,
  type UpdatePolicyCommandOutput,
  UpdatePolicyCommand,
} from "./commands/UpdatePolicyCommand";
import {
  type UpdateServiceCommandInput,
  type UpdateServiceCommandOutput,
  UpdateServiceCommand,
} from "./commands/UpdateServiceCommand";
import {
  type UpdateServiceFunctionCommandInput,
  type UpdateServiceFunctionCommandOutput,
  UpdateServiceFunctionCommand,
} from "./commands/UpdateServiceFunctionCommand";
import {
  type UpdateSystemCommandInput,
  type UpdateSystemCommandOutput,
  UpdateSystemCommand,
} from "./commands/UpdateSystemCommand";
import {
  type UpdateTestCommandInput,
  type UpdateTestCommandOutput,
  UpdateTestCommand,
} from "./commands/UpdateTestCommand";
import {
  type UpdateTestTemplateCommandInput,
  type UpdateTestTemplateCommandOutput,
  UpdateTestTemplateCommand,
} from "./commands/UpdateTestTemplateCommand";
import {
  type UpdateUserJourneyCommandInput,
  type UpdateUserJourneyCommandOutput,
  UpdateUserJourneyCommand,
} from "./commands/UpdateUserJourneyCommand";
import type { Resiliencehubv2ServiceException } from "./models/Resiliencehubv2ServiceException";
import { paginateListAssertions } from "./pagination/ListAssertionsPaginator";
import { paginateListDependencies } from "./pagination/ListDependenciesPaginator";
import { paginateListFailureModeAssessments } from "./pagination/ListFailureModeAssessmentsPaginator";
import { paginateListFailureModeFindings } from "./pagination/ListFailureModeFindingsPaginator";
import { paginateListInputSources } from "./pagination/ListInputSourcesPaginator";
import { paginateListPolicies } from "./pagination/ListPoliciesPaginator";
import { paginateListPolicyEvents } from "./pagination/ListPolicyEventsPaginator";
import { paginateListReports } from "./pagination/ListReportsPaginator";
import { paginateListResolvedTestRunTargetResources } from "./pagination/ListResolvedTestRunTargetResourcesPaginator";
import { paginateListResources } from "./pagination/ListResourcesPaginator";
import { paginateListServiceEvents } from "./pagination/ListServiceEventsPaginator";
import { paginateListServiceFunctions } from "./pagination/ListServiceFunctionsPaginator";
import { paginateListServiceScoreEvents } from "./pagination/ListServiceScoreEventsPaginator";
import { paginateListServices } from "./pagination/ListServicesPaginator";
import { paginateListServiceTopologyEdges } from "./pagination/ListServiceTopologyEdgesPaginator";
import { paginateListSystemEvents } from "./pagination/ListSystemEventsPaginator";
import { paginateListSystems } from "./pagination/ListSystemsPaginator";
import { paginateListTestRunDependencies } from "./pagination/ListTestRunDependenciesPaginator";
import { paginateListTestRunEvents } from "./pagination/ListTestRunEventsPaginator";
import { paginateListTestRunSourceEvents } from "./pagination/ListTestRunSourceEventsPaginator";
import { paginateListTestRunSources } from "./pagination/ListTestRunSourcesPaginator";
import { paginateListTestRuns } from "./pagination/ListTestRunsPaginator";
import { paginateListTestSources } from "./pagination/ListTestSourcesPaginator";
import { paginateListTests } from "./pagination/ListTestsPaginator";
import { paginateListTestTemplates } from "./pagination/ListTestTemplatesPaginator";
import { paginateListTestTemplateVersions } from "./pagination/ListTestTemplateVersionsPaginator";
import { paginateListUserJourneys } from "./pagination/ListUserJourneysPaginator";
import { Resiliencehubv2Client } from "./Resiliencehubv2Client";
import { waitUntilFailureModeAssessmentSuccess } from "./waiters/waitForFailureModeAssessmentSuccess";
import { waitUntilReportSucceeded } from "./waiters/waitForReportSucceeded";
import { waitUntilServiceAssessmentCompleted } from "./waiters/waitForServiceAssessmentCompleted";
import { waitUntilServiceResourceDiscoveryCompleted } from "./waiters/waitForServiceResourceDiscoveryCompleted";

const commands = {
  CreateAssertionCommand,
  CreateInputSourceCommand,
  CreatePolicyCommand,
  CreateReportCommand,
  CreateServiceCommand,
  CreateServiceFunctionCommand,
  CreateServiceFunctionResourcesCommand,
  CreateSystemCommand,
  CreateTestCommand,
  CreateTestTemplateCommand,
  CreateTestTemplateVersionCommand,
  CreateUserJourneyCommand,
  DeleteAssertionCommand,
  DeleteInputSourceCommand,
  DeletePolicyCommand,
  DeleteServiceCommand,
  DeleteServiceFunctionCommand,
  DeleteServiceFunctionResourcesCommand,
  DeleteSystemCommand,
  DeleteTestCommand,
  DeleteTestSourcesCommand,
  DeleteTestTemplateCommand,
  DeleteUserJourneyCommand,
  GetDependencyInsightsCommand,
  GetFailureModeFindingCommand,
  GetPolicyCommand,
  GetResilienceScoreCommand,
  GetScoringConfigurationCommand,
  GetServiceCommand,
  GetSystemCommand,
  GetTestCommand,
  GetTestRunCommand,
  GetTestTemplateCommand,
  GetUserJourneyCommand,
  ImportAppCommand,
  ImportPolicyCommand,
  ListAssertionsCommand,
  ListDependenciesCommand,
  ListFailureModeAssessmentsCommand,
  ListFailureModeFindingsCommand,
  ListInputSourcesCommand,
  ListPoliciesCommand,
  ListPolicyEventsCommand,
  ListReportsCommand,
  ListResolvedTestRunTargetResourcesCommand,
  ListResourcesCommand,
  ListServiceEventsCommand,
  ListServiceFunctionsCommand,
  ListServicesCommand,
  ListServiceScoreEventsCommand,
  ListServiceTopologyEdgesCommand,
  ListSystemEventsCommand,
  ListSystemsCommand,
  ListTagsForResourceCommand,
  ListTestRunDependenciesCommand,
  ListTestRunEventsCommand,
  ListTestRunsCommand,
  ListTestRunSourceEventsCommand,
  ListTestRunSourcesCommand,
  ListTestsCommand,
  ListTestSourcesCommand,
  ListTestTemplatesCommand,
  ListTestTemplateVersionsCommand,
  ListUserJourneysCommand,
  PutScoringConfigurationCommand,
  PutTestSourcesCommand,
  StartDependencyInsightsCommand,
  StartFailureModeAssessmentCommand,
  StartTestRunCommand,
  StopTestRunCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAssertionCommand,
  UpdateDependencyCommand,
  UpdateFailureModeFindingCommand,
  UpdatePolicyCommand,
  UpdateServiceCommand,
  UpdateServiceFunctionCommand,
  UpdateSystemCommand,
  UpdateTestCommand,
  UpdateTestTemplateCommand,
  UpdateUserJourneyCommand,
};
const paginators = {
  paginateListAssertions,
  paginateListDependencies,
  paginateListFailureModeAssessments,
  paginateListFailureModeFindings,
  paginateListInputSources,
  paginateListPolicies,
  paginateListPolicyEvents,
  paginateListReports,
  paginateListResolvedTestRunTargetResources,
  paginateListResources,
  paginateListServiceEvents,
  paginateListServiceFunctions,
  paginateListServices,
  paginateListServiceScoreEvents,
  paginateListServiceTopologyEdges,
  paginateListSystemEvents,
  paginateListSystems,
  paginateListTestRunDependencies,
  paginateListTestRunEvents,
  paginateListTestRuns,
  paginateListTestRunSourceEvents,
  paginateListTestRunSources,
  paginateListTests,
  paginateListTestSources,
  paginateListTestTemplates,
  paginateListTestTemplateVersions,
  paginateListUserJourneys,
};
const waiters = {
  waitUntilServiceAssessmentCompleted,
  waitUntilServiceResourceDiscoveryCompleted,
  waitUntilFailureModeAssessmentSuccess,
  waitUntilReportSucceeded,
};

/**
 * @public
 */
export interface Resiliencehubv2RequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Resiliencehubv2 {
  /**
   * @see {@link CreateAssertionCommand}
   */
  createAssertion(
    args: CreateAssertionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateAssertionCommandOutput>;
  createAssertion(
    args: CreateAssertionCommandInput,
    cb: (err: any, data?: CreateAssertionCommandOutput) => void
  ): void;
  createAssertion(
    args: CreateAssertionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateAssertionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInputSourceCommand}
   */
  createInputSource(
    args: CreateInputSourceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateInputSourceCommandOutput>;
  createInputSource(
    args: CreateInputSourceCommandInput,
    cb: (err: any, data?: CreateInputSourceCommandOutput) => void
  ): void;
  createInputSource(
    args: CreateInputSourceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateInputSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePolicyCommand}
   */
  createPolicy(
    args: CreatePolicyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreatePolicyCommandOutput>;
  createPolicy(
    args: CreatePolicyCommandInput,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;
  createPolicy(
    args: CreatePolicyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateReportCommand}
   */
  createReport(
    args: CreateReportCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateReportCommandOutput>;
  createReport(
    args: CreateReportCommandInput,
    cb: (err: any, data?: CreateReportCommandOutput) => void
  ): void;
  createReport(
    args: CreateReportCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceCommand}
   */
  createService(
    args: CreateServiceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateServiceCommandOutput>;
  createService(
    args: CreateServiceCommandInput,
    cb: (err: any, data?: CreateServiceCommandOutput) => void
  ): void;
  createService(
    args: CreateServiceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceFunctionCommand}
   */
  createServiceFunction(
    args: CreateServiceFunctionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateServiceFunctionCommandOutput>;
  createServiceFunction(
    args: CreateServiceFunctionCommandInput,
    cb: (err: any, data?: CreateServiceFunctionCommandOutput) => void
  ): void;
  createServiceFunction(
    args: CreateServiceFunctionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateServiceFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateServiceFunctionResourcesCommand}
   */
  createServiceFunctionResources(
    args: CreateServiceFunctionResourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateServiceFunctionResourcesCommandOutput>;
  createServiceFunctionResources(
    args: CreateServiceFunctionResourcesCommandInput,
    cb: (err: any, data?: CreateServiceFunctionResourcesCommandOutput) => void
  ): void;
  createServiceFunctionResources(
    args: CreateServiceFunctionResourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateServiceFunctionResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateSystemCommand}
   */
  createSystem(
    args: CreateSystemCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateSystemCommandOutput>;
  createSystem(
    args: CreateSystemCommandInput,
    cb: (err: any, data?: CreateSystemCommandOutput) => void
  ): void;
  createSystem(
    args: CreateSystemCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTestCommand}
   */
  createTest(
    args: CreateTestCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateTestCommandOutput>;
  createTest(
    args: CreateTestCommandInput,
    cb: (err: any, data?: CreateTestCommandOutput) => void
  ): void;
  createTest(
    args: CreateTestCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateTestCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTestTemplateCommand}
   */
  createTestTemplate(
    args: CreateTestTemplateCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateTestTemplateCommandOutput>;
  createTestTemplate(
    args: CreateTestTemplateCommandInput,
    cb: (err: any, data?: CreateTestTemplateCommandOutput) => void
  ): void;
  createTestTemplate(
    args: CreateTestTemplateCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateTestTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateTestTemplateVersionCommand}
   */
  createTestTemplateVersion(
    args: CreateTestTemplateVersionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateTestTemplateVersionCommandOutput>;
  createTestTemplateVersion(
    args: CreateTestTemplateVersionCommandInput,
    cb: (err: any, data?: CreateTestTemplateVersionCommandOutput) => void
  ): void;
  createTestTemplateVersion(
    args: CreateTestTemplateVersionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateTestTemplateVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateUserJourneyCommand}
   */
  createUserJourney(
    args: CreateUserJourneyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<CreateUserJourneyCommandOutput>;
  createUserJourney(
    args: CreateUserJourneyCommandInput,
    cb: (err: any, data?: CreateUserJourneyCommandOutput) => void
  ): void;
  createUserJourney(
    args: CreateUserJourneyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: CreateUserJourneyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAssertionCommand}
   */
  deleteAssertion(
    args: DeleteAssertionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteAssertionCommandOutput>;
  deleteAssertion(
    args: DeleteAssertionCommandInput,
    cb: (err: any, data?: DeleteAssertionCommandOutput) => void
  ): void;
  deleteAssertion(
    args: DeleteAssertionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteAssertionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInputSourceCommand}
   */
  deleteInputSource(
    args: DeleteInputSourceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteInputSourceCommandOutput>;
  deleteInputSource(
    args: DeleteInputSourceCommandInput,
    cb: (err: any, data?: DeleteInputSourceCommandOutput) => void
  ): void;
  deleteInputSource(
    args: DeleteInputSourceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteInputSourceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceCommand}
   */
  deleteService(
    args: DeleteServiceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteServiceCommandOutput>;
  deleteService(
    args: DeleteServiceCommandInput,
    cb: (err: any, data?: DeleteServiceCommandOutput) => void
  ): void;
  deleteService(
    args: DeleteServiceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceFunctionCommand}
   */
  deleteServiceFunction(
    args: DeleteServiceFunctionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteServiceFunctionCommandOutput>;
  deleteServiceFunction(
    args: DeleteServiceFunctionCommandInput,
    cb: (err: any, data?: DeleteServiceFunctionCommandOutput) => void
  ): void;
  deleteServiceFunction(
    args: DeleteServiceFunctionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteServiceFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteServiceFunctionResourcesCommand}
   */
  deleteServiceFunctionResources(
    args: DeleteServiceFunctionResourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteServiceFunctionResourcesCommandOutput>;
  deleteServiceFunctionResources(
    args: DeleteServiceFunctionResourcesCommandInput,
    cb: (err: any, data?: DeleteServiceFunctionResourcesCommandOutput) => void
  ): void;
  deleteServiceFunctionResources(
    args: DeleteServiceFunctionResourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteServiceFunctionResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSystemCommand}
   */
  deleteSystem(
    args: DeleteSystemCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteSystemCommandOutput>;
  deleteSystem(
    args: DeleteSystemCommandInput,
    cb: (err: any, data?: DeleteSystemCommandOutput) => void
  ): void;
  deleteSystem(
    args: DeleteSystemCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTestCommand}
   */
  deleteTest(
    args: DeleteTestCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteTestCommandOutput>;
  deleteTest(
    args: DeleteTestCommandInput,
    cb: (err: any, data?: DeleteTestCommandOutput) => void
  ): void;
  deleteTest(
    args: DeleteTestCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteTestCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTestSourcesCommand}
   */
  deleteTestSources(
    args: DeleteTestSourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteTestSourcesCommandOutput>;
  deleteTestSources(
    args: DeleteTestSourcesCommandInput,
    cb: (err: any, data?: DeleteTestSourcesCommandOutput) => void
  ): void;
  deleteTestSources(
    args: DeleteTestSourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteTestSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteTestTemplateCommand}
   */
  deleteTestTemplate(
    args: DeleteTestTemplateCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteTestTemplateCommandOutput>;
  deleteTestTemplate(
    args: DeleteTestTemplateCommandInput,
    cb: (err: any, data?: DeleteTestTemplateCommandOutput) => void
  ): void;
  deleteTestTemplate(
    args: DeleteTestTemplateCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteTestTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteUserJourneyCommand}
   */
  deleteUserJourney(
    args: DeleteUserJourneyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<DeleteUserJourneyCommandOutput>;
  deleteUserJourney(
    args: DeleteUserJourneyCommandInput,
    cb: (err: any, data?: DeleteUserJourneyCommandOutput) => void
  ): void;
  deleteUserJourney(
    args: DeleteUserJourneyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: DeleteUserJourneyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDependencyInsightsCommand}
   */
  getDependencyInsights(
    args: GetDependencyInsightsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetDependencyInsightsCommandOutput>;
  getDependencyInsights(
    args: GetDependencyInsightsCommandInput,
    cb: (err: any, data?: GetDependencyInsightsCommandOutput) => void
  ): void;
  getDependencyInsights(
    args: GetDependencyInsightsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetDependencyInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFailureModeFindingCommand}
   */
  getFailureModeFinding(
    args: GetFailureModeFindingCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetFailureModeFindingCommandOutput>;
  getFailureModeFinding(
    args: GetFailureModeFindingCommandInput,
    cb: (err: any, data?: GetFailureModeFindingCommandOutput) => void
  ): void;
  getFailureModeFinding(
    args: GetFailureModeFindingCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetFailureModeFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResilienceScoreCommand}
   */
  getResilienceScore(
    args: GetResilienceScoreCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetResilienceScoreCommandOutput>;
  getResilienceScore(
    args: GetResilienceScoreCommandInput,
    cb: (err: any, data?: GetResilienceScoreCommandOutput) => void
  ): void;
  getResilienceScore(
    args: GetResilienceScoreCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetResilienceScoreCommandOutput) => void
  ): void;

  /**
   * @see {@link GetScoringConfigurationCommand}
   */
  getScoringConfiguration(): Promise<GetScoringConfigurationCommandOutput>;
  getScoringConfiguration(
    args: GetScoringConfigurationCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetScoringConfigurationCommandOutput>;
  getScoringConfiguration(
    args: GetScoringConfigurationCommandInput,
    cb: (err: any, data?: GetScoringConfigurationCommandOutput) => void
  ): void;
  getScoringConfiguration(
    args: GetScoringConfigurationCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetScoringConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetServiceCommand}
   */
  getService(
    args: GetServiceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetServiceCommandOutput>;
  getService(
    args: GetServiceCommandInput,
    cb: (err: any, data?: GetServiceCommandOutput) => void
  ): void;
  getService(
    args: GetServiceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSystemCommand}
   */
  getSystem(
    args: GetSystemCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetSystemCommandOutput>;
  getSystem(
    args: GetSystemCommandInput,
    cb: (err: any, data?: GetSystemCommandOutput) => void
  ): void;
  getSystem(
    args: GetSystemCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTestCommand}
   */
  getTest(
    args: GetTestCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetTestCommandOutput>;
  getTest(
    args: GetTestCommandInput,
    cb: (err: any, data?: GetTestCommandOutput) => void
  ): void;
  getTest(
    args: GetTestCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetTestCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTestRunCommand}
   */
  getTestRun(
    args: GetTestRunCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetTestRunCommandOutput>;
  getTestRun(
    args: GetTestRunCommandInput,
    cb: (err: any, data?: GetTestRunCommandOutput) => void
  ): void;
  getTestRun(
    args: GetTestRunCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetTestRunCommandOutput) => void
  ): void;

  /**
   * @see {@link GetTestTemplateCommand}
   */
  getTestTemplate(
    args: GetTestTemplateCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetTestTemplateCommandOutput>;
  getTestTemplate(
    args: GetTestTemplateCommandInput,
    cb: (err: any, data?: GetTestTemplateCommandOutput) => void
  ): void;
  getTestTemplate(
    args: GetTestTemplateCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetTestTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUserJourneyCommand}
   */
  getUserJourney(
    args: GetUserJourneyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<GetUserJourneyCommandOutput>;
  getUserJourney(
    args: GetUserJourneyCommandInput,
    cb: (err: any, data?: GetUserJourneyCommandOutput) => void
  ): void;
  getUserJourney(
    args: GetUserJourneyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: GetUserJourneyCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportAppCommand}
   */
  importApp(
    args: ImportAppCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ImportAppCommandOutput>;
  importApp(
    args: ImportAppCommandInput,
    cb: (err: any, data?: ImportAppCommandOutput) => void
  ): void;
  importApp(
    args: ImportAppCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ImportAppCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportPolicyCommand}
   */
  importPolicy(
    args: ImportPolicyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ImportPolicyCommandOutput>;
  importPolicy(
    args: ImportPolicyCommandInput,
    cb: (err: any, data?: ImportPolicyCommandOutput) => void
  ): void;
  importPolicy(
    args: ImportPolicyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ImportPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssertionsCommand}
   */
  listAssertions(
    args: ListAssertionsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListAssertionsCommandOutput>;
  listAssertions(
    args: ListAssertionsCommandInput,
    cb: (err: any, data?: ListAssertionsCommandOutput) => void
  ): void;
  listAssertions(
    args: ListAssertionsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListAssertionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDependenciesCommand}
   */
  listDependencies(): Promise<ListDependenciesCommandOutput>;
  listDependencies(
    args: ListDependenciesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListDependenciesCommandOutput>;
  listDependencies(
    args: ListDependenciesCommandInput,
    cb: (err: any, data?: ListDependenciesCommandOutput) => void
  ): void;
  listDependencies(
    args: ListDependenciesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListDependenciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFailureModeAssessmentsCommand}
   */
  listFailureModeAssessments(
    args: ListFailureModeAssessmentsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListFailureModeAssessmentsCommandOutput>;
  listFailureModeAssessments(
    args: ListFailureModeAssessmentsCommandInput,
    cb: (err: any, data?: ListFailureModeAssessmentsCommandOutput) => void
  ): void;
  listFailureModeAssessments(
    args: ListFailureModeAssessmentsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListFailureModeAssessmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFailureModeFindingsCommand}
   */
  listFailureModeFindings(
    args: ListFailureModeFindingsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListFailureModeFindingsCommandOutput>;
  listFailureModeFindings(
    args: ListFailureModeFindingsCommandInput,
    cb: (err: any, data?: ListFailureModeFindingsCommandOutput) => void
  ): void;
  listFailureModeFindings(
    args: ListFailureModeFindingsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListFailureModeFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInputSourcesCommand}
   */
  listInputSources(
    args: ListInputSourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListInputSourcesCommandOutput>;
  listInputSources(
    args: ListInputSourcesCommandInput,
    cb: (err: any, data?: ListInputSourcesCommandOutput) => void
  ): void;
  listInputSources(
    args: ListInputSourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListInputSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPoliciesCommand}
   */
  listPolicies(): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListPoliciesCommandOutput>;
  listPolicies(
    args: ListPoliciesCommandInput,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;
  listPolicies(
    args: ListPoliciesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListPoliciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPolicyEventsCommand}
   */
  listPolicyEvents(
    args: ListPolicyEventsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListPolicyEventsCommandOutput>;
  listPolicyEvents(
    args: ListPolicyEventsCommandInput,
    cb: (err: any, data?: ListPolicyEventsCommandOutput) => void
  ): void;
  listPolicyEvents(
    args: ListPolicyEventsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListPolicyEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReportsCommand}
   */
  listReports(): Promise<ListReportsCommandOutput>;
  listReports(
    args: ListReportsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListReportsCommandOutput>;
  listReports(
    args: ListReportsCommandInput,
    cb: (err: any, data?: ListReportsCommandOutput) => void
  ): void;
  listReports(
    args: ListReportsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListReportsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResolvedTestRunTargetResourcesCommand}
   */
  listResolvedTestRunTargetResources(
    args: ListResolvedTestRunTargetResourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListResolvedTestRunTargetResourcesCommandOutput>;
  listResolvedTestRunTargetResources(
    args: ListResolvedTestRunTargetResourcesCommandInput,
    cb: (err: any, data?: ListResolvedTestRunTargetResourcesCommandOutput) => void
  ): void;
  listResolvedTestRunTargetResources(
    args: ListResolvedTestRunTargetResourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListResolvedTestRunTargetResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResourcesCommand}
   */
  listResources(
    args: ListResourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListResourcesCommandOutput>;
  listResources(
    args: ListResourcesCommandInput,
    cb: (err: any, data?: ListResourcesCommandOutput) => void
  ): void;
  listResources(
    args: ListResourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceEventsCommand}
   */
  listServiceEvents(
    args: ListServiceEventsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListServiceEventsCommandOutput>;
  listServiceEvents(
    args: ListServiceEventsCommandInput,
    cb: (err: any, data?: ListServiceEventsCommandOutput) => void
  ): void;
  listServiceEvents(
    args: ListServiceEventsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListServiceEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceFunctionsCommand}
   */
  listServiceFunctions(
    args: ListServiceFunctionsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListServiceFunctionsCommandOutput>;
  listServiceFunctions(
    args: ListServiceFunctionsCommandInput,
    cb: (err: any, data?: ListServiceFunctionsCommandOutput) => void
  ): void;
  listServiceFunctions(
    args: ListServiceFunctionsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListServiceFunctionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServicesCommand}
   */
  listServices(): Promise<ListServicesCommandOutput>;
  listServices(
    args: ListServicesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListServicesCommandOutput>;
  listServices(
    args: ListServicesCommandInput,
    cb: (err: any, data?: ListServicesCommandOutput) => void
  ): void;
  listServices(
    args: ListServicesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListServicesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceScoreEventsCommand}
   */
  listServiceScoreEvents(
    args: ListServiceScoreEventsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListServiceScoreEventsCommandOutput>;
  listServiceScoreEvents(
    args: ListServiceScoreEventsCommandInput,
    cb: (err: any, data?: ListServiceScoreEventsCommandOutput) => void
  ): void;
  listServiceScoreEvents(
    args: ListServiceScoreEventsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListServiceScoreEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListServiceTopologyEdgesCommand}
   */
  listServiceTopologyEdges(
    args: ListServiceTopologyEdgesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListServiceTopologyEdgesCommandOutput>;
  listServiceTopologyEdges(
    args: ListServiceTopologyEdgesCommandInput,
    cb: (err: any, data?: ListServiceTopologyEdgesCommandOutput) => void
  ): void;
  listServiceTopologyEdges(
    args: ListServiceTopologyEdgesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListServiceTopologyEdgesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSystemEventsCommand}
   */
  listSystemEvents(
    args: ListSystemEventsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListSystemEventsCommandOutput>;
  listSystemEvents(
    args: ListSystemEventsCommandInput,
    cb: (err: any, data?: ListSystemEventsCommandOutput) => void
  ): void;
  listSystemEvents(
    args: ListSystemEventsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListSystemEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSystemsCommand}
   */
  listSystems(): Promise<ListSystemsCommandOutput>;
  listSystems(
    args: ListSystemsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListSystemsCommandOutput>;
  listSystems(
    args: ListSystemsCommandInput,
    cb: (err: any, data?: ListSystemsCommandOutput) => void
  ): void;
  listSystems(
    args: ListSystemsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListSystemsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestRunDependenciesCommand}
   */
  listTestRunDependencies(
    args: ListTestRunDependenciesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestRunDependenciesCommandOutput>;
  listTestRunDependencies(
    args: ListTestRunDependenciesCommandInput,
    cb: (err: any, data?: ListTestRunDependenciesCommandOutput) => void
  ): void;
  listTestRunDependencies(
    args: ListTestRunDependenciesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestRunDependenciesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestRunEventsCommand}
   */
  listTestRunEvents(
    args: ListTestRunEventsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestRunEventsCommandOutput>;
  listTestRunEvents(
    args: ListTestRunEventsCommandInput,
    cb: (err: any, data?: ListTestRunEventsCommandOutput) => void
  ): void;
  listTestRunEvents(
    args: ListTestRunEventsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestRunEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestRunsCommand}
   */
  listTestRuns(
    args: ListTestRunsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestRunsCommandOutput>;
  listTestRuns(
    args: ListTestRunsCommandInput,
    cb: (err: any, data?: ListTestRunsCommandOutput) => void
  ): void;
  listTestRuns(
    args: ListTestRunsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestRunsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestRunSourceEventsCommand}
   */
  listTestRunSourceEvents(
    args: ListTestRunSourceEventsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestRunSourceEventsCommandOutput>;
  listTestRunSourceEvents(
    args: ListTestRunSourceEventsCommandInput,
    cb: (err: any, data?: ListTestRunSourceEventsCommandOutput) => void
  ): void;
  listTestRunSourceEvents(
    args: ListTestRunSourceEventsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestRunSourceEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestRunSourcesCommand}
   */
  listTestRunSources(
    args: ListTestRunSourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestRunSourcesCommandOutput>;
  listTestRunSources(
    args: ListTestRunSourcesCommandInput,
    cb: (err: any, data?: ListTestRunSourcesCommandOutput) => void
  ): void;
  listTestRunSources(
    args: ListTestRunSourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestRunSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestsCommand}
   */
  listTests(
    args: ListTestsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestsCommandOutput>;
  listTests(
    args: ListTestsCommandInput,
    cb: (err: any, data?: ListTestsCommandOutput) => void
  ): void;
  listTests(
    args: ListTestsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestSourcesCommand}
   */
  listTestSources(
    args: ListTestSourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestSourcesCommandOutput>;
  listTestSources(
    args: ListTestSourcesCommandInput,
    cb: (err: any, data?: ListTestSourcesCommandOutput) => void
  ): void;
  listTestSources(
    args: ListTestSourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestTemplatesCommand}
   */
  listTestTemplates(): Promise<ListTestTemplatesCommandOutput>;
  listTestTemplates(
    args: ListTestTemplatesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestTemplatesCommandOutput>;
  listTestTemplates(
    args: ListTestTemplatesCommandInput,
    cb: (err: any, data?: ListTestTemplatesCommandOutput) => void
  ): void;
  listTestTemplates(
    args: ListTestTemplatesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestTemplatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTestTemplateVersionsCommand}
   */
  listTestTemplateVersions(
    args: ListTestTemplateVersionsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListTestTemplateVersionsCommandOutput>;
  listTestTemplateVersions(
    args: ListTestTemplateVersionsCommandInput,
    cb: (err: any, data?: ListTestTemplateVersionsCommandOutput) => void
  ): void;
  listTestTemplateVersions(
    args: ListTestTemplateVersionsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListTestTemplateVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUserJourneysCommand}
   */
  listUserJourneys(
    args: ListUserJourneysCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<ListUserJourneysCommandOutput>;
  listUserJourneys(
    args: ListUserJourneysCommandInput,
    cb: (err: any, data?: ListUserJourneysCommandOutput) => void
  ): void;
  listUserJourneys(
    args: ListUserJourneysCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: ListUserJourneysCommandOutput) => void
  ): void;

  /**
   * @see {@link PutScoringConfigurationCommand}
   */
  putScoringConfiguration(
    args: PutScoringConfigurationCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<PutScoringConfigurationCommandOutput>;
  putScoringConfiguration(
    args: PutScoringConfigurationCommandInput,
    cb: (err: any, data?: PutScoringConfigurationCommandOutput) => void
  ): void;
  putScoringConfiguration(
    args: PutScoringConfigurationCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: PutScoringConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link PutTestSourcesCommand}
   */
  putTestSources(
    args: PutTestSourcesCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<PutTestSourcesCommandOutput>;
  putTestSources(
    args: PutTestSourcesCommandInput,
    cb: (err: any, data?: PutTestSourcesCommandOutput) => void
  ): void;
  putTestSources(
    args: PutTestSourcesCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: PutTestSourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartDependencyInsightsCommand}
   */
  startDependencyInsights(
    args: StartDependencyInsightsCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<StartDependencyInsightsCommandOutput>;
  startDependencyInsights(
    args: StartDependencyInsightsCommandInput,
    cb: (err: any, data?: StartDependencyInsightsCommandOutput) => void
  ): void;
  startDependencyInsights(
    args: StartDependencyInsightsCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: StartDependencyInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link StartFailureModeAssessmentCommand}
   */
  startFailureModeAssessment(
    args: StartFailureModeAssessmentCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<StartFailureModeAssessmentCommandOutput>;
  startFailureModeAssessment(
    args: StartFailureModeAssessmentCommandInput,
    cb: (err: any, data?: StartFailureModeAssessmentCommandOutput) => void
  ): void;
  startFailureModeAssessment(
    args: StartFailureModeAssessmentCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: StartFailureModeAssessmentCommandOutput) => void
  ): void;

  /**
   * @see {@link StartTestRunCommand}
   */
  startTestRun(
    args: StartTestRunCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<StartTestRunCommandOutput>;
  startTestRun(
    args: StartTestRunCommandInput,
    cb: (err: any, data?: StartTestRunCommandOutput) => void
  ): void;
  startTestRun(
    args: StartTestRunCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: StartTestRunCommandOutput) => void
  ): void;

  /**
   * @see {@link StopTestRunCommand}
   */
  stopTestRun(
    args: StopTestRunCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<StopTestRunCommandOutput>;
  stopTestRun(
    args: StopTestRunCommandInput,
    cb: (err: any, data?: StopTestRunCommandOutput) => void
  ): void;
  stopTestRun(
    args: StopTestRunCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: StopTestRunCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAssertionCommand}
   */
  updateAssertion(
    args: UpdateAssertionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateAssertionCommandOutput>;
  updateAssertion(
    args: UpdateAssertionCommandInput,
    cb: (err: any, data?: UpdateAssertionCommandOutput) => void
  ): void;
  updateAssertion(
    args: UpdateAssertionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateAssertionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDependencyCommand}
   */
  updateDependency(
    args: UpdateDependencyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateDependencyCommandOutput>;
  updateDependency(
    args: UpdateDependencyCommandInput,
    cb: (err: any, data?: UpdateDependencyCommandOutput) => void
  ): void;
  updateDependency(
    args: UpdateDependencyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateDependencyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFailureModeFindingCommand}
   */
  updateFailureModeFinding(
    args: UpdateFailureModeFindingCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateFailureModeFindingCommandOutput>;
  updateFailureModeFinding(
    args: UpdateFailureModeFindingCommandInput,
    cb: (err: any, data?: UpdateFailureModeFindingCommandOutput) => void
  ): void;
  updateFailureModeFinding(
    args: UpdateFailureModeFindingCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateFailureModeFindingCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePolicyCommand}
   */
  updatePolicy(
    args: UpdatePolicyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdatePolicyCommandOutput>;
  updatePolicy(
    args: UpdatePolicyCommandInput,
    cb: (err: any, data?: UpdatePolicyCommandOutput) => void
  ): void;
  updatePolicy(
    args: UpdatePolicyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdatePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServiceCommand}
   */
  updateService(
    args: UpdateServiceCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateServiceCommandOutput>;
  updateService(
    args: UpdateServiceCommandInput,
    cb: (err: any, data?: UpdateServiceCommandOutput) => void
  ): void;
  updateService(
    args: UpdateServiceCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateServiceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateServiceFunctionCommand}
   */
  updateServiceFunction(
    args: UpdateServiceFunctionCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateServiceFunctionCommandOutput>;
  updateServiceFunction(
    args: UpdateServiceFunctionCommandInput,
    cb: (err: any, data?: UpdateServiceFunctionCommandOutput) => void
  ): void;
  updateServiceFunction(
    args: UpdateServiceFunctionCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateServiceFunctionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateSystemCommand}
   */
  updateSystem(
    args: UpdateSystemCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateSystemCommandOutput>;
  updateSystem(
    args: UpdateSystemCommandInput,
    cb: (err: any, data?: UpdateSystemCommandOutput) => void
  ): void;
  updateSystem(
    args: UpdateSystemCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateSystemCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTestCommand}
   */
  updateTest(
    args: UpdateTestCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateTestCommandOutput>;
  updateTest(
    args: UpdateTestCommandInput,
    cb: (err: any, data?: UpdateTestCommandOutput) => void
  ): void;
  updateTest(
    args: UpdateTestCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateTestCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateTestTemplateCommand}
   */
  updateTestTemplate(
    args: UpdateTestTemplateCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateTestTemplateCommandOutput>;
  updateTestTemplate(
    args: UpdateTestTemplateCommandInput,
    cb: (err: any, data?: UpdateTestTemplateCommandOutput) => void
  ): void;
  updateTestTemplate(
    args: UpdateTestTemplateCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateTestTemplateCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateUserJourneyCommand}
   */
  updateUserJourney(
    args: UpdateUserJourneyCommandInput,
    options?: Resiliencehubv2RequestOptions
  ): Promise<UpdateUserJourneyCommandOutput>;
  updateUserJourney(
    args: UpdateUserJourneyCommandInput,
    cb: (err: any, data?: UpdateUserJourneyCommandOutput) => void
  ): void;
  updateUserJourney(
    args: UpdateUserJourneyCommandInput,
    options: Resiliencehubv2RequestOptions,
    cb: (err: any, data?: UpdateUserJourneyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAssertionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAssertionsCommandOutput}.
   */
  paginateListAssertions(
    args: ListAssertionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAssertionsCommandOutput, NonNullable<ListAssertionsCommandOutput["assertions"]>[number]>;

  /**
   * @see {@link ListDependenciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDependenciesCommandOutput}.
   */
  paginateListDependencies(
    args?: ListDependenciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDependenciesCommandOutput, NonNullable<ListDependenciesCommandOutput["dependencySummaries"]>[number]>;

  /**
   * @see {@link ListFailureModeAssessmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFailureModeAssessmentsCommandOutput}.
   */
  paginateListFailureModeAssessments(
    args: ListFailureModeAssessmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFailureModeAssessmentsCommandOutput, NonNullable<ListFailureModeAssessmentsCommandOutput["assessmentSummaries"]>[number]>;

  /**
   * @see {@link ListFailureModeFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFailureModeFindingsCommandOutput}.
   */
  paginateListFailureModeFindings(
    args: ListFailureModeFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFailureModeFindingsCommandOutput, NonNullable<ListFailureModeFindingsCommandOutput["findingsSummary"]>[number]>;

  /**
   * @see {@link ListInputSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInputSourcesCommandOutput}.
   */
  paginateListInputSources(
    args: ListInputSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInputSourcesCommandOutput, NonNullable<ListInputSourcesCommandOutput["inputSourceSummaries"]>[number]>;

  /**
   * @see {@link ListPoliciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPoliciesCommandOutput}.
   */
  paginateListPolicies(
    args?: ListPoliciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["policySummaries"]>[number]>;

  /**
   * @see {@link ListPolicyEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPolicyEventsCommandOutput}.
   */
  paginateListPolicyEvents(
    args: ListPolicyEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPolicyEventsCommandOutput, NonNullable<ListPolicyEventsCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListReportsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListReportsCommandOutput}.
   */
  paginateListReports(
    args?: ListReportsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListReportsCommandOutput, NonNullable<ListReportsCommandOutput["reportGenerationResults"]>[number]>;

  /**
   * @see {@link ListResolvedTestRunTargetResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResolvedTestRunTargetResourcesCommandOutput}.
   */
  paginateListResolvedTestRunTargetResources(
    args: ListResolvedTestRunTargetResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResolvedTestRunTargetResourcesCommandOutput, NonNullable<ListResolvedTestRunTargetResourcesCommandOutput["resolvedTargetResources"]>[number]>;

  /**
   * @see {@link ListResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResourcesCommandOutput}.
   */
  paginateListResources(
    args: ListResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResourcesCommandOutput, NonNullable<ListResourcesCommandOutput["serviceResources"]>[number]>;

  /**
   * @see {@link ListServiceEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServiceEventsCommandOutput}.
   */
  paginateListServiceEvents(
    args: ListServiceEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServiceEventsCommandOutput, NonNullable<ListServiceEventsCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListServiceFunctionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServiceFunctionsCommandOutput}.
   */
  paginateListServiceFunctions(
    args: ListServiceFunctionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServiceFunctionsCommandOutput, NonNullable<ListServiceFunctionsCommandOutput["serviceFunctions"]>[number]>;

  /**
   * @see {@link ListServicesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServicesCommandOutput}.
   */
  paginateListServices(
    args?: ListServicesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["serviceSummaries"]>[number]>;

  /**
   * @see {@link ListServiceScoreEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServiceScoreEventsCommandOutput}.
   */
  paginateListServiceScoreEvents(
    args: ListServiceScoreEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServiceScoreEventsCommandOutput, NonNullable<ListServiceScoreEventsCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListServiceTopologyEdgesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListServiceTopologyEdgesCommandOutput}.
   */
  paginateListServiceTopologyEdges(
    args: ListServiceTopologyEdgesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListServiceTopologyEdgesCommandOutput, NonNullable<ListServiceTopologyEdgesCommandOutput["serviceTopologyEdgeSummaries"]>[number]>;

  /**
   * @see {@link ListSystemEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSystemEventsCommandOutput}.
   */
  paginateListSystemEvents(
    args: ListSystemEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSystemEventsCommandOutput, NonNullable<ListSystemEventsCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListSystemsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSystemsCommandOutput}.
   */
  paginateListSystems(
    args?: ListSystemsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSystemsCommandOutput, NonNullable<ListSystemsCommandOutput["systemSummaries"]>[number]>;

  /**
   * @see {@link ListTestRunDependenciesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestRunDependenciesCommandOutput}.
   */
  paginateListTestRunDependencies(
    args: ListTestRunDependenciesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestRunDependenciesCommandOutput, NonNullable<ListTestRunDependenciesCommandOutput["dependencies"]>[number]>;

  /**
   * @see {@link ListTestRunEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestRunEventsCommandOutput}.
   */
  paginateListTestRunEvents(
    args: ListTestRunEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestRunEventsCommandOutput, NonNullable<ListTestRunEventsCommandOutput["events"]>[number]>;

  /**
   * @see {@link ListTestRunsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestRunsCommandOutput}.
   */
  paginateListTestRuns(
    args: ListTestRunsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestRunsCommandOutput, NonNullable<ListTestRunsCommandOutput["testRuns"]>[number]>;

  /**
   * @see {@link ListTestRunSourceEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestRunSourceEventsCommandOutput}.
   */
  paginateListTestRunSourceEvents(
    args: ListTestRunSourceEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestRunSourceEventsCommandOutput, NonNullable<ListTestRunSourceEventsCommandOutput["testRunSourceEvents"]>[number]>;

  /**
   * @see {@link ListTestRunSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestRunSourcesCommandOutput}.
   */
  paginateListTestRunSources(
    args: ListTestRunSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestRunSourcesCommandOutput, NonNullable<ListTestRunSourcesCommandOutput["testRunSources"]>[number]>;

  /**
   * @see {@link ListTestsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestsCommandOutput}.
   */
  paginateListTests(
    args: ListTestsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestsCommandOutput, NonNullable<ListTestsCommandOutput["tests"]>[number]>;

  /**
   * @see {@link ListTestSourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestSourcesCommandOutput}.
   */
  paginateListTestSources(
    args: ListTestSourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestSourcesCommandOutput, NonNullable<ListTestSourcesCommandOutput["testSources"]>[number]>;

  /**
   * @see {@link ListTestTemplatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestTemplatesCommandOutput}.
   */
  paginateListTestTemplates(
    args?: ListTestTemplatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestTemplatesCommandOutput, NonNullable<ListTestTemplatesCommandOutput["testTemplates"]>[number]>;

  /**
   * @see {@link ListTestTemplateVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTestTemplateVersionsCommandOutput}.
   */
  paginateListTestTemplateVersions(
    args: ListTestTemplateVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTestTemplateVersionsCommandOutput, NonNullable<ListTestTemplateVersionsCommandOutput["testTemplateVersions"]>[number]>;

  /**
   * @see {@link ListUserJourneysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUserJourneysCommandOutput}.
   */
  paginateListUserJourneys(
    args: ListUserJourneysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUserJourneysCommandOutput, NonNullable<ListUserJourneysCommandOutput["userJourneySummaries"]>[number]>;

  /**
   * @see {@link GetServiceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilServiceAssessmentCompleted(
    args: GetServiceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Resiliencehubv2>, "client">
  ): Promise<WaiterResult<GetServiceCommandOutput>>;

  /**
   * @see {@link GetServiceCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilServiceResourceDiscoveryCompleted(
    args: GetServiceCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Resiliencehubv2>, "client">
  ): Promise<WaiterResult<GetServiceCommandOutput>>;

  /**
   * @see {@link ListFailureModeAssessmentsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilFailureModeAssessmentSuccess(
    args: ListFailureModeAssessmentsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Resiliencehubv2>, "client">
  ): Promise<WaiterResult<ListFailureModeAssessmentsCommandOutput>>;

  /**
   * @see {@link ListReportsCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilReportSucceeded(
    args: ListReportsCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<Resiliencehubv2>, "client">
  ): Promise<WaiterResult<ListReportsCommandOutput>>;
}

/**
 * The next generation of AWS Resilience Hub is the single location in AWS where you assess and improve the resilience of your critical
 * applications. It helps Site Reliability Engineers (SREs) and development teams proactively reason about resilience at scale —
 * identifying failure modes, discovering hidden dependencies, and report on progress across the enterprise.
 *
 * @public
 */
export class Resiliencehubv2 extends Resiliencehubv2Client implements Resiliencehubv2 {}
createAggregatedClient(commands, Resiliencehubv2, { paginators, waiters });
