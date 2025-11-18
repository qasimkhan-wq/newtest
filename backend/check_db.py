"""
Simple script to check database contents and verify user data
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from config import settings

async def check_database():
    # Connect to MongoDB
    client = AsyncIOMotorClient(settings.mongodb_uri)
    db = client.get_database("emma_advisor")
    
    print("=" * 60)
    print("DATABASE CHECK")
    print("=" * 60)
    
    # Check users collection
    users_count = await db.users.count_documents({})
    print(f"\n📊 Total users in database: {users_count}")
    
    if users_count > 0:
        print("\n👥 Users:")
        async for user in db.users.find({}):
            print(f"\n  User ID: {user.get('user_id')}")
            print(f"  Email: {user.get('email')}")
            print(f"  Phone: {user.get('phone')}")
            print(f"  Role: {user.get('role')}")
            print(f"  Verified: {user.get('verified')}")
            print(f"  First Name: {user.get('first_name')}")
            print(f"  Last Name: {user.get('last_name')}")
            print(f"  Has Password: {'Yes' if user.get('password_hash') else 'No'}")
            print(f"  Subscription: {user.get('subscription_status')}")
    else:
        print("\n⚠️  No users found in database!")
    
    # Check refresh tokens
    tokens_count = await db.refresh_tokens.count_documents({})
    print(f"\n🔑 Total refresh tokens: {tokens_count}")
    
    # Check invitations
    invitations_count = await db.invitations.count_documents({})
    print(f"\n📧 Total invitations: {invitations_count}")
    
    # Check children
    children_count = await db.children.count_documents({})
    print(f"\n👶 Total children: {children_count}")
    
    print("\n" + "=" * 60)
    
    client.close()

if __name__ == "__main__":
    asyncio.run(check_database())