import re
from pathlib import Path


def clean_srt_to_text(srt_content: str) -> str:
  # Normalize line endings
  content = srt_content.replace("\r\n", "\n").replace("\r", "\n")

  # Split into subtitle blocks separated by blank lines
  blocks = re.split(r"\n\s*\n", content.strip())
  cleaned_lines = []

  # Regex to match timestamp lines (e.g., 00:01:23,456 --> 00:01:25,789)
  timestamp_pattern = re.compile(
      r"^\d{2}:\d{2}:\d{2}[,\.]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[,\.]\d{3}"
  )

  for block in blocks:
    lines = block.strip().split("\n")
    if not lines:
      continue

    # Remove the sequence number if it's the first line
    if lines[0].strip().isdigit():
      lines = lines[1:]

    # Remove the timestamp line if it's now the first line
    if lines and timestamp_pattern.match(lines[0].strip()):
      lines = lines[1:]

    # Clean remaining dialogue lines
    for line in lines:
      # Strip HTML tags (e.g., <i>, </i>, <font color="...">)
      clean_line = re.sub(r"<[^>]+>", "", line).strip()
      if clean_line:
        cleaned_lines.append(clean_line)

  return "\n".join(cleaned_lines)


def main():
  # Target the directory where this script is located
  current_dir = Path(__file__).resolve().parent
  srt_files = list(current_dir.glob("*.srt"))

  if not srt_files:
    print("No .srt files found in this folder.")
    return

  for srt_path in srt_files:
    txt_path = srt_path.with_suffix(".txt")

    try:
      # 'utf-8-sig' automatically handles files saved with a UTF-8 BOM
      raw_text = srt_path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
      # Fallback for older Windows-encoded subtitle files
      raw_text = srt_path.read_text(encoding="latin-1")

    plain_text = clean_srt_to_text(raw_text)
    txt_path.write_text(plain_text, encoding="utf-8")
    print(f"Converted: {srt_path.name} -> {txt_path.name}")

  print(f"\nDone! Converted {len(srt_files)} file(s).")


if __name__ == "__main__":
  main()
