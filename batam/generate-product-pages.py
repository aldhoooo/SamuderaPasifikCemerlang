#!/usr/bin/env python3
"""Compatibility wrapper. Run from project root: python3 tools/generate-product-pages.py"""
import runpy
from pathlib import Path
runpy.run_path(str(Path(__file__).resolve().parents[1] / "tools" / "generate-product-pages.py"), run_name="__main__")
