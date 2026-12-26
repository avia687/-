import next from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default [
  ...next,
  ...nextTs,
  { ignores: [".next/**", "next-env.d.ts"] },
  // Existing code uses these patterns. Warn now, fix gradually.
  { rules: { "react-hooks/set-state-in-effect": "warn", "react-hooks/purity": "warn", "react-hooks/immutability": "warn" } },
];
