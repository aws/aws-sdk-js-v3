// smithy-typescript generated code
import type { LoggingConfiguration, StopCondition, System, Test, UserJourney } from "./models_0";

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
