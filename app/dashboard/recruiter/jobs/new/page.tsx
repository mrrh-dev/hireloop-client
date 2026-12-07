"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Globe,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "cn"
import { createjob } from "@/lib/actions/jobs"

const categories = [
  "Engineering & Tech",
  "Design & Creative",
  "Marketing",
  "Sales",
  "Finance",
  "Customer Support",
]

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

const frequencies = ["per hour", "per day", "per month", "per year"]

export type JobForm = {
  title: string
  company: string
  category: string
  jobType: string
  isRemote: boolean
  location: string
  deadline: string
  minSalary: string
  maxSalary: string
  frequency: string
  responsibilities: string
  qualifications: string
}

const initialForm: JobForm = {
  title: "",
  company: "",
  category: "Engineering & Tech",
  jobType: "Full-time",
  isRemote: false,
  location: "",
  deadline: "",
  minSalary: "",
  maxSalary: "",
  frequency: "per hour",
  responsibilities: "",
  qualifications: "",
}

function Section({
  step,
  title,
  children,
}: {
  step: number
  title: string
  children: ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-primary" />
          <CardTitle>
            {step}. {title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  )
}

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor?: string
  children: ReactNode
  required?: boolean
}) {
  return (
    <Label htmlFor={htmlFor}>
      {children}
      {required && <span className="text-destructive">*</span>}
    </Label>
  )
}

export default function NewJobPage() {
  const [form, setForm] = useState<JobForm>(initialForm)
  const [posted, setPosted] = useState(false)

  const update = <K extends keyof JobForm>(key: K, value: JobForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // collected form data — flat object, ready to send to an API
    const jobdata: JobForm = { ...form }
    console.log("Job data:", jobdata)
    setPosted(true)
    const result = await createjob(jobdata)
    console.log("new job post result", result)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link
              href="/dashboard/recruiter/jobs"
              className="transition-colors hover:text-foreground"
            >
              Manage Jobs
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground">Create New Listing</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Post a New Job
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill in the position specifications to attract qualified talent
            across our network.
          </p>
        </div>
      </div>

      <Separator />

      {/* 1. Basic Information */}
      <Section step={1} title="Basic Information">
        <div className="flex flex-col gap-2">
          <FieldLabel htmlFor="title" required>
            Job Title
          </FieldLabel>
          <Input
            id="title"
            className="h-10"
            placeholder="Frontend Developer"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="company" required>
              Company Name
            </FieldLabel>
            <div className="relative">
              <Building2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="company"
                className="h-10 pl-9"
                placeholder="HirePulse Network"
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel required>Job Category</FieldLabel>
            <Select
              value={form.category}
              onValueChange={(v) => v != null && update("category", v)}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <FieldLabel required>Job Type</FieldLabel>
          <RadioGroup
            value={form.jobType}
            onValueChange={(v) => update("jobType", v)}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {jobTypes.map((type) => (
              <Label
                key={type}
                className={cn(
                  "flex cursor-pointer items-center justify-center rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
                  form.jobType === type
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-input text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <RadioGroupItem value={type} className="sr-only" />
                {type}
              </Label>
            ))}
          </RadioGroup>
        </div>
      </Section>

      {/* 2. Location, Compensation & Timeline */}
      <Section step={2} title="Location, Compensation & Timeline">
        <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Globe className="size-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">
                Remote Work Allowed (isRemote)
              </p>
              <p className="text-xs text-muted-foreground">
                Enable worldwide or distributed candidate applications
              </p>
            </div>
          </div>
          <Switch
            checked={form.isRemote}
            onCheckedChange={(v) => update("isRemote", v)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="location" required>
              Job Location
            </FieldLabel>
            <div className="relative">
              <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="location"
                className="h-10 pl-9"
                placeholder="New York, USA"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="deadline" required>
              Application Deadline
            </FieldLabel>
            <Input
              id="deadline"
              type="date"
              className="h-10"
              value={form.deadline}
              onChange={(e) => update("deadline", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="minSalary">Min Salary / Rate</FieldLabel>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                €
              </span>
              <Input
                id="minSalary"
                type="number"
                className="h-10 pl-7"
                placeholder="25"
                value={form.minSalary}
                onChange={(e) => update("minSalary", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="maxSalary">Max Salary / Rate</FieldLabel>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                €
              </span>
              <Input
                id="maxSalary"
                type="number"
                className="h-10 pl-7"
                placeholder="40"
                value={form.maxSalary}
                onChange={(e) => update("maxSalary", e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Frequency</FieldLabel>
            <Select
              value={form.frequency}
              onValueChange={(v) => v != null && update("frequency", v)}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {frequencies.map((f) => (
                  <SelectItem key={f} value={f}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      {/* 3. Responsibilities & Requirements */}
      <Section step={3} title="Responsibilities & Requirements">
        <div className="flex flex-col gap-2">
          <FieldLabel htmlFor="responsibilities" required>
            Key Responsibilities
          </FieldLabel>
          <Textarea
            id="responsibilities"
            className="min-h-28"
            placeholder="Showcase your commitment to delivering exceptional user interfaces..."
            value={form.responsibilities}
            onChange={(e) => update("responsibilities", e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <FieldLabel htmlFor="qualifications" required>
            Qualifications & Requirements
          </FieldLabel>
          <Textarea
            id="qualifications"
            className="min-h-28"
            placeholder={"3+ years of experience with React, TypeScript..."}
            value={form.qualifications}
            onChange={(e) => update("qualifications", e.target.value)}
            required
          />
        </div>
      </Section>
      <div>
        <Button type="submit" className="h-9 gap-2 px-5">
          Publish Job
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {posted && (
        <p className="text-sm text-primary">
          Job posted! The collected data is in the browser console.
        </p>
      )}
    </form>
  )
}
