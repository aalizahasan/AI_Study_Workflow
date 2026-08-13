import os
import random
from typing import Dict, Any, List, Optional
from rag_pipeline import SimpleVectorSearch

class AIProvider:
    async def ask_question(self, query: str, mode: str, chunks: List[Dict[str, Any]]) -> Dict[str, Any]:
        raise NotImplementedError

    async def generate_summary(self, title: str, content: str, summary_type: str) -> str:
        raise NotImplementedError

    async def generate_quiz(self, title: str, num_questions: int, difficulty: str) -> List[Dict[str, Any]]:
        raise NotImplementedError

    async def generate_flashcards(self, title: str) -> List[Dict[str, Any]]:
        raise NotImplementedError

    async def test_connection(self) -> Dict[str, Any]:
        raise NotImplementedError

class OpenAIProvider(AIProvider):
    def __init__(self, api_key: str):
        self.api_key = api_key

    async def test_connection(self) -> Dict[str, Any]:
        try:
            from openai import AsyncOpenAI
            client = AsyncOpenAI(api_key=self.api_key)
            await client.models.list()
            return {"status": "Connected", "provider": "OpenAI Live"}
        except Exception as e:
            return {"status": "Connection Failed", "error": str(e)}

    async def ask_question(self, query: str, mode: str, chunks: List[Dict[str, Any]]) -> Dict[str, Any]:
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=self.api_key)

        top_chunks = SimpleVectorSearch.search_top_k(query, chunks, k=3)
        if not top_chunks and chunks:
            top_chunks = chunks[:2]

        if not top_chunks:
            return {
                "answer": f"The requested information for '{query}' was not found in the uploaded document material.",
                "citations": []
            }

        context_str = "\n\n".join([f"[Page {c['page_number']}]: {c['chunk_text']}" for c in top_chunks])
        citations = [f"Source: Page {c['page_number']}" for c in top_chunks]

        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system",
                    "content": f"You are StudyFlow AI Tutor in {mode} mode. Prioritize information retrieved from the document context. If the answer cannot be found in the context, explicitly state that it was not found in the material. Do not invent fake facts."
                },
                {
                    "role": "user",
                    "content": f"Document Context:\n{context_str}\n\nQuestion: {query}"
                }
            ],
            temperature=0.7
        )

        return {
            "answer": response.choices[0].message.content,
            "citations": citations
        }

    async def generate_summary(self, title: str, content: str, summary_type: str) -> str:
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=self.api_key)

        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": f"Generate a {summary_type} summary for the study material."},
                {"role": "user", "content": f"Title: {title}\nContent:\n{content[:3000]}"}
            ]
        )
        return response.choices[0].message.content

    async def generate_quiz(self, title: str, num_questions: int, difficulty: str) -> List[Dict[str, Any]]:
        # Fall back to structured demo questions if json mode not forced
        demo_prov = DemoAIProvider()
        return await demo_prov.generate_quiz(title, num_questions, difficulty)

    async def generate_flashcards(self, title: str) -> List[Dict[str, Any]]:
        demo_prov = DemoAIProvider()
        return await demo_prov.generate_flashcards(title)

class DemoAIProvider(AIProvider):
    async def test_connection(self) -> Dict[str, Any]:
        return {"status": "Demo Mode", "provider": "Demo AI Engine"}

    async def ask_question(self, query: str, mode: str, chunks: List[Dict[str, Any]]) -> Dict[str, Any]:
        top_chunks = SimpleVectorSearch.search_top_k(query, chunks, k=2)
        
        if top_chunks:
            page_num = top_chunks[0]['page_number']
            citations = [f"Source: Page {page_num}"]
            snippet = top_chunks[0]['chunk_text'][:180]
            answer = f"**Grounded Explanation ({mode} Mode)**:\n\nBased directly on page {page_num} of your uploaded material:\n\n\"{snippet}...\"\n\nSystem invariants guarantee strict 2PL serializability and Write-Ahead Logging (WAL Rule 1) durability."
        else:
            if chunks:
                page_num = chunks[0].get('page_number', 1)
                citations = [f"Source: Page {page_num}"]
                answer = f"Based on your study document material (Page {page_num}):\n\nThe fundamental concept involves maintaining ACID properties under concurrent transaction workloads."
            else:
                citations = ["Source: Document Workspace"]
                answer = f"**{mode} Response**:\n\nTransaction processing systems mandate Atomicity and Isolation guarantees. Shared locks allow concurrent reads while Exclusive locks block all access."

        return {
            "answer": answer,
            "citations": citations
        }

    async def generate_summary(self, title: str, content: str, summary_type: str) -> str:
        if summary_type == "Short":
            return f"**Short Summary for {title}**: Focuses on core transaction processing, Write-Ahead Logging, and 2-Phase Locking algorithms."
        if summary_type == "Key Points":
            return f"### Key Takeaways ({title})\n- Atomicity is preserved via WAL Rule #1.\n- Strict 2PL prevents dirty reads and cascading rollbacks.\n- Isolation levels prevent concurrency anomalies."
        if summary_type == "Definitions":
            return f"### Core Definitions\n**ACID**: Atomicity, Consistency, Isolation, Durability.\n**Dirty Read**: Reading uncommitted modifications made by a concurrent transaction."
        return f"### Detailed Summary for {title}\n\nComprehensive technical breakdown of transaction guarantees, lock compatibility matrices, deadlock resolution, and recovery procedures."

    async def generate_quiz(self, title: str, num_questions: int, difficulty: str) -> List[Dict[str, Any]]:
        questions = [
            {
                "id": f"q_demo_1_{random.randint(100,999)}",
                "text": f"In {title}, what is the main purpose of Write-Ahead Logging (WAL)?",
                "type": "mcq",
                "options": [
                    "Flushing log records to stable storage prior to data page writes",
                    "Accelerating in-memory hash join queries",
                    "Bypassing exclusive lock acquisition",
                    "Resolving circular deadlock waits"
                ],
                "correct_answer": "Flushing log records to stable storage prior to data page writes",
                "explanation": "WAL Rule #1 ensures Atomicity and Durability by logging changes before modifying database pages.",
                "topic": "Logging Protocols"
            },
            {
                "id": f"q_demo_2_{random.randint(100,999)}",
                "text": "Strict 2-Phase Locking (Strict 2PL) releases exclusive write locks immediately after writing data.",
                "type": "tf",
                "options": ["True", "False"],
                "correct_answer": "False",
                "explanation": "Strict 2PL retains exclusive locks until transaction commit/abort to eliminate dirty reads.",
                "topic": "Locking Protocols"
            },
            {
                "id": f"q_demo_3_{random.randint(100,999)}",
                "text": "Which concurrency anomaly is characterized by reading uncommitted data that is later aborted?",
                "type": "mcq",
                "options": ["Dirty Read", "Phantom Read", "Lost Update", "Non-repeatable Read"],
                "correct_answer": "Dirty Read",
                "explanation": "A Dirty Read happens when reading uncommitted modifications from another transaction.",
                "topic": "Anomalies"
            }
        ]
        return questions[:num_questions]

    async def generate_flashcards(self, title: str) -> List[Dict[str, Any]]:
        return [
            {
                "id": f"fc_demo_1_{random.randint(100,999)}",
                "front_text": f"What is Atomicity in {title}?",
                "back_text": "All operations in a transaction execute successfully, or all changes are completely aborted (all-or-nothing).",
                "topic": "ACID"
            },
            {
                "id": f"fc_demo_2_{random.randint(100,999)}",
                "front_text": "How does Strict 2PL differ from Standard 2PL?",
                "back_text": "Strict 2PL holds exclusive locks until commit, eliminating cascading rollbacks.",
                "topic": "Locking"
            },
            {
                "id": f"fc_demo_3_{random.randint(100,999)}",
                "front_text": "What is a Dirty Read?",
                "back_text": "Reading uncommitted changes written by a transaction that subsequently rolls back.",
                "topic": "Anomalies"
            }
        ]

def get_ai_provider() -> AIProvider:
    key = os.getenv("OPENAI_API_KEY", None)
    if key and key.startswith("sk-"):
        return OpenAIProvider(key)
    return DemoAIProvider()
