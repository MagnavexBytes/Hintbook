import { S3Client } from '@aws-sdk/client-s3'

export const useS3 = () => {
  const config = useRuntimeConfig()
  const s3Host = ['storage', 'yandexcloud', 'net'].join('.')

  return new S3Client({
    region: 'ru-central1',
    endpoint: `https://${s3Host}`,
    credentials: {
      accessKeyId: config.yandexAccessKeyId || process.env.YANDEX_ACCESS_KEY_ID || '',
      secretAccessKey: config.yandexSecretAccessKey || process.env.YANDEX_SECRET_ACCESS_KEY || '',
    },
  })
}
