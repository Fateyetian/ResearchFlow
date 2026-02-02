from abc import ABC, abstractmethod
from typing import List, Dict, Any
from datetime import datetime


class BaseCrawler(ABC):
    """Base class for data source crawlers"""

    def __init__(self, config: Dict[str, Any]):
        self.config = config
        self.enabled = config.get("enabled", True)

    @abstractmethod
    async def fetch(self) -> List[Dict[str, Any]]:
        """Fetch data from source"""
        pass

    def is_enabled(self) -> bool:
        """Check if crawler is enabled"""
        return self.enabled


class ArxivCrawler(BaseCrawler):
    """Crawler for arXiv papers"""

    async def fetch(self) -> List[Dict[str, Any]]:
        """Fetch latest papers from arXiv"""
        import feedparser

        results = []
        categories = self.config.get("categories", ["cs.AI"])
        max_results = self.config.get("max_results", 50)

        for category in categories:
            url = f"http://export.arxiv.org/api/query?search_query=cat:{category}&sortBy=submittedDate&sortOrder=descending&max_results={max_results}"

            try:
                feed = feedparser.parse(url)

                for entry in feed.entries:
                    results.append({
                        "id": entry.id.split("/")[-1],
                        "title": entry.title,
                        "summary": entry.summary,
                        "authors": [author.name for author in entry.authors],
                        "url": entry.link,
                        "published_at": datetime.strptime(
                            entry.published, "%Y-%m-%dT%H:%M:%SZ"
                        ),
                        "source": "arxiv",
                        "tags": [category],
                    })
            except Exception as e:
                print(f"Error fetching arXiv category {category}: {e}")

        return results


class GithubCrawler(BaseCrawler):
    """Crawler for GitHub trending repositories"""

    async def fetch(self) -> List[Dict[str, Any]]:
        """Fetch trending repositories from GitHub"""
        import aiohttp

        results = []
        topics = self.config.get("topics", ["machine-learning"])
        min_stars = self.config.get("min_stars", 100)

        for topic in topics:
            url = f"https://api.github.com/search/repositories?q=topic:{topic}+stars:>{min_stars}&sort=stars&order=desc&per_page=50"

            try:
                async with aiohttp.ClientSession() as session:
                    async with session.get(url) as response:
                        data = await response.json()

                        for item in data.get("items", []):
                            results.append({
                                "id": str(item["id"]),
                                "title": item["full_name"],
                                "summary": item.get("description", ""),
                                "authors": [item["owner"]["login"]],
                                "url": item["html_url"],
                                "published_at": datetime.strptime(
                                    item["created_at"], "%Y-%m-%dT%H:%M:%SZ"
                                ),
                                "source": "github",
                                "tags": [topic],
                                "metadata": {
                                    "stars": item["stargazers_count"],
                                    "language": item.get("language"),
                                },
                            })
            except Exception as e:
                print(f"Error fetching GitHub topic {topic}: {e}")

        return results


class HuggingFaceCrawler(BaseCrawler):
    """Crawler for HuggingFace models and datasets"""

    async def fetch(self) -> List[Dict[str, Any]]:
        """Fetch trending models from HuggingFace"""
        import aiohttp

        results = []
        categories = self.config.get("categories", ["models"])

        for category in categories:
            url = f"https://huggingface.co/api/{category}?sort=trending&limit=50"

            try:
                async with aiohttp.ClientSession() as session:
                    async with session.get(url) as response:
                        data = await response.json()

                        for item in data:
                            results.append({
                                "id": item.get("id", item.get("_id")),
                                "title": item.get("id", item.get("_id")),
                                "summary": item.get("description", ""),
                                "authors": [item.get("author", "")],
                                "url": f"https://huggingface.co/{item.get('id', item.get('_id'))}",
                                "published_at": datetime.utcnow(),
                                "source": "huggingface",
                                "tags": [category],
                                "metadata": {
                                    "downloads": item.get("downloads", 0),
                                    "likes": item.get("likes", 0),
                                },
                            })
            except Exception as e:
                print(f"Error fetching HuggingFace {category}: {e}")

        return results


class CrawlerFactory:
    """Factory for creating crawler instances"""

    @staticmethod
    def create_crawler(source: str, config: Dict[str, Any]) -> BaseCrawler:
        """Create crawler instance based on source"""
        if source == "arxiv":
            return ArxivCrawler(config)
        elif source == "github":
            return GithubCrawler(config)
        elif source == "huggingface":
            return HuggingFaceCrawler(config)
        else:
            raise ValueError(f"Unknown crawler source: {source}")
