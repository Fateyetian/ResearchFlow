from abc import ABC, abstractmethod
from typing import List, Dict, Any, Optional
from app.core.config import app_config


class BaseLLM(ABC):
    """Base class for LLM providers"""

    def __init__(self, config: Dict[str, Any]):
        self.config = config
        self.model = config.get("model")
        self.temperature = config.get("temperature", 0.7)
        self.max_tokens = config.get("max_tokens", 2000)

    @abstractmethod
    async def generate(self, prompt: str, **kwargs) -> str:
        """Generate text from prompt"""
        pass

    @abstractmethod
    async def generate_embedding(self, text: str) -> List[float]:
        """Generate embedding vector from text"""
        pass


class GroqLLM(BaseLLM):
    """Groq LLM implementation"""

    def __init__(self, config: Dict[str, Any]):
        super().__init__(config)
        from groq import Groq
        self.client = Groq(api_key=config.get("api_key"))

    async def generate(self, prompt: str, **kwargs) -> str:
        """Generate text using Groq"""
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=kwargs.get("temperature", self.temperature),
                max_tokens=kwargs.get("max_tokens", self.max_tokens),
            )
            return response.choices[0].message.content
        except Exception as e:
            raise Exception(f"Groq generation failed: {str(e)}")

    async def generate_embedding(self, text: str) -> List[float]:
        """Generate embedding (placeholder - Groq doesn't provide embeddings)"""
        # TODO: Use OpenAI or other embedding service
        return []


class OllamaLLM(BaseLLM):
    """Ollama LLM implementation"""

    def __init__(self, config: Dict[str, Any]):
        super().__init__(config)
        self.base_url = config.get("base_url", "http://localhost:11434")

    async def generate(self, prompt: str, **kwargs) -> str:
        """Generate text using Ollama"""
        import aiohttp

        try:
            async with aiohttp.ClientSession() as session:
                async with session.post(
                    f"{self.base_url}/api/generate",
                    json={
                        "model": self.model,
                        "prompt": prompt,
                        "stream": False,
                        "options": {
                            "temperature": kwargs.get("temperature", self.temperature),
                            "num_predict": kwargs.get("max_tokens", self.max_tokens),
                        },
                    },
                ) as response:
                    result = await response.json()
                    return result.get("response", "")
        except Exception as e:
            raise Exception(f"Ollama generation failed: {str(e)}")

    async def generate_embedding(self, text: str) -> List[float]:
        """Generate embedding using Ollama"""
        import aiohttp

        try:
            async with aiohttp.ClientSession() as session:
                async with session.post(
                    f"{self.base_url}/api/embeddings",
                    json={"model": self.model, "prompt": text},
                ) as response:
                    result = await response.json()
                    return result.get("embedding", [])
        except Exception as e:
            raise Exception(f"Ollama embedding failed: {str(e)}")


class LLMFactory:
    """Factory for creating LLM instances"""

    @staticmethod
    def create_llm(provider: str = "primary") -> BaseLLM:
        """Create LLM instance based on config"""
        llm_config = app_config["llm"].get(provider, app_config["llm"]["primary"])
        provider_name = llm_config.get("provider")

        if provider_name == "groq":
            return GroqLLM(llm_config)
        elif provider_name == "ollama":
            return OllamaLLM(llm_config)
        else:
            raise ValueError(f"Unknown LLM provider: {provider_name}")

    @staticmethod
    async def generate_with_fallback(prompt: str, **kwargs) -> str:
        """Generate text with automatic fallback"""
        try:
            primary_llm = LLMFactory.create_llm("primary")
            return await primary_llm.generate(prompt, **kwargs)
        except Exception as e:
            print(f"Primary LLM failed: {e}, falling back to secondary")
            try:
                fallback_llm = LLMFactory.create_llm("fallback")
                return await fallback_llm.generate(prompt, **kwargs)
            except Exception as e2:
                raise Exception(f"All LLM providers failed: {str(e2)}")
