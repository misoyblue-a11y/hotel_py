import json
import os
import time

def optimize_hotel_data(input_file='hotel_data.json', output_file='optimized_hotels.txt'):
    """
    Optimizes and processes the crawled hotel data using standard library for zero-dependency.
    """
    if not os.path.exists(input_file):
        print(f"Error: {input_file} not found. Please run crawler.py first.")
        return

    with open(input_file, 'r', encoding='utf-8') as f:
        data = json.load(f)

    report = []
    report.append("=== HOTEL PRICE OPTIMIZATION REPORT ===")
    report.append(f"Generated at: {time.strftime('%Y-%m-%d %H:%M:%S')}\n")

    for hotel in data:
        hotel_name = hotel['name']
        prices = [p['price'] for p in hotel['prices']]
        avg_price = sum(prices) / len(prices)
        best_deal = min(hotel['prices'], key=lambda x: x['price'])
        
        savings = avg_price - best_deal['price']
        
        report.append(f"Hotel: {hotel_name}")
        report.append(f" - Best Price: {best_deal['price']:,} KRW ({best_deal['provider']})")
        report.append(f" - Average Price: {avg_price:,.0f} KRW")
        report.append(f" - Potential Savings: {savings:,.0f} KRW")
        report.append("-" * 30)

    report_text = "\n".join(report)
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(report_text)
    
    print(f"[+] Optimized report saved to {output_file}")
    print("\n" + report_text)

if __name__ == "__main__":
    optimize_hotel_data()
