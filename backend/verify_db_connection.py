import os
import re
from sqlalchemy import create_engine, text
from dotenv import load_dotenv
import urllib.parse

load_dotenv()

raw_url = os.getenv("DATABASE_URL")

def test_connection(url, label):
    # Mask password for display
    try:
        parts = url.split(":")
        masked_pwd = "*" * 5
        # Reconstruct masked URL for printing
        # postgresql://postgres:*****@host:port/db
        masked_url = parts[0] + ":" + parts[1] + ":" + masked_pwd + "@" + parts[2].split("@")[-1]
    except:
        masked_url = "Invalid URL format"
        
    print(f"\n--- Testing variant: {label} ---")
    try:
        engine = create_engine(url)
        with engine.connect() as connection:
            result = connection.execute(text("SELECT 1;"))
            print(f"✅ SUCCESS!")
            return True
    except Exception as e:
        print(f"❌ FAILED: {str(e)[:100]}...")
        return False

# 1. As provided
test_connection(raw_url, "As provided in .env")

# 2. Strip brackets, No encoding
match = re.match(r"(postgresql://postgres:)(.*)(@.*)", raw_url)
if match:
    prefix, pwd, suffix = match.groups()
    clean_pwd = pwd.strip("[]")
    
    test_connection(f"{prefix}{clean_pwd}{suffix}", "Stripped Brackets (Unencoded)")
    
    # 3. Strip brackets, URL encoded
    encoded_pwd = urllib.parse.quote(clean_pwd, safe='')
    test_connection(f"{prefix}{encoded_pwd}{suffix}", "Stripped Brackets (URL Encoded)")
    
    # 4. Keep brackets, URL encoded (unlikely but possible)
    encoded_pwd_with_brackets = urllib.parse.quote(pwd, safe='')
    test_connection(f"{prefix}{encoded_pwd_with_brackets}{suffix}", "With Brackets (URL Encoded)")
else:
    print("❌ Could not parse DATABASE_URL format.")
