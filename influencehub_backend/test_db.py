import psycopg2
from psycopg2 import OperationalError

def test_connection():
    try:
        connection = psycopg2.connect(
            dbname="influencehub_db",
            user="postgres",
            password="your_password",
            host="localhost",
            port="5432"
        )
        print("Connexion réussie à la base PostgreSQL !")
    except OperationalError as e:
        print(f"Erreur de connexion : {e}")
    finally:
        if 'connection' in locals() and connection:
            connection.close()

if __name__ == "__main__":
    test_connection()
