from src.model import Transaction
from src.csv_handler import read_all_transactions, insert_transaction

from fastapi import FastAPI, HTTPException

app = FastAPI()

@app.get("/transactions")
def get_transactions():
    return read_all_transactions()


@app.post("/transactions")
def add_transaction(body: Transaction):
    try:
        insert_transaction(body.model_dump())
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return body