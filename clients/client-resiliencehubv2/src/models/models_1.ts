// smithy-typescript generated code
import type {
  DependencyCriticality,
  DependencyDiscoveryInput,
  FindingStatus,
  ServiceFunctionCriticality,
} from "./enums";
import type {
  Assertion,
  AssociatedSystem,
  AvailabilitySlo,
  DataRecoveryTargets,
  DevOpsAgentConfiguration,
  Finding,
  LoggingConfiguration,
  MultiAzTargets,
  MultiRegionTargets,
  PermissionModel,
  Policy,
  Service,
  ServiceFunction,
  ServiceReportConfiguration,
  StopCondition,
  System,
  Test,
  TestTemplate,
  UserJourney,
} from "./models_0";

/**
 * @public
 */
export interface UpdateAssertionResponse {
  /**
   * The updated assertion.
   *
   * @public
   */
  assertion: Assertion | undefined;
}

/**
 * @public
 */
export interface UpdateDependencyRequest {
  /**
   * ARN identifier.
   *
   * @public
   */
  serviceArn: string | undefined;

  /**
   * The identifier of the dependency to update.
   *
   * @public
   */
  dependencyId: string | undefined;

  /**
   * The updated criticality level of the dependency.
   *
   * @public
   */
  criticality?: DependencyCriticality | undefined;

  /**
   * A comment about the dependency.
   *
   * @public
   */
  comment?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDependencyResponse {
  /**
   * The identifier of the updated dependency.
   *
   * @public
   */
  dependencyId: string | undefined;

  /**
   * The name of the updated dependency.
   *
   * @public
   */
  dependencyName: string | undefined;

  /**
   * The location of the dependency.
   *
   * @public
   */
  location: string | undefined;

  /**
   * The criticality level of the dependency.
   *
   * @public
   */
  criticality: DependencyCriticality | undefined;

  /**
   * The comment about the dependency.
   *
   * @public
   */
  comment?: string | undefined;

  /**
   * The provider of the dependency.
   *
   * @public
   */
  provider?: string | undefined;

  /**
   * The timestamp when the dependency was updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateFailureModeFindingRequest {
  /**
   * The identifier of the finding to update.
   *
   * @public
   */
  findingId: string | undefined;

  /**
   * The new status for the finding.
   *
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * ARN identifier.
   *
   * @public
   */
  serviceArn: string | undefined;

  /**
   * A comment about the finding update.
   *
   * @public
   */
  comment?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFailureModeFindingResponse {
  /**
   * The updated finding.
   *
   * @public
   */
  finding?: Finding | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyRequest {
  /**
   * ARN identifier.
   *
   * @public
   */
  policyArn: string | undefined;

  /**
   * Resource description for services and policies.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The updated availability SLO for the policy.
   *
   * @public
   */
  availabilitySlo?: AvailabilitySlo | undefined;

  /**
   * The updated multi-AZ disaster recovery targets for the policy.
   *
   * @public
   */
  multiAz?: MultiAzTargets | undefined;

  /**
   * The updated multi-Region disaster recovery targets for the policy.
   *
   * @public
   */
  multiRegion?: MultiRegionTargets | undefined;

  /**
   * The updated data recovery targets for the policy.
   *
   * @public
   */
  dataRecovery?: DataRecoveryTargets | undefined;

  /**
   * Specifies whether cross-account sharing is enabled for the policy. Disabling sharing stops member services from using the policy.
   *
   * @public
   */
  sharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyResponse {
  /**
   * The updated policy.
   *
   * @public
   */
  policy: Policy | undefined;
}

/**
 * @public
 */
export interface UpdateServiceRequest {
  /**
   * ARN identifier.
   *
   * @public
   */
  serviceArn: string | undefined;

  /**
   * Resource description for services and policies.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The updated systems to associate with the service.
   *
   * @public
   */
  associatedSystems?: AssociatedSystem[] | undefined;

  /**
   * ARN identifier.
   *
   * @public
   */
  policyArn?: string | undefined;

  /**
   * The updated AWS Regions where the service operates.
   *
   * @public
   */
  regions?: string[] | undefined;

  /**
   * The updated permission model for the service.
   *
   * @public
   */
  permissionModel?: PermissionModel | undefined;

  /**
   * Caller-settable values for dependency discovery. INITIALIZING is system-managed.
   *
   * @public
   */
  dependencyDiscovery?: DependencyDiscoveryInput | undefined;

  /**
   * Configuration for automatic report generation on a Service.
   *
   * @public
   */
  reportConfiguration?: ServiceReportConfiguration | undefined;

  /**
   * The optional DevOps Agent integration configuration to set, replace, or disconnect for the service. If you omit this field, the
   * existing DevOps Agent linkage stays unchanged.
   *
   * @public
   */
  devOpsAgentConfiguration?: DevOpsAgentConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateServiceResponse {
  /**
   * The updated service.
   *
   * @public
   */
  service: Service | undefined;
}

/**
 * @public
 */
export interface UpdateServiceFunctionRequest {
  /**
   * ARN identifier.
   *
   * @public
   */
  serviceArn: string | undefined;

  /**
   * The identifier of the service function to update.
   *
   * @public
   */
  serviceFunctionId: string | undefined;

  /**
   * Entity label (not part of ARN — spaces allowed).
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Resource description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The updated criticality level of the service function.
   *
   * @public
   */
  criticality?: ServiceFunctionCriticality | undefined;
}

/**
 * @public
 */
export interface UpdateServiceFunctionResponse {
  /**
   * The updated service function.
   *
   * @public
   */
  serviceFunction: ServiceFunction | undefined;
}

/**
 * @public
 */
export interface UpdateSystemRequest {
  /**
   * ARN identifier.
   *
   * @public
   */
  systemArn: string | undefined;

  /**
   * Resource description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Whether cross-account sharing is enabled for the system.
   *
   * @public
   */
  sharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateSystemResponse {
  /**
   * The updated system.
   *
   * @public
   */
  system: System | undefined;
}

/**
 * @public
 */
export interface UpdateTestRequest {
  /**
   * The identifier of the test to update.
   *
   * @public
   */
  testId: string | undefined;

  /**
   * The ARN of the service the test belongs to.
   *
   * @public
   */
  serviceArn: string | undefined;

  /**
   * The updated logging configuration for the test.
   *
   * @public
   */
  loggingConfiguration?: LoggingConfiguration | undefined;

  /**
   * The updated stop conditions for the test.
   *
   * @public
   */
  stopConditions?: StopCondition[] | undefined;

  /**
   * The updated IAM execution role name.
   *
   * @public
   */
  roleName?: string | undefined;

  /**
   * The updated parameter values for the test.
   *
   * @public
   */
  parameters?: Record<string, string[]> | undefined;

  /**
   * The version of the custom test template to pin the test to. The test takes the actions, evaluation criteria, and duration of that
   * version. Member accounts can use only the latest version of a shared test template. You can't change the version of a test that you
   * created from a recommended test template.
   *
   * AWS Resilience Hub checks the test boundary and RTO again for the new version. If the version can't be used, the operation fails with
   * the message `Version N can't be used for this test`, followed by the reason.
   *
   * @public
   */
  testTemplateVersion?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTestResponse {
  /**
   * The updated test.
   *
   * @public
   */
  test: Test | undefined;
}

/**
 * @public
 */
export interface UpdateTestTemplateRequest {
  /**
   * The Amazon Resource Name (ARN) of the test template to update.
   *
   * @public
   */
  testTemplateArn: string | undefined;

  /**
   * The new description of the test template.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Specifies whether you share the test template with your organization. To enable sharing, you must be the delegated administrator or the
   * management account of your organization.
   *
   * @public
   */
  sharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateTestTemplateResponse {
  /**
   * The updated test template.
   *
   * @public
   */
  testTemplate: TestTemplate | undefined;
}

/**
 * @public
 */
export interface UpdateUserJourneyRequest {
  /**
   * ARN identifier.
   *
   * @public
   */
  systemArn: string | undefined;

  /**
   * The identifier of the user journey to update.
   *
   * @public
   */
  userJourneyId: string | undefined;

  /**
   * Entity label (not part of ARN — spaces allowed).
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Resource description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * ARN identifier.
   *
   * @public
   */
  policyArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateUserJourneyResponse {
  /**
   * The updated user journey.
   *
   * @public
   */
  userJourney: UserJourney | undefined;
}
