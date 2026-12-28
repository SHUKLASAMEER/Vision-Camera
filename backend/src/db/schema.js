const { execute } = require('./pool')

const TEXT = "VARCHAR(255) NOT NULL DEFAULT ''"
const ID = 'id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY'
// JSON is kept as text: MySQL's JSON type would reorder the user's columns.
const TIMESTAMPS = 'created_at DATETIME(3) NOT NULL, updated_at DATETIME(3) NOT NULL'

const TABLES = [
  `write_lock (id TINYINT NOT NULL PRIMARY KEY)`,
  `in_stock_items (
    ${ID}, terminal_id ${TEXT}, part_name ${TEXT}, part_code ${TEXT}, supplier_name ${TEXT},
    qty INT UNSIGNED NOT NULL, purchase_date ${TEXT}, warranty_end ${TEXT}, status ${TEXT},
    location ${TEXT}, notes TEXT NOT NULL, extra_fields MEDIUMTEXT NOT NULL, ${TIMESTAMPS}
  )`,
  `sold_items (
    ${ID}, terminal_id ${TEXT}, product_name ${TEXT}, supplier_name ${TEXT}, purchase_name ${TEXT},
    warrant_end ${TEXT}, client_name ${TEXT}, seller_name ${TEXT}, part_code ${TEXT},
    location ${TEXT}, software ${TEXT}, connection ${TEXT}, version ${TEXT},
    firmware_version ${TEXT}, device_condition ${TEXT}, qty INT UNSIGNED NOT NULL,
    sale_date ${TEXT}, remarks TEXT NOT NULL, in_stock_item_id INT UNSIGNED NULL,
    extra_fields MEDIUMTEXT NOT NULL, created_at DATETIME(3) NOT NULL
  )`,
  `clients (
    ${ID}, assign_to ${TEXT}, client_name ${TEXT}, phone ${TEXT}, location ${TEXT},
    company_name ${TEXT}, assigned_devices MEDIUMTEXT NOT NULL, extra_fields MEDIUMTEXT NOT NULL, ${TIMESTAMPS}
  )`,
  `employees (
    ${ID}, employee_id ${TEXT}, full_name ${TEXT}, phone ${TEXT}, email ${TEXT}, address TEXT NOT NULL,
    designation ${TEXT}, department ${TEXT}, status ${TEXT}, ${TIMESTAMPS}
  )`,
  `activities (
    ${ID}, type ${TEXT}, message TEXT NOT NULL, actor_name ${TEXT}, actor_role ${TEXT},
    created_at DATETIME(3) NOT NULL
  )`,
  `notifications (
    ${ID}, type ${TEXT}, title ${TEXT}, message TEXT NOT NULL, is_read BOOLEAN NOT NULL,
    created_at DATETIME(3) NOT NULL
  )`,
  // Serial of every QR label already added to stock, and the row it went into.
  `scanned_labels (
    serial VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
    in_stock_id INT UNSIGNED NOT NULL, INDEX (in_stock_id)
  )`,
]

// Safe to run on every start: creates only what is missing.
async function createSchema() {
  for (const table of TABLES) {
    await execute(`CREATE TABLE IF NOT EXISTS ${table} DEFAULT CHARACTER SET utf8mb4`)
  }
  await execute('INSERT IGNORE INTO write_lock (id) VALUES (1)')
}

module.exports = { createSchema }
