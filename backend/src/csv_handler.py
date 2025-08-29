DATA_PATH = 'data.csv'

def parse_transaction(line: str) -> dict:
    parts = line.strip().split(',')
    return {
        'date': parts[0],
        'account_number': parts[1],
        'account_holder_name': parts[2],
        'amount': float(parts[3]),
        'status': parts[4],
    }

def read_all_transactions() -> list[dict]:
    transactions = []
    with open(DATA_PATH, "r") as file:
        lines = file.readlines()
        for index, line in enumerate(lines):
            if index == 0:
                continue
            transaction = parse_transaction(line)
            transactions.append(transaction)
    return transactions

def format_transaction(transaction: dict) -> str:
    return ",".join([
        transaction["date"],
        transaction["account_number"],
        transaction["account_holder_name"],
        str(transaction["amount"]),
        transaction["status"]
    ])

def insert_transaction(transaction: dict):
    line = format_transaction(transaction)
    try:
        with open(DATA_PATH, 'a') as file:
            file.write(line + '\n')
    except Exception as ex:
        raise RuntimeError(f'Failed to write transaction: {ex}')