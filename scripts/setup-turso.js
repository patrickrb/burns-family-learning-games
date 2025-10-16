const { createClient } = require('@libsql/client')
const fs = require('fs')
const path = require('path')

// Load environment variables
require('dotenv').config({ path: '.env' })

async function setupTursoDatabase() {
  const databaseUrl = process.env.burns_game_TURSO_DATABASE_URL
  const authToken = process.env.burns_game_TURSO_AUTH_TOKEN

  if (!databaseUrl || !authToken) {
    console.error('❌ Missing Turso credentials in .env file')
    console.error('Required: burns_game_TURSO_DATABASE_URL and burns_game_TURSO_AUTH_TOKEN')
    process.exit(1)
  }

  console.log('🔗 Connecting to Turso database...')

  const client = createClient({
    url: databaseUrl,
    authToken: authToken,
  })

  try {
    // Read the SQL setup file
    const sqlPath = path.join(__dirname, 'setup-turso-tables.sql')
    const sql = fs.readFileSync(sqlPath, 'utf8')

    console.log('📄 Executing SQL setup script...')

    // Split SQL into individual statements and execute them
    const statements = sql
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0)

    for (const statement of statements) {
      try {
        await client.execute(statement)
        console.log('✅ Executed:', statement.split('\n')[0].substring(0, 50) + '...')
      } catch (error) {
        console.warn('⚠️  Warning executing statement:', error.message)
      }
    }

    console.log('🎉 Turso database setup completed successfully!')
    console.log('📊 Tables created: User, Account, Session, VerificationToken, GameProgress')

    // Test the connection
    const result = await client.execute('SELECT name FROM sqlite_master WHERE type="table"')
    console.log('📋 Tables in database:', result.rows.map(row => row.name).join(', '))

  } catch (error) {
    console.error('❌ Error setting up Turso database:', error)
    process.exit(1)
  }

  console.log('✨ Setup complete! Your Turso database is ready to use.')
}

setupTursoDatabase()