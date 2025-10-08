import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownLeft, RefreshCw, TrendingUp, Shield, Users, Clock } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const balance = "2.45831"
  const balanceUSD = "101,847.32"
  const change24h = "+3.2%"

  const recentTransactions = [
    {
      id: "1",
      type: "received",
      amount: "0.05",
      usd: "$2,074.50",
      from: "bc1q...xyz123",
      date: "2 hours ago",
      status: "confirmed",
    },
    {
      id: "2",
      type: "sent",
      amount: "0.12",
      usd: "$4,978.80",
      to: "bc1q...abc456",
      date: "1 day ago",
      status: "confirmed",
    },
    {
      id: "3",
      type: "received",
      amount: "0.08",
      usd: "$3,319.20",
      from: "bc1q...def789",
      date: "3 days ago",
      status: "confirmed",
    },
  ]

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">Dashboard</h1>
        <p className="text-muted-foreground">Manage your Bitcoin and guardians</p>
      </div>

      {/* Balance Card */}
      <Card className="mb-6 border-border/50 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 md:mb-8 md:p-8">
        <div className="mb-4 flex items-start justify-between md:mb-6">
          <div>
            <p className="mb-1 text-sm text-muted-foreground">Total Balance</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-3">
              <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{balance} BTC</h2>
              <span className="flex items-center gap-1 text-sm font-medium text-success">
                <TrendingUp className="h-4 w-4" />
                {change24h}
              </span>
            </div>
            <p className="mt-2 text-xl text-muted-foreground md:text-2xl">${balanceUSD} USD</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <ArrowUpRight className="h-4 w-4" />
            Send
          </Button>
          <Button variant="outline" className="gap-2 bg-background/50">
            <ArrowDownLeft className="h-4 w-4" />
            Receive
          </Button>
          <Button variant="outline" className="gap-2 bg-background/50">
            <RefreshCw className="h-4 w-4" />
            Swap
          </Button>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="mb-6 grid gap-4 md:mb-8 md:grid-cols-3 md:gap-6">
        <Card className="border-border/50 bg-card/50 p-4 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-success">Active</span>
          </div>
          <h3 className="mb-1 text-xl font-bold md:text-2xl">3 Guardians</h3>
          <p className="text-sm text-muted-foreground">2 of 3 required for recovery</p>
        </Card>

        <Card className="border-border/50 bg-card/50 p-4 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-warning">Pending</span>
          </div>
          <h3 className="mb-1 text-xl font-bold md:text-2xl">1 Invitation</h3>
          <p className="text-sm text-muted-foreground">Waiting for acceptance</p>
        </Card>

        <Card className="border-border/50 bg-card/50 p-4 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">Set</span>
          </div>
          <h3 className="mb-1 text-xl font-bold md:text-2xl">12 Months</h3>
          <p className="text-sm text-muted-foreground">Inheritance timeline</p>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border-border/50 bg-card/50">
        <div className="flex items-center justify-between border-b border-border/50 p-4 md:p-6">
          <h3 className="text-lg font-semibold md:text-xl">Recent Transactions</h3>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/transactions">View All</Link>
          </Button>
        </div>

        <div className="divide-y divide-border/50">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 transition-colors hover:bg-muted/30 md:p-6">
              <div className="flex items-center gap-3 md:gap-4">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full md:h-10 md:w-10 ${
                    tx.type === "received" ? "bg-success/10" : "bg-destructive/10"
                  }`}
                >
                  {tx.type === "received" ? (
                    <ArrowDownLeft className="h-4 w-4 text-success md:h-5 md:w-5" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-destructive md:h-5 md:w-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium capitalize">{tx.type}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {tx.type === "received" ? `From ${tx.from}` : `To ${tx.to}`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {tx.type === "received" ? "+" : "-"}
                  {tx.amount} BTC
                </p>
                <p className="text-sm text-muted-foreground">{tx.usd}</p>
              </div>
              <div className="hidden text-right md:block">
                <p className="text-sm text-muted-foreground">{tx.date}</p>
                <span className="inline-flex items-center rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
