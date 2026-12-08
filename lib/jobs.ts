/** Shared job data model — used by the new-job form and the manage-jobs table. */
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

export type JobStatus = "active" | "expired"

/** A JobForm as stored/listed — plus list-only fields. */
export type JobPost = JobForm & {
  _id: string
  applicants: number
  status: JobStatus
  postedAt: string
}

/* const daysAgo = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString() */

/** Dummy rows so the table has something to show before the API exists. */

const freqShort: Record<string, string> = {
  "per hour": "hr",
  "per day": "day",
  "per month": "mo",
  "per year": "yr",
}

function money(value: string) {
  const n = Number(value)
  if (!value || Number.isNaN(n)) return "—"
  return n >= 1000 ? `€${Math.round(n / 1000)}k` : `€${n}`
}

/** "€25 – €40 / hr" or "€90k – €115k / yr" */
export function formatCompensation(
  job: Pick<JobForm, "minSalary" | "maxSalary" | "frequency">
) {
  const suffix = freqShort[job.frequency] ?? job.frequency.replace("per ", "")
  return `${money(job.minSalary)} – ${money(job.maxSalary)} / ${suffix}`
}

/** "2025-05-30" → "May 30, 2025" */
export function formatDeadline(iso: string) {
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  })
}

/** ISO date → "4d ago" / "1w ago" / "2mo ago" */
export function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return "today"
  if (days < 7) return `${days}d ago`
  const weeks = Math.floor(days / 7)
  if (weeks < 5) return `${weeks}w ago`
  return `${Math.floor(days / 30)}mo ago`
}
