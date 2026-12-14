// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type { OutputFormat } from "./enums";

/**
 * @public
 */
export interface ScanSbomRequest {
  /**
   * <p>The JSON file for the SBOM you want to scan. The SBOM must be in CycloneDX 1.5 format. This format limits you to passing 5000 components before throwing a <code>ValidException</code> error.</p>
   * @public
   */
  sbom: __DocumentType | undefined;

  /**
   * <p>The output format for the vulnerability report.</p>
   * @public
   */
  outputFormat?: OutputFormat | undefined;

  /**
   * <p>Specifies whether to return only the ID and affected components for each vulnerability. The default is <code>false</code>.</p>
   * @public
   */
  truncated?: boolean | undefined;

  /**
   * <p>Specifies whether to scan components that the SBOM identifies as duplicates. If <code>true</code>, the scan includes them. If <code>false</code> or not set, the scan skips them.</p>
   * @public
   */
  scanDuplicates?: boolean | undefined;

  /**
   * <p>Specifies whether to return vendor advisory IDs as vulnerabilities when available. Currently supported for Amazon Linux 2023 only. The default is <code>false</code>.</p>
   * @public
   */
  useVendorAdvisories?: boolean | undefined;
}

/**
 * @public
 */
export interface ScanSbomResponse {
  /**
   * <p>The vulnerability report for the scanned SBOM.</p>
   * @public
   */
  sbom?: __DocumentType | undefined;
}

/**
 * <p>The request has failed validation due to missing required fields or having invalid inputs. </p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The name of the validation exception. </p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The validation exception message. </p>
   * @public
   */
  message: string | undefined;
}
