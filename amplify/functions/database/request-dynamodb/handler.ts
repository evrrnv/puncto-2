import { AttributeValue, DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  ScanCommand,
  ScanCommandInput,
  UpdateCommand,
  UpdateCommandInput,
} from '@aws-sdk/lib-dynamodb';
import { REGION, TABLE_SUFFIX } from './../../../utils';

const client = new DynamoDBClient({ region: REGION });
const docClient = DynamoDBDocumentClient.from(client);

type UpdateAttribute = {
  attributeName: string;
  newValue: string | number | boolean | string[] | number[] | boolean[];
};

export const getItemsOfTable = async (
  tableName: string,
  attributeFilter: 'attribute_not_exists' | 'attribute_exists' | null = null,
  attribute: string | null = null,
  limit: number | null = null,
  token: Record<string, AttributeValue> | undefined = undefined,
) => {
  const params: ScanCommandInput = {
    TableName: tableName + TABLE_SUFFIX,
  };

  if (attributeFilter && attribute) {
    params.FilterExpression = `${attributeFilter}(${attribute})`;
  }

  if (limit) {
    params.Limit = limit;
  }

  if (token) {
    params.ExclusiveStartKey = token;
  }

  console.log('params: ', params);

  const dataList: any[] = [];
  let items;
  let scannedCount = 0;
  let timeTaken = 0;

  do {
    const start = new Date().getTime();
    items = await docClient.send(new ScanCommand(params));

    if (!items.ScannedCount || !items.Items) {
      break;
    }

    console.log('items.Count: ', items.Count);
    console.log('items: ', items);
    scannedCount += items.ScannedCount;

    items.Items.forEach((item) => dataList.push(item));
    params.ExclusiveStartKey = items.LastEvaluatedKey;
    console.log('LastEvaluatedKey: ', items.LastEvaluatedKey);
    const end = new Date().getTime();
    const diff = (end - start) / 1000;

    console.log('Time taken: ', diff);
    console.log('scannedCount: ', scannedCount);
    console.log('items.Items.length: ', items.Items.length);
    console.log('dataList.length: ', dataList.length);

    timeTaken += diff;
  } while (typeof items.LastEvaluatedKey != 'undefined');

  // console.log("timeTaken: ", timeTaken);

  return {
    dataList: dataList,
    nextToken: items.LastEvaluatedKey,
    scannedCount,
    timeTaken,
  };
};

export async function removeAttributeOfItem(
  tableName: string,
  itemId: string,
  attributeName: string,
) {
  const params: UpdateCommandInput = {
    TableName: tableName + TABLE_SUFFIX,
    // this is your DynamoDB Table
    Key: {
      id: itemId,
      //find the itemId in the table that you pull from the event
    },
    UpdateExpression: 'REMOVE ' + attributeName,
    // This expression is what updates the item attribute
    ReturnValues: 'UPDATED_NEW',
    // Return the newly updated values
  };
  console.log(params);
  await docClient.send(new UpdateCommand(params));
  // pass in the params above and fire the actual dynamoDB update method
}

export async function updateItem(
  tableName: string,
  itemId: string,
  attributeToUpdate: string,
  newValue: string | number | boolean | string[] | number[] | boolean[],
) {
  const params: UpdateCommandInput = {
    TableName: tableName + TABLE_SUFFIX,
    // this is your DynamoDB Table
    Key: {
      id: itemId,
      //find the itemId in the table that you pull from the event
    },
    UpdateExpression: 'set ' + attributeToUpdate + ' = :newValue',
    // This expression is what updates the item attribute
    ExpressionAttributeValues: {
      ':newValue': newValue,
      //create an Expression Attribute Value to pass in the expression above
    },
    ReturnValues: 'UPDATED_NEW',
    // Return the newly updated values
  };
  await docClient.send(new UpdateCommand(params));
  // pass in the params above and fire the actual dynamoDB update method
}

export const updateMultipleItems = async (
  tableName: string,
  itemId: string,
  updates: UpdateAttribute[],
) => {
  // Updates ist ein Array von Objekten, z.B. [{ attributeName: 'age', newValue: 34 }, { attributeName: 'name', newValue: 'Alice' }]

  // Erstelle dynamisch die UpdateExpression und ExpressionAttributeValues
  let updateExpression = 'set ';
  const expressionAttributeValues: Record<string, any> = {};

  updates.forEach((update) => {
    updateExpression += `${update.attributeName} = :${update.attributeName}, `;
    expressionAttributeValues[`:${update.attributeName}`] = update.newValue;
  });

  // Entferne das letzte Komma und Leerzeichen am Ende der UpdateExpression
  updateExpression = updateExpression.slice(0, -2);

  // console.log("updateExpression: ", updateExpression);
  // console.log("expressionAttributeValues: ", expressionAttributeValues);

  const params: UpdateCommandInput = {
    TableName: tableName + TABLE_SUFFIX, // Füge TABLE_SUFFIX hinzu, wenn die Tabelle einen Suffix hat
    Key: {
      id: itemId,
    },
    UpdateExpression: updateExpression,
    ExpressionAttributeValues: expressionAttributeValues,
    ReturnValues: 'UPDATED_NEW',
  };

  // Sendet das Update-Kommando an DynamoDB
  await docClient.send(new UpdateCommand(params));
};

export const getItemsWithFieldsOfTable = async (
  tableName: string,
  attributesToGet: string[] = [],
  filterExpression: ScanCommandInput['FilterExpression'] | null = null,
  expressionAttributeValues:
    | ScanCommandInput['ExpressionAttributeValues']
    | null = null,
  expressionAttributeNames:
    | ScanCommandInput['ExpressionAttributeNames']
    | null = null,
  limit: number | null = null,
  token: string | null | undefined = undefined,
) => {
  const params: ScanCommandInput = {
    TableName: tableName + TABLE_SUFFIX,
  };

  if (attributesToGet.length > 0) {
    params.ProjectionExpression = attributesToGet.join(', ');
  }

  if (filterExpression && expressionAttributeValues) {
    params.FilterExpression = filterExpression;
    params.ExpressionAttributeValues = expressionAttributeValues;
  }

  if (expressionAttributeNames) {
    params.ExpressionAttributeNames = expressionAttributeNames;
  }

  if (token) {
    params.ExclusiveStartKey = { id: token };
  }

  console.log('params: ', params);

  const dataList: any[] = [];
  let items;
  let scannedCount = 0;
  let timeTaken = 0;

  do {
    const start = new Date().getTime();
    items = await docClient.send(new ScanCommand(params));

    console.log('items: ', items);
    console.log('items.ScannedCount: ', items.ScannedCount);
    console.log('items.Count: ', items.Count);

    if (!items.ScannedCount || !items.Items) {
      break;
    }

    scannedCount += items.ScannedCount;

    items.Items.forEach((item) => dataList.push(item));
    params.ExclusiveStartKey = items.LastEvaluatedKey;
    console.log('LastEvaluatedKey: ', items.LastEvaluatedKey);
    const end = new Date().getTime();
    const diff = (end - start) / 1000;

    console.log('Time taken: ', diff);
    console.log('scannedCount: ', scannedCount);
    console.log('items.Items.length: ', items.Items.length);
    console.log('dataList.length: ', dataList.length);

    timeTaken += diff;
  } while (
    typeof items.LastEvaluatedKey != 'undefined' &&
    (!limit || dataList.length < limit)
  );

  // console.log("timeTaken: ", timeTaken);

  return {
    dataList: dataList,
    nextToken: items.LastEvaluatedKey?.id,
    scannedCount,
    timeTaken,
  };
};
