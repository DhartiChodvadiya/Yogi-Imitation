from dotenv import load_dotenv
import os

# ✅ Load .env BEFORE anything else so ir works properly
load_dotenv()

from app import create_app

app = create_app()

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)