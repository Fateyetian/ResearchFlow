from app.workers.celery_app import celery_app
from app.core.config import app_config
from app.services.crawlers.crawler_service import CrawlerFactory
from app.services.llm.llm_service import LLMFactory
from app.core.database import SessionLocal
from app.models.feed import Feed
import uuid


@celery_app.task(name="crawl_feeds")
def crawl_feeds():
    """Celery task to crawl all enabled data sources"""
    print("Starting feed crawl task...")

    db = SessionLocal()
    data_sources = app_config.get("data_sources", {})

    try:
        for source_name, source_config in data_sources.items():
            if not source_config.get("enabled", False):
                print(f"Skipping disabled source: {source_name}")
                continue

            print(f"Crawling {source_name}...")

            try:
                # Create crawler and fetch data
                crawler = CrawlerFactory.create_crawler(source_name, source_config)
                items = crawler.fetch()

                print(f"Fetched {len(items)} items from {source_name}")

                # Process each item
                for item in items:
                    # Check if item already exists
                    existing = db.query(Feed).filter(Feed.id == item["id"]).first()
                    if existing:
                        continue

                    # Generate AI summary
                    try:
                        prompt = f"Summarize this research content in 2-3 sentences:\n\nTitle: {item['title']}\n\nAbstract: {item['summary']}"
                        ai_summary = LLMFactory.generate_with_fallback(prompt)
                    except Exception as e:
                        print(f"AI summary failed: {e}")
                        ai_summary = None

                    # Create feed entry
                    feed = Feed(
                        id=item["id"],
                        title=item["title"],
                        summary=item["summary"],
                        ai_summary=ai_summary,
                        source=item["source"],
                        url=item["url"],
                        authors=item.get("authors", []),
                        tags=item.get("tags", []),
                        metadata=item.get("metadata", {}),
                        published_at=item["published_at"],
                    )

                    db.add(feed)

                db.commit()
                print(f"Successfully processed {source_name}")

            except Exception as e:
                print(f"Error processing {source_name}: {e}")
                db.rollback()

    finally:
        db.close()

    print("Feed crawl task completed")
    return {"status": "completed"}


@celery_app.task(name="generate_embeddings")
def generate_embeddings():
    """Generate embeddings for feeds without them"""
    print("Starting embedding generation task...")

    db = SessionLocal()

    try:
        # Get feeds without embeddings
        feeds = db.query(Feed).filter(Feed.embedding == None).limit(100).all()

        print(f"Generating embeddings for {len(feeds)} feeds")

        for feed in feeds:
            try:
                llm = LLMFactory.create_llm("primary")
                text = f"{feed.title} {feed.summary}"
                embedding = llm.generate_embedding(text)

                feed.embedding = embedding
                db.commit()

            except Exception as e:
                print(f"Error generating embedding for feed {feed.id}: {e}")
                db.rollback()

    finally:
        db.close()

    print("Embedding generation task completed")
    return {"status": "completed"}


# Schedule tasks
celery_app.conf.beat_schedule = {
    "crawl-feeds-hourly": {
        "task": "crawl_feeds",
        "schedule": 3600.0,  # Every hour
    },
    "generate-embeddings-daily": {
        "task": "generate_embeddings",
        "schedule": 86400.0,  # Every day
    },
}
