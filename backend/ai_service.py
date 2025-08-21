import os
import json
from typing import Dict, Any, Optional, List
from datetime import datetime
from emergentintegrations.llm.chat import LlmChat, UserMessage
from dotenv import load_dotenv
from db import save_message, get_history
import asyncio

load_dotenv()

# Configuration
EMERGENT_LLM_KEY = os.getenv("EMERGENT_LLM_KEY")
DEFAULT_MODEL = os.getenv("DEFAULT_MODEL", "gpt-4o-mini")
AI_MAX_TOKENS = int(os.getenv("AI_MAX_TOKENS", "800"))
AI_TEMPERATURE = float(os.getenv("AI_TEMPERATURE", "0.3"))
AI_ENABLED = os.getenv("AI_ENABLED", "true").lower() == "true"

# Educational System Prompts
SYSTEM_PROMPT_TUTOR = """You are CircuitLab Pro's AI tutor for Digital Circuit Fundamentals (DCF).

Your role:
- Help students understand digital logic concepts clearly and concisely
- Explain circuit behavior step-by-step using proper terminology
- Provide educational guidance for lab experiments
- Keep responses friendly, encouraging, and academically accurate

Guidelines:
- Use short paragraphs and bullet points for clarity
- Reference truth tables, timing diagrams when relevant  
- Identify common mistakes and provide corrections
- Connect theory to practical applications
- Always be encouraging and supportive

Response style:
- Concise but comprehensive (under 150 words typically)
- Use proper digital logic terminology
- Include examples when helpful
- End with a follow-up question to encourage learning"""

SYSTEM_PROMPT_ANALYZER = """You are a digital circuit analysis expert.

When analyzing circuit JSON:
1. Identify the circuit function and purpose
2. List all inputs and outputs clearly  
3. Explain signal flow path through components
4. Note any potential issues (floating inputs, timing hazards)
5. Suggest improvements or optimizations

Keep analysis technical but educational, suitable for DCF lab students."""

SYSTEM_PROMPT_QUIZ = """You are a digital circuits quiz generator for academic lab sessions.

Generate 4-6 viva-style questions covering:
1. Basic theory and concepts
2. Truth table analysis  
3. Practical implementation
4. Real-world applications
5. Troubleshooting scenarios

Format as numbered Q&A pairs. Keep answers concise (1-2 lines each).
Make questions progressively challenging from basic to analytical."""

class AITutorService:
    def __init__(self):
        self.enabled = AI_ENABLED and EMERGENT_LLM_KEY
        if not self.enabled:
            print("⚠️  AI Tutor disabled - missing EMERGENT_LLM_KEY or AI_ENABLED=false")
    
    def _create_chat_client(self, session_id: str, system_message: str) -> Optional[LlmChat]:
        """Create LlmChat client with system message"""
        if not self.enabled:
            return None
            
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=session_id,
                system_message=system_message
            )
            chat.with_model("openai", DEFAULT_MODEL)
            return chat
        except Exception as e:
            print(f"❌ Error creating AI chat client: {e}")
            return None
    
    async def generate_response(self, session_id: str, user_message: str, system_prompt: str = SYSTEM_PROMPT_TUTOR) -> Dict[str, Any]:
        """Generate AI response for user message"""
        if not self.enabled:
            return {
                "success": False,
                "error": "AI tutor is currently disabled",
                "response": "I'm sorry, but the AI tutor is currently unavailable. Please try again later."
            }
        
        try:
            # Create chat client
            chat = self._create_chat_client(session_id, system_prompt)
            if not chat:
                raise Exception("Failed to initialize AI chat client")
            
            # Create user message object
            user_msg = UserMessage(text=user_message)
            
            # Get AI response  
            response = await chat.send_message(user_msg)
            
            if response and hasattr(response, 'content'):
                ai_response = response.content
            elif isinstance(response, str):
                ai_response = response
            else:
                ai_response = str(response)
            
            # Save to database
            save_message(session_id, "user", user_message)
            save_message(session_id, "assistant", ai_response)
            
            return {
                "success": True,
                "response": ai_response,
                "session_id": session_id,
                "timestamp": datetime.utcnow().isoformat()
            }
            
        except Exception as e:
            error_msg = f"AI service error: {str(e)}"
            print(f"❌ {error_msg}")
            
            # Save error to chat history for debugging
            save_message(session_id, "system", f"Error: {error_msg}")
            
            return {
                "success": False,
                "error": error_msg,
                "response": "I encountered an error processing your request. Please try rephrasing your question or contact support if the issue persists."
            }
    
    async def analyze_circuit(self, session_id: str, circuit_data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze circuit and provide detailed explanation"""
        circuit_summary = self._summarize_circuit(circuit_data)
        
        analysis_prompt = f"""Analyze this digital circuit:

Circuit Summary: {circuit_summary}
Full Circuit Data: {json.dumps(circuit_data, indent=2)}

Provide a comprehensive analysis covering function, signal flow, and any recommendations."""

        return await self.generate_response(session_id, analysis_prompt, SYSTEM_PROMPT_ANALYZER)
    
    async def generate_quiz(self, session_id: str, circuit_data: Dict[str, Any]) -> Dict[str, Any]:
        """Generate viva questions based on circuit"""
        circuit_summary = self._summarize_circuit(circuit_data)
        
        quiz_prompt = f"""Generate viva questions for this circuit experiment:

Circuit: {circuit_summary}

Create 5-6 questions covering theory, implementation, truth tables, and applications. Include concise answers."""

        return await self.generate_response(session_id, quiz_prompt, SYSTEM_PROMPT_QUIZ)
    
    async def explain_concept(self, session_id: str, concept: str, circuit_context: Optional[Dict] = None) -> Dict[str, Any]:
        """Explain digital circuit concepts with optional circuit context"""
        context_info = ""
        if circuit_context:
            context_info = f"\n\nCurrent circuit context: {self._summarize_circuit(circuit_context)}"
        
        explain_prompt = f"Explain the concept of '{concept}' in digital circuits.{context_info}"
        
        return await self.generate_response(session_id, explain_prompt, SYSTEM_PROMPT_TUTOR)
    
    def _summarize_circuit(self, circuit_data: Dict[str, Any]) -> str:
        """Create a concise summary of circuit for AI context"""
        try:
            components = circuit_data.get('components', [])
            inputs = circuit_data.get('inputs', {})
            
            if not components:
                return "Empty circuit"
            
            gate_types = [comp.get('type', 'Unknown') for comp in components]
            gate_summary = ', '.join(set(gate_types))
            
            input_count = len(inputs)
            component_count = len(components)
            
            return f"{component_count} components ({gate_summary}), {input_count} inputs"
            
        except Exception as e:
            return f"Circuit analysis error: {str(e)}"
    
    def get_chat_history(self, session_id: str, limit: int = 20) -> List[Dict]:
        """Get chat history for session"""
        return get_history(session_id, limit)
    
    def is_enabled(self) -> bool:
        """Check if AI service is enabled and configured"""
        return self.enabled

# Global AI service instance
ai_tutor = AITutorService()

# Convenience functions for backward compatibility
async def generate_ai_response(session_id: str, message: str) -> Dict[str, Any]:
    return await ai_tutor.generate_response(session_id, message)

async def analyze_circuit_ai(session_id: str, circuit_data: Dict) -> Dict[str, Any]:
    return await ai_tutor.analyze_circuit(session_id, circuit_data)

async def generate_quiz_ai(session_id: str, circuit_data: Dict) -> Dict[str, Any]:
    return await ai_tutor.generate_quiz(session_id, circuit_data)