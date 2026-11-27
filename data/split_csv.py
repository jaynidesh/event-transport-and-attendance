#!/usr/bin/env python3
"""Split a CSV into files with up to 500 data rows each."""

import argparse
import csv
from itertools import islice
from pathlib import Path

ROWS_PER_FILE = 500


def split_csv(source, destination, delimiter, has_header):
    with source.open(encoding="utf-8-sig", newline="") as input_file:
        reader = csv.reader(input_file, delimiter=delimiter, strict=True)
        header = next(reader, None) if has_header else None
        batch = list(islice(reader, ROWS_PER_FILE))
        if not batch:
            return 0

        destination.mkdir()
        part = 1
        while batch:
            output_path = destination / f"{source.stem}_part_{part:03d}.csv"
            with output_path.open("x", encoding="utf-8", newline="") as output_file:
                writer = csv.writer(output_file, delimiter=delimiter)
                if header is not None:
                    writer.writerow(header)
                writer.writerows(batch)

            part += 1
            batch = list(islice(reader, ROWS_PER_FILE))

    return part - 1


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv_file", type=Path, help="UTF-8 input CSV")
    parser.add_argument("--delimiter", default=",", help="Input and output delimiter")
    parser.add_argument("--no-header", action="store_true", help="Treat the first row as data")
    parser.add_argument("--output-dir", type=Path, help="New folder for the split files")
    args = parser.parse_args()

    if len(args.delimiter) != 1 or args.delimiter in '\r\n"\0':
        parser.error("--delimiter must be one character other than a quote, NUL, or newline")

    source = args.csv_file
    destination = args.output_dir or source.with_name(f"{source.stem}_split")
    try:
        count = split_csv(source, destination, args.delimiter, not args.no_header)
    except FileExistsError:
        parser.exit(1, f"Output folder already exists: {destination}. Choose a new --output-dir.\n")
    except (OSError, UnicodeError, csv.Error) as error:
        parser.exit(1, f"Could not split the CSV: {error}\n")

    if count:
        print(f"Created {count} CSV file(s) in {destination}")
    else:
        print("No data rows to split.")


if __name__ == "__main__":
    main()
