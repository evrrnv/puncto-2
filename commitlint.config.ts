import type { UserConfig } from '@commitlint/types';

const commitlintConfig: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['chore', 'docs', 'feat', 'fix', 'refactor', 'style', 'test'],
    ],
    'scope-enum': [
      2,
      'always',
      [
        'schema',
        'ci',
        'configs',
        'test',
        'types',
        'ui',
        'utils',
        'i18n',
        'auth',
        'shifts',
        'absence',
        'presence',
      ],
    ],
  },
};

export default commitlintConfig;
