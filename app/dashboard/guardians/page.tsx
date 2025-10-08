"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { UserPlus, Shield, Mail, CheckCircle2, Clock, XCircle, MoreVertical, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

export default function GuardiansPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const guardians = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      status: "active",
      addedDate: "Jan 15, 2025",
      lastActive: "2 hours ago",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "m.chen@email.com",
      status: "active",
      addedDate: "Jan 10, 2025",
      lastActive: "1 day ago",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.r@email.com",
      status: "active",
      addedDate: "Jan 8, 2025",
      lastActive: "3 days ago",
    },
    {
      id: "4",
      name: "David Kim",
      email: "david.kim@email.com",
      status: "pending",
      addedDate: "Jan 20, 2025",
      lastActive: "Never",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="gap-1 bg-success/10 text-success hover:bg-success/20">
            <CheckCircle2 className="h-3 w-3" />
            Active
          </Badge>
        )
      case "pending":
        return (
          <Badge className="gap-1 bg-warning/10 text-warning hover:bg-warning/20">
            <Clock className="h-3 w-3" />
            Pending
          </Badge>
        )
      case "inactive":
        return (
          <Badge className="gap-1 bg-destructive/10 text-destructive hover:bg-destructive/20">
            <XCircle className="h-3 w-3" />
            Inactive
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight">Guardians</h1>
          <p className="text-muted-foreground">Manage your trusted guardians for wallet recovery</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <UserPlus className="h-4 w-4" />
              Add Guardian
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Guardian</DialogTitle>
              <DialogDescription>
                Invite a trusted person to be your guardian. They will receive an email invitation.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter guardian's name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="guardian@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Personal Message (Optional)</Label>
                <Input id="message" placeholder="Add a personal note..." />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-primary hover:bg-primary/90" onClick={() => setIsAddDialogOpen(false)}>
                Send Invitation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Recovery Settings Card */}
      <Card className="mb-8 border-border/50 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="mb-1 text-lg font-semibold">Recovery Configuration</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Your wallet requires 2 out of 3 active guardians to approve recovery requests
            </p>
            <Button variant="outline" size="sm" className="bg-background/50">
              Change Settings
            </Button>
          </div>
        </div>
      </Card>

      {/* Guardians List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Your Guardians ({guardians.length})</h2>

        <div className="grid gap-4">
          {guardians.map((guardian) => (
            <Card key={guardian.id} className="border-border/50 bg-card/50 p-6 transition-all hover:border-primary/30">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                    {guardian.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <h3 className="font-semibold">{guardian.name}</h3>
                      {getStatusBadge(guardian.status)}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      {guardian.email}
                    </div>
                    <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                      <span>Added: {guardian.addedDate}</span>
                      <span>Last active: {guardian.lastActive}</span>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Resend Invitation</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remove Guardian
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Info Section */}
      <Card className="mt-8 border-border/50 bg-muted/30 p-6">
        <h3 className="mb-3 font-semibold">How Guardians Work</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            <span>Guardians receive encrypted key shares that can only be used for recovery</span>
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            <span>Multiple guardians must approve recovery requests based on your settings</span>
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            <span>Guardians cannot access your wallet without your permission</span>
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            <span>You can add or remove guardians at any time</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
