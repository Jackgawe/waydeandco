"use client"

import { useState, useEffect } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import type { DateRange } from "react-day-picker"

interface DateRangePickerProps {
  startDate: Date
  endDate: Date
  onDateChange: (start: Date, end: Date) => void
}

export function DateRangePicker({ startDate, endDate, onDateChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: startDate,
    to: endDate,
  })

  useEffect(() => {
    setDateRange({
      from: startDate,
      to: endDate,
    })
  }, [startDate, endDate])

  const handleDateSelect = (range: DateRange | undefined) => {
    setDateRange(range)
  }

  const applySelection = () => {
    if (dateRange?.from && dateRange?.to) {
      onDateChange(dateRange.from, dateRange.to)
      setIsOpen(false)
    }
  }

  const resetSelection = () => {
    const today = new Date()
    const defaultStart = new Date(today)
    defaultStart.setDate(today.getDate() - 30) // 30 days ago
    const resetRange = {
      from: defaultStart,
      to: today,
    }
    setDateRange(resetRange)
    onDateChange(defaultStart, today)
    setIsOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="text-white hover:text-white hover:bg-white/10 border border-white/10 bg-black/20 backdrop-blur-sm"
        >
          <CalendarIcon className="mr-2 h-4 w-4 text-white" />
          {format(startDate, "MMM d")} → {format(endDate, "MMM d, yyyy")}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-black/80 backdrop-blur-xl border-white/20">
        <div className="p-4">
          <Calendar
            mode="range"
            selected={dateRange}
            onSelect={handleDateSelect}
            className="rounded-md text-white [&_.rdp-caption_label]:text-white [&_.rdp-nav_button]:text-white [&_.rdp-day_button]:text-white hover:[&_.rdp-day_button]:text-white [&_.rdp-weekday]:text-white/80 [&_.rdp-day_outside]:text-white/50 [&_.rdp-button]:text-white"
            classNames={{
              caption_label: "text-white",
              weekday: "text-white/90",
              day_button: "text-white hover:text-white",
              nav_button: "text-white hover:text-white",
              day: "text-white",
              outside: "text-white/50",
            }}
            numberOfMonths={1}
          />
          <div className="flex gap-2 mt-4 pb-2">
            <Button
              onClick={applySelection}
              disabled={!dateRange?.from || !dateRange?.to}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white border-white/20"
              size="sm"
            >
              Apply
            </Button>
            <Button
              onClick={resetSelection}
              variant="outline"
              className="flex-1 border-white/20 text-white hover:bg-white/10 hover:text-white"
              size="sm"
            >
              Reset
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
