"""
股票数据 API 服务
使用 yfinance 获取真实股票数据
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import yfinance as yf
from datetime import datetime, timedelta
import threading
import time

app = Flask(__name__)
CORS(app)  # 允许跨域请求

# 缓存数据（减少API调用）
cache = {
    'stocks': None,
    'timestamp': None,
    'kline': {}
}
CACHE_DURATION = 300  # 缓存5分钟

def get_cache_age():
    """获取缓存时间（秒）"""
    if cache['timestamp'] is None:
        return float('inf')
    return (datetime.now() - cache['timestamp']).total_seconds()

def is_cache_valid():
    """检查缓存是否有效"""
    return get_cache_age() < CACHE_DURATION

def update_stocks_cache():
    """更新股票缓存（后台线程）"""
    try:
        print("Fetching stock data...")
        symbols = [
            'AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA',
            'AMZN', 'META', 'NFLX', 'JPM', 'V'
        ]

        data = []
        for symbol in symbols:
            try:
                ticker = yf.Ticker(symbol)
                info = ticker.info

                # 计算涨跌
                current_price = info.get('currentPrice') or info.get('regularMarketPrice')
                previous_close = info.get('previousClose')
                change = 0
                change_percent = 0

                if current_price and previous_close:
                    change = current_price - previous_close
                    change_percent = (change / previous_close) * 100

                stock_data = {
                    'symbol': symbol,
                    'c': current_price or 0,
                    'd': change,
                    'dp': change_percent,
                    'h': info.get('dayHigh', 0),
                    'l': info.get('dayLow', 0),
                    'o': info.get('open', 0),
                    'pc': previous_close or 0,
                    't': int(datetime.now().timestamp())
                }
                data.append(stock_data)
                print(f"  {symbol}: {current_price}")

                # 避免请求过快
                time.sleep(0.5)
            except Exception as e:
                print(f"  Error fetching {symbol}: {e}")
                continue

        cache['stocks'] = data
        cache['timestamp'] = datetime.now()
        print(f"Cache updated: {len(data)} stocks")

    except Exception as e:
        print(f"Error updating cache: {e}")

@app.route('/api/stocks/popular', methods=['GET'])
def get_popular_stocks():
    """获取热门股票列表"""
    try:
        # 检查缓存
        if is_cache_valid() and cache['stocks']:
            print("Using cached stock data")
            return jsonify(cache['stocks'])

        # 更新缓存（不阻塞）
        if not is_cache_valid():
            thread = threading.Thread(target=update_stocks_cache)
            thread.start()
            thread.join(timeout=30)  # 最多等30秒

        # 返回缓存数据（即使还没完全更新）
        if cache['stocks']:
            return jsonify(cache['stocks'])
        else:
            return jsonify({'error': 'Stock data not available'}), 503

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/stock/quote', methods=['GET'])
def get_stock_quote():
    """获取单个股票报价"""
    try:
        symbol = request.args.get('symbol')
        if not symbol:
            return jsonify({'error': 'Symbol parameter required'}), 400

        ticker = yf.Ticker(symbol)
        info = ticker.info

        current_price = info.get('currentPrice') or info.get('regularMarketPrice')
        previous_close = info.get('previousClose')
        change = 0
        change_percent = 0

        if current_price and previous_close:
            change = current_price - previous_close
            change_percent = (change / previous_close) * 100

        data = {
            'symbol': symbol,
            'c': current_price or 0,
            'd': change,
            'dp': change_percent,
            'h': info.get('dayHigh', 0),
            'l': info.get('dayLow', 0),
            'o': info.get('open', 0),
            'pc': previous_close or 0,
            't': int(datetime.now().timestamp())
        }

        return jsonify(data)

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/stock/kline', methods=['GET'])
def get_stock_kline():
    """获取股票K线数据"""
    try:
        symbol = request.args.get('symbol')
        days = int(request.args.get('days', 30))

        if not symbol:
            return jsonify({'error': 'Symbol parameter required'}), 400

        # 检查缓存
        cache_key = f"{symbol}_{days}"
        if cache_key in cache['kline']:
            cached_data, cached_time = cache['kline'][cache_key]
            age = (datetime.now() - cached_time).total_seconds()
            if age < CACHE_DURATION:
                print(f"Using cached kline data for {symbol}")
                return jsonify(cached_data)

        # 获取K线数据
        ticker = yf.Ticker(symbol)
        period = "1mo" if days <= 30 else "3mo" if days <= 90 else "1y"

        hist = ticker.history(period=period, interval="1d")

        # 转换数据格式
        data = []
        for date, row in hist.iterrows():
            data.append({
                'date': date.strftime('%Y-%m-%d'),
                'open': float(row['Open']),
                'high': float(row['High']),
                'low': float(row['Low']),
                'close': float(row['Close']),
                'volume': int(row['Volume'])
            })

        # 只保留最近N天
        data = data[-days:]

        # 缓存数据
        cache['kline'][cache_key] = (data, datetime.now())

        print(f"Fetched kline data for {symbol}: {len(data)} days")
        return jsonify(data)

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    """健康检查"""
    return jsonify({
        'status': 'ok',
        'timestamp': datetime.now().isoformat(),
        'cache_age': get_cache_age(),
        'stocks_cached': len(cache['stocks']) if cache['stocks'] else 0
    })

if __name__ == '__main__':
    print("=" * 50)
    print("股票数据 API 服务")
    print("=" * 50)
    print(f"启动时间: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("访问地址: http://localhost:5001")
    print("=" * 50)

    # 预热缓存
    print("预热缓存中...")
    update_stocks_cache()

    # 启动服务（使用端口 5001）
    app.run(host='0.0.0.0', port=5001, debug=True)
