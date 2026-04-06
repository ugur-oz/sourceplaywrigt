import dotenv from "dotenv";

dotenv.config({ quiet: true });

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const toBool = (value: string | undefined, fallback = false): boolean => {
  if (value === undefined) return fallback;
  return value.toLowerCase() === "true";
};

export const env = {
  baseUrl: required("BASE_URL"),
  users: {
    standardUsername: required("STANDARD_USERNAME"),
    standardPassword: required("STANDARD_PASSWORD"),
    lockedUsername: required("LOCKED_USERNAME"),
    visualUsername: required("VISUAL_USERNAME"),
    errorUsername: required("ERROR_USERNAME"),
    problemUsername: required("PROBLEM_USERNAME"),
    performanceUsername: required("PERFORMANCE_USERNAME"),
    wrongUsername: required("WRONG_USERNAME"),
    wrongPassword: required("WRONG_PASSWORD"),
  },
  xray: {
    enabled: toBool(process.env.XRAY_ENABLED, false),
    jiraUrl: process.env.XRAY_JIRA_URL ?? "",
    jiraType: (process.env.XRAY_JIRA_TYPE ?? "cloud") as "cloud" | "server",
    jiraApiVersion: process.env.XRAY_JIRA_API_VERSION ?? "2.0",
    projectKey: process.env.XRAY_PROJECT_KEY ?? "",
    testPlan: process.env.XRAY_TEST_PLAN ?? "",
    clientId: process.env.XRAY_CLIENT_ID ?? "",
    clientSecret: process.env.XRAY_CLIENT_SECRET ?? "",
    debug: toBool(process.env.XRAY_DEBUG, false),
    dryRun: toBool(process.env.XRAY_DRY_RUN, true),
    uploadScreenshot: toBool(process.env.XRAY_UPLOAD_SCREENSHOT, true),
    uploadTrace: toBool(process.env.XRAY_UPLOAD_TRACE, true),
    uploadVideo: toBool(process.env.XRAY_UPLOAD_VIDEO, true),
  },
};
