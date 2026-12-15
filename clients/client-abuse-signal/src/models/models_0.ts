// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type { ReasonCode, ReportSubmissionStatus } from "./enums";

/**
 * The abuse report data in XARF format. This is a union type, so exactly one member must be specified.
 *
 * @public
 */
export type ReportData =
  | ReportData.XarfMember
  | ReportData.$UnknownMember;

/**
 * @public
 */
export namespace ReportData {
  /**
   * A JSON object that conforms to the XARF v4 specification. At a minimum, the document must include the XARF core fields, including the
   * required `category` and `type` fields that classify the report (for example, `category` `content` with `type` `phishing`). For the XARF
   * core fields and detailed schema definitions of each report type, see the [XARF v4 Technical Specification on the XARF
   * website](https://xarf.org/docs/specification/).
   *
   * > **Note:** Never include images, video, or copies of child sexual abuse or child sexual exploitation material in a report, in any
   * > field and for any report type. Send URLs, hash values, and reference identifiers only.
   *
   * If you suspect that activity is illegal, use the XARF `description` field to explain why and name the laws concerned.
   *
   * **Testing your integration**
   *
   * To test your integration, add the tag `lifecycle:test` to the report. Amazon Web Services validates test reports and returns a report
   * ID and status in the same way as other reports, but doesn't process them as abuse reports. Amazon Web Services deletes test reports
   * shortly after submission.
   *
   * Use test values only, such as example.com and the IP address ranges reserved for documentation (192.0.2.0/24, 198.51.100.0/24
   * and 203.0.113.0/24). Don't add this tag to a real abuse report.
   *
   * Tag keys that begin with `aws:` are reserved.
   *
   * @public
   */
  export interface XarfMember {
    xarf: __DocumentType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    xarf?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    xarf: (value: __DocumentType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The input for a CreateAbuseReport request. Provide the report in XARF format, and optionally your own correlation ID and idempotency
 * token.
 *
 * @public
 */
export interface CreateAbuseReportRequest {
  /**
   * The abuse report data in XARF format. Provide the report under the `xarf` key.
   *
   * @public
   */
  report: ReportData | undefined;

  /**
   * An optional correlation ID for tracking the report in the reporter's system. The service echoes this value back in responses, and you
   * can use it to filter reports with ListAbuseReportStatuses.
   *
   * @public
   */
  correlationId?: string | undefined;

  /**
   * An optional, client-provided idempotency token that ensures the operation completes no more than once. If the token matches a previous
   * request within 24 hours, the service returns the existing report ID instead of creating a new report. When you omit this token, the
   * service automatically generates one that is scoped to a 5-minute window.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The response from a CreateAbuseReport request. Contains the identifier that Amazon Web Services assigned to your report, which you use
 * to track it.
 *
 * @public
 */
export interface CreateAbuseReportResponse {
  /**
   * The unique identifier assigned to the submitted abuse report. Use this ID with GetAbuseReportStatus to track processing.
   *
   * @public
   */
  reportId: string | undefined;

  /**
   * The correlation ID that you provided in the request, if any. The service echoes this value back in the response.
   *
   * @public
   */
  correlationId?: string | undefined;
}

/**
 * Describes one specific submission requirement that a well-formed report did not meet. The service returns this structure in the
 * `unmetRequirements` list of a `SubmissionRequirementException` (HTTP 422).
 *
 * @public
 */
export interface SubmissionRequirement {
  /**
   * A stable, dot-namespaced identifier for the submission requirement that the report did not meet (for example,
   * `rule.timestamp.too_old`). The set of codes is append-only, so treat an unrecognized value as opaque. This value is absent when the
   * requirement that the report did not meet does not publish an identifier.
   *
   * The service checks the following submission requirements:
   *
   * - `rule.source_identifier.too_long` (`source_identifier`) – The value exceeds the maximum accepted length of 253 characters (the DNS
   *   hostname limit).
   * - `rule.source_identifier.forbidden_characters` (`source_identifier`) – The value contains characters that are never valid in an
   *   address (`\{`, `\}`, `*`, or `` ` ``). These are common template-injection and command-injection markers.
   * - `rule.source_identifier.malformed` (`source_identifier`) – The value is not a valid IPv4 address, IPv6 address, URL, or domain name.
   * - `rule.timestamp.unparseable` (`timestamp`) – The value could not be parsed as an RFC 3339 date-time.
   * - `rule.timestamp.in_future` (`timestamp`) – The value is dated further into the future than the accepted clock-skew tolerance (a
   *   default of 1 hour).
   * - `rule.timestamp.too_old` (`timestamp`) – The value predates the submission lookback window (a default of 90 days). For content that
   *   is still accessible, set `timestamp` to the time you most recently observed it.
   * - `rule.evidence.content_type_mismatch` (`evidence`) – The decoded payload of an evidence item does not match its declared
   *   `content_type`. The `path` identifies the item, for example `/evidence/0`.
   *
   * Submission requirement thresholds are configuration-driven and can change over time. The set of codes is append-only, so treat an
   * unrecognized code as opaque.
   *
   * @public
   */
  code?: string | undefined;

  /**
   * A JSON Pointer expression to the report member that did not meet the requirement. An empty string refers to the report as a whole.
   *
   * @public
   */
  path: string | undefined;

  /**
   * A detailed, human-readable description of the unmet submission requirement.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * Describes one specific validation failure for an input member.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * A JSON Pointer expression to the structure member whose value failed to satisfy the modeled constraints.
   *
   * @public
   */
  path: string | undefined;

  /**
   * A detailed description of the validation failure.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * The input for a GetAbuseReportStatus request. Identifies the abuse report whose status you want to retrieve.
 *
 * @public
 */
export interface GetAbuseReportStatusRequest {
  /**
   * The unique identifier of the abuse report to retrieve status for. This is the `reportId` that is returned by CreateAbuseReport.
   *
   * @public
   */
  reportId: string | undefined;
}

/**
 * The response from a GetAbuseReportStatus request. Contains the report's current status, when you submitted it, and when its status last
 * changed.
 *
 * @public
 */
export interface GetAbuseReportStatusResponse {
  /**
   * The unique identifier of the abuse report.
   *
   * @public
   */
  reportId: string | undefined;

  /**
   * The reporter-provided correlation ID for cross-referencing.
   *
   * @public
   */
  correlationId?: string | undefined;

  /**
   * The current processing status of the abuse report. Valid values are `QUEUED` (the report has been received and queued for processing),
   * `PROCESSING` (the report has been received and is being processed), and `COMPLETED` (downstream resolution is finished).
   *
   * @public
   */
  status: ReportSubmissionStatus | undefined;

  /**
   * A human-readable description of the current status.
   *
   * @public
   */
  description: string | undefined;

  /**
   * A code that explains the resolution outcome. This value is returned only after the report reaches the terminal `COMPLETED` status; it
   * is absent while the report is `QUEUED` or `PROCESSING`. Treat an unrecognized value as opaque, because the set of reason codes is
   * append-only.
   *
   * @public
   */
  reasonCode?: ReasonCode | undefined;

  /**
   * The date and time when the abuse report was submitted.
   *
   * @public
   */
  submittedAt: Date | undefined;

  /**
   * The date and time when the status was last updated.
   *
   * @public
   */
  lastUpdatedAt?: Date | undefined;
}

/**
 * The input for a ListAbuseReportStatuses request. Use it to filter results by correlation ID and to page through them.
 *
 * @public
 */
export interface ListAbuseReportStatusesRequest {
  /**
   * Filters results by the reporter-provided correlation ID.
   *
   * @public
   */
  correlationId?: string | undefined;

  /**
   * The pagination token for retrieving the next page of results. Omit this parameter to return the first page of results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single page. Valid range: 1–50. The default is 50.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Status information for an individual abuse report. The ListAbuseReportStatuses operation returns this structure in its reports list.
 *
 * @public
 */
export interface ReportStatusListItem {
  /**
   * The unique identifier of the abuse report.
   *
   * @public
   */
  reportId: string | undefined;

  /**
   * The reporter-provided correlation ID for cross-referencing.
   *
   * @public
   */
  correlationId?: string | undefined;

  /**
   * The current processing status of the abuse report. Valid values are `QUEUED` (the report has been received and queued for processing),
   * `PROCESSING` (the report has been received and is being processed), and `COMPLETED` (downstream resolution is finished).
   *
   * @public
   */
  status: ReportSubmissionStatus | undefined;

  /**
   * A human-readable description of the status.
   *
   * @public
   */
  description: string | undefined;

  /**
   * A code that explains the resolution outcome. This value is present only after the report reaches the terminal `COMPLETED` status; it is
   * absent while the report is `QUEUED` or `PROCESSING`.
   *
   * @public
   */
  reasonCode?: ReasonCode | undefined;
}

/**
 * The response from a ListAbuseReportStatuses request. Contains one page of abuse report statuses and, when more results remain, a token
 * for retrieving the next page.
 *
 * @public
 */
export interface ListAbuseReportStatusesResponse {
  /**
   * A list of abuse report status items. This list is empty when no reports are found for the calling account, or when no reports match the
   * specified `correlationId` filter.
   *
   * @public
   */
  reports: ReportStatusListItem[] | undefined;

  /**
   * The pagination token for the next page of results. This value is `null` when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}
