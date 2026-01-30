import requests
from bs4 import BeautifulSoup
import json
import time
import random
import os

class HotelCrawler:
    """
    A simple hotel data crawler simulation.
    In a real-world scenario, you would need to handle anti-bot measures,
    dynamic content (Selenium/Playwright), and specific site APIs.
    """
    
    def __init__(self):
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }

    def fetch_hotel_data(self, hotel_name):
        """
        Simulates fetching hotel information and prices from multiple sources.
        """
        print(f"[*] Searching for: {hotel_name}...")
        
        # Mocking the data collection process
        # In reality, you'd use requests.get(url) here
        
        providers = ["Agoda", "Booking.com", "Hotels.com", "Expedia"]
        prices = []
        
        base_price = random.randint(100000, 500000)
        
        for provider in providers:
            variance = random.randint(-50000, 50000)
            price = base_price + variance
            
            prices.append({
                "provider": provider,
                "price": price,
                "currency": "KRW",
                "url": f"https://www.{provider.lower().replace(' ', '')}.com/search?q={hotel_name.replace(' ', '+')}"
            })
            
        prices.sort(key=lambda x: x['price'])
        prices[0]['is_best_price'] = True
        
        return {
            "name": hotel_name,
            "prices": prices,
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
        }

    def run_comparison(self, hotel_list):
        results = []
        for hotel in hotel_list:
            data = self.fetch_hotel_data(hotel)
            results.append(data)
            time.sleep(random.uniform(0.1, 0.3)) # Optimized for speed in this demo
        
        return results

if __name__ == "__main__":
    crawler = HotelCrawler()
    
    hotels_to_search = [
        "Signiel Seoul",
        "The Shilla Seoul",
        "Grand Hyatt Seoul",
        "Four Seasons Hotel Seoul"
    ]
    
    print("=== Hotel Price Comparison Tool ===")
    comparison_results = crawler.run_comparison(hotels_to_search)
    
    with open('hotel_data.json', 'w', encoding='utf-8') as f:
        json.dump(comparison_results, f, ensure_ascii=False, indent=4)
        
    print(f"\n[+] Results saved to hotel_data.json")
