// Run with: npm run seed
import { getPayload } from 'payload'
import config from '@payload-config'
import { seed } from './index'

const payload = await getPayload({ config })
await seed(payload)
payload.logger.info('Seed complete — starter content is in place.')
process.exit(0)
