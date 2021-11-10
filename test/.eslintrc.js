module.exports = {
    "env": {
        "browser": true,
				"node": true,
        "es2020": true
    },
    "extends": "eslint:recommended",
    "globals": {
        "Atomics": "readonly",
        "SharedArrayBuffer": "readonly",
				"describe": "readonly",
				"before": "readonly",
				"it": "readonly",
    },
    "parserOptions": {
        "ecmaVersion": "2020",
        "sourceType": "module"
    },
    "rules": {
        "eqeqeq": "error",
    }
};
