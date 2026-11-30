export default [
    {
        ignores: ["**/node_modules/**", "**/dist/**", "**/build/**"],
    },
    {
        files: ["**/*.{js,jsx}"],
        rules: {
            "no-unused-vars": "error",
            "no-console": "warn",
            "no-unreachable": "error",
            "eqeqeq": ["error", "always"],
            "prefer-const": "error",
        },
    },
];