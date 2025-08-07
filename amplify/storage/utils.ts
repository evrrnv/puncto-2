import {
  PutObjectCommand,
  PutObjectCommandInput,
  S3Client,
} from "@aws-sdk/client-s3";
import { REGION, S3BUCKET } from "../utils";

const s3Client = new S3Client({ region: REGION });

export const saveItemsToS3 = async (fileName: string, items: any[]) => {
  const params: PutObjectCommandInput = {
    Bucket: S3BUCKET,
    Key: fileName,
    Body: JSON.stringify(items),
  };

  await s3Client.send(new PutObjectCommand(params));
};
