from typing import Literal
from datetime import datetime
from pydantic import BaseModel, field_validator

class Transaction(BaseModel):
    date: str
    account_number: str
    account_holder_name: str
    amount: float
    status: Literal['Pending', 'Settled', 'Failed']

    @field_validator('date')
    @classmethod
    def validate_date(cls, v):
        try:
            # YYYY-MM-DD
            datetime.strptime(v, '%Y-%m-%d')
        except Exception as ex:
            print(ex)
            raise ValueError('Date not in correct format (YYYY-MM-DD)')
        return v