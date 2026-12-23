import { createClient } from '@librettocms/client'

try {
  createClient({ origin: 'https://cms.example.test', installationId: 'canto-festival' })
} catch (error) {
  console.log(error.name + ': ' + error.message)
}
