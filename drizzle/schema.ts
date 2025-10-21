import { sqliteTable, text, integer, real, index } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { createId } from "@paralleldrive/cuid2";

// Users table
export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    email: text("email").notNull().unique(),
    name: text("name"),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    emailIdx: index("users_email_idx").on(table.email),
  })
);

// Trading Methods table
export const tradingMethods = sqliteTable(
  "trading_methods",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    name: text("name").notNull(), // Wyckoff, Dow, Gann, Elliott, Merrill
    description: text("description"),
    founder: text("founder"),
    yearFounded: integer("year_founded"),
    complexity: text("complexity"), // Low, Medium, High
    focus: text("focus"),
    strengths: text("strengths"), // JSON array
    weaknesses: text("weaknesses"), // JSON array
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  }
);

// HITS Calculator History
export const hitsHistory = sqliteTable(
  "hits_history",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    userId: text("user_id"),
    wyckoffSignal: integer("wyckoff_signal"), // 0-2
    dowSignal: integer("dow_signal"), // 0-2
    gannSignal: integer("gann_signal"), // 0-2
    elliottSignal: integer("elliott_signal"), // 0-2
    merrillSignal: integer("merrill_signal"), // 0-2
    signalScore: real("signal_score"),
    signalLevel: text("signal_level"), // Level 1, 2, 3
    market: text("market"), // Crypto, Forex, Stocks, Commodities
    symbol: text("symbol"), // BTC, EUR/USD, SPY, etc
    entryPrice: real("entry_price"),
    stopLoss: real("stop_loss"),
    takeProfit1: real("take_profit_1"),
    takeProfit2: real("take_profit_2"),
    takeProfit3: real("take_profit_3"),
    positionSize: real("position_size"),
    riskRewardRatio: real("risk_reward_ratio"),
    notes: text("notes"),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    userIdIdx: index("hits_history_user_id_idx").on(table.userId),
    createdAtIdx: index("hits_history_created_at_idx").on(table.createdAt),
  })
);

// System Requirements Checklist
export const systemRequirements = sqliteTable(
  "system_requirements",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    category: text("category").notNull(), // Knowledge, Tools, Data, Process, Management
    item: text("item").notNull(),
    description: text("description"),
    status: text("status").default("pending"), // pending, in-progress, completed
    priority: text("priority"), // low, medium, high
    estimatedHours: integer("estimated_hours"),
    completedAt: integer("completed_at", { mode: "timestamp" }),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    categoryIdx: index("system_requirements_category_idx").on(table.category),
    statusIdx: index("system_requirements_status_idx").on(table.status),
  })
);

// Market Analysis Data
export const marketAnalysis = sqliteTable(
  "market_analysis",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    market: text("market").notNull(), // Crypto, Forex, Stocks, Commodities
    symbol: text("symbol").notNull(),
    volatility: text("volatility"), // Low, Medium, High
    liquidity: text("liquidity"), // Low, Medium, High
    trending: text("trending"), // Weak, Strong, Very Strong
    recommendedTimeframe: text("recommended_timeframe"), // 4H, 1D, 1W
    suitabilityScore: real("suitability_score"), // 0-10
    strengths: text("strengths"), // JSON array
    weaknesses: text("weaknesses"), // JSON array
    notes: text("notes"),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    marketIdx: index("market_analysis_market_idx").on(table.market),
    symbolIdx: index("market_analysis_symbol_idx").on(table.symbol),
  })
);

// Backtesting Results
export const backtestingResults = sqliteTable(
  "backtesting_results",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    market: text("market").notNull(),
    symbol: text("symbol").notNull(),
    startDate: integer("start_date", { mode: "timestamp" }),
    endDate: integer("end_date", { mode: "timestamp" }),
    totalTrades: integer("total_trades"),
    winningTrades: integer("winning_trades"),
    losingTrades: integer("losing_trades"),
    winRate: real("win_rate"),
    totalReturn: real("total_return"),
    profitFactor: real("profit_factor"),
    maxDrawdown: real("max_drawdown"),
    sharpeRatio: real("sharpe_ratio"),
    averageWin: real("average_win"),
    averageLoss: real("average_loss"),
    riskRewardRatio: real("risk_reward_ratio"),
    notes: text("notes"),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    marketIdx: index("backtesting_results_market_idx").on(table.market),
    symbolIdx: index("backtesting_results_symbol_idx").on(table.symbol),
  })
);

// Content Management
export const contentPages = sqliteTable(
  "content_pages",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    description: text("description"),
    content: text("content"), // Markdown content
    category: text("category"), // Phase1, Phase2, Phase3, Phase4, HITS, Tools
    order: integer("order"),
    published: integer("published", { mode: "boolean" }).default(false),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (table) => ({
    slugIdx: index("content_pages_slug_idx").on(table.slug),
    categoryIdx: index("content_pages_category_idx").on(table.category),
  })
);

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  hitsHistory: many(hitsHistory),
}));

export const hitsHistoryRelations = relations(hitsHistory, ({ one }) => ({
  user: one(users, {
    fields: [hitsHistory.userId],
    references: [users.id],
  }),
}));

