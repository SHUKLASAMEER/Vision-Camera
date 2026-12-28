const { execute } = require('./pool')

const TO_DB = {
  text: (value) => String(value ?? ''),
  int: (value) => (value === null || value === undefined ? null : Number(value)),
  bool: (value) => (value ? 1 : 0),
  json: (value) => JSON.stringify(value),
  date: (value) => new Date(value),
}

const FROM_DB = {
  bool: Boolean,
  json: (value) => JSON.parse(value),
  date: (value) => value.toISOString(),
}

// Basic storage for one table. `columns` maps each model field to
// [column name, type]; `create` is the model factory that fills defaults.
// Table and column names come from our own code only, values are always bound.
function createTableRepository({ table, columns, create }) {
  const fields = Object.entries(columns)

  const fromRow = (row) =>
    create({
      id: row.id,
      ...Object.fromEntries(
        fields.map(([field, [column, type]]) => [
          field,
          row[column] === null || !FROM_DB[type] ? row[column] : FROM_DB[type](row[column]),
        ]),
      ),
    })
  const toParams = (item) => fields.map(([field, [, type]]) => TO_DB[type](item[field]))

  async function getAll({ newestFirst = false, limit } = {}) {
    const order = newestFirst ? 'DESC' : 'ASC'
    const limitSql = limit ? ` LIMIT ${Math.trunc(limit)}` : ''
    const rows = await execute(`SELECT * FROM ${table} ORDER BY id ${order}${limitSql}`)
    return rows.map(fromRow)
  }

  async function getById(id) {
    const [row] = await execute(`SELECT * FROM ${table} WHERE id = ?`, [Number(id) || 0])
    return row ? fromRow(row) : null
  }

  // An explicit `id` is only passed when loading existing records.
  async function insert(item) {
    const names = ['id', ...fields.map(([, [column]]) => column)]
    const result = await execute(
      `INSERT INTO ${table} (${names.join(', ')}) VALUES (${names.map(() => '?').join(', ')})`,
      [item.id ?? null, ...toParams(item)],
    )
    return getById(result.insertId || item.id)
  }

  const add = ({ id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...payload }) =>
    insert(create(payload))

  async function update(id, patch) {
    const current = await getById(id)
    if (!current) return null
    const updated = create({
      ...current,
      ...patch,
      id: current.id,
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString(),
    })
    const assignments = fields.map(([, [column]]) => `${column} = ?`).join(', ')
    await execute(`UPDATE ${table} SET ${assignments} WHERE id = ?`, [...toParams(updated), current.id])
    return getById(current.id)
  }

  async function remove(id) {
    const current = await getById(id)
    if (current) await execute(`DELETE FROM ${table} WHERE id = ?`, [current.id])
    return current
  }

  return { getAll, getById, insert, add, update, remove }
}

module.exports = { createTableRepository }
