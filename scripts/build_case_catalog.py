#!/usr/bin/env python3

from pathlib import Path
import json


def main():
    root = Path(__file__).resolve().parents[2]
    exam_analysis = root / 'articles' / '2026' / 'exam-analysis'
    exam_insights = root / 'articles' / '2026' / 'exam-insights'
    payload = {
        'examAnalysisDirs': sorted([item.name for item in exam_analysis.iterdir() if item.is_dir()]),
        'examInsightsDirs': sorted([item.name for item in exam_insights.iterdir() if item.is_dir()]),
    }
    print(json.dumps(payload, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()