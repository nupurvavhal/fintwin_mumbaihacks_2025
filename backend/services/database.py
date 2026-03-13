# backend/services/database.py
from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

client = MongoClient(os.getenv("MONGO_URI"))
db = client.fintwin_db

# Helper to get collections
def get_users(): return db.users
def get_transactions(): return db.transactions