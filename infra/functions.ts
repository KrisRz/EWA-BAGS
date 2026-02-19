/// <reference path="../.sst/platform/config.d.ts" />

export function createUserProfile(
  table: ReturnType<typeof import('./storage').createStorage>['table']
) {
  // Lambda: Create user profile on signup
  const createUserProfileFunction = new sst.aws.Function('CreateUserProfile', {
    handler: 'packages/functions/src/auth/create-user-profile.handler',
    runtime: 'nodejs22.x',
    link: [table],
    nodejs: {
      // On Windows + pnpm, workspace package junctions can cause esbuild to error with
      // "Cannot read file ... Incorrect function". Installing these deps into the bundle
      // and marking them external avoids traversing pnpm's junctioned node_modules.
      install: ['@aws-sdk/client-dynamodb', '@aws-sdk/lib-dynamodb'],
      loader: {
        '.node': 'file',
      },
      esbuild: {
        external: [
          'fsevents',
          'lightningcss',
          '@aws-sdk/client-dynamodb',
          '@aws-sdk/lib-dynamodb',
        ],
      },
    },
    environment: {
      TABLE_NAME: table.name,
    },
    permissions: [
      {
        actions: ['dynamodb:PutItem'],
        resources: [table.arn],
      },
    ],
  });

  return createUserProfileFunction;
}
