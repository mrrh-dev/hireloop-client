import Link from "next/link"
import {
  Briefcase,
  Code2,
  Copy,
  EllipsisVertical,
  Globe,
  Headphones,
  Megaphone,
  Palette,
  Pencil,
  Plus,
  Server,
  ShieldCheck,
  Trash2,
  TrendingUp,
  UserRound,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  formatCompensation,
  formatDeadline,
  timeAgo,
  type JobPost,
} from "@/lib/jobs"
import { cn } from "cn"
import type { LucideIcon } from "lucide-react"
import { getjobs } from "@/lib/api/jobs"
import { DeleteJobDialog } from "@/components/DeleteJobDialog"

/** Small colored icon tile per category, matching the design. */
const categoryMeta: Record<string, { icon: LucideIcon; className: string }> = {
  Engineering: { icon: Code2, className: "bg-blue-500/15 text-blue-500" },
  Design: { icon: Palette, className: "bg-orange-500/15 text-orange-500" },
  Infrastructure: { icon: Server, className: "bg-cyan-500/15 text-cyan-500" },
  Marketing: { icon: Megaphone, className: "bg-purple-500/15 text-purple-500" },
  Quality: { icon: ShieldCheck, className: "bg-green-500/15 text-green-500" },
  Sales: { icon: TrendingUp, className: "bg-pink-500/15 text-pink-500" },
  Finance: { icon: Briefcase, className: "bg-amber-500/15 text-amber-500" },
  "Customer Support": {
    icon: Headphones,
    className: "bg-teal-500/15 text-teal-500",
  },
}

const fallbackMeta = {
  icon: Briefcase,
  className: "bg-muted text-muted-foreground",
}

const categoryText: Record<string, string> = {
  Engineering: "text-blue-500",
  Design: "text-orange-500",
  Infrastructure: "text-cyan-500",
  Marketing: "text-purple-500",
  Quality: "text-green-500",
  Sales: "text-pink-500",
  Finance: "text-amber-500",
  "Customer Support": "text-teal-500",
}

export default async function ManageJobsPage() {
  const jobs: JobPost[] = await getjobs()
  /*  const handleDelete = (id: string) =>
    setJobs((prev) => prev.filter((job) => job.id !== id)) 
  */
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Manage Jobs</span>
            <span aria-hidden>/</span>
            <span className="text-primary">Job Listings &amp; Postings</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Manage Job Posts
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review live listings, monitor applicants, and update job details
            across your organization.
          </p>
        </div>
        <Button
          render={<Link href="/dashboard/recruiter/jobs/new" />}
          nativeButton={false}
        >
          <Plus />
          New Job Post
        </Button>
      </div>

      {/* Table — scrolls horizontally on small screens */}
      <div className="rounded-xl border">
        <Table className="min-w-[900px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-4 text-xs tracking-wide uppercase">
                Job Title &amp; Dept
              </TableHead>
              <TableHead className="text-xs tracking-wide uppercase">
                Company &amp; Location
              </TableHead>
              <TableHead className="text-xs tracking-wide uppercase">
                Type
              </TableHead>
              <TableHead className="text-xs tracking-wide uppercase">
                Compensation
              </TableHead>
              <TableHead className="text-xs tracking-wide uppercase">
                Applicants
              </TableHead>
              <TableHead className="text-xs tracking-wide uppercase">
                Status
              </TableHead>
              <TableHead className="text-xs tracking-wide uppercase">
                Deadline
              </TableHead>
              <TableHead className="pr-4 text-right text-xs tracking-wide uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => {
              const meta = categoryMeta[job.category] ?? fallbackMeta
              const Icon = meta.icon

              return (
                <TableRow key={job._id}>
                  {/* Title & dept */}
                  <TableCell className="py-3 pl-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-lg",
                          meta.className
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-medium">
                          {job.title}
                        </span>
                        <span
                          className={cn(
                            "block truncate text-xs",
                            categoryText[job.category] ??
                              "text-muted-foreground"
                          )}
                        >
                          {job.category}
                        </span>
                      </span>
                    </div>
                  </TableCell>

                  {/* Company & location */}
                  <TableCell className="py-3">
                    <span className="block truncate font-medium">
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      {job.isRemote ? (
                        <Globe className="size-3 shrink-0" />
                      ) : (
                        <UserRound className="size-3 shrink-0" />
                      )}
                      {job.isRemote ? `Remote (${job.location})` : job.location}
                    </span>
                  </TableCell>

                  {/* Type */}
                  <TableCell className="py-3">
                    <Badge variant="outline" className="bg-muted/40">
                      {job.jobType}
                    </Badge>
                  </TableCell>

                  {/* Compensation */}
                  <TableCell className="py-3 font-medium whitespace-nowrap">
                    {formatCompensation(job)}
                  </TableCell>

                  {/* Applicants */}
                  <TableCell className="py-3 whitespace-nowrap">
                    <span className="flex items-center gap-1.5 text-primary">
                      <UserRound className="size-4" />
                      {job.applicants} Candidates
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell className="py-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        "gap-1.5",
                        job.status === "active"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "border-muted-foreground/30 bg-muted/40 text-muted-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          job.status === "active"
                            ? "bg-emerald-500"
                            : "bg-muted-foreground"
                        )}
                      />
                      {job.status === "active" ? "Active" : "Expired"}
                    </Badge>
                  </TableCell>

                  {/* Deadline */}
                  <TableCell className="py-3 whitespace-nowrap">
                    <span className="block font-medium">
                      {formatDeadline(job.deadline)}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {job.status === "active"
                        ? `Posted ${timeAgo(job.postedAt)}`
                        : "Closed"}
                    </span>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5 text-primary"
                        /* onClick={() => console.log("update", job._id)} */
                      >
                        <Pencil />
                      </Button>
                      <DeleteJobDialog job={job}></DeleteJobDialog>
                      {/* <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <button
                              type="button"
                              aria-label="More actions"
                              className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-input bg-transparent text-muted-foreground transition-colors outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                            />
                          }
                        >
                          <EllipsisVertical />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                           onClick={() => console.log("view", job._id)} 
                          >
                            View details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => handleDelete(job.id)}
                          >
                            <Trash2 />
                            Delete job
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>  */}
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
            {jobs.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={8}
                  className="py-10 text-center text-muted-foreground"
                >
                  No job posts yet. Create your first one.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
