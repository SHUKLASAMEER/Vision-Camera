// Fills an empty database with the demo stock, sales and client.
const { closePool } = require('../src/db/pool')
const { createSchema } = require('../src/db/schema')
const { seedDemoData } = require('../src/db/seedDemoData')

async function run() {
  await createSchema()
  const added = await seedDemoData()
  console.log(added ? 'Demo data added.' : 'The database already has data, nothing was added.')
}

run()
  .catch((error) => {
    console.error(`Seeding failed: ${error.message}`)
    process.exitCode = 1
  })
  .finally(closePool)
