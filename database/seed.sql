-- Sample Data for AI Trading War Room

-- Insert a Strategy
INSERT INTO strategies (id, name, description, parameters) VALUES
('b19f187a-5b12-4f81-8b01-5226168e27f0', 'SMA Crossover', 'Simple Moving Average Crossover Strategy', '{"fast_period": 10, "slow_period": 50}');

-- Insert a Backtest
INSERT INTO backtests (id, strategy_id, symbol, timeframe, start_date, end_date, net_profit, win_rate, sharpe_ratio, max_drawdown, total_trades, status) VALUES
('a29f187a-5b12-4f81-8b01-5226168e27f1', 'b19f187a-5b12-4f81-8b01-5226168e27f0', 'BTC/USD', '1h', '2023-01-01', '2023-12-31', 12500.50, 65.5, 1.85, 12.4, 45, 'completed');

-- Insert Trades
INSERT INTO trades (backtest_id, symbol, type, entry_price, exit_price, quantity, pnl) VALUES
('a29f187a-5b12-4f81-8b01-5226168e27f1', 'BTC/USD', 'buy', 30000.00, 31500.00, 1.5, 2250.00),
('a29f187a-5b12-4f81-8b01-5226168e27f1', 'BTC/USD', 'sell', 31000.00, 29500.00, 1.5, 2250.00);

-- Insert Signals
INSERT INTO signals (symbol, timeframe, direction, confidence, entry_price, stop_loss, take_profit, reasoning) VALUES
('ETH/USD', '15m', 'bullish', 85.5, 1850.00, 1800.00, 1950.00, 'Strong momentum divergence detected on RSI along with MACD crossover.'),
('SOL/USD', '1h', 'bearish', 72.0, 110.00, 115.00, 95.00, 'Overbought conditions and negative news sentiment detected.');

-- Insert Agent Logs
INSERT INTO agent_logs (agent_name, task, status, memory_usage, token_usage, message) VALUES
('Research Agent', 'Analyze BTC trend', 'completed', '128MB', 1540, 'Identified bullish market structure on 4h timeframe.'),
('Risk Agent', 'Calculate position sizing', 'completed', '64MB', 320, 'Recommended 2% risk per trade for ETH long setup.');

-- Insert Portfolio
INSERT INTO portfolio (total_value, daily_pnl, total_pnl, win_rate) VALUES
(1000000.00, 4500.50, 125000.00, 62.5);

-- Insert News Sentiment
INSERT INTO news_sentiment (title, summary, sentiment, impact_score, source) VALUES
('Fed Announces Rate Pause', 'The Federal Reserve has decided to keep interest rates steady...', 'positive', 8.5, 'Bloomberg'),
('Regulatory Crackdown on Crypto', 'New regulations proposed for major exchanges...', 'negative', 7.2, 'CoinDesk');

-- Insert Activity Logs
INSERT INTO activity_logs (type, description, metadata) VALUES
('system', 'System initialized successfully', '{"version": "1.0.0"}'),
('trade', 'Executed buy order for BTC/USD', '{"price": 30500, "quantity": 1.0}');
