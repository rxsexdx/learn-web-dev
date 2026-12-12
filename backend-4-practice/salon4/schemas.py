from decimal import Decimal
from typing import Annotated
from pydantic import BaseModel, ConfigDict, Field, StringConstraints

ShortText=Annotated[str,StringConstraints(strip_whitespace=True,min_length=1,max_length=100)]
class ServiceCreate(BaseModel):
    model_config=ConfigDict(extra='forbid')
    categoryId: int = Field(strict=True,gt=0)
    title: ShortText
    desc: ShortText
    duration: int = Field(strict=True,ge=30,le=180)
    price: Decimal = Field(gt=0,max_digits=12,decimal_places=2,allow_inf_nan=False)
