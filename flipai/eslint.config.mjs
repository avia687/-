import next from "eslint-config-next/core-web-vitals";

export default [
  ...next,
  { ignores: [".next/**", "next-env.d.ts"] },
  { rules: { "@next/next/no-img-element": "off" } },
  // Existing code uses these patterns. Warn now, fix gradually.
  { rules: { "react-hooks/set-state-in-effect": "warn", "react-hooks/purity": "warn", "react-hooks/immutability": "warn" } },
];
