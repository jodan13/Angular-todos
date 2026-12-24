import ts from 'typescript-eslint'
import angular from 'angular-eslint'
export default ts.config({
  files: ['src/**/*.ts'],
  extends: [...ts.configs.recommended, ...angular.configs.tsRecommended],
  processor: angular.processInlineTemplates
}, {
  files: ['src/**/*.html'],
  extends: [...angular.configs.templateRecommended]
})
