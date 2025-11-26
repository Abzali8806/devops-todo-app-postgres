const { pool } = require('./database');

// SQL to create todos table
const createTodosTable = `
  CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    due_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

// SQL to create index on completed status
const createCompletedIndex = `
  CREATE INDEX IF NOT EXISTS idx_todos_completed
  ON todos(completed);
`;

// SQL to create index on priority
const createPriorityIndex = `
  CREATE INDEX IF NOT EXISTS idx_todos_priority
  ON todos(priority);
`;

// SQL to create function for updating updated_at timestamp
const createUpdateTimestampFunction = `
  CREATE OR REPLACE FUNCTION update_updated_at_column()
  RETURNS TRIGGER AS $$
  BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
  END;
  $$ language 'plpgsql';
`;

// SQL to create trigger for updating updated_at
const createUpdateTimestampTrigger = `
  DROP TRIGGER IF EXISTS update_todos_updated_at ON todos;
  CREATE TRIGGER update_todos_updated_at
  BEFORE UPDATE ON todos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
`;

// Run migrations
const runMigrations = async () => {
  const client = await pool.connect();

  try {
    console.log('🔄 Starting database migrations...');

    await client.query('BEGIN');

    // Create tables
    await client.query(createTodosTable);
    console.log('✅ Created todos table');

    // Create indexes
    await client.query(createCompletedIndex);
    console.log('✅ Created completed index');

    await client.query(createPriorityIndex);
    console.log('✅ Created priority index');

    // Create function and trigger
    await client.query(createUpdateTimestampFunction);
    console.log('✅ Created update timestamp function');

    await client.query(createUpdateTimestampTrigger);
    console.log('✅ Created update timestamp trigger');

    await client.query('COMMIT');
    console.log('✅ Migrations completed successfully!');

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Migration failed:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

// Run if called directly
if (require.main === module) {
  runMigrations()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

module.exports = { runMigrations };
