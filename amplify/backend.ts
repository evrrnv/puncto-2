import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { requestDynamoDB } from './functions/database/request-dynamodb/resource';
import { storage } from './storage/resource';

const backend = defineBackend({
  auth,
  data,
  storage,
  requestDynamoDB,
});

const requestDynamoDBLambdaFunction = backend.requestDynamoDB.resources.lambda;

requestDynamoDBLambdaFunction.role?.addManagedPolicy({
  managedPolicyArn: 'arn:aws:iam::aws:policy/AmazonDynamoDBFullAccess',
});

requestDynamoDBLambdaFunction.role?.addManagedPolicy({
  managedPolicyArn: 'arn:aws:iam::aws:policy/AmazonS3FullAccess',
});






