// smithy-typescript generated code
import type {
  DependencyCriticality,
  DependencyDiscoveryInput,
  FindingStatus,
  ServiceFunctionCriticality,
} from "./enums";
import type {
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
export interface UpdateDependencyRequest {
  /**
   * <p>ARN identifier.</p>
   * @public
   */
  serviceArn: string | undefined;

  /**
   * <p>The identifier of the dependency to update.</p>
   * @public
   */
  dependencyId: string | undefined;

  /**
   * <p>The updated criticality level of the dependency.</p>
   * @public
   */
  criticality?: DependencyCriticality | undefined;

  /**
   * <p>A comment about the dependency.</p>
   * @public
   */
  comment?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDependencyResponse {
  /**
   * <p>The identifier of the updated dependency.</p>
   * @public
   */
  dependencyId: string | undefined;

  /**
   * <p>The name of the updated dependency.</p>
   * @public
   */
  dependencyName: string | undefined;

  /**
   * <p>The location of the dependency.</p>
   * @public
   */
  location: string | undefined;

  /**
   * <p>The criticality level of the dependency.</p>
   * @public
   */
  criticality: DependencyCriticality | undefined;

  /**
   * <p>The comment about the dependency.</p>
   * @public
   */
  comment?: string | undefined;

  /**
   * <p>The provider of the dependency.</p>
   * @public
   */
  provider?: string | undefined;

  /**
   * <p>The timestamp when the dependency was updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateFailureModeFindingRequest {
  /**
   * <p>The identifier of the finding to update.</p>
   * @public
   */
  findingId: string | undefined;

  /**
   * <p>The new status for the finding.</p>
   * @public
   */
  status: FindingStatus | undefined;

  /**
   * <p>ARN identifier.</p>
   * @public
   */
  serviceArn: string | undefined;

  /**
   * <p>A comment about the finding update.</p>
   * @public
   */
  comment?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFailureModeFindingResponse {
  /**
   * <p>The updated finding.</p>
   * @public
   */
  finding?: Finding | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyRequest {
  /**
   * <p>ARN identifier.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>Resource description for services and policies.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated availability SLO for the policy.</p>
   * @public
   */
  availabilitySlo?: AvailabilitySlo | undefined;

  /**
   * <p>The updated multi-AZ disaster recovery targets for the policy.</p>
   * @public
   */
  multiAz?: MultiAzTargets | undefined;

  /**
   * <p>The updated multi-Region disaster recovery targets for the policy.</p>
   * @public
   */
  multiRegion?: MultiRegionTargets | undefined;

  /**
   * <p>The updated data recovery targets for the policy.</p>
   * @public
   */
  dataRecovery?: DataRecoveryTargets | undefined;

  /**
   * <p>Specifies whether cross-account sharing is enabled for the policy. Disabling sharing stops member services from using the policy.</p>
   * @public
   */
  sharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdatePolicyResponse {
  /**
   * <p>The updated policy.</p>
   * @public
   */
  policy: Policy | undefined;
}

/**
 * @public
 */
export interface UpdateServiceRequest {
  /**
   * <p>ARN identifier.</p>
   * @public
   */
  serviceArn: string | undefined;

  /**
   * <p>Resource description for services and policies.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated systems to associate with the service.</p>
   * @public
   */
  associatedSystems?: AssociatedSystem[] | undefined;

  /**
   * <p>ARN identifier.</p>
   * @public
   */
  policyArn?: string | undefined;

  /**
   * <p>The updated AWS Regions where the service operates.</p>
   * @public
   */
  regions?: string[] | undefined;

  /**
   * <p>The updated permission model for the service.</p>
   * @public
   */
  permissionModel?: PermissionModel | undefined;

  /**
   * <p>Caller-settable values for dependency discovery. INITIALIZING is system-managed.</p>
   * @public
   */
  dependencyDiscovery?: DependencyDiscoveryInput | undefined;

  /**
   * <p>Configuration for automatic report generation on a Service.</p>
   * @public
   */
  reportConfiguration?: ServiceReportConfiguration | undefined;

  /**
   * <p>The optional DevOps Agent integration configuration to set, replace, or disconnect for the service. If you omit this field, the existing DevOps Agent linkage stays unchanged.</p>
   * @public
   */
  devOpsAgentConfiguration?: DevOpsAgentConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateServiceResponse {
  /**
   * <p>The updated service.</p>
   * @public
   */
  service: Service | undefined;
}

/**
 * @public
 */
export interface UpdateServiceFunctionRequest {
  /**
   * <p>ARN identifier.</p>
   * @public
   */
  serviceArn: string | undefined;

  /**
   * <p>The identifier of the service function to update.</p>
   * @public
   */
  serviceFunctionId: string | undefined;

  /**
   * <p>Entity label (not part of ARN — spaces allowed).</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Resource description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated criticality level of the service function.</p>
   * @public
   */
  criticality?: ServiceFunctionCriticality | undefined;
}

/**
 * @public
 */
export interface UpdateServiceFunctionResponse {
  /**
   * <p>The updated service function.</p>
   * @public
   */
  serviceFunction: ServiceFunction | undefined;
}

/**
 * @public
 */
export interface UpdateSystemRequest {
  /**
   * <p>ARN identifier.</p>
   * @public
   */
  systemArn: string | undefined;

  /**
   * <p>Resource description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Whether cross-account sharing is enabled for the system.</p>
   * @public
   */
  sharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateSystemResponse {
  /**
   * <p>The updated system.</p>
   * @public
   */
  system: System | undefined;
}

/**
 * @public
 */
export interface UpdateTestRequest {
  /**
   * <p>The identifier of the test to update.</p>
   * @public
   */
  testId: string | undefined;

  /**
   * <p>The ARN of the service the test belongs to.</p>
   * @public
   */
  serviceArn: string | undefined;

  /**
   * <p>The updated logging configuration for the test.</p>
   * @public
   */
  loggingConfiguration?: LoggingConfiguration | undefined;

  /**
   * <p>The updated stop conditions for the test.</p>
   * @public
   */
  stopConditions?: StopCondition[] | undefined;

  /**
   * <p>The updated IAM execution role name.</p>
   * @public
   */
  roleName?: string | undefined;

  /**
   * <p>The updated parameter values for the test.</p>
   * @public
   */
  parameters?: Record<string, string[]> | undefined;

  /**
   * <p>The version of the custom test template to pin the test to. The test takes the actions, evaluation criteria, and duration of that version. Member accounts can use only the latest version of a shared test template. You can't change the version of a test that you created from a recommended test template.</p> <p>AWS Resilience Hub checks the test boundary and RTO again for the new version. If the version can't be used, the operation fails with the message <code>Version N can't be used for this test</code>, followed by the reason.</p>
   * @public
   */
  testTemplateVersion?: string | undefined;
}

/**
 * @public
 */
export interface UpdateTestResponse {
  /**
   * <p>The updated test.</p>
   * @public
   */
  test: Test | undefined;
}

/**
 * @public
 */
export interface UpdateTestTemplateRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the test template to update.</p>
   * @public
   */
  testTemplateArn: string | undefined;

  /**
   * <p>The new description of the test template.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Specifies whether you share the test template with your organization. To enable sharing, you must be the delegated administrator or the management account of your organization.</p>
   * @public
   */
  sharingEnabled?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateTestTemplateResponse {
  /**
   * <p>The updated test template.</p>
   * @public
   */
  testTemplate: TestTemplate | undefined;
}

/**
 * @public
 */
export interface UpdateUserJourneyRequest {
  /**
   * <p>ARN identifier.</p>
   * @public
   */
  systemArn: string | undefined;

  /**
   * <p>The identifier of the user journey to update.</p>
   * @public
   */
  userJourneyId: string | undefined;

  /**
   * <p>Entity label (not part of ARN — spaces allowed).</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Resource description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>ARN identifier.</p>
   * @public
   */
  policyArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateUserJourneyResponse {
  /**
   * <p>The updated user journey.</p>
   * @public
   */
  userJourney: UserJourney | undefined;
}
