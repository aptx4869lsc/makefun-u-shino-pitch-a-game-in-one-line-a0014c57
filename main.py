#!/usr/bin/env python3
"""Write the one-line game pitch to /output/entry.txt."""
import os

PITCH = (
    "Grief Eater: you cook meals from the memories of the dead, "
    "and every dish you serve lets a ghost say one last goodbye."
)


def main() -> None:
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as fh:
        fh.write(PITCH)


if __name__ == "__main__":
    main()
# rev 7
