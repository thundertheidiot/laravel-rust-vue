import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginVue from 'eslint-plugin-vue';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginPrettier from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

export default defineConfig([
	{ ignores: ['*.d.ts', '**/coverage', '**/dist', '**/.quasar/**'] },
	{
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			eslintPluginVue.configs['flat/recommended'],
		],
		files: ['**/*.{ts,vue}'],

		languageOptions: {
			parserOptions: {
				parser: tseslint.parser,
			},
			globals: {
				...globals.browser,
			},
		},

		rules: {
			'vue/attributes-order': [
				'error',
				{
					alphabetical: true,
				},
			],
			'vue/multi-word-component-names': 'off',
		},
	},
	eslintConfigPrettier,
	eslintPluginPrettier,
]);
