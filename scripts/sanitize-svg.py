#!/usr/bin/env python3
"""
SVG asset sanitizer for tabletop-ui.
Strips Inkscape / Sodipodi namespaces and metadata, cleans empty nodes,
and formats optimized SVG assets.
"""

from __future__ import annotations

import os
import sys
import xml.etree.ElementTree as ET

NAMESPACES_TO_REMOVE = [
    "{http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd}",
    "{http://www.inkscape.org/namespaces/inkscape}",
]


def sanitize_element(elem: ET.Element) -> None:
    keys_to_remove = [
        key
        for key in elem.attrib
        if any(key.startswith(ns) for ns in NAMESPACES_TO_REMOVE)
    ]
    for key in keys_to_remove:
        del elem.attrib[key]

    children_to_remove = []
    for child in elem:
        tag = child.tag
        if any(tag.startswith(ns) for ns in NAMESPACES_TO_REMOVE) or tag.endswith("metadata"):
            children_to_remove.append(child)
        else:
            sanitize_element(child)

    for child in children_to_remove:
        elem.remove(child)


def sanitize_file(file_path: str) -> None:
    try:
        tree = ET.parse(file_path)
        root = tree.getroot()
        sanitize_element(root)
        tree.write(file_path, encoding="utf-8", xml_declaration=True)
        print(f"Sanitized: {file_path}")
    except Exception as e:
        print(f"Error sanitizing {file_path}: {e}", file=sys.stderr)


def main() -> int:
    default_dir = os.path.join(os.path.dirname(__file__), "..", "assets", "svg")
    targets = sys.argv[1:] if len(sys.argv) > 1 else [default_dir]

    for target in targets:
        if os.path.isfile(target) and target.lower().endswith(".svg"):
            sanitize_file(target)
        elif os.path.isdir(target):
            for root, _, files in os.walk(target):
                for f in sorted(files):
                    if f.lower().endswith(".svg"):
                        sanitize_file(os.path.join(root, f))
        else:
            print(f"Skipping missing target: {target}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
