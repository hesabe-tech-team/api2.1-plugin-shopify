/**
 * Sync Deema payments extension session URLs to the host for a given app env.
 *
 * Usage: node scripts/set-payment-env.mjs <dev|test|staging|production>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENVS = {
  dev: {
    config: "shopify.app.dev.toml",
    paymentHost: "https://dev-paymentapi.hesabe.com",
  },
  test: {
    config: "shopify.app.test.toml",
    paymentHost: "https://testapi.hesabe.com",
  },
  staging: {
    config: "shopify.app.staging.toml",
    paymentHost: "https://sandbox.hesabe.com",
  },
  production: {
    config: "shopify.app.production.toml",
    paymentHost: "https://api.hesabe.com",
  },
};

const envName = process.argv[2];
const env = ENVS[envName];

if (!env) {
  console.error(
    `Usage: node scripts/set-payment-env.mjs <${Object.keys(ENVS).join("|")}>`,
  );
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const extensionPath = resolve(
  root,
  "extensions/deema-extension/shopify.extension.toml",
);

const paths = {
  payment_session_url: "/api/checkout/indirect/shopifydeema",
  refund_session_url: "/api/checkout/indirect/shopifydeema_refund",
};

let toml = readFileSync(extensionPath, "utf8");

for (const [key, urlPath] of Object.entries(paths)) {
  const next = `${env.paymentHost}${urlPath}`;
  const re = new RegExp(`^${key}\\s*=\\s*".*"$`, "m");
  if (!re.test(toml)) {
    console.error(`Could not find ${key} in ${extensionPath}`);
    process.exit(1);
  }
  toml = toml.replace(re, `${key} = "${next}"`);
}

writeFileSync(extensionPath, toml);
console.log(`Set Deema payment URLs for ${envName} → ${env.paymentHost}`);
console.log(`App config: ${env.config}`);
console.log(`Updated: ${extensionPath}`);
