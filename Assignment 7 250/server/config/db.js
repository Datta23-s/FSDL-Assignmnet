const { MongoClient } = require('mongodb')

let db = null
let client = null

const connectDb = async () => {
    try {
        client = new MongoClient(process.env.MONGO_URI)
        await client.connect()
        db = client.db(process.env.DB_NAME || 'shopping-cart')

        // Keep email unique like the previous Mongoose schema.
        await db.collection('users').createIndex({ email: 1 }, { unique: true })
        console.log('Database connected.')
    } catch (error) {
        console.log(error)
    }
}

const getDb = () => {
    if (!db) {
        throw new Error('Database is not connected yet.')
    }

    return db
}

module.exports = {
    connectDb,
    getDb,
}