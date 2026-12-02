/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    "no-empty-source": null,
    "custom-property-empty-line-before": null,
    "selector-class-pattern": null, // agar bisa menggunakan BEM selector pattern
  }
};
