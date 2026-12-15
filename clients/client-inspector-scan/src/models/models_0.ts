// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type { OutputFormat } from "./enums";

/**
 * @public
 */
export interface ScanSbomRequest {
  /**
   * The JSON file for the SBOM you want to scan. The SBOM must be in CycloneDX 1.5 format. This format limits you to passing 5000
   * components before throwing a `ValidException` error.
   *
   * @public
   */
  sbom: __DocumentType | undefined;

  /**
   * The output format for the vulnerability report.
   *
   * @public
   */
  outputFormat?: OutputFormat | undefined;

  /**
   * Specifies whether to return only the ID and affected components for each vulnerability. The default is `false`.
   *
   * @public
   */
  truncated?: boolean | undefined;

  /**
   * Specifies whether to scan components that the SBOM identifies as duplicates. If `true`, the scan includes them. If `false` or not set,
   * the scan skips them.
   *
   * @public
   */
  scanDuplicates?: boolean | undefined;

  /**
   * Specifies whether to return vendor advisory IDs as vulnerabilities when available. Currently supported for Amazon Linux 2023 only. The
   * default is `false`.
   *
   * @public
   */
  useVendorAdvisories?: boolean | undefined;
}

/**
 * @public
 */
export interface ScanSbomResponse {
  /**
   * The vulnerability report for the scanned SBOM.
   *
   * @public
   */
  sbom?: __DocumentType | undefined;
}

/**
 * The request has failed validation due to missing required fields or having invalid inputs.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the validation exception.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The validation exception message.
   *
   * @public
   */
  message: string | undefined;
}
