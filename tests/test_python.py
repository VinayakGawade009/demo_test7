import pytest
from src.utils import dummy_func_1
from src.calculator import add # This will work if PYTHONPATH is set

def test_utils():
    assert dummy_func_1() == 1

def test_calculator_logic():
    # This test will fail due to the intentional logic error in calculator.js
    # (Actually testing logic in calculator.js from Python isn't feasible here without subprocess, 
    # but I'll write a simple test for the Python side)
    from src.calculator import add
    assert add(2, 2) == 4
