/**
 * Health Check Controller
 *
 * Simple controller to verify TSOA setup is working correctly.
 */

import { Controller, Get, Route, Tags } from "tsoa"
import { getMfaEnforcement } from "../../../../services/mfa/config.js"

interface HealthResponse {
  status: string
  version: string
  timestamp: string
  /**
   * Admin MFA enforcement. "unconfigured" means ADMIN_MFA_ENFORCE is on but
   * MFA_ENC_KEYS is missing or invalid: in production admin features and
   * step-up actions are then refused until the key is fixed.
   */
  admin_mfa: "enforce" | "off" | "unconfigured"
}

@Route("health")
@Tags("Health")
export class HealthController extends Controller {
  /**
   * Health check endpoint
   * @summary Check API health status
   */
  @Get()
  public async getHealth(): Promise<HealthResponse> {
    return {
      status: "ok",
      version: "2.0.0",
      timestamp: new Date().toISOString(),
      admin_mfa: getMfaEnforcement(),
    }
  }
}
