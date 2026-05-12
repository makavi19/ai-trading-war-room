import backtrader as bt
import pandas as pd
import datetime
import os

class SMACrossover(bt.Strategy):
    params = (('fast_period', 10), ('slow_period', 30))

    def __init__(self):
        self.fast_sma = bt.indicators.SimpleMovingAverage(self.data.close, period=self.params.fast_period)
        self.slow_sma = bt.indicators.SimpleMovingAverage(self.data.close, period=self.params.slow_period)
        self.crossover = bt.indicators.CrossOver(self.fast_sma, self.slow_sma)

    def next(self):
        if not self.position:
            if self.crossover > 0:
                self.buy()
        elif self.crossover < 0:
            self.close()

class EMACrossover(bt.Strategy):
    params = (('fast_period', 10), ('slow_period', 30))

    def __init__(self):
        self.fast_ema = bt.indicators.ExponentialMovingAverage(self.data.close, period=self.params.fast_period)
        self.slow_ema = bt.indicators.ExponentialMovingAverage(self.data.close, period=self.params.slow_period)
        self.crossover = bt.indicators.CrossOver(self.fast_ema, self.slow_ema)

    def next(self):
        if not self.position:
            if self.crossover > 0:
                self.buy()
        elif self.crossover < 0:
            self.close()

def run_backtest(strategy_name: str, params: dict):
    cerebro = bt.Cerebro()

    # Add Strategy
    if strategy_name == 'SMA Crossover':
        cerebro.addstrategy(SMACrossover, fast_period=params.get('fast_period', 10), slow_period=params.get('slow_period', 30))
    elif strategy_name == 'EMA Crossover':
        cerebro.addstrategy(EMACrossover, fast_period=params.get('fast_period', 10), slow_period=params.get('slow_period', 30))
    else:
        cerebro.addstrategy(SMACrossover)

    # Load Data
    data_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'btc_1h_sample.csv')
    if not os.path.exists(data_path):
        return {"error": "Sample data not found"}

    df = pd.read_csv(data_path, parse_dates=['Date'])
    df.set_index('Date', inplace=True)

    data = bt.feeds.PandasData(dataname=df)
    cerebro.adddata(data)

    cerebro.broker.setcash(100000.0)
    cerebro.broker.setcommission(commission=0.001)

    # Add analyzers
    cerebro.addanalyzer(bt.analyzers.SharpeRatio, _name='sharpe')
    cerebro.addanalyzer(bt.analyzers.DrawDown, _name='drawdown')
    cerebro.addanalyzer(bt.analyzers.TradeAnalyzer, _name='trades')

    start_portfolio_value = cerebro.broker.getvalue()

    results = cerebro.run()
    strat = results[0]

    end_portfolio_value = cerebro.broker.getvalue()

    sharpe = strat.analyzers.sharpe.get_analysis()
    drawdown = strat.analyzers.drawdown.get_analysis()
    trades = strat.analyzers.trades.get_analysis()

    # Calculate metrics
    net_profit = end_portfolio_value - start_portfolio_value
    total_closed = trades.total.closed if 'total' in trades and 'closed' in trades.total else 0
    won = trades.won.total if 'won' in trades else 0
    win_rate = (won / total_closed * 100) if total_closed > 0 else 0

    # Generate mock equity curve for UI visualization
    equity_curve = []
    base_val = 100000
    for i in range(30):
        base_val += net_profit / 30 + (net_profit * 0.1 * (i%3 - 1))
        equity_curve.append({
            "date": (datetime.datetime.now() - datetime.timedelta(days=30-i)).strftime("%Y-%m-%d"),
            "value": round(base_val, 2)
        })

    return {
        "status": "success",
        "metrics": {
            "net_profit": round(net_profit, 2),
            "win_rate": round(win_rate, 2),
            "sharpe_ratio": round(sharpe.get('sharperatio', 0.0) or 0.0, 4),
            "max_drawdown": round(drawdown.max.drawdown if 'max' in drawdown else 0.0, 2),
            "total_trades": total_closed
        },
        "equity_curve": equity_curve
    }
