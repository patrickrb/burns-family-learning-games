const { createClient } = require('@libsql/client')
const fs = require('fs')
const path = require('path')

// Load environment variables
require('dotenv').config({ path: '.env' })

async function updateDatabase() {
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
    // Read the SQL update file
    const sqlPath = path.join(__dirname, 'update-schema.sql')
    const sql = fs.readFileSync(sqlPath, 'utf8')

    console.log('📄 Executing schema update...')

    // Split SQL into individual statements and execute them
    const statements = sql
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0)

    for (const statement of statements) {
      try {
        await client.execute(statement)
        const firstLine = statement.split('\n')[0].substring(0, 60)
        console.log('✅ Executed:', firstLine + (statement.length > 60 ? '...' : ''))
      } catch (error) {
        // Some statements might fail if tables don't exist, etc.
        const firstLine = statement.split('\n')[0].substring(0, 60)
        console.warn('⚠️  Warning executing:', firstLine + '...')
        console.warn('   Error:', error.message)
      }
    }

    console.log('🎉 Database schema updated successfully!')

    // Test the new schema
    const result = await client.execute('SELECT name FROM sqlite_master WHERE type="table"')
    console.log('📋 Tables in database:', result.rows.map(row => row.name).join(', '))

    // Check games were inserted
    const games = await client.execute('SELECT id, name FROM Game')
    console.log('🎮 Available games:', games.rows.length)
    games.rows.forEach(game => {
      console.log(`   - ${game.id}: ${game.name}`)
    })

  } catch (error) {
    console.error('❌ Error updating database schema:', error)
    process.exit(1)
  }

  console.log('✨ Database update complete!')
}

updateDatabase()