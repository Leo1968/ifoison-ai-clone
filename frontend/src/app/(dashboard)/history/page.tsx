"use client"

import { useEffect, useState } from "react"
import api from "@/lib/api"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { Loader2 } from "lucide-react"

interface Generation {
  id: string
  modelType: string
  prompt: string
  result: string
  status: string
  createdAt: string
}

export default function HistoryPage() {
  const [generations, setGenerations] = useState<Generation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get("/generations")
        setGenerations(response.data)
      } catch (error) {
        console.error("Failed to fetch history:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-medium">History</h3>
        <p className="text-sm text-muted-foreground">
          View your past generations and their details.
        </p>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Model</TableHead>
              <TableHead className="w-[400px]">Prompt</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {generations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No generations found.
                </TableCell>
              </TableRow>
            ) : (
              generations.map((gen) => (
                <TableRow key={gen.id}>
                  <TableCell>
                    {format(new Date(gen.createdAt), "MMM d, yyyy HH:mm")}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{gen.modelType}</Badge>
                  </TableCell>
                  <TableCell className="max-w-[400px] truncate" title={gen.prompt}>
                    {gen.prompt}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        gen.status === "completed"
                          ? "default"
                          : gen.status === "failed"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {gen.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
