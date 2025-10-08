"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight, ArrowDownLeft, Search, Download, ExternalLink, Copy, CheckCircle2, Clock } from "lucide-react"
import { useState } from "react"

export default function TransactionsPage() {
  const [filter, setFilter] = useState("all")
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const transactions = [
    {
      id: "tx1",
      type: "received",
      amount: "0.05",
      usd: "$2,074.50",
      address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
      date: "Jan 22, 2025",
      time: "14:32 PM",
      status: "confirmed",
      confirmations: 6,
      txHash: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0",
    },
    {
      id: "tx2",
      type: "sent",
      amount: "0.12",
      usd: "$4,978.80",
      address: "bc1q9d8fghjklmnpqrstuvwxyz123456789abcdefg",
      date: "Jan 21, 2025",
      time: "09:15 AM",
      status: "confirmed",
      confirmations: 12,
      txHash: "b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1",
    },
    {
      id: "tx3",
      type: "received",
      amount: "0.08",
      usd: "$3,319.20",
      address: "bc1qabcdefghijklmnopqrstuvwxyz0123456789xyz",
      date: "Jan 19, 2025",
      time: "16:45 PM",
      status: "confirmed",
      confirmations: 24,
      txHash: "c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2",
    },
    {
      id: "tx4",
      type: "sent",
      amount: "0.03",
      usd: "$1,244.70",
      address: "bc1qzyxwvutsrqponmlkjihgfedcba9876543210",
      date: "Jan 18, 2025",
      time: "11:20 AM",
      status: "confirmed",
      confirmations: 36,
      txHash: "d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3",
    },
    {
      id: "tx5",
      type: "received",
      amount: "0.15",
      usd: "$6,223.50",
      address: "bc1q123456789abcdefghijklmnopqrstuvwxyz0",
      date: "Jan 15, 2025",
      time: "13:10 PM",
      status: "confirmed",
      confirmations: 48,
      txHash: "e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4",
    },
    {
      id: "tx6",
      type: "sent",
      amount: "0.07",
      usd: "$2,904.30",
      address: "bc1qfedcba9876543210zyxwvutsrqponmlkjihg",
      date: "Jan 12, 2025",
      time: "10:05 AM",
      status: "confirmed",
      confirmations: 72,
      txHash: "f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5",
    },
  ]

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === "all") return true
    return tx.type === filter
  })

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getStatusBadge = (status: string, confirmations: number) => {
    if (status === "confirmed") {
      return (
        <Badge className="gap-1 bg-success/10 text-success hover:bg-success/20">
          <CheckCircle2 className="h-3 w-3" />
          {confirmations} confirmations
        </Badge>
      )
    }
    return (
      <Badge className="gap-1 bg-warning/10 text-warning hover:bg-warning/20">
        <Clock className="h-3 w-3" />
        Pending
      </Badge>
    )
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground">View and manage your transaction history</p>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6 border-border/50 bg-card/50 p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by address or transaction ID..." className="pl-9" />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="received">Received</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </Card>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.map((tx) => (
          <Card key={tx.id} className="border-border/50 bg-card/50 p-6 transition-all hover:border-primary/30">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Left Section */}
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                    tx.type === "received" ? "bg-success/10" : "bg-primary/10"
                  }`}
                >
                  {tx.type === "received" ? (
                    <ArrowDownLeft className="h-6 w-6 text-success" />
                  ) : (
                    <ArrowUpRight className="h-6 w-6 text-primary" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="font-semibold capitalize">{tx.type}</h3>
                    {getStatusBadge(tx.status, tx.confirmations)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="truncate">{tx.address}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => copyToClipboard(tx.address, `addr-${tx.id}`)}
                    >
                      {copiedId === `addr-${tx.id}` ? (
                        <CheckCircle2 className="h-3 w-3 text-success" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{tx.date}</span>
                    <span>•</span>
                    <span>{tx.time}</span>
                  </div>
                </div>
              </div>

              {/* Right Section */}
              <div className="flex items-center justify-between gap-6 lg:justify-end">
                <div className="text-right">
                  <p className="text-lg font-semibold">
                    {tx.type === "received" ? "+" : "-"}
                    {tx.amount} BTC
                  </p>
                  <p className="text-sm text-muted-foreground">{tx.usd}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                  onClick={() => window.open(`https://mempool.space/tx/${tx.txHash}`, "_blank")}
                >
                  <ExternalLink className="h-4 w-4" />
                  View
                </Button>
              </div>
            </div>

            {/* Transaction Hash */}
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted/50 p-3">
              <span className="text-xs text-muted-foreground">TX:</span>
              <code className="flex-1 truncate text-xs">{tx.txHash}</code>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => copyToClipboard(tx.txHash, `hash-${tx.id}`)}
              >
                {copiedId === `hash-${tx.id}` ? (
                  <CheckCircle2 className="h-3 w-3 text-success" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-6 text-center">
        <Button variant="outline">Load More Transactions</Button>
      </div>
    </div>
  )
}
