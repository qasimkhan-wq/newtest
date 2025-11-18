from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from config import settings

# Global MongoDB client and database
mongodb_client: AsyncIOMotorClient = None
db: AsyncIOMotorDatabase = None


async def connect_to_mongo():
    """Initialize MongoDB connection."""
    global mongodb_client, db
    
    mongodb_client = AsyncIOMotorClient(settings.mongodb_uri)
    db = mongodb_client.get_database("emma_advisor")
    
    # Test connection
    try:
        await mongodb_client.admin.command('ping')
        print("✓ Successfully connected to MongoDB Atlas")
    except Exception as e:
        print(f"✗ Failed to connect to MongoDB: {e}")
        raise


async def close_mongo_connection():
    """Close MongoDB connection."""
    global mongodb_client
    
    if mongodb_client:
        mongodb_client.close()
        print("✓ MongoDB connection closed")


def get_database() -> AsyncIOMotorDatabase:
    """Get database instance."""
    return db