import re
import math
from typing import List, Dict, Any, Tuple

class DocumentChunker:
    @staticmethod
    def extract_and_chunk(text: str, filename: str, chunk_size: int = 400, overlap: int = 50) -> List[Dict[str, Any]]:
        # Detect page markers if present (e.g. Page 1, Page 2)
        pages = re.split(r'(?:Page|\f|\n--- Page)\s*(\d+)', text, flags=re.IGNORECASE)
        
        chunks: List[Dict[str, Any]] = []
        chunk_idx = 0

        if len(pages) > 1:
            current_page = 1
            for i in range(1, len(pages), 2):
                try:
                    current_page = int(pages[i])
                except ValueError:
                    current_page += 1
                page_text = pages[i+1] if i+1 < len(pages) else ""
                
                # Split page text into overlapping chunks
                words = page_text.split()
                for start in range(0, max(1, len(words)), chunk_size - overlap):
                    chunk_words = words[start:start + chunk_size]
                    if not chunk_words:
                        continue
                    chunk_str = " ".join(chunk_words)
                    chunks.append({
                        "chunk_index": chunk_idx,
                        "page_number": current_page,
                        "chunk_text": chunk_str,
                        "metadata": f"Filename: {filename}, Page: {current_page}"
                    })
                    chunk_idx += 1
        else:
            # Single page or TXT file chunking
            words = text.split()
            total_pages = max(1, math.ceil(len(words) / 300))
            for start in range(0, max(1, len(words)), chunk_size - overlap):
                chunk_words = words[start:start + chunk_size]
                if not chunk_words:
                    continue
                chunk_str = " ".join(chunk_words)
                page_num = min(total_pages, (start // 300) + 1)
                chunks.append({
                    "chunk_index": chunk_idx,
                    "page_number": page_num,
                    "chunk_text": chunk_str,
                    "metadata": f"Filename: {filename}, Page: {page_num}"
                })
                chunk_idx += 1

        return chunks

class SimpleVectorSearch:
    @staticmethod
    def compute_similarity(query: str, chunk_text: str) -> float:
        query_words = set(re.findall(r'\w+', query.lower()))
        chunk_words = set(re.findall(r'\w+', chunk_text.lower()))
        if not query_words or not chunk_words:
            return 0.0
        intersection = query_words.intersection(chunk_words)
        return len(intersection) / math.sqrt(len(query_words) * len(chunk_words))

    @classmethod
    def search_top_k(cls, query: str, chunks: List[Dict[str, Any]], k: int = 3) -> List[Dict[str, Any]]:
        scored = []
        for c in chunks:
            score = cls.compute_similarity(query, c["chunk_text"])
            scored.append((score, c))
        scored.sort(key=lambda x: x[0], reverse=True)
        return [c for score, c in scored[:k] if score > 0.05]
